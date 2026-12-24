import { SERVICE_NAMES } from '../config/company.js';
import { LEAD_STATUSES, Lead } from '../models/Lead.js';
import { User } from '../models/User.js';
import { priorityOf, priorityRange } from '../services/leadScore.js';
import { HttpError } from '../utils/httpError.js';
import { escapeRegex } from '../utils/text.js';
import { addDays, formatOfficeTime, fromOfficeTime, weekStarts } from '../utils/time.js';

const EXPORT_LIMIT = 5000;
const withPriority = (lead) => ({ ...lead, priority: priorityOf(lead.score) });

function buildFilter({ search, status, type, service, priority, from, to }) {
  const filter = {};
  if (status) filter.status = status;
  if (type) filter.type = type;
  if (service) filter.services = service;
  if (priority) filter.score = priorityRange(priority);
  if (from || to) {
    filter.createdAt = {
      ...(from && { $gte: fromOfficeTime(from) }),
      ...(to && { $lt: fromOfficeTime(addDays(to, 1)) }),
    };
  }
  if (search) {
    // Every word must appear somewhere, so "Amina Khan" matches across the two name fields.
    filter.$and = search.split(/\s+/).map((word) => {
      const pattern = new RegExp(escapeRegex(word), 'i');
      return {
        $or: ['firstName', 'lastName', 'email', 'phone', 'city'].map((field) => ({
          [field]: pattern,
        })),
      };
    });
  }
  return filter;
}

async function sendCsv(res, leads) {
  const { toCsv } = await import('../utils/csv.js');
  const csv = toCsv(leads, [
    ['Received', (lead) => formatOfficeTime(lead.createdAt)],
    ['Type', (lead) => lead.type],
    ['Status', (lead) => lead.status],
    ['Priority', (lead) => priorityOf(lead.score)],
    ['First name', (lead) => lead.firstName],
    ['Last name', (lead) => lead.lastName],
    ['Email', (lead) => lead.email],
    ['Phone', (lead) => lead.phone],
    ['Services', (lead) => lead.services.map((slug) => SERVICE_NAMES[slug]).join('; ')],
    ['City', (lead) => lead.city],
    ['Province', (lead) => lead.province],
    ['Age', (lead) => lead.ageBracket],
    ['Employment', (lead) => lead.employmentStatus],
    ['Smoker', (lead) => (lead.smoker === undefined ? '' : lead.smoker ? 'Yes' : 'No')],
    ['Preferred contact', (lead) => lead.preferredContact],
    ['Preferred time', (lead) => lead.preferredTime],
    [
      'Details',
      (lead) =>
        Object.entries(lead.details ?? {})
          .map(([key, value]) => `${key}: ${value}`)
          .join('; '),
    ],
    ['Message', (lead) => lead.message],
    ['Consent text', (lead) => lead.consent?.text],
    ['Consent given', (lead) => lead.consent?.at && formatOfficeTime(lead.consent.at)],
  ]);
  res
    .set('Content-Type', 'text/csv; charset=utf-8')
    .set('Content-Disposition', 'attachment; filename="mh-insurance-leads.csv"')
    .send(csv);
}

export async function listLeads(req, res) {
  const { sort = 'createdAt', order = 'desc', page = 1, limit = 25, format, ...query } = req.valid;
  const filter = buildFilter(query);
  const sortBy = { [sort]: order === 'asc' ? 1 : -1, _id: -1 };

  if (format === 'csv') {
    await sendCsv(res, await Lead.find(filter).sort(sortBy).limit(EXPORT_LIMIT).lean());
    return;
  }
  const [items, total] = await Promise.all([
    Lead.find(filter)
      .select('-notes -consent -source -message')
      .sort(sortBy)
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Lead.countDocuments(filter),
  ]);
  res.json({
    items: items.map(withPriority),
    total,
    page,
    pages: Math.max(1, Math.ceil(total / limit)),
  });
}

async function findLead(id) {
  const lead = await Lead.findById(id)
    .populate('notes.by', 'name')
    .populate('assignedTo', 'name')
    .lean();
  if (!lead) throw new HttpError(404, 'Lead not found');
  return withPriority(lead);
}

export async function getLead(req, res) {
  res.json(await findLead(req.params.id));
}

export async function updateLead(req, res) {
  const { status, note, assignedTo } = req.valid;
  const update = { $set: {} };
  if (status) update.$set.status = status;
  if (assignedTo !== undefined) {
    if (assignedTo && !(await User.exists({ _id: assignedTo }))) {
      throw new HttpError(400, 'Choose an existing team member');
    }
    update.$set.assignedTo = assignedTo || null;
  }
  if (note) update.$push = { notes: { body: note, by: req.user._id, at: new Date() } };

  const { matchedCount } = await Lead.updateOne({ _id: req.params.id }, update);
  if (!matchedCount) throw new HttpError(404, 'Lead not found');
  res.json(await findLead(req.params.id));
}

export async function getStats(_req, res) {
  const { thisWeek, lastWeek } = weekStarts();
  const [statuses, services, thisWeekCount, lastWeekCount, recent] = await Promise.all([
    Lead.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    Lead.aggregate([
      { $unwind: '$services' },
      { $group: { _id: '$services', count: { $sum: 1 } } },
      { $sort: { count: -1, _id: 1 } },
      { $limit: 5 },
    ]),
    Lead.countDocuments({ createdAt: { $gte: thisWeek } }),
    Lead.countDocuments({ createdAt: { $gte: lastWeek, $lt: thisWeek } }),
    Lead.find()
      .select('firstName lastName type status services score createdAt')
      .sort({ createdAt: -1 })
      .limit(8)
      .lean(),
  ]);
  const counts = Object.fromEntries(statuses.map(({ _id, count }) => [_id, count]));
  res.json({
    byStatus: LEAD_STATUSES.map((status) => ({ status, count: counts[status] ?? 0 })),
    byService: services.map(({ _id, count }) => ({ service: _id, count })),
    weeks: { thisWeek: thisWeekCount, lastWeek: lastWeekCount },
    recent: recent.map(withPriority),
  });
}

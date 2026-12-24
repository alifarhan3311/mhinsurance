import { Appointment } from '../models/Appointment.js';
import { HttpError } from '../utils/httpError.js';
import { fromOfficeTime } from '../utils/time.js';

/** Staff send an office date and time. The database stores the moment. */
function toFields({ date, time, ...fields }) {
  return date && time ? { ...fields, requestedAt: fromOfficeTime(date, time) } : fields;
}

export async function listAppointments(req, res) {
  const { status, from, to } = req.valid;
  const filter = {};
  if (status) filter.status = status;
  if (from || to) {
    filter.requestedAt = {
      ...(from && { $gte: fromOfficeTime(from) }),
      ...(to && { $lt: fromOfficeTime(to) }),
    };
  }
  const items = await Appointment.find(filter).sort({ requestedAt: 1 }).limit(500).lean();
  res.json({ items });
}

export async function createAppointment(req, res) {
  res.status(201).json(await Appointment.create(toFields(req.valid)));
}

export async function updateAppointment(req, res) {
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) throw new HttpError(404, 'Appointment not found');
  const wasConfirmed = appointment.status === 'confirmed';
  appointment.set(toFields(req.valid));
  if (appointment.status === 'confirmed' && !wasConfirmed) appointment.confirmedAt = new Date();
  await appointment.save();
  res.json(appointment);
}

export async function removeAppointment(req, res) {
  const { deletedCount } = await Appointment.deleteOne({ _id: req.params.id });
  if (!deletedCount) throw new HttpError(404, 'Appointment not found');
  res.status(204).end();
}

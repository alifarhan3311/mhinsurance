import mongoose from 'mongoose';
import { consentFields } from './consent.js';

export const LEAD_TYPES = ['quote', 'contact', 'career'];
export const LEAD_STATUSES = ['new', 'contacted', 'quoted', 'won', 'lost'];

const { ObjectId, Mixed } = mongoose.Schema.Types;

const leadSchema = new mongoose.Schema(
  {
    type: { type: String, enum: LEAD_TYPES, required: true },
    services: [String],
    firstName: { type: String, required: true },
    lastName: { type: String, default: '' },
    email: String,
    phone: String,
    ageBracket: String,
    city: String,
    province: String,
    employmentStatus: String,
    smoker: Boolean,
    details: { type: Mixed, default: {} },
    preferredContact: { type: String, enum: ['phone', 'email', 'text'] },
    preferredTime: String,
    message: String,
    consent: consentFields,
    status: { type: String, enum: LEAD_STATUSES, default: 'new' },
    assignedTo: { type: ObjectId, ref: 'User', default: null },
    score: { type: Number, default: 0 },
    notes: [{ body: String, by: { type: ObjectId, ref: 'User' }, at: Date }],
    source: { page: String, referrer: String, utm: { type: Mixed, default: {} } },
  },
  { timestamps: true, minimize: false },
);

leadSchema.index({ createdAt: -1 });
leadSchema.index({ status: 1, createdAt: -1 });

export const Lead = mongoose.model('Lead', leadSchema);

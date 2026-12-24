import mongoose from 'mongoose';
import { consentFields } from './consent.js';

export const APPOINTMENT_STATUSES = ['requested', 'confirmed', 'completed', 'cancelled'];

const appointmentSchema = new mongoose.Schema(
  {
    leadId: { type: mongoose.Schema.Types.ObjectId, ref: 'Lead' },
    name: { type: String, required: true },
    email: String,
    phone: String,
    service: String,
    requestedAt: { type: Date, required: true },
    confirmedAt: Date,
    status: { type: String, enum: APPOINTMENT_STATUSES, default: 'requested' },
    notes: { type: String, default: '' },
    // Missing on appointments that staff add by hand.
    consent: new mongoose.Schema(consentFields, { _id: false }),
  },
  { timestamps: true },
);

appointmentSchema.index({ requestedAt: 1 });

export const Appointment = mongoose.model('Appointment', appointmentSchema);

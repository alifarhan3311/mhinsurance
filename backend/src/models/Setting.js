import mongoose from 'mongoose';

const settingSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  value: mongoose.Schema.Types.Mixed,
});

export const Setting = mongoose.model('Setting', settingSchema);

export const DEFAULT_SETTINGS = { banner: '', hours: [], notificationRecipients: [] };

export async function getSettings() {
  const saved = await Setting.find({ key: { $in: Object.keys(DEFAULT_SETTINGS) } }).lean();
  return {
    ...DEFAULT_SETTINGS,
    ...Object.fromEntries(saved.map(({ key, value }) => [key, value])),
  };
}

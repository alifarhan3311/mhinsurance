import { Setting, getSettings } from '../models/Setting.js';

export async function getPublicSettings(_req, res) {
  const { banner, hours } = await getSettings();
  res.json({ banner, hours });
}

export async function getAllSettings(_req, res) {
  res.json(await getSettings());
}

export async function updateSettings(req, res) {
  await Promise.all(
    Object.entries(req.valid).map(([key, value]) =>
      Setting.updateOne({ key }, { $set: { value } }, { upsert: true }),
    ),
  );
  res.json(await getSettings());
}

import { randomUUID } from 'node:crypto';
import { HttpError } from '../utils/httpError.js';

/** Recognizes an image from its first bytes, since the browser's file type can be wrong. */
function detectImage(buffer) {
  if (buffer.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return ['jpg', 'image/jpeg'];
  if (buffer.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]))) return ['png', 'image/png'];
  if (buffer.toString('latin1', 0, 4) === 'RIFF' && buffer.toString('latin1', 8, 12) === 'WEBP') {
    return ['webp', 'image/webp'];
  }
  if (buffer.toString('latin1', 4, 12) === 'ftypavif') return ['avif', 'image/avif'];
  return null;
}

export async function uploadImage(req, res) {
  const image = req.file && detectImage(req.file.buffer);
  if (!image) throw new HttpError(400, 'Choose a JPG, PNG, WebP or AVIF image');
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    throw new HttpError(501, 'Image storage is not set up. Connect a Vercel Blob store first.');
  }
  const [extension, contentType] = image;
  const { put } = await import('@vercel/blob');
  const { url } = await put(`articles/${randomUUID()}.${extension}`, req.file.buffer, {
    access: 'public',
    contentType,
  });
  res.status(201).json({ url });
}

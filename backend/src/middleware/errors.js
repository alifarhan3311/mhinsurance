import multer from 'multer';
import { HttpError } from '../utils/httpError.js';

export function notFound(_req, res) {
  res.status(404).json({ error: 'Not found' });
}

// Express recognizes error handlers by their four arguments.
// eslint-disable-next-line no-unused-vars
export function errorHandler(error, _req, res, _next) {
  if (error instanceof multer.MulterError) {
    res.status(400).json({ error: 'Choose an image smaller than 4 MB' });
    return;
  }
  if (error.code === 11000) {
    res.status(409).json({ error: 'That already exists. Choose a different value.' });
    return;
  }
  // body-parser errors carry a status too, and are caused by the request.
  const status = error.status ?? 500;
  if (!(error instanceof HttpError) && status >= 500) console.error(error);
  res.status(status).json({
    error: status < 500 || error instanceof HttpError ? error.message : 'Something went wrong on our side',
    fields: error.fields,
  });
}

import { matchedData, validationResult } from 'express-validator';
import { HttpError } from '../utils/httpError.js';

/** Runs the checks, then replaces the input with only the fields they cover. */
export const validate = (checks, location = 'body') => [
  ...checks,
  (req, _res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const fields = Object.fromEntries(
        errors.array({ onlyFirstError: true }).map(({ path, msg }) => [path, msg]),
      );
      throw new HttpError(400, 'Check the highlighted fields', fields);
    }
    req.valid = matchedData(req, { locations: [location], includeOptionals: false });
    next();
  },
];

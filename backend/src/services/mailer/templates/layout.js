import { COMPANY } from '../../../config/company.js';

const escapeHtml = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

/** Subject lines are a single line, whatever a visitor typed. */
export const oneLine = (value) => String(value).replace(/\s+/g, ' ').trim().slice(0, 150);

/**
 * Builds the HTML and plain-text versions of an email.
 * `rows` is a list of `[label, value]`. Empty values are left out.
 */
export function buildEmail({ heading, paragraphs = [], rows = [], footer = true }) {
  const filled = rows.filter(([, value]) => value !== undefined && value !== null && value !== '');
  const hours = COMPANY.hours.map(({ days, time }) => `${days}: ${time}`);
  const phones = COMPANY.phones.map(({ label, display }) => `${label}: ${display}`);

  const text = [
    heading,
    ...paragraphs,
    filled.map(([label, value]) => `${label}: ${value}`).join('\n'),
    footer && [COMPANY.name, COMPANY.address, ...phones, ...hours].join('\n'),
  ]
    .filter(Boolean)
    .join('\n\n');

  const html = `<!doctype html>
<html lang="en-CA">
<body style="margin:0;padding:24px;background:#EAF1F7;color:#0C2A4A;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5">
<div style="max-width:600px;margin:0 auto;padding:32px;background:#ffffff;border:1px solid #e4e2de;border-radius:16px">
<p style="margin:0 0 24px;font-family:Georgia,serif;font-size:20px;font-weight:bold">${escapeHtml(COMPANY.name)}</p>
<h1 style="margin:0 0 16px;font-family:Georgia,serif;font-size:26px;line-height:1.25;font-weight:normal">${escapeHtml(heading)}</h1>
${paragraphs.map((paragraph) => `<p style="margin:0 0 16px">${escapeHtml(paragraph)}</p>`).join('\n')}
${
  filled.length
    ? `<table role="presentation" style="width:100%;border-collapse:collapse">${filled
        .map(
          ([label, value]) =>
            `<tr><td style="padding:8px 16px 8px 0;border-top:1px solid #e4e2de;color:#4B5D70;vertical-align:top;width:35%">${escapeHtml(label)}</td><td style="padding:8px 0;border-top:1px solid #e4e2de;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
        )
        .join('')}</table>`
    : ''
}
${
  footer
    ? `<p style="margin:24px 0 0;padding-top:16px;border-top:1px solid #e4e2de;color:#4B5D70;font-size:14px">${COMPANY.phones
        .map(
          ({ label, display, tel }) =>
            `${label}: <a href="tel:${tel}" style="color:#0C2A4A">${display}</a>`,
        )
        .join('<br>')}<br><br>${hours.map(escapeHtml).join('<br>')}<br><br>${escapeHtml(COMPANY.address)}</p>`
    : ''
}
</div>
</body>
</html>`;

  return { text, html };
}

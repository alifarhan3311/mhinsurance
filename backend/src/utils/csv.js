function cell(value) {
  const text = value === null || value === undefined ? '' : String(value);
  // A leading apostrophe stops spreadsheets from running visitor text as a formula.
  const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
  return `"${safe.replaceAll('"', '""')}"`;
}

/** `columns` is a list of `[heading, getValue]`. */
export function toCsv(rows, columns) {
  const lines = [
    columns.map(([heading]) => cell(heading)),
    ...rows.map((row) => columns.map(([, getValue]) => cell(getValue(row)))),
  ];
  // The byte order mark makes Excel read accents correctly.
  return `\uFEFF${lines.map((line) => line.join(',')).join('\r\n')}\r\n`;
}

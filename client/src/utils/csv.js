export const csvCell = (value) => {
  const text = String(value ?? '');
  const safe = /^[\u0000-\u0020]*[=+@-]/.test(text) ? `'${text}` : text;
  return `"${safe.replaceAll('"', '""')}"`;
};

export const toCsv = (rows) => rows.map((row) => row.map(csvCell).join(',')).join('\n');

/** Builds a `mailto:` link with an encoded subject and body. */
export function createMailtoLink(
  address: string,
  { subject, lines }: { subject: string; lines: string[] },
) {
  const query = [
    `subject=${encodeURIComponent(subject)}`,
    `body=${encodeURIComponent(lines.join("\r\n").trim())}`,
  ].join("&");
  return `mailto:${address}?${query}`;
}

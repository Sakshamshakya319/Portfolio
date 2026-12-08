/**
 * Masks an administrative email address for safe UI confirmation display (e.g., "sa***@gmail.com").
 */
export function maskEmailAddress(rawEmail: string): string {
  const email = rawEmail.trim().toLowerCase();
  const atIndex = email.indexOf("@");
  if (atIndex <= 0 || atIndex === email.length - 1) {
    return "your verified email";
  }

  const localPart = email.slice(0, atIndex);
  const domainPart = email.slice(atIndex + 1);
  if (localPart.length <= 2) {
    return `${localPart[0] ?? "*"}***@${domainPart}`;
  }

  return `${localPart.slice(0, 2)}***@${domainPart}`;
}

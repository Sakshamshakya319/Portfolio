import type {
  ResumeAchievement,
  ResumeEducation,
  ResumeExperience,
  ResumeProfessionalData,
  ResumeProfessionalLink,
  ResumeSkillGroup,
} from "./types";

const MAX_ENTRIES = 50;
const MAX_TEXT = 1200;

function text(value: unknown, maxLength = MAX_TEXT): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function visible(value: unknown): boolean {
  return value !== false;
}

function records(value: unknown): Record<string, unknown>[] {
  if (!Array.isArray(value)) return [];
  return value.slice(0, MAX_ENTRIES).filter(
    (item): item is Record<string, unknown> =>
      typeof item === "object" && item !== null && !Array.isArray(item),
  );
}

function safeHttpUrl(raw: string): string {
  if (!raw) return "";
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:" && !parsed.username && !parsed.password
      ? parsed.toString()
      : "";
  } catch {
    return "";
  }
}

export function normalizeResumeProfessionalData(value: unknown): ResumeProfessionalData {
  const input = typeof value === "object" && value !== null
    ? (value as Record<string, unknown>)
    : {};
  const education: ResumeEducation[] = records(input.education).map((item) => ({
    id: text(item.id, 80) || crypto.randomUUID(),
    institution: text(item.institution, 180),
    qualification: text(item.qualification, 180),
    field: text(item.field, 180),
    startDate: text(item.startDate, 40),
    endDate: text(item.endDate, 40),
    detail: text(item.detail, 800),
    visible: visible(item.visible),
  }));
  const experience: ResumeExperience[] = records(input.experience).map((item) => ({
    id: text(item.id, 80) || crypto.randomUUID(),
    organization: text(item.organization, 180),
    role: text(item.role, 180),
    startDate: text(item.startDate, 40),
    endDate: text(item.endDate, 40),
    summary: text(item.summary, 1000),
    visible: visible(item.visible),
  }));
  const skillGroups: ResumeSkillGroup[] = records(input.skillGroups).map((item) => ({
    id: text(item.id, 80) || crypto.randomUUID(),
    category: text(item.category, 120),
    skills: Array.isArray(item.skills)
      ? item.skills.slice(0, 40).map((skill) => text(skill, 80)).filter(Boolean)
      : [],
    visible: visible(item.visible),
  }));
  const achievements: ResumeAchievement[] = records(input.achievements).map((item) => ({
    id: text(item.id, 80) || crypto.randomUUID(),
    title: text(item.title, 180),
    issuer: text(item.issuer, 180),
    date: text(item.date, 40),
    url: safeHttpUrl(text(item.url, 500)),
    detail: text(item.detail, 800),
    visible: visible(item.visible),
  }));
  const links: ResumeProfessionalLink[] = records(input.links).map((item) => {
    const rawUrl = text(item.url, 500);
    const url = rawUrl.startsWith("mailto:") && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawUrl.slice(7))
      ? rawUrl
      : safeHttpUrl(rawUrl);
    return {
      id: text(item.id, 80) || crypto.randomUUID(),
      label: text(item.label, 80),
      url,
      visible: visible(item.visible),
    };
  });

  return {
    education,
    experience,
    skillGroups,
    achievements,
    links,
    selectedProjectSlugs: Array.isArray(input.selectedProjectSlugs)
      ? input.selectedProjectSlugs
          .slice(0, MAX_ENTRIES)
          .filter((slug): slug is string => typeof slug === "string")
          .map((slug) => slug.trim().slice(0, 120))
          .filter(Boolean)
      : [],
  };
}

export function isValidResumePdfHeader(bytes: Uint8Array): boolean {
  return bytes.length >= 5 && bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46 && bytes[4] === 0x2d;
}

export function safeResumeDocumentTitle(value: unknown): string {
  return text(value, 120).replace(/[\u0000-\u001f\u007f]/g, "");
}

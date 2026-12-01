import JSZip from 'jszip';
import type { GitFrameProfile } from '../types/builder';

const TEMPLATE_ROOT = '../assets/gitframe-template';
const TEMPLATE_CONFIG_FILE = 'config.json';
const DEFAULT_TAGS = ['Developer', 'Problem Solver', 'Lifelong Learner'];
const DEFAULT_TAGLINE = 'tagline';

export const REQUIRED_PROFILE_FIELDS = [
  { key: 'fullName', label: 'Full name' },
  { key: 'githubUsername', label: 'GitHub username' },
  { key: 'twitterUsername', label: 'X username' },
  { key: 'linkedinUsername', label: 'LinkedIn username' },
  { key: 'websiteUrl', label: 'Website' },
  { key: 'imageUrl', label: 'Profile image URL' },
] as const;

const templateFiles = {
  ...import.meta.glob('../assets/gitframe-template/**/*', {
    eager: true,
    query: '?raw',
    import: 'default',
  }),
  ...import.meta.glob('../assets/gitframe-template/.github/**/*', {
    eager: true,
    query: '?raw',
    import: 'default',
  }),
} as Record<string, string>;

function normalizeTrimmed(value: string): string {
  return value.trim();
}

function normalizeSocialHandle(value: string, type: 'twitter' | 'linkedin'): string {
  const cleaned = normalizeTrimmed(value)
    .replace(/^@+/, '')
    .replace(/^https?:\/\//i, '')
    .replace(/^x\.com\//i, '')
    .replace(/^www\./i, '')
    .replace(/^linkedin\.com\/in\//i, '');

  if (type === 'linkedin') {
    return cleaned.replace(/^in\//i, '').replace(/^linkedin\.com\/in\//i, '');
  }

  return cleaned.replace(/^twitter\.com\//i, '').replace(/^x\.com\//i, '');
}

function normalizeWebsiteUrl(value: string): string {
  const trimmed = normalizeTrimmed(value);
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  return new URL(withProtocol).toString().replace(/\/$/, '');
}

function buildWebsiteLabel(url: string): string {
  const hostname = new URL(url).hostname.replace(/^www\./i, '').toLowerCase();
  return hostname || 'website';
}

function getTemplateRelativePath(importKey: string): string {
  const normalized = importKey.replace(/\\/g, '/');
  const templatePrefix = `${TEMPLATE_ROOT.replace(/\\/g, '/')}/`;

  if (normalized.startsWith(templatePrefix)) {
    return normalized.slice(templatePrefix.length);
  }

  return normalized.replace(new RegExp(`^${TEMPLATE_ROOT.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`), '').replace(/^\//, '');
}

function getTemplateEntries(): Array<{ relativePath: string; content: string }> {
  return Object.entries(templateFiles)
    .map(([importKey, content]) => ({
      relativePath: getTemplateRelativePath(importKey),
      content: String(content),
    }))
    .filter(({ relativePath }) => !!relativePath);
}

export function getMissingProfileFields(profile: Partial<GitFrameProfile>): string[] {
  return REQUIRED_PROFILE_FIELDS.filter(({ key }) => !normalizeTrimmed(profile[key] ?? '')).map(({ label }) => label);
}

export function buildGitFrameConfig(profile: GitFrameProfile): Record<string, unknown> {
  const missingFields = getMissingProfileFields(profile);
  if (missingFields.length > 0) {
    throw new Error(`Please complete the required information: ${missingFields.join(', ')}`);
  }

  let websiteUrl: string;
  try {
    websiteUrl = normalizeWebsiteUrl(profile.websiteUrl);
  } catch {
    throw new Error('Please enter a valid website URL.');
  }

  try {
    const imageUrl = new URL(normalizeTrimmed(profile.imageUrl));
    if (!/^https?:$/.test(imageUrl.protocol)) {
      throw new Error('Invalid image protocol');
    }
  } catch {
    throw new Error('Please enter a valid public image URL.');
  }
  const twitterHandle = normalizeSocialHandle(profile.twitterUsername, 'twitter');
  const linkedinHandle = normalizeSocialHandle(profile.linkedinUsername, 'linkedin');

  return {
    github_login: normalizeTrimmed(profile.githubUsername),
    display_name: normalizeTrimmed(profile.fullName),
    tagline: DEFAULT_TAGLINE,
    tags: [...DEFAULT_TAGS],
    photo_url: normalizeTrimmed(profile.imageUrl),
    photo_path: 'assets/photo.webp',
    links: {
      twitter: {
        handle: twitterHandle,
        url: `https://x.com/${twitterHandle}`,
      },
      linkedin: {
        handle: linkedinHandle,
        url: `https://linkedin.com/in/${linkedinHandle}`,
      },
      website: {
        label: buildWebsiteLabel(websiteUrl),
        url: websiteUrl,
      },
    },
    output_svg_path: 'bento.svg',
    readme_path: 'README.md',
  };
}

export async function generateGitFrameZip(profile: GitFrameProfile): Promise<void> {
  const config = buildGitFrameConfig(profile);
  const zip = new JSZip();
  const templateEntries = getTemplateEntries();
  const templateConfigPath = templateEntries
    .map(({ relativePath }) => relativePath)
    .find((relativePath) => relativePath === TEMPLATE_CONFIG_FILE || relativePath.endsWith(`/${TEMPLATE_CONFIG_FILE}`));

  if (!templateConfigPath) {
    throw new Error('GitFrame template config.json was not found.');
  }

  for (const { relativePath, content } of templateEntries) {
    if (relativePath === templateConfigPath) {
      continue;
    }
    zip.file(relativePath, content);
  }

  zip.file(templateConfigPath, `${JSON.stringify(config, null, 2)}\n`);

  const blob = await zip.generateAsync({
    type: 'blob',
    mimeType: 'application/zip',
    compression: 'DEFLATE',
    compressionOptions: { level: 9 },
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'gitframe-profile.zip';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}

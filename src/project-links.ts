import { version } from '../package.json';

const repository = import.meta.env.VITE_SCHEMA_REPOSITORY?.trim() ?? 'alumiteam/schema-launcher';
const releasesTag = `v${version}`;
export const githubRepositoryUrl = /^[A-Za-z0-9][A-Za-z0-9-]*\/[A-Za-z0-9_][A-Za-z0-9_.-]*$/.test(repository)
  ? `https://github.com/${repository}`
  : '';

export const PORTABLE_ZIP_ASSET = `Schema-Launcher-${releasesTag}-windows-x64.zip`;

export function getPortableZipDownloadUrl(
  repoUrl: string = githubRepositoryUrl
): string {
  const clean = repoUrl.trim().replace(/\/+$/, '');
  return clean ? `${clean}/releases/download/${releasesTag}/${PORTABLE_ZIP_ASSET}` : '';
}

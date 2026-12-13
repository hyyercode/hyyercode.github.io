/** Public project destinations, resolved at build time only. */
export const studio = {
  name: 'HyyerCode Labs',
  description: 'An independent engineering studio building tools to uncover hidden failures in distributed systems. Explore EdgeDrift and the six-node research testbed.',
  github: 'https://github.com/hyyercode',
} as const;

export function projectURL(value?: string): string {
  const url = value?.trim() || 'https://edgedrift.github.io/';
  if (/^\.{1,2}\/[-\w./]+$/.test(url)) return url;
  const { protocol, hostname, username, password, href } = new URL(url);
  const local = protocol === 'http:' && ['localhost', '127.0.0.1'].includes(hostname);
  if ((!local && protocol !== 'https:') || username || password) {
    throw new Error('PUBLIC_EDGEDRIFT_URL must be an HTTPS URL or local preview path.');
  }
  return href;
}

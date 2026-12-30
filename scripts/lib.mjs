export const CATEGORIES = ['betting', 'casino', 'poker', 'bingo', 'lottery'];
const DOMAIN = /^(?=.{4,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{0,61}[a-z0-9]$/;
const RESOURCE_TYPES = ['main_frame', 'sub_frame', 'script', 'image', 'xmlhttprequest', 'websocket', 'media', 'other'];

/** Returns a list of problems. An empty list means the blocklist is valid. */
export function validate(entries) {
  const errors = [];
  const domains = entries.map((e) => e.domain);
  entries.forEach(({ domain, category, source, checked }, i) => {
    if (!DOMAIN.test(domain ?? '')) errors.push(`${domain}: not a plain lowercase domain`);
    if (domain?.startsWith('www.')) errors.push(`${domain}: remove "www."`);
    if (!CATEGORIES.includes(category)) errors.push(`${domain}: unknown category "${category}"`);
    if (!/^https:\/\/\S+$/.test(source ?? '')) errors.push(`${domain}: needs an https source`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(checked ?? '')) errors.push(`${domain}: needs a checked date (YYYY-MM-DD)`);
    if (domains.indexOf(domain) !== i) errors.push(`${domain}: duplicate`);
    if (domains.some((d) => domain?.endsWith(`.${d}`))) errors.push(`${domain}: parent domain already listed`);
  });
  if (domains.join() !== [...domains].sort().join()) errors.push('entries must be sorted by domain');
  return errors;
}

/** Builds every generated file from the blocklist: { path: contents }. */
export function render(entries) {
  const domains = entries.map((e) => e.domain);
  const note = 'Generated from data/domains.json. Do not edit by hand.';
  const rules = [{
    id: 1,
    priority: 1,
    action: { type: 'block' },
    // requestDomains also matches every subdomain.
    condition: { requestDomains: domains, resourceTypes: RESOURCE_TYPES },
  }];
  return {
    'extension/rules.json': JSON.stringify(rules, null, 2) + '\n',
    'dist/domains.txt': domains.join('\n') + '\n',
    'dist/adblock.txt': [`! ${note}`, ...domains.map((d) => `||${d}^`)].join('\n') + '\n',
    'dist/hosts.txt': [`# ${note}`, '# Hosts files cannot match other subdomains.',
      ...domains.flatMap((d) => [`0.0.0.0 ${d}`, `0.0.0.0 www.${d}`])].join('\n') + '\n',
  };
}

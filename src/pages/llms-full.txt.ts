const pages = import.meta.glob('../content/docs/**/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export const GET = () => {
  const chapters = Object.entries(pages).sort(([a], [b]) => a.localeCompare(b, 'en')).map(([path, source]) => {
    const [, metadata = '', body = source] = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(source) ?? [];
    const title = /^title:\s*(.+)$/m.exec(metadata)?.[1] ?? 'ChatAdditions';
    const slug = path.replace('../content/docs/', '').replace(/\.md$/, '').replace(/(^|\/)index$/, '$1');
    const url = 'https://chatadditions.github.io/' + (slug && !slug.endsWith('/') ? slug + '/' : slug);
    return '# ' + title + '\n\nSource: ' + url + '\n\n' + body.trim();
  });
  return new Response(chapters.join('\n\n---\n\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

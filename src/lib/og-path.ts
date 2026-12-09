export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

export function ogImagePath(entryId: string) {
  return '/og/' + (entryId || 'index').split('/').map(encodeURIComponent).join('/') + '.png';
}

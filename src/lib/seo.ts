// Допоміжні функції для SEO-розмітки.

export interface Crumb {
  name: string;
  path: string; // відносна адреса, наприклад /kabluchky/
}

/** Повна адреса сторінки: /kabluchky/ -> https://ringic.com.ua/kabluchky/ */
export function absoluteUrl(path: string, site: URL | undefined): string {
  return new URL(path, site ?? 'https://ringic.com.ua').href;
}

/** Розмітка хлібних крихт (BreadcrumbList) для Google. */
export function breadcrumbLd(crumbs: Crumb[], site: URL | undefined) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path, site),
    })),
  };
}

/** Ціна у форматі «1 349 ₴». */
export function formatPrice(n: number): string {
  return new Intl.NumberFormat('uk-UA').format(n) + ' ₴';
}

/** Відмінювання: 1 модель, 2 моделі, 5 моделей. */
export function plural(n: number, one: string, few: string, many: string): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} ${one}`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} ${few}`;
  return `${n} ${many}`;
}

/** Транслітерація за правилами КМУ (2010) для адрес: «Чорний» -> «chornyi». */
export function colorSlug(text: string): string {
  const map: Record<string, string> = {
    а: 'a', б: 'b', в: 'v', г: 'h', ґ: 'g', д: 'd', е: 'e', є: 'ie', ж: 'zh', з: 'z', и: 'y', і: 'i', ї: 'i', й: 'i',
    к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts',
    ч: 'ch', ш: 'sh', щ: 'shch', ь: '', ю: 'iu', я: 'ia', "'": '', '’': '',
  };
  return text
    .toLowerCase()
    .split('')
    .map((ch) => map[ch] ?? ch)
    .join('')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

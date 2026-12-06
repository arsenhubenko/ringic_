import { getCollection, type CollectionEntry } from 'astro:content';
import { CATEGORIES, type CategoryKey } from '../data/site';

/** Частина адреси категорії без слешів: '/kabluchky/' -> 'kabluchky'. */
export const categorySlug = (key: CategoryKey) => CATEGORIES[key].path.replace(/\//g, '');

/**
 * Адреса товару: /kabluchky/kiltse-spiner-z-lantsiuzhkom/.
 * Товар живе в одній, основній категорії. У «Парних прикрасах» він лише показується
 * і посилається сюди ж, тож дублікатів сторінок немає.
 */
export const productUrl = (p: { id: string; data: { category: CategoryKey } }) => `${CATEGORIES[p.data.category].path}${p.id}/`;

export type Product = CollectionEntry<'products'>;

/** Усі товари, впорядковані за полем order. */
export async function getProducts(): Promise<Product[]> {
  const all = await getCollection('products');
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** Товари категорії. «couples» — це добірка всіх парних прикрас. */
export function inCategory(products: Product[], key: CategoryKey): Product[] {
  if (key === 'couples') return products.filter((p) => p.data.pair);
  return products.filter((p) => p.data.category === key);
}

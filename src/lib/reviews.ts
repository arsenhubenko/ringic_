import { getCollection, type CollectionEntry } from 'astro:content';

export type Review = CollectionEntry<'reviews'>;

/**
 * Відгуки, найновіші спершу.
 * Приклади-чернетки (placeholder: true) показуються лише під час `npm run dev`
 * і ніколи не потрапляють у зібраний сайт.
 */
export async function getReviews(): Promise<Review[]> {
  const all = await getCollection('reviews');
  // Помилка збірки, якщо відгук посилається на товар, якого немає.
  const productIds = new Set((await getCollection('products')).map((p) => p.id));
  for (const r of all) {
    const missing = r.data.product.filter((id) => !productIds.has(id));
    if (missing.length) throw new Error(`Відгук ${r.id}: немає товару ${missing.join(', ')}`);
  }
  return all
    .filter((r) => import.meta.env.DEV || !r.data.placeholder)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Відгуки про конкретний товар (відгук про кілька товарів входить у кожен). */
export const reviewsFor = (reviews: Review[], productId: string) => reviews.filter((r) => r.data.product.includes(productId));

/** Розмітка відгуків для Google. Чернетки сюди не потрапляють ніколи. */
export function reviewsLd(reviews: Review[]) {
  const real = reviews.filter((r) => !r.data.placeholder);
  if (!real.length) return {};
  const rated = real.filter((r) => r.data.rating !== undefined);
  const out: Record<string, unknown> = {
    review: real.map((r) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.data.author },
      datePublished: r.data.date.toISOString().slice(0, 10),
      reviewBody: r.body?.trim(),
      ...(r.data.rating !== undefined
        ? { reviewRating: { '@type': 'Rating', ratingValue: r.data.rating, bestRating: 5, worstRating: 1 } }
        : {}),
    })),
  };
  // Середню оцінку показуємо лише з оцінок, які поставили самі покупці.
  if (rated.length) {
    const avg = rated.reduce((s, r) => s + (r.data.rating ?? 0), 0) / rated.length;
    out.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: Math.round(avg * 10) / 10,
      ratingCount: rated.length,
      reviewCount: real.length,
      bestRating: 5,
      worstRating: 1,
    };
  }
  return out;
}

export const reviewDate = (d: Date) => d.toLocaleDateString('uk-UA', { month: 'long', year: 'numeric' });

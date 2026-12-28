import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Товари: один файл .md = один товар.
// Назва файлу = адреса сторінки: kulon-smailyk.md -> /kulony/kulon-smailyk/ (категорія + назва файлу)
const products = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/products' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      // Заголовок вкладки й сніпета в Google. Якщо не вказано, береться name + категорія.
      seoTitle: z.string().optional(),
      // Опис для сніпета в Google, 120–160 символів.
      description: z.string().max(170),
      category: z.enum(['rings', 'bracelets', 'pendants']),
      pair: z.boolean().default(false),
      price: z.number().int().positive(),
      // Повний склад: показується в характеристиках і в розмітці.
      material: z.string(),
      // Коротка група матеріалу для фільтра в каталозі.
      filterMaterial: z.enum(['Нержавіюча сталь', 'Титанова сталь', 'Карбід вольфраму', 'Натуральний камінь', 'Шнур і намистини', 'Сплав']),
      // Артикул-база: R — каблучки, B — браслети, P — кулони + номер з 2 знаків (R04).
      // Номер закріплений за товаром назавжди; номери видалених товарів не перевикористовуються.
      sku: z.string().regex(/^[RBP]\d{2}$/),
      // Розміри кілець 8–11. Для браслетів і кулонів не вказуються.
      sizes: z.array(z.number().int()).optional(),
      // Текстова примітка про розмір: «регульований», «на резинці».
      sizeNote: z.string().optional(),
      // Кольори для фільтра в каталозі.
      filterColors: z.array(z.enum(['Чорний', 'Золотистий', 'Сріблястий', 'Синій', 'Білий'])),
      // Варіанти: кожен колір зі своїм фото. Перший показується за замовчуванням.
      variants: z
        .array(
          z.object({
            color: z.string(),
            // Артикул варіанта: база + коди кольорів (R04-BKBL).
            sku: z.string().regex(/^[RBP]\d{2}-(?:BK|GD|SL|BL|WH|GR)+$/),
            swatch: z.string(), // колір кружечка, наприклад #c9a35c
            image: image(),
            alt: z.string(),
          }),
        )
        .min(1),
      // Додаткові фото, що не прив'язані до кольору.
      gallery: z.array(z.object({ image: image(), alt: z.string() })).default([]),
      specs: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      // Кому підходить: для сторінок «Чоловічі прикраси» і «Подарунки».
      audience: z.array(z.enum(['Чоловікам', 'Жінкам'])).default(['Чоловікам', 'Жінкам']),
      // Партнерське посилання. Поки його немає, кнопка на сторінці товару — «Запитати, де купити» (Instagram).
      partner: z
        .object({
          url: z.string().url(), // посилання з кабінету партнерської програми
          shop: z.string(), // назва магазину, як її показувати
          price: z.number().positive(), // ціна в магазині на дату перевірки, грн
          checked: z.coerce.date(), // коли перевірено ціну й наявність
          similar: z.boolean().default(false), // true — у магазині схожа, а не та сама модель
        })
        .optional(),
      featured: z.boolean().default(false),
      // Порядок у каталозі: менше число = вище.
      order: z.number().default(100),
    })
    .refine((d) => d.variants.every((v) => v.sku.startsWith(`${d.sku}-`)), {
      message: 'Артикул кожного варіанта має починатися з артикула товару: R04 -> R04-BKBL',
      path: ['variants'],
    }),
});

// Статті блогу: один файл .md = одна стаття.
const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string().max(170),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tag: z.string(),
    // Адреси товарів, які варто показати під статтею.
    relatedProducts: z.array(z.string()).default([]),
    // Обкладинка (необов'язково): файл у src/content/blog/images/, 16:9, від 1600 px.
    // Показується у статті, у прев'ю для соцмереж і в розмітці Article.
    cover: image().optional(),
    coverAlt: z.string().optional(),
  }).refine((d) => !d.cover || d.coverAlt, { message: 'Для cover потрібен coverAlt', path: ['coverAlt'] }),
});

// Відгуки: один файл .md = один відгук. Текст відгуку — під рисками, дослівно.
const reviews = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/reviews' }),
  schema: z.object({
    author: z.string(), // ім'я або підпис, як дозволив покупець
    city: z.string().optional(),
    date: z.coerce.date(), // коли покупець написав відгук
    // Адреса товару (назва файлу без .md) або кілька: product: ["a", "b"].
    // Без неї відгук — про магазин загалом. У коді завжди масив (порожній, якщо товару немає).
    product: z
      .union([z.string(), z.array(z.string()).min(1)])
      .optional()
      .transform((v) => (v === undefined ? [] : Array.isArray(v) ? v : [v])),
    // Оцінка 1–5 — ЛИШЕ якщо її поставив сам покупець. Інакше рядок не пишемо.
    rating: z.number().int().min(1).max(5).optional(),
    source: z.string().default('Instagram'),
    // true = приклад-чернетка: видно лише в `npm run dev`, на справжній сайт не потрапляє.
    placeholder: z.boolean().default(false),
  }),
});

export const collections = { products, blog, reviews };

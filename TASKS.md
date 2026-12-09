# Пакет змін №1 (грудень 2026)

Зробити все одним пакетом, перевірити `npm run build`, потім один коміт і push.
Після виконання — позначити пункти [x].

## 1. [ ] Alt для мініатюр фото товарів
Bing Site Scan: «Alt attribute for images is missing» на 6 товарах з кількома фото.
У `src/pages/[category]/[slug].astro` мініатюри галереї мають `alt=""` → дати їм `ph.alt` (той самий alt, що в головного фото).

## 2. [ ] Скоротити два title (Bing: >70 символів)
- `braslet-lantsiuzhok-pantsyrnyi.md` → `seoTitle: "Браслет-ланцюжок панцирний зі сталі — золотистий, чорний | ringic"`
- `kulon-keltskyi-vuzol.md` → `seoTitle: "Кулон «Кельтський вузол» зі сталі — сріблястий і чорний | ringic"`

## 3. [ ] Фільтр матеріалів
Зараз фільтр бере повне поле `material` (довгі описи складу). Зробити:
- нове поле в схемі товару `filterMaterial` — enum: `Нержавіюча сталь`, `Титанова сталь`, `Карбід вольфраму`, `Натуральний камінь`, `Шнур і намистини`, `Сплав`;
- `material` лишається як є (характеристики на сторінці + JSON-LD);
- фільтр і `data-material` у картці беруть `filterMaterial`;
- блок фільтра не показувати, якщо в категорії лише одне значення (вже є умова `materials.length > 1` — перевірити).

| Товар | filterMaterial |
|---|---|
| тонке гладке кільце | Титанова сталь |
| чорне кільце із синьою смугою | Карбід вольфраму |
| решта каблучок | Нержавіюча сталь |
| braslet-lantsiuzhok-pantsyrnyi | Нержавіюча сталь |
| parni-braslety-sontse-i-misiats | Нержавіюча сталь |
| parni-braslety-z-koronamy | Натуральний камінь |
| parni-braslety-in-yan | Шнур і намистини |
| kulon-keltskyi-vuzol, kulon-smailyk, parni-kulony-in-yan | Нержавіюча сталь |
| mahnitni-kulony-sertse-dlia-dvokh | Сплав |

## 4. [ ] Чекбокси фільтрів однакового розміру
При довгій назві чекбокс стискається. У `global.css` для `.check input` додати `flex-shrink: 0` (і фіксовані width/height).

## 5. [ ] Формат статей блогу (GEO)
У `src/pages/blog/[slug].astro` і наявних статтях:
- видима дата публікації та «Оновлено» (з `updatedDate`) на початку статті;
- автоматичний зміст з якірними посиланнями на H2 (для статей з 3+ H2);
- переглянути 2 наявні статті: H2 у формі питань, відповідь у першому реченні розділу, таблиця де доречно, посилання на першоджерела;
- JSON-LD Article вже має `datePublished`/`dateModified`; автор лишається Organization.

## 6. [ ] Microsoft Clarity (опційно)
Як GA4: змінна оточення `PUBLIC_CLARITY_ID`, скрипт у `Base.astro` лише якщо змінна задана. Додати в `.env.example`.
(ID потім задати в Cloudflare Pages → Settings → Environment variables.)

## 7. [ ] Розмітка Product: виправлення з Rich Results Test
- `category` → таксономія Google (англійською):
  - rings → `Apparel & Accessories > Jewelry > Rings`
  - bracelets → `Apparel & Accessories > Jewelry > Bracelets`
  - pendants → `Apparel & Accessories > Jewelry > Necklaces`
  (Зберігати мапу в `site.ts` поруч із CATEGORIES. На сайті назви категорій не змінюються.)
- У кожен `Offer` додати `hasMerchantReturnPolicy` (повний об'єкт з `returnPolicyLd()` з `policies.ts`) і `shippingDetails` (`OfferShippingDetails`):
  - `shippingDestination`: UA;
  - `shippingRate`: 90 UAH (усі товари < 800 грн; ціна береться з нового поля `SHIPPING.baseRate = 90` у `policies.ts`);
  - `deliveryTime`: `handlingTime` 0–1 день (`SHIPPING.handlingDays`), `transitTime` 1–3 дні (`SHIPPING.transitDays`), unitCode DAY.
  - Якщо колись ціна товару ≥ `SHIPPING.freeFrom` → `shippingRate` 0.
- Сторінка `/oplata-i-dostavka/`: рядок «до 800 грн — за тарифами Нової пошти (посилка до 2 кг по Україні — від 90 грн)» і текст «Відправляємо протягом 1 робочого дня після підтвердження замовлення». Те саме коротко у FAQ про доставку. Цифри брати з `SHIPPING`, не писати вручну.
- `review` / `aggregateRating` — нічого не вигадувати; з'являться із справжніми відгуками.

## 8. [ ] Артикули (SKU)
Формат: `{категорія}{номер 2 знаки}-{колір}`. Категорія: R каблучки, B браслети, P кулони.
Кольори: BK чорний, GD золотистий, SL сріблястий, BL синій, WH білий, GR графітовий; два кольори — коди разом.
Номер закріплюється за товаром назавжди, номери видалених товарів не перевикористовуються.

- У схемі товару: поле `sku` (база, напр. `R04`) у товарі та `sku` у кожному варіанті (напр. `R04-BKBL`).
- JSON-LD: `ProductGroup.productGroupID` = база; `hasVariant[].sku` = артикул варіанта; для одноколірного Product `sku` = артикул варіанта.
- На сторінці товару в характеристиках рядок «Артикул», який змінюється при виборі кольору.
- Підказка після «Додати в кошик»: додати «вкажіть артикул … у повідомленні».

| Товар | Артикули |
|---|---|
| tonke-hladke-kiltse | R01-BK, R01-GD |
| kiltse-spiner-z-lantsiuzhkom | R02-GD, R02-BL |
| kiltse-z-rymskymy-tsyframy | R03-BK, R03-SL |
| chorne-kiltse-iz-synoiu-smuhoiu | R04-BKBL |
| kiltse-z-cherepom | R05-BK |
| kiltse-z-keltskym-ornamentom | R06-BKGD |
| kiltse-z-drakonom | R07-BKGD |
| parni-braslety-in-yan | B01-BKWH |
| parni-braslety-z-koronamy | B02-WHBK |
| parni-braslety-sontse-i-misiats | B03-SL |
| braslet-lantsiuzhok-pantsyrnyi | B04-GD, B04-BK |
| mahnitni-kulony-sertse-dlia-dvokh | P01-SLGR |
| parni-kulony-in-yan | P02-GD |
| kulon-smailyk | P03-SL |
| kulon-keltskyi-vuzol | P04-SL, P04-BK |

Описати систему артикулів у README (розділ «Як додати товар»).

## Після push
- Rich Results Test на 2–3 товарах (одноколірний і з варіантами) — мають зникнути попередження про category, shippingDetails, hasMerchantReturnPolicy.
- Bing Webmaster → Site Scan повторно.

---

# 9. [ ] Відгуки (справжні, з Instagram)

Підготовка схеми:
- у колекції `reviews` поле `product` → може бути рядком або масивом slug-ів (`product: ["a", "b"]`); у коді `src/lib/reviews.ts` і на сторінках нормалізувати до масиву;
- відгук із кількома товарами показується на сторінці кожного з них і входить у рейтинг кожного; на `/vidguky/` і на головній — один раз;
- поле `city` не заповнюємо (немає даних).

Створити 12 файлів у `src/content/reviews/` (усі `source: "Instagram"`, без `placeholder`).
Імена файлів: `{yyyy-mm-dd}-{sku-бази в нижньому регістрі}.md`, напр. `2022-02-05-r04.md`.
Тексти — **дослівно**, як нижче (уже виправлено лише описку «замолення»). Оцінки справжні, від клієнтів.

| Дата | author | product (slug) | rating | Текст |
|---|---|---|---|---|
| 2022-02-05 | Клієнт | chorne-kiltse-iz-synoiu-smuhoiu | 4 | Доброго дня, все чудово підходить. Дякую вам! |
| 2022-02-05 | Клієнт | tonke-hladke-kiltse | 5 | Добрий вечір, кільце я забрав, все добре, підійшло! З гарної сталі, приємне на дотик, на руці не відчувається! |
| 2022-02-12 | Клієнт | parni-braslety-z-koronamy | 5 | Браслети підійшли дуже дякую вам. Ідеально і стильно виглядають на руці |
| 2022-02-15 | Клієнтка | kiltse-z-keltskym-ornamentom | 5 | Спасіба за кільце я його вже забрала воно мені дуже понравилось |
| 2022-06-10 | Клієнт | kiltse-z-cherepom | 5 | Велике дякую. Отримав |
| 2022-07-01 | Клієнт | braslet-lantsiuzhok-pantsyrnyi | 5 | Посилку отримав. Браслет реально дуже кльовий! |
| 2022-07-29 | Клієнт | kulon-smailyk | 5 | Доброго ранку, так все чудово, дуже сподобалось! |
| 2022-08-09 | Клієнт | kulon-keltskyi-vuzol | 5 | Доброго ранку, забрав замовлення, дуже сподобався кулон, по першому погляду думав буде маленький, але сидить чудово! |
| 2022-11-05 | Клієнт | kiltse-z-rymskymy-tsyframy | 5 | Дякую забрав все сподобалося |
| 2022-11-05 | Клієнт | kiltse-spiner-z-lantsiuzhkom | 4 | Доброго дня. Уже отримали. Дякуємо. |
| 2023-03-07 | Клієнт | chorne-kiltse-iz-synoiu-smuhoiu | 5 | Велике дякую, кільце просто неймовірне, в плані якості і по розміру якраз підійшло |
| 2023-03-07 | Клієнт | parni-braslety-in-yan, kiltse-z-drakonom | 5 | доброго дня, кільце і браслет сподобались) по якості все чудово, дякую! |

Після додавання:
- видалити `pryklad-spiner.md`, `pryklad-sertse.md`, `pryklad-bez-tovaru.md`;
- `/vidguky/` тепер має індексуватися (noindex знімається автоматично, бо є відгуки) — перевірити;
- перевірити JSON-LD: `review` + `aggregateRating` лише на товарах з відгуками; `author` — `{"@type":"Person","name":"Клієнт"}`;
- Rich Results Test на `/kabluchky/chorne-kiltse-iz-synoiu-smuhoiu/` (2 відгуки, рейтинг 4,5).

Нові відгуки надалі — так само: файл у `src/content/reviews/`, оцінка лише та, яку поставив клієнт.

# 10. [x] Прибрати фразу на сторінці відгуків
`src/pages/vidguky.astro`: у вступі залишити лише «Що писали покупці в Instagram.» — речення «Публікуємо дослівно і лише з дозволу авторів.» видалити.

# 11. [x] Нові фото товарів (коли папка `photos/` з'явиться в корені проєкту)
Фото названі за артикулом: `R04-BKBL-1.jpg`, `R04-BKBL-2.jpg`, … (`-1` — головне фото цього кольору). Файли з кодом без кольору (напр. `B04-3.jpg`) — спільні для всіх кольорів товару.
Для кожного товару:
- перенести фото в `src/content/products/images/`, перейменувавши описово латиницею (транслітерація КМУ): `chorne-kiltse-synia-smuha-1.jpg`;
- `variants[].image` = фото `-1` відповідного кольору; решта фото кольору й спільні → `gallery` (порядок за номером);
- для кожного фото подивитися на зображення і написати точний alt українською: що за прикраса, колір, матеріал, ракурс/контекст (на руці, у коробочці, крупний план). Без переспаму ключами, alt різні для різних фото;
- старі фото (кропи з Instagram), які більше ніде не використовуються, видалити;
- папку `photos/` після перенесення видалити (і додати `photos/` у `.gitignore`).
Перевірити `npm run build`, переглянути кілька товарів у `npm run dev` (головне фото квадратне, обрізається по центру), закомітити.

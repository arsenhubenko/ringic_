# Пакет змін №1 (грудень 2026)

Зробити все одним пакетом, перевірити `npm run build`, потім один коміт і push.
Після виконання — позначити пункти [x].

## 1. [x] Alt для мініатюр фото товарів
Bing Site Scan: «Alt attribute for images is missing» на 6 товарах з кількома фото.
У `src/pages/[category]/[slug].astro` мініатюри галереї мають `alt=""` → дати їм `ph.alt` (той самий alt, що в головного фото).

## 2. [x] Скоротити два title (Bing: >70 символів)
- `braslet-lantsiuzhok-pantsyrnyi.md` → `seoTitle: "Браслет-ланцюжок панцирний зі сталі — золотистий, чорний | ringic"`
- `kulon-keltskyi-vuzol.md` → `seoTitle: "Кулон «Кельтський вузол» зі сталі — сріблястий і чорний | ringic"`

## 3. [x] Фільтр матеріалів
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

## 4. [x] Чекбокси фільтрів однакового розміру
При довгій назві чекбокс стискається. У `global.css` для `.check input` додати `flex-shrink: 0` (і фіксовані width/height).

## 5. [x] Формат статей блогу (GEO)
У `src/pages/blog/[slug].astro` і наявних статтях:
- видима дата публікації та «Оновлено» (з `updatedDate`) на початку статті;
- автоматичний зміст з якірними посиланнями на H2 (для статей з 3+ H2);
- переглянути 2 наявні статті: H2 у формі питань, відповідь у першому реченні розділу, таблиця де доречно, посилання на першоджерела;
- JSON-LD Article вже має `datePublished`/`dateModified`; автор лишається Organization.

## 6. [x] Microsoft Clarity (опційно)
Як GA4: змінна оточення `PUBLIC_CLARITY_ID`, скрипт у `Base.astro` лише якщо змінна задана. Додати в `.env.example`.
(ID потім задати в Cloudflare Pages → Settings → Environment variables.)

## 7. [x] Розмітка Product: виправлення з Rich Results Test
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

## 8. [x] Артикули (SKU)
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

# Відгуки (коли буде таблиця)

Таблиця (xlsx/csv) з колонками: `автор`, `місто`, `дата`, `товар` (артикул або назва), `оцінка` (1–5, порожньо якщо клієнт не ставив), `текст`.
Для кожного рядка створити `src/content/reviews/<transliterated-author>-<yyyy-mm>.md` за зразком `pryklad-*.md` (без `placeholder: true`), `product` = slug товару.
Текст — дослівно, лише виправити явні описки; не дописувати. Після додавання справжніх — видалити три `pryklad-*.md`.

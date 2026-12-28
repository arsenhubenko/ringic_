// Умови доставки й повернення для прикрас, куплених безпосередньо в ringic.
// Зараз замовлень не приймаємо, тому в розмітку для Google ці умови не потрапляють.

export const SHIPPING = {
  freeFrom: 800, // безкоштовна доставка від цієї суми, грн
  baseRate: 90, // до freeFrom: посилка до 2 кг по Україні за тарифами Нової пошти — від цієї суми, грн
  handlingDays: { min: 0, max: 1 }, // робочих днів від підтвердження замовлення до відправлення
  transitDays: { min: 1, max: 3 }, // робочих днів після підтвердження замовлення
};

export const RETURNS = {
  days: 14,
  lawUrl: 'https://zakon.rada.gov.ua/laws/show/1023-12#Text',
};

export const ORG_ID = '#organization';

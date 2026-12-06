// Умови доставки й повернення. Тексти на сторінках і розмітка для Google беруться звідси,
// тож якщо змінюєш умови — змінюй тут, і все оновиться разом.

export const SHIPPING = {
  freeFrom: 800, // безкоштовна доставка від цієї суми, грн
  transitDays: { min: 1, max: 3 }, // робочих днів після підтвердження замовлення
};

export const RETURNS = {
  days: 14,
  lawUrl: 'https://zakon.rada.gov.ua/laws/show/1023-12#Text',
};

export const ORG_ID = '#organization';

/** Розмітка доставки для Google (ShippingService на рівні магазину). */
export function shippingServiceLd() {
  const ua = { '@type': 'DefinedRegion', addressCountry: 'UA' };
  const transitTime = {
    '@type': 'ServicePeriod',
    duration: { '@type': 'QuantitativeValue', minValue: SHIPPING.transitDays.min, maxValue: SHIPPING.transitDays.max, unitCode: 'DAY' },
    businessDays: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'https://schema.org/Monday',
        'https://schema.org/Tuesday',
        'https://schema.org/Wednesday',
        'https://schema.org/Thursday',
        'https://schema.org/Friday',
      ],
    },
  };
  return {
    '@type': 'ShippingService',
    name: 'Нова пошта по Україні',
    description: `Доставка Новою поштою у відділення або кур'єром. Від ${SHIPPING.freeFrom} грн — безкоштовно, до ${SHIPPING.freeFrom} грн — за тарифами перевізника.`,
    fulfillmentType: 'https://schema.org/FulfillmentTypeDelivery',
    shippingConditions: [
      {
        '@type': 'ShippingConditions',
        shippingDestination: ua,
        orderValue: { '@type': 'MonetaryAmount', minValue: SHIPPING.freeFrom, currency: 'UAH' },
        shippingRate: { '@type': 'MonetaryAmount', value: 0, currency: 'UAH' },
        transitTime,
      },
      {
        // До 800 грн доставку оплачує отримувач за тарифами перевізника.
        // Точну суму наперед не знаємо, тому ціну доставки тут не вказуємо.
        '@type': 'ShippingConditions',
        shippingDestination: ua,
        orderValue: { '@type': 'MonetaryAmount', maxValue: SHIPPING.freeFrom - 0.01, currency: 'UAH' },
        transitTime,
      },
    ],
  };
}

/** Розмітка повернення для Google (MerchantReturnPolicy на рівні магазину). */
export function returnPolicyLd(returnsPageUrl: string) {
  return {
    '@type': 'MerchantReturnPolicy',
    applicableCountry: 'UA',
    returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
    merchantReturnDays: RETURNS.days,
    returnMethod: 'https://schema.org/ReturnByMail',
    returnFees: 'https://schema.org/ReturnFeesCustomerResponsibility',
    itemCondition: 'https://schema.org/NewCondition',
    merchantReturnLink: returnsPageUrl,
  };
}

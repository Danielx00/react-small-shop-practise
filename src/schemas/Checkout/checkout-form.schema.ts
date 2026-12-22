import * as yup from 'yup';
import { PAYMENT_METHOD, SHIPPING_METHOD } from '../../types/Checkout/checkout.types';
import { COUNTRIES } from '../../features/checkout/checkout-options';

export const PHONE_MAX_LENGTH = 16;
export const NAME_LENGTH = 20;
export const LAST_NAME_LENGTH = 20;
export const STREET_LENGTH = 50;
export const CITY_LENGTH = 40;
export const POSTAL_CODE_LENGTH = 10;

const PHONE_PATTERN = /^\+?\d{7,15}$/;

/** Keeps digits and a leading "+", e.g. "+48 (123) 456-789" -> "+48123456789". */
export const normalizePhone = (raw: string) => {
  const digits = raw.replace(/\D/g, '');
  return (raw.trim().startsWith('+') ? `+${digits}` : digits).slice(0, PHONE_MAX_LENGTH);
};

const POSTAL_CODE_PATTERNS: Partial<Record<string, RegExp>> = {
  PL: /^\d{2}-\d{3}$/,
  DE: /^\d{5}$/,
  FR: /^\d{5}$/,
  ES: /^\d{5}$/,
  IT: /^\d{5}$/,
};

const GENERIC_POSTAL_CODE_PATTERN = /^(?=.*\d)[A-Za-z0-9][A-Za-z0-9\s-]{2,}$/;

export const checkoutSchema = yup.object({
  email: yup.string().trim().required('Email is required').email('Enter a valid email address'),
  phone: yup
    .string()
    // Validate the same normalized value the input shows. RHF stores the raw typed/pasted
    // value before the input's onChange cleans it up, so don't rely on that value.
    .transform((value: unknown) => (typeof value === 'string' ? normalizePhone(value) : value))
    .matches(PHONE_PATTERN, {
      message: 'Enter a valid phone number (7–15 digits, optional +)',
      excludeEmptyString: true,
    })
    .optional(),
  firstName: yup
    .string()
    .trim()
    .required('First name is required')
    .max(NAME_LENGTH, 'Your first name is too long'),
  lastName: yup
    .string()
    .trim()
    .required('Last name is required')
    .max(LAST_NAME_LENGTH, 'Your last name is too long'),
  street: yup
    .string()
    .trim()
    .required('Street and number are required')
    .max(STREET_LENGTH, 'Street and number are too long'),
  city: yup.string().trim().required('City is required').max(CITY_LENGTH, 'City name is too long'),
  postalCode: yup
    .string()
    .trim()
    .required('Postal code is required')
    .max(POSTAL_CODE_LENGTH, 'Postal code is too long')
    .test('postal-code-format', 'Enter a valid postal code', function (value) {
      const { country } = this.parent as { country?: string };
      const pattern = (country && POSTAL_CODE_PATTERNS[country]) || GENERIC_POSTAL_CODE_PATTERN;
      return !value || pattern.test(value);
    }),
  country: yup
    .string()
    .required('Country is required')
    .oneOf(
      COUNTRIES.map(({ value }) => value),
      'Choose a country'
    ),
  shippingMethod: yup
    .string()
    .required('Choose a shipping method')
    .oneOf(Object.values(SHIPPING_METHOD), 'Choose a shipping method'),
  paymentMethod: yup
    .string()
    .required('Choose a payment method')
    .oneOf(Object.values(PAYMENT_METHOD), 'Choose a payment method'),
});

export type CheckoutFormValues = yup.InferType<typeof checkoutSchema>;

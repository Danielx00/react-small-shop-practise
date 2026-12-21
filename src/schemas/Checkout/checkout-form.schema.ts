import * as yup from 'yup';

export const PHONE_LENGTH = 9;
export const NAME_LENGTH = 20;
export const LAST_NAME_LENGTH = 20;
export const STREET_LENGTH = 50;
export const CITY_LENGTH = 40;
export const POSTAL_CODE_LENGTH = 10;

const POSTAL_CODE_PATTERNS: Record<string, RegExp> = {
  PL: /^\d{2}-\d{3}$/,
  DE: /^\d{5}$/,
  FR: /^\d{5}$/,
};

const GENERIC_POSTAL_CODE_PATTERN = /^(?=.*\d)[A-Za-z0-9][A-Za-z0-9\s-]{2,}$/;

export const checkoutSchema = yup.object({
  email: yup
    .string()
    .required('Email is required')
    .matches(/^\S+@\S+\.\S+$/, 'Enter a valid email address'),
  phone: yup
    .string()
    .matches(new RegExp(`^\\d{${PHONE_LENGTH}}$`), {
      message: `Phone number must be exactly ${PHONE_LENGTH} digits`,
      excludeEmptyString: true,
    })
    .optional(),
  firstName: yup
    .string()
    .required('First name is required')
    .max(NAME_LENGTH, 'Your first name is too long'),
  lastName: yup
    .string()
    .required('Last name is required')
    .max(LAST_NAME_LENGTH, 'Your last name is too long'),
  street: yup
    .string()
    .required('Street and number are required')
    .max(STREET_LENGTH, 'Street and number are too long'),
  city: yup.string().required('City is required').max(CITY_LENGTH, 'City name is too long'),
  postalCode: yup
    .string()
    .required('Postal code is required')
    .max(POSTAL_CODE_LENGTH, 'Postal code is too long')
    .test('postal-code-format', 'Enter a valid postal code', function (value) {
      const pattern = POSTAL_CODE_PATTERNS[this.parent.country] ?? GENERIC_POSTAL_CODE_PATTERN;
      return !value || pattern.test(value);
    }),
  country: yup.string().required('Country is required'),
  shippingMethod: yup.string().required('Choose a shipping method'),
  paymentMethod: yup.string().required('Choose a payment method'),
});

export type CheckoutFormValues = yup.InferType<typeof checkoutSchema>;

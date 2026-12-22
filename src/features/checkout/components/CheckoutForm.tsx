import { useId, type ChangeEvent } from 'react';
import { useForm, useWatch, type SubmitHandler } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Input from '../../../components/common/Input/Input';
import Select from '../../../components/common/Select/Select';
import RadioCard from '../../../components/common/RadioCard/RadioCard';
import Button from '../../../components/common/Button/Button';
import {
  NAME_LENGTH,
  LAST_NAME_LENGTH,
  STREET_LENGTH,
  CITY_LENGTH,
  POSTAL_CODE_LENGTH,
  checkoutSchema,
  normalizePhone,
  type CheckoutFormValues,
} from '../../../schemas/Checkout/checkout-form.schema';
import {
  COUNTRIES,
  DEFAULT_COUNTRY,
  PAYMENT_METHODS,
  SHIPPING_METHODS,
  getShippingPrice,
} from '../checkout-options';
import { formatPrice } from '../../../utils/formatPrice';
import { PAYMENT_METHOD } from '../../../types/Checkout/checkout.types';
import StepCard from './StepCard';
import StepHeading from './StepHeading';
import OrderSummary from './OrderSummary';

type Props = {
  onSubmit: SubmitHandler<CheckoutFormValues>;
};

const errorClasses = 'mt-2 text-danger text-xs font-medium';

const CheckoutForm = ({ onSubmit }: Props) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: yupResolver(checkoutSchema),
    defaultValues: { country: DEFAULT_COUNTRY, paymentMethod: PAYMENT_METHOD.CARD },
  });

  const shippingErrorId = useId();
  const paymentErrorId = useId();

  const shippingMethod = useWatch({ control, name: 'shippingMethod' });
  const deliveryCost = getShippingPrice(shippingMethod);

  return (
    <form
      onSubmit={event => void handleSubmit(onSubmit)(event)}
      noValidate
      className="md:grid md:grid-cols-2 gap-10 lg:grid-cols-3"
    >
      <div className="lg:col-span-2">
        <StepCard className="mb-4">
          <StepHeading step={1} title="Contact" className="mb-4" />
          <div className="md:grid md:grid-cols-2 md:gap-4">
            <Input
              label="Email"
              type="email"
              autoComplete="email"
              required
              wrapperClassName="mb-4"
              error={errors.email?.message}
              {...register('email')}
            />
            <Input
              label="Phone (Optional)"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              error={errors.phone?.message}
              {...register('phone', {
                onChange: (e: ChangeEvent<HTMLInputElement>) => {
                  e.target.value = normalizePhone(e.target.value);
                },
              })}
            />
          </div>
        </StepCard>

        <StepCard>
          <StepHeading step={2} title="Shipping address" className="mb-4" />
          <div className="grid grid-cols-2 gap-3 mb-4 md:gap-4">
            <Input
              label="First name"
              autoComplete="given-name"
              required
              maxLength={NAME_LENGTH}
              error={errors.firstName?.message}
              {...register('firstName')}
            />
            <Input
              label="Last name"
              autoComplete="family-name"
              required
              maxLength={LAST_NAME_LENGTH}
              error={errors.lastName?.message}
              {...register('lastName')}
            />
          </div>
          <Input
            label="Street and number"
            autoComplete="address-line1"
            required
            wrapperClassName="mb-4"
            maxLength={STREET_LENGTH}
            error={errors.street?.message}
            {...register('street')}
          />
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            <Input
              label="City"
              autoComplete="address-level2"
              required
              maxLength={CITY_LENGTH}
              error={errors.city?.message}
              {...register('city')}
            />
            <Input
              label="Postal code"
              autoComplete="postal-code"
              required
              maxLength={POSTAL_CODE_LENGTH}
              error={errors.postalCode?.message}
              {...register('postalCode')}
            />
            <Select
              label="Country"
              autoComplete="country"
              required
              items={COUNTRIES}
              wrapperClassName="col-span-2"
              {...register('country')}
            />
          </div>
        </StepCard>

        <StepCard className="mt-4">
          <fieldset
            aria-describedby={errors.shippingMethod ? shippingErrorId : undefined}
            className="min-w-0"
          >
            <legend className="w-full">
              <StepHeading step={3} title="Shipping method" className="mb-4" />
            </legend>
            <div className="flex flex-col gap-3">
              {SHIPPING_METHODS.map(({ value, label, description, price }) => (
                <RadioCard
                  key={value}
                  value={value}
                  label={label}
                  description={description}
                  price={price === 0 ? 'Free' : formatPrice(price)}
                  aria-invalid={errors.shippingMethod ? true : undefined}
                  {...register('shippingMethod')}
                />
              ))}
            </div>
            {errors.shippingMethod && (
              <p id={shippingErrorId} className={errorClasses}>
                {errors.shippingMethod.message}
              </p>
            )}
          </fieldset>
        </StepCard>

        <StepCard className="mt-4">
          <fieldset
            aria-describedby={errors.paymentMethod ? paymentErrorId : undefined}
            className="min-w-0"
          >
            <legend className="w-full">
              <StepHeading step={4} title="Payment" className="mb-4" />
            </legend>
            <div className="flex flex-col gap-3">
              {PAYMENT_METHODS.map(({ value, label, description }) => (
                <RadioCard
                  key={value}
                  value={value}
                  label={label}
                  description={description}
                  {...register('paymentMethod')}
                />
              ))}
            </div>
            {errors.paymentMethod && (
              <p id={paymentErrorId} className={errorClasses}>
                {errors.paymentMethod.message}
              </p>
            )}
          </fieldset>
        </StepCard>
      </div>
      <div className="md:sticky md:top-28 md:self-start">
        <StepCard className="mt-4 md:mt-0">
          <StepHeading title="Order summary" className="mb-4" />
          <OrderSummary deliveryCost={deliveryCost} />
          <Button className="mt-4 w-full" type="submit" disabled={isSubmitting}>
            Place order
          </Button>
        </StepCard>
      </div>
    </form>
  );
};

export default CheckoutForm;

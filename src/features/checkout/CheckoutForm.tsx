import { useForm, useWatch, type SubmitHandler } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Input from '../../components/common/Input/Input';
import StepHeading from './StepHeading';
import {
  PHONE_LENGTH,
  NAME_LENGTH,
  LAST_NAME_LENGTH,
  STREET_LENGTH,
  CITY_LENGTH,
  POSTAL_CODE_LENGTH,
  checkoutSchema,
  type CheckoutFormValues,
} from '../../schemas/Checkout/checkout-form.schema';
import StepCard from './StepCard';
import Select from '../../components/common/Select/Select';
import RadioCard from '../../components/common/RadioCard/RadioCard';
import { COUNTRIES, SHIPPING_METHODS, PAYMENT_METHODS } from '../../utils/constans';
import { formatPrice } from '../../utils/formatPrice';
import Button from '../../components/common/Button/Button';
import CheckoutCartDetails from '../dashboard/components/CheckoutCartDetails';
import { PAYMENT_METHOD } from '../../types/Checkout/checkout.types';
type Props = {
  onSubmit: SubmitHandler<CheckoutFormValues>;
};

const CheckoutForm = ({ onSubmit }: Props) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: yupResolver(checkoutSchema),
    defaultValues: { paymentMethod: PAYMENT_METHOD.CARD },
  });

  const shippingMethod = useWatch({ control, name: 'shippingMethod' });
  const additionalCosts =
    SHIPPING_METHODS.find(method => method.value === shippingMethod)?.price ?? 0;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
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
              inputMode="numeric"
              autoComplete="tel"
              maxLength={PHONE_LENGTH}
              error={errors.phone?.message}
              {...register('phone', {
                onChange: e => {
                  e.target.value = e.target.value.replace(/\D/g, '').slice(0, PHONE_LENGTH);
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
            autoComplete="street-address"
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
              defaultValue="PL"
              wrapperClassName="col-span-2"
              {...register('country')}
            />
          </div>
        </StepCard>

        <StepCard className="mt-4">
          <StepHeading step={3} title="Shipping method" className="mb-4" />
          <div className="flex flex-col gap-3">
            {SHIPPING_METHODS.map(({ value, label, description, price }) => (
              <RadioCard
                key={value}
                value={value}
                label={label}
                description={description}
                price={price === 0 ? 'Free' : `${formatPrice(price)}`}
                {...register('shippingMethod')}
              />
            ))}
          </div>
          {errors.shippingMethod && (
            <p role="alert" className="mt-2 text-danger text-xs font-medium">
              {errors.shippingMethod.message}
            </p>
          )}
        </StepCard>

        <StepCard className="mt-4">
          <StepHeading step={4} title="Payment" className="mb-4" />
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
            <p role="alert" className="mt-2 text-danger text-xs font-medium">
              {errors.paymentMethod.message}
            </p>
          )}
        </StepCard>
      </div>
      <div className="md:sticky md:top-28 md:self-start">
        <StepCard className="mt-4 md:mt-0">
          <StepHeading title="Order summary" className="mb-4" />

          <CheckoutCartDetails isCheckoutPage additionalCosts={additionalCosts} />
          <Button className="mt-4" type="submit">
            Place order
          </Button>
        </StepCard>
      </div>
    </form>
  );
};

export default CheckoutForm;

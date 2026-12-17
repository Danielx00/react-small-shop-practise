import { useForm, type SubmitHandler } from 'react-hook-form';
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

type Props = {
  onSubmit: SubmitHandler<CheckoutFormValues>;
};

const CheckoutForm = ({ onSubmit }: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: yupResolver(checkoutSchema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <StepCard className="mb-4">
        <StepHeading step={1} title="Contact" className="mb-4" />
        <div className='md:grid md:grid-cols-2 md:gap-4'>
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
        </div>
      </StepCard>
    </form>
  );
};

export default CheckoutForm;

import { array, object, string } from 'yup';

export const checkoutSchema = array().of(
  object().shape({
    plan_type: string().oneOf(['free', 'premium']).required('Please select package options')
  })
);

import { object, number, string } from 'yup';

export const loginSchema = (): any => {
  return object().shape({
    phone_number: number().required('Required'),
    confirmation_code: number().required('Required')
  });
};

export const registerSchema = (): any => {
  return object().shape({
    phone_number: number().required('Required'),
    email: string().trim().required('Required'),
    fullname: string().trim().required('Required')
  });
};

export const verificationOTPSchema = (): any => {
  return object().shape({
    phone_number: number().required('Required')
  });
};

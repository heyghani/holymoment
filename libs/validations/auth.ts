import { object, number, string } from 'yup';

export const verificationSchema = (): any => {
  return object().shape({
    phone_number: string().min(10, 'Minimum 10 digit').max(13, 'Maximum 13 digit').required('Required')
  });
};

export const signUpSchema = (): any => {
  return object().shape({
    phone_number: string().min(10, 'Minimum 10 digit').max(13, 'Maximum 13 digit').required('Required'),
    email: string().trim().email('Invalid Format (ex. yourname@gmail.com)').required('Required'),
    fullname: string().trim().required('Required')
  });
};

export const signInSchema = (): any => {
  return object().shape({
    phone_number: string().required('Required'),
    confirmation_code: string().min(6).max(6).required('Required')
  });
};

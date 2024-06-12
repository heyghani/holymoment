import { object, string } from 'yup';

export const verificationSchema = (): any => {
  return object().shape({
    phone_number: string()
      .trim()
      .matches(/^(62|0)8[1-9][0-9]{6,10}$/, 'Invalid Phone Number')
      .required('Required')
  });
};

export const signUpSchema = (): any => {
  return object().shape({
    phone_number: string()
      .trim()
      .matches(/^(62|0)8[1-9][0-9]{6,10}$/, 'Invalid Phone Number')
      .required('Required'),
    email: string()
      .trim()
      .email('Invalid Format (ex. yourname@gmail.com)')
      .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Invalid Format (ex. yourname@gmail.com)')
      .required('Required'),
    fullname: string().trim().required('Required')
  });
};

export const signInSchema = (): any => {
  return object().shape({
    phone_number: string()
      .trim()
      .matches(/^(62|0)8[1-9][0-9]{6,10}$/, 'Invalid Phone Number')
      .required('Required'),
    confirmation_code: string().min(6).max(6).required('Required')
  });
};

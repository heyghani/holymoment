import { object, string } from 'yup';

const phoneRegExp =
  /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

export const verificationSchema = (): any => {
  return object().shape({
    phone_number: string().trim().matches(phoneRegExp, 'Invalid Phone Number').required('Required')
  });
};

export const signUpSchema = (): any => {
  return object().shape({
    country_code: string().trim().max(2),
    phone_number: string().trim().matches(phoneRegExp, 'Invalid Phone Number').required('Required'),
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
    phone_number: string().trim().required('Required'),
    confirmation_code: string().min(6).max(6).required('Required')
  });
};

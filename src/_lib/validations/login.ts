import { object, string, number } from 'yup';

const loginSchema = (): any => {
  return object().shape({
    phone_number: number().required('Required'),
    confirmation_code: number().required('Required')
  });
};

export default loginSchema;

import { object, string, number } from 'yup';

const registerSchema = (): any => {
  return object().shape({
    phone_number: number().required('Required'),
    email: string().trim().required('Required'),
    fullname: string().trim().required('Required')
  });
};

export default registerSchema;

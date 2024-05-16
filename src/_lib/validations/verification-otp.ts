import { object, number } from 'yup';

const verificationOTPSchema = (): any => {
  return object().shape({
    phone_number: number().required('Required')
  });
};

export default verificationOTPSchema;

import { object, string } from 'yup';

export const signInPhotgrapherSchema = (): any => {
  return object().shape({
    username: string().trim().required('Required'),
    password: string().trim().required('Required')
  });
};

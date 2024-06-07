import { mixed, number, object, string } from 'yup';

export const reportContentSchema = (): any => {
  return object().shape({
    type: string().required('Required'),
    photo_id: number().required('Required'),
    description: string().trim().required('Required')
  });
};

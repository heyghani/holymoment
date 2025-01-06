import dayjs from 'dayjs';
import { array, mixed, number, object, string } from 'yup';
require('dayjs/locale/id');

export const signInPhotgrapherSchema = (): any => {
  return object().shape({
    username: string().trim().required('Required'),
    password: string().trim().required('Required')
  });
};

export const singleUploadSchema = (): any => {
  return object().shape({
    photo: mixed()
      .required('Required')
      .test(
        'fileSize',
        'File size is too large',
        (value: any) => !value || (value && value.size <= 5 * 1024 * 1024) // 5MB limit
      )
      .test(
        'fileType',
        'Unsupported File Format',
        (value: any) => !value || (value && ['image/jpeg', 'image/png'].includes(value.type))
      ),
    location: string().trim().required('Location is required'),
    date_taken: string().trim().required('Date taken is required'),
    time_taken: string().trim(),
    price: string().trim().required('Price is required'),
    is_free: string().trim(),
    event_tags: array(string().trim())
  });
};

export const bulkFormSchema = (): any => {
  return object().shape({
    location: string().trim().required('Location is required'),
    date_taken: string().trim().required('Date taken is required'),
    time_taken: string().trim(),
    price: string().trim().required('Price is required'),
    event_tags: array(string().trim())
  });
};

export const withdrawSchema = (): any => {
  return object().shape({
    payout_request: string().trim().required('Payout nominal is required'),
    payout_target: string()
      .trim()
      .test('Selection', 'Bank Destination is required', (value: any) => !value || value !== '0')
      .required('Bank Destination is required'),
    payout_target_value: string().trim().required('Bank Account Number is required')
  });
};

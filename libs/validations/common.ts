import { mixed, object, string } from 'yup';

export const reportBugSchema = (): any => {
  return object().shape({
    type: string().required('Required'),
    screenshot: mixed()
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
    description: string().trim().required('Required')
  });
};

import dayjs from 'dayjs';
require('dayjs/locale/id');

export const convertDate = (date: string, format: string) => {
  const parse = dayjs(date);
  return parse.format(format);
};

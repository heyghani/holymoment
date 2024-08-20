export const formatPrice = (number: number | string, separator: string) => {
  if (parseInt(number.toString()) <= 0) {
    return 0;
  }
  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, separator);
};

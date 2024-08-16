export const convertPhoneNumber = (hp: string, convertTo: '62' | '08' | null = null): string => {
  const phone = hp?.replace(/\D/g, '') || '';
  if (phone.length < 6 || phone.length >= 15) {
    return hp;
  }

  if (!convertTo) {
    if (phone.substring(0, 2) == '62') {
      return phone.substring(2);
    }

    if (phone.substring(0, 2) == '08') {
      return phone.substring(1);
    }
  }

  if (convertTo == '62') {
    if (phone.substring(0, 2) == '62') {
      return phone;
    }

    if (phone.substring(0, 2) == '08') {
      return `62${phone.substring(1)}`;
    }
  }

  if (convertTo == '08') {
    if (phone.substring(0, 2) == '08') {
      return phone;
    }

    if (phone.substring(0, 2) == '62') {
      return `0${phone.substring(2)}`;
    }
  }

  return phone;
};

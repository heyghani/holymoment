const formatMobilePhone = (hp: string, convertTo: '62' | '08'): string => {
  const phone = hp?.replace(/\D/g, '') || '';
  if (phone.length < 6 || phone.length >= 15) {
    return hp;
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

export default {
  formatMobilePhone
};

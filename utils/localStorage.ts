'use client';

const get = (key: string): any => {
  if (typeof window === 'undefined') {
    return;
  }

  let data = localStorage.getItem(key);
  if (!data) {
    return;
  }

  try {
    data = JSON.parse(data);
  } catch (e) {
    return data;
  }
  return data;
};

const set = (key: string, value: object | string): void => {
  if (!key) {
    return;
  }

  const data = typeof value === 'object' ? JSON.stringify(value) : value.toString();

  localStorage.setItem(key, data);
};

const remove = (key: string): void => localStorage.removeItem(key);

const clear = (): void => {
  localStorage.clear();
};

export default {
  get,
  set,
  remove,
  clear
};

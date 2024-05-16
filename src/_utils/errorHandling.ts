import { AxiosError } from 'axios';

class HTTPError extends Error {
  public isSuccess: boolean;
  public status: number;

  constructor({ message, status, isSuccess }: { message: string; status: number; isSuccess: boolean }) {
    super(message);
    this.name = 'HTTPError';
    this.isSuccess = isSuccess;
    this.status = status;
  }
}

const isAxiosError = (error: any): error is AxiosError => {
  return error.isAxiosError;
};

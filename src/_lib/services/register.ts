import HttpClient from '@/_utils/httpClient';
import loggerUtils from '@/_utils/logger';

const axiosClient = HttpClient.initializeHttpClient();

interface IRegister {
  email: string;
  phone_number: string;
  fullname: string;
}

interface IResponseRegister {
  status: number;
  message: string;
}

export const fetchRegister = async (body: IRegister): Promise<IResponseRegister> => {
  try {
    const response = await axiosClient.post(
      '/api/auth/register',
      {
        headers: {
          Accept: 'application/json'
        }
      },
      body
    );

    if (!response) {
      return {} as IResponseRegister;
    }

    return response.data?.data?.map((e: any) => {
      return {
        validTo: e.validTo,
        productId: e.product,
        discountValue: e.discountValue,
        frontendCode: e.frontendCode
      };
    });
  } catch (error) {
    loggerUtils.error(`shared.getPromotionMarketingList, ${error}`);
    return {} as IResponseRegister;
  }
};

export default {
  fetchRegister
};

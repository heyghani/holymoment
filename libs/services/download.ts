'use server';
// import modules
import axios, { isAxiosError } from 'axios';
import fs from 'fs';
import path from 'path';

// import auth
import { getLoginSession } from '@/libs/auth/session';

// import interfaces
import { IResponseHttp } from '@/libs/interfaces/common';

// import utils
import { axiosClient, encryptUtils, loggerUtils } from '@/utils';
import { generateFileName } from '@/utils/generateFileName';

export const getPurchasedPhoto = async (page: number): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.get(`/api/photos/purchased${page > 1 ? `?page=${page}` : ''}`, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${session?.session}`
      }
    });

    const { status, data } = response;

    if (status >= 400 || !response) {
      throw new Error(data?.data?.message || 'Oops! Something went wrong');
    }

    return {
      isSuccess: true,
      status: status,
      message: data.data.message || 'ok',
      data: {
        download: {
          image: data.data,
          page: data.meta.current_page,
          lastPage: data.meta.last_page,
          total: data.meta.total
        }
      }
    } as IResponseHttp;
  } catch (error: any) {
    let status = 500;
    let message = 'Oops! Something went wrong';

    if (isAxiosError(error) && error.response) {
      message = error.response.data?.data?.message || message;
      status = error.response.data?.data?.status || status;
    }

    loggerUtils.error(`cart, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const viewTransaction = async (param: { downloadId: number }): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.get('/api/photo/download/' + param.downloadId, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${session?.session}`
      }
    });

    const { status, data } = response;

    if (status >= 400 || !response) {
      throw new Error(data?.data?.message || 'Oops! Something went wrong');
    }

    return {
      isSuccess: true,
      status: status,
      message: data.data.message || 'ok',
      data: {
        cart: {
          session_id: data.data.session_id,
          is_current_active: data.data.is_current_active,
          is_at_checkout: data.data.is_at_checkout,
          photos: data.data.photos,
          free_photos: data.data.free_photos,
          paid_photos: data.data.paid_photos,
          taxes: data.data.taxes,
          promos: data.data.promos,
          total_price: data.data.total,
          total: data.data.photos.length
        }
      }
    } as IResponseHttp;
  } catch (error) {
    let status = 500;
    let message = 'Oops! Something went wrong';

    if (isAxiosError(error) && error.response) {
      message = error.response.data?.data?.message || message;
      status = error.response.data?.data?.status || status;
    }

    loggerUtils.error(`cart, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const downloadPhoto = async (url: string): Promise<any> => {
  try {
    const session = await getLoginSession();
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${session?.session}`
      }
    });

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const arrayBuffer = await response.arrayBuffer();

    return encryptUtils.arrayBufferToBase64(arrayBuffer);
  } catch (error) {
    let status = 500;
    let message = 'Oops! Something went wrong';

    if (isAxiosError(error) && error.response) {
      message = error.response.data?.data?.message || message;
      status = error.response.data?.data?.status || status;
    }

    loggerUtils.error(`cart, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

// export const downloadPhoto = async (url: string) => {
//   try {
//     // Fetch the image
//     const session = await getLoginSession();
//     const response = await axios.get(url, {
//       headers: {
//         Authorization: `Bearer ${session?.session}` // Add your authorization token here
//         // Add other headers if necessary
//       },
//       responseType: 'arraybuffer' // This is important to handle binary data
//     });

//     console.log(response);

//     // Generate a unique filename
//     const filename = generateFileName();
//     const filePath = path.resolve('./public/downloads', `${filename}.jpg`);

//     // Save the image to the filesystem
//     fs.writeFileSync(filePath, response.data);

//     // Return the path to the client for download
//     return;
//   } catch (error: any) {
//     console.log(error.response);
//     console.error('Error downloading the image:', error);
//   }
// };

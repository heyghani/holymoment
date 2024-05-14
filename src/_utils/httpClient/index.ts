import axios from 'axios';

interface AxiosError {
  response: {
    data: any; // Define the structure of your data property
  };
  // other properties of the error object
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;
const API_AUTH_BASE64 = process.env.NEXT_PUBLIC_API_AUTH_BASE64;

let httpClient: any;

const initializeHttpClient = () => {
  if (httpClient) {
    // console.log('httpClient instance exists', httpClient);
    return httpClient;
  }

  let _httpClient = axios.create({
    baseURL: API_URL,
    headers: { ...(`Basic ${API_AUTH_BASE64}` ? { Authorization: `Basic ${API_AUTH_BASE64}` } : {}) },
    proxy: false
  });

  _httpClient.interceptors.request.use(
    config => {
      // console.log('httpClient request', config);
      return config;
    },
    error => {
      // Do something with request error
      console.error('httpClient request error', error);
      return Promise.reject(error);
    }
  );

  _httpClient.interceptors.response.use(
    response => {
      // Any status code that lie within the range of 2xx cause this function to trigger
      // console.log('httpClient response', response);
      return response;
    },
    error => {
      // Any status codes that falls outside the range of 2xx cause this function to trigger
      console.error('httpClient response error', error);

      if (error.response) {
        // The request was made and the server responded with a status code
        // that falls out of the range of 2xx
        // TODO
      } else if (error.request) {
        // The request was made but no response was received
        // `error.request` is an instance of XMLHttpRequest in the browser
        // and an instance of http.ClientRequest in node.js
        // TODO
      } else {
        // Something happened in setting up request that triggered an Error
        // TODO
      }

      return Promise.reject(error);
    }
  );

  httpClient = _httpClient;

  return _httpClient;
};

export default {
  initializeHttpClient
};

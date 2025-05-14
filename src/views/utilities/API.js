import axios from 'axios';
import { errorMessageToast, successMessageToast } from 'src/utils/helper';

export const REACT_APP_URL = process.env.REACT_APP_URL;

const API = axios.create({ baseURL: REACT_APP_URL });
export const BASE_API = REACT_APP_URL?.split('/').slice(0, 3).join('/');

API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

API.interceptors.response.use(
    (response) => {
      console.log("Response method", response.config.method);
        if (response.config.method === "post" || response.config.method === "patch" || response.config.method === "put" || response.config.method === "delete") {
            successMessageToast(response?.data?.message);
        }
        return response?.data;
    },
    (error) => {
        errorMessageToast(error?.response?.data?.message);
        if (error.response.status === 401) {
            localStorage.clear();
            window.location.href = "/login";
            return;
        }
        if (error.response && error.response.data) {
            return Promise.reject(error.response.data);
        }
        return Promise.reject(error);
    }
);

export default API;

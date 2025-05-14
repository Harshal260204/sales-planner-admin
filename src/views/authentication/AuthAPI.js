import API from '../utilities/API';

export const loginAPI = async (data) => {
  try {
    const response = await API.post('/admin/login', data);
    return response;
  } catch (error) {
    console.log(error);
    return error;
  }
};

export const forgotPasswordAPI = async (data) => {
  try {
    const response = await API.post('/admin/forgot-password', data);
    return response;
  } catch (error) {
    console.log(error);
    return error;
  }
};

export const verifyOtpAPI = async (data) => {
  try {
    const response = await API.post('/admin/verify-admin-otp', data);
    return response;
  } catch (error) {
    console.log(error);
    return error;
  }
};

export const ssoVerificationAPI = async (data) => {
  try {
    const response = await API.post('/admin/sso-verification', data);
    return response;
  } catch (error) {
    console.log(error);
    return error;
  }
};

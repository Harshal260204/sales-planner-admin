import axios from 'axios';

const { default: API, BASE_API } = require('../utilities/API');
export const REACT_APP_URL = process.env.REACT_APP_URL;
export const modifiedUrl = REACT_APP_URL.replace('/api/v1/', '');

export const getAllCountriesAPI = async () => {
  try {
    const response = await axios.get('https://restcountries.com/v3.1/all');
    return response;
  } catch (error) {
    return error;
  }
};

export const getAllCountriesFromDBAPI = async () => {
  try {
    const response = await API.get(`${modifiedUrl}/countries-list`);
    return response?.countries;
  } catch (error) {
    return error;
  }
};

export const getCityByCountryFromDBAPI = async (id) => {
  try {
    const response = await API.get(`${modifiedUrl}/city-list?country_id=${id}`);
    return response?.cities;
  } catch (error) {
    return error;
  }
};

export const getRolesAPI = async () => {
  try {
    const response = await API.get('/admin/getRoles');
    return response;
  } catch (error) {
    return error;
  }
};

export const getDashboardReportsAPI = async ({ company, startDate, endDate }) => {
  try {
    const response = await API.get('/admin/reports', {
      params: {
        company,
        startDate,
        endDate,
      },
    });
    return response;
  } catch (error) {
    return error;
  }
};

export const getDashboardReportsBookingsCreatedAPI = async ({ company, startDate, endDate }) => {
  try {
    const response = await API.get('/admin/reports/booking-created', {
      params: {
        company,
        startDate,
        endDate,
      },
    });
    return response;
  } catch (error) {
    return error;
  }
};

export const getDashboardReportsBookingsCancellationsAPI = async ({
  company,
  startDate,
  endDate,
}) => {
  try {
    const response = await API.get('/admin/reports/booking-cancellation', {
      params: {
        company,
        startDate,
        endDate,
      },
    });
    return response;
  } catch (error) {
    return error;
  }
};

export const getDashboardReportsBookingCreditUtilisedAPI = async ({
  company,
  startDate,
  endDate,
}) => {
  try {
    const response = await API.get('/admin/reports/booking-credit-utilised', {
      params: {
        company,
        startDate,
        endDate,
      },
    });
    return response;
  } catch (error) {
    return error;
  }
};

export const getDashboardReportsBookingsMarginEarnedAPI = async ({
  company,
  startDate,
  endDate,
}) => {
  try {
    const response = await API.get('/admin/reports/booking-margin-earned', {
      params: {
        company,
        startDate,
        endDate,
      },
    });
    return response;
  } catch (error) {
    return error;
  }
};

export const getDashboardReportsBookingsRevenueAPI = async ({ company, startDate, endDate }) => {
  try {
    const response = await API.get('/admin/reports/booking-revenue', {
      params: {
        company,
        startDate,
        endDate,
      },
    });
    return response;
  } catch (error) {
    return error;
  }
};

export const getDashboardReportsBookingsProfitAPI = async ({ company, startDate, endDate }) => {
  try {
    const response = await API.get('/admin/reports/booking-profit', {
      params: {
        company,
        startDate,
        endDate,
      },
    });
    return response;
  } catch (error) {
    return error;
  }
};

export const getDashboardReportsBookingsRefundableAPI = async ({ company, startDate, endDate }) => {
  try {
    const response = await API.get('/admin/reports/booking-refundable', {
      params: {
        company,
        startDate,
        endDate,
      },
    });
    return response;
  } catch (error) {
    return error;
  }
};

export const getDashboardReportsBookingsNonRefundableAPI = async ({
  company,
  startDate,
  endDate,
}) => {
  try {
    const response = await API.get('/admin/reports/booking-non-refundable', {
      params: {
        company,
        startDate,
        endDate,
      },
    });
    return response;
  } catch (error) {
    return error;
  }
};

export const getUsersAPI = async () => {
  try {
    const response = await API.get('/admin/getUsers');
    return response;
  } catch (error) {
    return error;
  }
};

export const deleteUserAPI = async (id) => {
  try {
    const response = await API.delete(`admin/${id}/deleteUser`);
    return response;
  } catch (error) {
    return error;
  }
};

export const createNewUserAPI = async (data) => {
  try {
    const response = await API.post('/admin/createUser', data);
    return response;
  } catch (error) {
    return error;
  }
};

export const updateUserAPI = async (param, data) => {
  try {
    const response = await API.patch(`admin/${param.uuid}/updateUser`, data);
    return response;
  } catch (error) {
    return error;
  }
};

export const getHotelImages = async (id) => {
  try {
    const response = await API.get(`admin/hotel/images?hotel_id=${id}`);
    return response;
  } catch (error) {
    return error;
  }
};

export const addHotelImages = async (id, data) => {
  try {
    const response = await API.post(`admin/hotel/images/${id}`, data);
    return response;
  } catch (error) {
    return error;
  }
};

export const deleteHotelImage = async (id) => {
  try {
    const response = await API.delete(`admin/hotel/images/${id}`);
    return response;
  } catch (error) {
    return error;
  }
};

export const changeBookingStatusAPI = async (id, data) => {
  try {
    const response = await axios.put(`${BASE_API}/booking/admin/change-status/${id}`, data);
    return response?.data;
  } catch (err) {
    return err;
  }
};

export const getAllCompaniesAPI = async () => {
  try {
    const response = await API.get(`admin/companies`);
    return response?.data;
  } catch (error) {
    return error;
  }
};

export const updateCompanyAPI = async (id, data) => {
  try {
    const response = await API.put(`admin/company/${id}`, data);
    return response;
  } catch (error) {
    return error;
  }
};

export const setCompanyMarkupAsync = async (data) => {
  try {
    const response = await API.post(`/admin/company/markup`, data);
    return response;
  } catch (err) {
    return err;
  }
};

export const deleteCompanyAPI = async (id) => {
  try {
    const response = await API.delete(`/admin/company/${id}`);
    return response;
  } catch (err) {
    return err;
  }
};

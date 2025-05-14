import API from 'src/utils/API';

export const fetchCreditListAsync = async (data) => {
  try {
    const response = await API.get(
      `/admin/credit-management?from_date=${data?.from_date}&to_date=${data?.to_date}`,
    );
    return response.data;
  } catch (err) {
    return err?.response;
  }
};

export const downloadCompanyCreditReport = async (data) => {
  try {
    const response = await API.post(`/admin/credit-management-details`, data);
    return response;
  } catch (err) {
    return err;
  }
};

export const updateCreditAsync = async (data) => {
  try {
    const response = await API.patch(`/admin/credit-management/${data.id}`, data);
    return response;
  } catch (err) {
    return err;
  }
};

export const setCompanyMarkupAsync = async (data) => {
  try {
    const response = await API.post(`/admin/set-markup/`, data);
    return response;
  } catch (err) {
    return err;
  }
};

export const getCreditDetailsByIdAPI = async (id) => {
  try {
    const response = await API.get(`/admin/credit-details?id=${id}`);
    return response;
  } catch (err) {
    return err;
  }
};

export const deleteCreditAsync = async (id) => {
  try {
    const response = await API.delete(`/admin/credit-management/${id}`);
    return response.data;
  } catch (err) {
    return err?.response;
  }
};

export const getBookingsAsync = async (data) => {
  try {
    const response = await API.get(
      `/admin/bookings?checkin_date=${data?.checkin_date}&checkout_date=${data?.checkout_date}`,
    );
    return response.data;
  } catch (err) {
    return err?.response;
  }
};

export const updateBookingsAsync = async (data) => {
  try {
    const response = await API.put(`/admin/update-booking`, data);
    return response.data;
  } catch (err) {
    return err?.response;
  }
};
export const fetchAllClientsAsync = async () => {
  try {
    const response = await API.get(`/admin/users-clients`);
    return response.data;
  } catch (err) {
    return err?.response;
  }
};

export const fetchRoomsTypeAsync = async () => {
  try {
    const response = await API.get(`/admin/rooms`);
    return response.data;
  } catch (err) {
    return err?.response;
  }
};

export const fetchHotelListAsync = async (searchQuery) => {
  try {
    const response = await API.get(`/admin/hotel-list`, {
      params: {
        searchQuery,
      },
    });
    return response.data;
  } catch (err) {
    return err?.response;
  }
};

export const updateRoomPriceAsync = async (data) => {
  try {
    const response = await API.post(`/admin/update-room-price`, data);
    return response.data;
  } catch (err) {
    return err?.response;
  }
};


// categories

export const createCategoryApi = async (data) => {
  try {
    const response = await API.post(`/admin/create-category`, data);
    return response.data;
  } catch (err) {
    return err?.response;
  }
};


export const fetchCategoriesApi = async (params) => {
  try {
    const response = await API.get(`/admin/get-categories`,{params});
    return response.data;
  } catch (err) {
    return err?.response;
  }
};

export const updateCategoryApi = async (id,payload) => {
  try {
    const response = await API.put(`/admin/update-category/${id}`, payload);
    return response.data;
  } catch (err) {
    return err?.response;
  }
}
export const deleteCategoryApi = async (id) => {
  try {
    const response = await API.delete(`/admin/delete-category/${id}`);
    return response.data;
  } catch (err) {
    return err?.response;
  }
};
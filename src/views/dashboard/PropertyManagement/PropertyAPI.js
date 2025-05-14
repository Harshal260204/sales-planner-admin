import API from "src/utils/API";

export const createNewPropertyAPI = async (data) => {
    try {
        const response = await API.post('/admin/property', data);
        return response;
    } catch (error) {
        return error;
    }
};

export const updatePropertyAPI = async (id, data) => {
    try {
        const response = await API.patch(`/admin/property/${id}`, data);
        return response;
    } catch (error) {
        return error;
    }
};

export const deletePropertyAPI = async (id) => {
    try {
        const response = await API.delete(`/admin/property/${id}`);
        return response;
    } catch (error) {
        return error;
    }
};

export const getHotelsRoomAPI = async (id) => {
    try {
        const response = await API.get(`/admin/room?hotel=${id}`);
        return response;
    } catch (error) {
        return error;
    }
};

export const createHotelsRoomAPI = async (id, data) => {
    try {
        const response = await API.post(`/admin/room/${id}`, data);
        return response;
    } catch (error) {
        return error;
    }
};

export const updateHotelsRoomAPI = async (id, data) => {
    try {
        const response = await API.patch(`/admin/room/${id}`, data);
        return response;
    } catch (error) {
        return error;
    }
};

export const deleteHotelsRoomAPI = async (id, roomIds) => {
    try {
        const response = await API.delete(`/admin/room/${id}?room_ids=${roomIds}`);
        return response;
    } catch (error) {
        return error;
    }
};


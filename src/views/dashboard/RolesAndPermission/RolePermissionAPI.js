const { default: API } = require('src/utils/API');

export const getRolesAPI = async () => {
  try {
    const response = await API.get('admin/getRoles');
    return response;
  } catch (error) {
    return error;
  }
};

export const deleteRoleAPI = async (id) => {
  try {
    const response = await API.delete(`admin/deleteRole/${id}`);
    return response;
  } catch (error) {
    return error;
  }
};

export const getPermisionsAPI = async () => {
  try {
    const response = await API.get('admin/getPermissions');
    return response;
  } catch (error) {
    return error;
  }
};

export const getRoleHasPermissionAPI = async () => {
  try {
    const response = await API.get('admin/roleshaspermissions');
    return response;
  } catch (error) {
    return error;
  }
};

export const getPermissionById = async (id) => {
  try {
    const response = await API.get(`/admin/getParticularIdPermissions/${id}`);
    return response;
  } catch (error) {
    return error;
  }
};

import { Box, TextField, FormControlLabel, Checkbox, Button } from '@mui/material';
import React, { useState, useEffect } from 'react';
import DashboardCard from 'src/components/shared/DashboardCard';
import PermissionsCard from './PermissionsCard';
import axios from 'axios';


const REACT_APP_URL = process.env.REACT_APP_URL

const fetchRoles = async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get(`${REACT_APP_URL}/api/v1/admin/getRoles`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data.data;
  } catch (error) {
    console.error('Error fetching users:', error);
    return [];
  }
};

const fetchPermissions = async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get(`${REACT_APP_URL}/api/v1/admin/getPermissions`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data.data;
  } catch (error) {
    console.error('Error fetching users:', error);
    return [];
  }
};

const fetchRolesHasPermissions = async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get(`${REACT_APP_URL}/api/v1/admin/roleshaspermissions`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data.data;
  } catch (error) {
    console.error('Error fetching users:', error);
    return [];
  }
};

const CreateRoles = () => {
  const [permissions, setPermissions] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [data, setData] = useState([]);
  const [rolesHasPermissions, setRolesHasPermissions] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    Promise.all([fetchRoles(), fetchPermissions(), fetchRolesHasPermissions()])
      .then(([rolesData, permissionsData, rolesHasPermissions]) => {
        setData(rolesData);
        setPermissions(permissionsData);
        setRolesHasPermissions(rolesHasPermissions);
      })
      .catch((error) => {
        console.error('Error fetching data: ', error);
      });
  }, []);

  return (
    <div>
      <DashboardCard title="Create Roles">
        <PermissionsCard permissions={permissions} />
      </DashboardCard>
    </div>
  );
};

export default CreateRoles;

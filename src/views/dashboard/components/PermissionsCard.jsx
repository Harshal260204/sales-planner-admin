import * as React from 'react';
import { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Checkbox from '@mui/material/Checkbox';
import Button from '@mui/material/Button';
import axios from 'axios';
import toastr from 'toastr';
import { Grid, Input } from '@mui/material';
import { useNavigate, useParams } from 'react-router';

const REACT_APP_URL = process.env.REACT_APP_URL

export default function PermissionsCard({
  title = null,
  permissions = [],
  rolesHasPermissions = [],
}) {
  const [selectedPermissions, setSelectedPermissions] = useState([]);
  const [editableTitle, setEditableTitle] = useState(title?.name ? title.name : '');

  const [componentName, setComponentName] = useState([]);
  const [relatedPermissions, setRealtedPermissions] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const initialSelected = permissions?.map((permission) => ({
      ...permission,
      checked: rolesHasPermissions.some(
        (rolePermission) =>
          rolePermission?.permission_id === permission?.id && rolePermission?.role_id === title?.id,
      ),
    }));
    setSelectedPermissions(initialSelected);
    const uniqueComponentNames = [...new Set(permissions.map((item) => item.component_name))];
    setComponentName(uniqueComponentNames);
    const permissionsByComponent = uniqueComponentNames.map((componentName) => ({
      componentName,
      permissions: permissions.filter((item) => item.component_name === componentName),
    }));
    setRealtedPermissions(permissionsByComponent);
  }, [permissions]);

  const handleCheckboxChange = (permissionId) => {
    setSelectedPermissions((prev) =>
      prev.map((perm) => (perm.id === permissionId ? { ...perm, checked: !perm.checked } : perm)),
    );
  };

  const handleTitleChange = (event) => {
    setEditableTitle(event.target.value);
  };

  const handleSaveTitle = async () => {
    try {
      const token = localStorage.getItem('token');

      const response = await fetch(`${REACT_APP_URL}/api/v1/admin/editroles`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ newTitle: editableTitle, roleId: title ? title.id : '' }),
      });

      if (response.status != 200) {
        toastr.error('Failed to update title');
        throw new Error('Failed to update title');
      } else {
        const { data } = await response.json();
        return data;
      }
    } catch (error) {
      console.error('Error updating title', error);
    }
  };

  const handleSavePermissions = async () => {
    try {
      const token = localStorage.getItem('token');
      const checekd = selectedPermissions
        .filter((permission) => permission.checked === true)
        .map((e) => e.id);
      let url = `${REACT_APP_URL}/api/v1/admin/createRolesandPermissions`;
      await axios.post(
        url,
        { permissions: checekd, editableTitle: editableTitle },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        },
      );
      toastr.success('Permissions updated successfully');
      navigate('/admin/roles-permissions');
    } catch (error) {
      console.error('Error updating permissions', error);
    }
  };

  const params = useParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!!params.roleId) {
          const token = localStorage.getItem('token');
          const response = await axios.get(
            `${REACT_APP_URL}/api/v1/admin/getParticularIdPermissions/${params.roleId}`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            },
          );
          const data = response.data.data;
          setEditableTitle(data.title.name);
          const selected = data.data.map((permission) => ({
            ...permission,
            checked: rolesHasPermissions.some(
              (rolePermission) => rolePermission.permission_id === permission.id,
            ),
          }));
          const uniqueComponentNames = [
            ...new Set(selectedPermissions.map((item) => item.component_name)),
          ];
          setComponentName(uniqueComponentNames);
          const permissionsByComponent = uniqueComponentNames.map((componentName) => ({
            componentName,
            permissions: permissions.filter((item) => item.component_name === componentName),
          }));
          setRealtedPermissions(permissionsByComponent);

          // setRealtedPermissions()
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, [params.roleId]);

  return (
    <Card>
      <CardContent>
        <Input
          type="text"
          value={editableTitle}
          onChange={handleTitleChange}
          style={{
            width: '20%',
            padding: '10px',
            border: '2px solid black',
            borderRadius: '5px',
          }}
        />
        <Grid container style={{ marginTop: '20px' }}>
          {relatedPermissions.map((component) => (
            <Card key={component.componentName} style={{ marginBottom: '20px', padding: '20px' }}>
              <CardContent>
                <Typography variant="h5">{component.componentName}</Typography>
                <Box container spacing={3}>
                  {component.permissions.map((permission) => (
                    <Box item xs={12} sm={6} md={3} key={permission.id}>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Checkbox
                          checked={permission.checked}
                          onChange={() => handleCheckboxChange(permission.id)}
                        />
                        <Typography variant="subtitle1" color="text.secondary" component="div">
                          {permission.permission_name}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          ))}
        </Grid>
      </CardContent>
      <Button
        onClick={handleSavePermissions}
        style={{ border: '2px solid blue', marginBottom: '10px' }}
      >
        Submit
      </Button>
    </Card>
  );
}

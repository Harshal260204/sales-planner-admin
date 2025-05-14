import { Button, Card, CardContent, Checkbox, TextField } from '@mui/material';
import { MaterialReactTable } from 'material-react-table';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import DashboardCard from 'src/components/shared/DashboardCard';
import API from 'src/utils/API';
import toastr from 'toastr';
import { getPermisionsAPI, getPermissionById, getRolesAPI } from '../RolesAndPermission/RolePermissionAPI';
import { getAccessPermissionsAPI } from '../User/UserAPI';

const EditRoles = () => {
  const [editableTitle, setEditableTitle] = useState('');
  const [permissionsData, setPermissionsData] = useState([]);
  const [error, setError] = useState('');
  const { roleId } = useParams();
  const navigate = useNavigate();
  const [canEditAdmin, setCanEditAdmin] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [rolesData, permissionsData, rolesWithPermission] = await Promise.all([
          getRolesAPI(),
          getPermisionsAPI(),
          getPermissionById(roleId),
        ]);

        const selectedRole = rolesData.data.find((role) => role.id === +roleId);
        setEditableTitle(selectedRole ? selectedRole.name : '');
        setCanEditAdmin(selectedRole.name.toLowerCase() !== 'admin');

        const rolePermissionIds = rolesWithPermission.data.data.map(
          (permission) => permission.permission_id
        );

        const updatedPermissions = permissionsData.data.map((permission) => ({
          ...permission,
          checked: rolePermissionIds.includes(permission.id),
        }));

        // Group by component
        const groupedPermissions = updatedPermissions.reduce((acc, curr) => {
          const componentIndex = acc.findIndex(item => item.component_name === curr.component_name);
          if (componentIndex === -1) {
            acc.push({
              component_name: curr.component_name,
              permissions: [{
                id: curr.id,
                permission_name: curr.permission_name,
                checked: curr.checked,
              }],
            });
          } else {
            acc[componentIndex].permissions.push({
              id: curr.id,
              permission_name: curr.permission_name,
              checked: curr.checked,
            });
          }
          return acc;
        }, []);

        setPermissionsData(groupedPermissions);
      } catch (error) {
        handleError('Error fetching data:', error);
      }
    };

    fetchData();
  }, [roleId]);

  const handleCheckboxChange = (componentName, permissionId) => {
    setPermissionsData((prevPermissions) =>
      prevPermissions.map((component) => {
        if (component.component_name === componentName) {
          return {
            ...component,
            permissions: component.permissions.map((permission) =>
              permission.id === permissionId
                ? { ...permission, checked: !permission.checked }
                : permission
            ),
          };
        }
        return component;
      })
    );
  };

  const handleSavePermissions = async () => {
    try {
      const selectedPermissions = permissionsData
        .flatMap(component => component.permissions)
        .filter(permission => permission.checked)
        .map(permission => permission.id);

      const data = { role_id: roleId, permissions: selectedPermissions, newValue: editableTitle };
      await API.post('/admin/editRolesAndPermissions', data);

      toastr.success('Permissions updated successfully');
      await getAccessPermissionsAPI();
      navigate('/admin/roles-permissions');
    } catch (error) {
      handleError('Error updating permissions:', error);
    }
  };

  const handleError = (message, error) => {
    toastr.error(message);
    console.error(message, error);
  };

  const handleTitleChange = (event) => {
    const value = event.target.value?.trim();
    setEditableTitle(value);

    if (value.toLowerCase() === 'admin') {
      setError('Admin role name is reserved.');
    } else if (value === '') {
      setError('Role name cannot be empty.');
    } else {
      setError('');
    }
  };

  const columns = [
    { accessorKey: 'component_name', header: 'Component' },
    {
      accessorKey: 'View', header: 'View', Cell: ({ row }) => (
        <Checkbox
          checked={row.original.permissions.some(p => p.permission_name === 'View' && p.checked)}
          onChange={() => handleCheckboxChange(row.original.component_name, row.original.permissions.find(p => p.permission_name === 'View').id)}
        />
      ),
    },
    {
      accessorKey: 'Create', header: 'Create', Cell: ({ row }) => (
        <Checkbox
          checked={row.original.permissions.some(p => p.permission_name === 'Create' && p.checked)}
          onChange={() => handleCheckboxChange(row.original.component_name, row.original.permissions.find(p => p.permission_name === 'Create').id)}
        />
      ),
    },
    {
      accessorKey: 'Edit', header: 'Edit', Cell: ({ row }) => (
        <Checkbox
          checked={row.original.permissions.some(p => p.permission_name === 'Edit' && p.checked)}
          onChange={() => handleCheckboxChange(row.original.component_name, row.original.permissions.find(p => p.permission_name === 'Edit').id)}
        />
      ),
    },
    {
      accessorKey: 'Delete', header: 'Delete', Cell: ({ row }) => (
        <Checkbox
          checked={row.original.permissions.some(p => p.permission_name === 'Delete' && p.checked)}
          onChange={() => handleCheckboxChange(row.original.component_name, row.original.permissions.find(p => p.permission_name === 'Delete').id)}
        />
      ),
    },
  ];

  return (
    <DashboardCard title="Edit Roles" showBackButton={true} backUrl={() => navigate("/admin/roles-permissions")}>
      <Card>
        <CardContent>
          <TextField
            disabled={!canEditAdmin}
            label="Permission Name"
            value={editableTitle}
            onChange={handleTitleChange}
            error={!!error}
            helperText={error}
            fullWidth
          />
          <MaterialReactTable
            columns={columns}
            data={permissionsData}
          />
        </CardContent>

        <Button
          disabled={(error !== '' || editableTitle === '') && canEditAdmin}
          sx={{ marginLeft: 3, marginBottom: 3 }}
          variant="contained"
          onClick={handleSavePermissions}
        >
          Submit
        </Button>
      </Card>
    </DashboardCard>
  );
};

export default EditRoles;

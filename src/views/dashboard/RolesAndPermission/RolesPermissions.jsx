import { Edit } from '@mui/icons-material';
import { Box, Button, IconButton, Typography } from '@mui/material';
import { MaterialReactTable } from 'material-react-table';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import DashboardCard from 'src/components/shared/DashboardCard';
import { getRolesAPI, } from './RolePermissionAPI';

const RolesPermissions = () => {
  const [roles, setRoles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPreData = async () => {
      try {
        const roles = await getRolesAPI();
        setRoles(roles.data);
      } catch (error) {
        console.error('Error fetching roles:', error);
      }
    };
    fetchPreData();
  }, []);

  const handleEdit = (role) => {
    navigate(`/admin/editpermissions/${role.id}`);
  };


  const columns = useMemo(() => [
    {
      accessorKey: 'id',
      header: 'Id',
      size: 50,
    },
    {
      accessorKey: 'name',
      header: 'Name',
      size: 150,
      Cell: ({ row }) => (
        <Typography sx={{ fontSize: '15px', fontWeight: 500 }}>{row.original.name}</Typography>
      ),
    },
    {
      id: 'actions',
      header: 'Actions',
      size: 100,
      Cell: ({ row }) => (
        <>
          <IconButton onClick={() => handleEdit(row.original)}>
            <Edit />
          </IconButton>
        </>
      ),
    },
  ], []);

  return (
    <DashboardCard title="Roles and Permissions">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Button variant="contained" onClick={() => navigate('/admin/create-roles')}>
          Create Roles
        </Button>
      </Box>
      <MaterialReactTable columns={columns} data={roles || []} />
    </DashboardCard>
  );
};

export default RolesPermissions;

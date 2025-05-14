import { ArrowBack } from '@mui/icons-material';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material';
import { MaterialReactTable } from 'material-react-table';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import PageContainer from 'src/components/container/PageContainer';
import DashboardCard from 'src/components/shared/DashboardCard';
import toastr from 'toastr';
import { createNewUserAPI, deleteUserAPI, getUsersAPI, updateUserAPI } from '../DashboardAPI';
import UserForm from './comp/UserForm';

const User = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [createUpdateSection, setCreateUpdateSection] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  const handleDelete = async () => {
    if (userToDelete) {
      const response = await deleteUserAPI(userToDelete.uuid);
      if (response?.success) {
        toastr.success('User deleted successfully');
        await fetchUsers();
      } else {
        toastr.error('Failed to delete user');
        console.error('Error deleting user:', response.message);
      }
      handleCloseDeleteDialog();
    }
  };

  const handleOpenDeleteDialog = (user) => {
    setUserToDelete(user);
    setOpenDeleteDialog(true);
  };

  const handleCloseDeleteDialog = () => {
    setUserToDelete(null);
    setOpenDeleteDialog(false);
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setCreateUpdateSection(true);
  };

  const handleCreate = () => {
    setSelectedUser(null);
    setCreateUpdateSection(true);
  };

  const closeCreateUpdateUserSection = () => {
    setCreateUpdateSection(false);
    setSelectedUser(null);
  };

  const fetchUsers = async () => {
    const response = await getUsersAPI();
    if (response?.success) {
      setUsers(response.data);
    } else {
      console.error('Error fetching users:', response.message);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const columns = [
    { accessorKey: 'id', header: 'ID' },
    {
      accessorKey: 'userName',
      header: 'Name',
    },
    { accessorKey: 'email', header: 'Email' },
    { accessorKey: 'company_name', header: 'Company' },
    { accessorKey: 'role', header: 'Role' },
    {
      accessorKey: 'status',
      header: 'Status',
      minWidth: 100,
      Cell: ({ row }) => {
        return Number(row.original.status) === 1 ? (
          <span
            style={{
              fontWeight: 600,
              color: '#FFFFFF',
              borderRadius: '6px',
              padding: '5px 10px',
              backgroundColor: 'green',
            }}
          >
            Active
          </span>
        ) : Number(row.original.status) === 2 ? (
          <span
            style={{
              fontWeight: 600,
              color: '#FFFFFF',
              borderRadius: '6px',
              padding: '5px 10px',
              backgroundColor: 'red',
            }}
          >
            Rejected
          </span>
        ) : (
          <span
            style={{
              fontWeight: 600,
              color: '#FFFFFF',
              borderRadius: '6px',
              padding: '5px 10px',
              backgroundColor: 'gray',
            }}
          >
            Pending
          </span>
        );
      },
    },
  ];

  return (
    <PageContainer title="User" description="User">
      {createUpdateSection ? (
        <CreateUpdateUser
          selectedUser={selectedUser}
          fetchUsers={fetchUsers}
          closeCreateUpdateUserSection={closeCreateUpdateUserSection}
        />
      ) : (
        <DashboardCard title="Users">
          <MaterialReactTable columns={columns} data={users} />
          <Dialog
            open={openDeleteDialog}
            onClose={handleCloseDeleteDialog}
            aria-labelledby="delete-dialog-title"
            aria-describedby="delete-dialog-description"
          >
            <DialogTitle id="delete-dialog-title">Confirm Delete</DialogTitle>
            <DialogContent>
              <DialogContentText id="delete-dialog-description">
                Are you sure you want to delete{' '}
                <b>
                  {userToDelete?.first_name} {userToDelete?.last_name}
                </b>
                ?
              </DialogContentText>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCloseDeleteDialog} color="primary">
                Cancel
              </Button>
              <Button onClick={handleDelete} color="error" autoFocus>
                Delete
              </Button>
            </DialogActions>
          </Dialog>
        </DashboardCard>
      )}
    </PageContainer>
  );
};

export default User;

const CreateUpdateUser = ({ selectedUser, fetchUsers, closeCreateUpdateUserSection }) => {
  const navigate = useNavigate();
  const localUser = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null;

  const handleSubmit = async (formData) => {
    const payload = { ...formData, status: selectedUser ? undefined : 1 };
    const response = selectedUser
      ? await updateUserAPI(selectedUser, payload)
      : await createNewUserAPI(payload);

    if (response?.success) {
      toastr.success(response.message);
      if (payload?.role != 'admin' && localUser?.id == selectedUser?.id) {
        localStorage.clear();
        navigate('/auth/login', { replace: true });
        return;
      }
    } else {
      console.error('Error:', response.error);
      toastr.error(response.message);
      return;
    }
    fetchUsers();
    closeCreateUpdateUserSection();
  };

  return (
    <div>
      <div className="flex  items-center mb-4">
        <Button onClick={closeCreateUpdateUserSection}>
          <ArrowBack />
        </Button>
        <h1 className="text-2xl font-bold">{selectedUser ? 'Update User' : 'Create User'}</h1>
      </div>
      <Box>
        <UserForm user={selectedUser} onSubmit={handleSubmit} />
      </Box>
    </div>
  );
};

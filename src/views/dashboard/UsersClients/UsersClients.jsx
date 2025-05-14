import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import DashboardCard from 'src/components/shared/DashboardCard';
import { authSelector } from 'src/redux/authSlice';
import { fetchAllClientsAction } from 'src/redux/middleware';
import PageContainer from 'src/components/container/PageContainer';
import { MaterialReactTable } from 'material-react-table';

const CreditUsageHistory = () => {
  const dispatch = useDispatch();
  const { clientListData } = useSelector(authSelector);

  // Fetch clients from the Redux store
  const fetchClients = () => {
    dispatch(fetchAllClientsAction()).catch((error) => {
      console.error('Failed to fetch clients:', error); // Error handling
    });
  };

  // Define columns for the Material React Table
  const columns = useMemo(
    () => [
      { accessorKey: 'id', header: 'ID', size: 50 },
      { accessorKey: 'agentName', header: 'Agent Name', size: 150 },
      { accessorKey: 'first_name', header: 'First Name', size: 200 },
      { accessorKey: 'last_name', header: 'Last Name', size: 100 },
      { accessorKey: 'contact_number', header: 'Contact Number', size: 100 },
      { accessorKey: 'email', header: 'Email', size: 100 },
    ],
    [],
  );

  // useEffect to fetch clients on component mount
  useEffect(() => {
    fetchClients();
  }, [dispatch]);

  return (
    <PageContainer title="All Guest Lists" description="this is All Guest Lists">
      <DashboardCard title="All Guest Lists">
        <MaterialReactTable columns={columns} data={clientListData} />
      </DashboardCard>
    </PageContainer>
  );
};

export default CreditUsageHistory;

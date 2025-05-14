import { Delete, Edit } from '@mui/icons-material';
import {
  Autocomplete,
  Box,
  Button,
  IconButton,
  Modal,
  TextField
} from '@mui/material';
import { MaterialReactTable } from 'material-react-table';
import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import PageContainer from 'src/components/container/PageContainer';
import DashboardCard from 'src/components/shared/DashboardCard';
import { authSelector } from 'src/redux/authSlice';
import { fetchHotelListAction } from 'src/redux/middleware';
import toastr from 'toastr';
import MyPropertyManagement from '../MyPropertyManagement';
import { deletePropertyAPI } from './PropertyAPI';

const PropertyManagement = () => {
  const dispatch = useDispatch();
  const { allHotelListData } = useSelector(authSelector);
  const [filteredHotelList, setFilteredHotelList] = useState(allHotelListData);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [open, setOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editedProperty, setEditedProperty] = useState(null);
  const [roomModalOpen, setRoomModalOpen] = useState(false);

  const closeRoomModal = () => {
    setRoomModalOpen(false);
    setSelectedHotel(null);
  };

  const [filtersData, setFiltersData] = useState({
    city: [],
    country: [],
    selectedCity: '',
    selectedCountry: '',
  });

  const fetchHotelList = () => {
    dispatch(fetchHotelListAction('my-property'));
  };

  const confirmDelete = async () => {
    console.log('confirmDelete editedProperty : ', editedProperty);
    if (editedProperty) {
      const response = await deletePropertyAPI(editedProperty.id);

      if (response?.success) {
        fetchHotelList();
        setDeleteDialogOpen(false);
        toastr.success('Hotel deleted successfully');
        fetchHotelList();
      } else {
        console.log('Error deleting hotel', response);
        toastr.error('Failed to delete hotel');
      }

      setDeleteDialogOpen(false);
    }
  };

  const cancelDelete = () => {
    setDeleteDialogOpen(false);
    setEditedProperty(null);
  };

  const columns = useMemo(
    () => [
      { accessorKey: 'id', header: 'ID', size: 50 },
      { accessorKey: 'Name', header: 'Hotel Name', size: 200 },
      { accessorKey: 'Address', header: 'Address', size: 300 },
      { accessorKey: 'City', header: 'City', size: 100 },
      { accessorKey: 'Country', header: 'Country', size: 100 },
      { accessorKey: 'CreatedBy', header: 'Created By', size: 100 },
      {
        accessorKey: 'IsAddedByLiberty',
        header: 'Added by Liberty',
        size: 50,
        Cell: ({ cell }) =>
          cell.getValue() ? (
            <span style={{ fontWeight: 700, color: 'green' }}>Yes</span>
          ) : (
            <span style={{ fontWeight: 700, color: 'red' }}>No</span>
          ),
      },
      {
        accessorKey: 'actions',
        header: 'Actions',
        Cell: ({ row }) => {
          console.log('row.original : ', row.original);
          return (
            <>
              <IconButton
                onClick={() => {
                  setEditedProperty(row.original);
                  setOpen(true);
                }}
                title="Edit Property"
              >
                <Edit />
              </IconButton>

              <IconButton
                disabled={!row?.original?.IsAddedByLiberty}
                onClick={() => {
                  setEditedProperty(row.original);
                  setDeleteDialogOpen(true);
                }}
                title="Delete Property"
              >
                <Delete />
              </IconButton>
            </>
          );
        },
      },
    ],
    [],
  );

  useEffect(() => {
    fetchHotelList();
  }, [dispatch]);

  useEffect(() => {
    if (allHotelListData) {
      setFilteredHotelList(allHotelListData);
      const cities = new Set(allHotelListData?.map((item) => item.City));
      const countriesData = new Set(allHotelListData?.map((item) => item.Country));
      setFiltersData({
        city: Array.from(cities),
        country: Array.from(countriesData),
        selectedCity: '',
        selectedCountry: '',
      });
    }
  }, [allHotelListData]);

  useEffect(() => {
    if (filtersData.selectedCity) {
      setFilteredHotelList(
        allHotelListData?.filter((item) => item.City === filtersData.selectedCity),
      );
    } else if (filtersData.selectedCountry) {
      setFilteredHotelList(
        allHotelListData?.filter((item) => item.Country === filtersData.selectedCountry),
      );
    } else {
      setFilteredHotelList(allHotelListData);
    }
  }, [filtersData.selectedCity, filtersData.selectedCountry]);

  return (
    <PageContainer title="My Property" description="this is My Property">
      <DashboardCard title="My Property">
        <div className="flex gap-4 py-4">
          <Autocomplete
            id="free-solo-demo1"
            size="small"
            placeholder="Search Country"
            freeSolo
            options={filtersData?.country || []}
            onChange={(e, value) => {
              setFiltersData({
                ...filtersData,
                selectedCountry: value,
              });
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                sx={{
                  minWidth: 200,
                  color: 'black',
                  p: 0,
                  height: '30px',
                  backgroundColor: 'white',
                  pb: 4.5,
                }}
                placeholder="Type Country name"
                // inputProps={{
                //   autocomplete: 'new-password',
                //   form: {
                //     autocomplete: 'off',
                //   },
                // }}
              />
            )}
          />

          <Autocomplete
            id="free-solo-demo2"
            size="small"
            placeholder="Search City"
            freeSolo
            options={filtersData?.city || []}
            onChange={(e, value) => {
              setFiltersData({
                ...filtersData,
                selectedCity: value,
              });
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                label=""
                placeholder="Type City name"
                sx={{
                  minWidth: 200,
                  color: 'black',
                  p: 0,
                  height: '30px',
                  backgroundColor: 'white',
                  pb: 4.5,
                }}
                // inputProps={{
                //   autocomplete: 'new-password',
                //   form: {
                //     autocomplete: 'off',
                //   },
                // }}
              />
            )}
          />
        </div>

        <MaterialReactTable columns={columns} data={filteredHotelList} />
      </DashboardCard>


      <Modal
        open={deleteDialogOpen}
        onClose={cancelDelete}
        aria-labelledby="delete-property-modal"
        aria-describedby="modal-to-confirm-delete"
      >
        <Box className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 bg-white shadow-lg rounded-lg p-4">
          <h2 id="delete-property-modal" className="text-lg mb-7">
            Are you sure you want to delete <b>{editedProperty?.Name || 'Property'}</b>?
          </h2>
          <div className="flex gap-2 justify-end">
            <Button variant="contained" color="error" onClick={cancelDelete}>
              Cancel
            </Button>
            <Button variant="contained" color="primary" onClick={confirmDelete}>
              Confirm
            </Button>
          </div>
        </Box>
      </Modal>

      {open && editedProperty && (
        <MyPropertyManagement
          mode="edit"
          editedProperty={editedProperty}
          handleClose={() => setOpen(false)}
        />
      )}
    </PageContainer>
  );
};

export default PropertyManagement;

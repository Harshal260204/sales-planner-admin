import { Add, ArrowBack, Close, Edit } from '@mui/icons-material';
import {
  Autocomplete,
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { IconBuildingEstate, IconMapPin } from '@tabler/icons';
import React, { useCallback, useEffect, useState } from 'react';
import API from 'src/utils/API';
import toastr from 'toastr';
import { createNewPropertyAPI, updatePropertyAPI } from '../PropertyManagement/PropertyAPI';
import PropertyForm from '../PropertyManagement/PropertyForm';
import { useNavigate } from 'react-router';
import { debounce } from 'lodash';
import { fetchHotelListAction } from 'src/redux/middleware';
import { useDispatch } from 'react-redux';

const MyPropertyManagement = ({ mode = 'add', editedProperty = null, handleClose }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [allHotelListData, setAllHotelListData] = useState([]);
  const [activeSection, setActiveSection] = useState(mode === 'add' ? 'search' : 'form');
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    if (editedProperty) {
      console.log('editedProperty111 : ', editedProperty);
      setSelectedProperty({
        id: editedProperty?.id || '',
        HotelID: editedProperty?.HotelID || '',
        Name: editedProperty?.Name || '',
        Location: editedProperty?.Location || '',
        Address: editedProperty?.Address || '',
        Stars: editedProperty?.Stars || '',
        StarsID: editedProperty?.StarsID || '',
        Phone: editedProperty?.Phone || '',
        Fax: editedProperty?.Fax || '',
        CountryId: editedProperty.CountryId || '',
        Country: editedProperty.Country || '',
        IsoCode: editedProperty.IsoCode || '',
        City: editedProperty.City || '',
        CityId: editedProperty.CityId || '',
        Longitude: editedProperty?.Longitude || '',
        Latitude: editedProperty?.Latitude || '',
        Description: editedProperty?.Description || '',
        RoomFacilities: editedProperty?.RoomFacilities || [],
        HotelFacilities: editedProperty?.HotelFacilities || [],
      });
    }
  }, [editedProperty]);
  const fetchHotelList = async (query) => {
    const response = await API.get(`/admin/hotel-list`, {
      params: {
        searchQuery: query,
      },
    });
    if (response?.success) {
      setAllHotelListData(response?.data);
    }
  };

  const debouncedFetchHotelList = useCallback(
    debounce((query) => {
      fetchHotelList(query);
    }, 300),
    [],
  );

  const handleInputChange = (event, newInputValue) => {
    setSearchText(newInputValue);
    if (newInputValue?.length >= 3) {
      debouncedFetchHotelList(newInputValue);
    }
  };

  const handleAddEditClick = (data) => {
    setActiveSection('form');
    setSelectedProperty({
      id: data?.id || '',
      HotelID: data?.HotelID || '',
      Name: data?.Name || searchText,
      Location: data?.Location || '',
      Address: data?.Address || '',
      Stars: data?.Stars || '',
      StarsID: data?.StarsID || '',
      Phone: data?.Phone || '',
      Fax: data?.Fax || '',
      CountryId: data.CountryId || '',
      Country: data.Country || '',
      IsoCode: data.IsoCode || '',
      City: data.City || '',
      CityId: data.CityId || '',
      Longitude: data?.Longitude || '',
      Latitude: data?.Latitude || '',
      Description: data?.Description || '',
      RoomFacilities: data?.RoomFacilities || [],
      HotelFacilities: data?.HotelFacilities || [],
    });
  };

  const handleSubmit = async (formData) => {
    const response = selectedProperty?.id
      ? await updatePropertyAPI(selectedProperty?.id, formData)
      : await createNewPropertyAPI(formData);

    if (response?.success) {
      toastr.success(response.message);
      handleClose();
      dispatch(fetchHotelListAction('my-property'));
      navigate('/admin/property-management');
    } else {
      console.error('Error:', response.error);
      toastr.error(response.message);
      return;
    }
    // fetchProperties();
    // closePage();
  };

  const AutoCompleteOption = ({ props, option }) => (
    <Box component="li" sx={{ borderRadius: 2, marginTop: 1 }} {...props}>
      <div className="p-2 transition-all duration-200 w-full">
        <div className="flex flex-col w-full space-y-2">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-[#facc15]/30 rounded-md">
                <IconBuildingEstate size={18} />
              </div>
              <span className="font-medium text-gray-900">{option.Name}</span>
            </div>
            <IconButton size="small" onClick={() => handleAddEditClick(option)}>
              <Edit />
            </IconButton>
          </div>
          <div className="flex items-center gap-2 ml-1">
            <IconMapPin size={14} className="text-gray-400" />
            <span className="text-sm text-gray-500">
              {[option.City, option.Country].filter(Boolean).join(', ')}
            </span>
          </div>
        </div>
      </div>
    </Box>
  );

  const ListboxComponent = React.forwardRef((props, ref) => {
    const { children, ...other } = props;

    return (
      <Box
        component="ul"
        ref={ref}
        {...other}
        sx={{
          '& ul': { padding: 1 },
          '& li': { margin: 0 },
        }}
      >
        {children}
        <Box
          component="li"
          sx={{
            borderTop: '1px solid #E5E7EB',
            p: 1,
            mt: 1,
            position: 'sticky',
            bottom: 0,
            bgcolor: 'background.paper',
            zIndex: 1,
          }}
        >
          <Button
            variant="contained"
            size="small"
            onClick={handleAddEditClick}
            startIcon={<Add />}
            fullWidth
          >
            Create Property
          </Button>
        </Box>
      </Box>
    );
  });

  return (
    <div>
      <Dialog
        scroll={'paper'}
        open={true}
        onClose={handleClose}
        closeAfterTransition
        fullWidth
        maxWidth="xl"
      >
        <DialogTitle sx={{ backgroundColor: '#FACC15', padding: '8px 8px !important' }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Stack direction="row" justifyContent="flex-start" alignItems="center">
              {mode === 'add' && (
                <IconButton
                  disabled={activeSection === 'search'}
                  onClick={() => setActiveSection('search')}
                >
                  <ArrowBack className="primary-text-color" />
                </IconButton>
              )}
              <Typography className="primary-text-color" variant="h6" sx={{ padding: 0 }}>
                {selectedProperty?.id ? 'Edit Property' : 'Add Property'}
              </Typography>
            </Stack>
            <IconButton onClick={handleClose}>
              <Close className="primary-text-color" />
            </IconButton>
          </Stack>
        </DialogTitle>
        <DialogContent dividers sx={{ minHeight: 300 }}>
          {activeSection === 'form' && (
            <PropertyForm property={selectedProperty} onSubmit={handleSubmit} />
          )}
          {activeSection === 'search' && (
            <Grid container>
              <Grid item xs={12}>
                <Autocomplete
                  id="hotel-search"
                  size="small"
                  open={searchText.length > 0 ? true : false}
                  options={allHotelListData || []}
                  getOptionLabel={(option) => {
                    // if (typeof option === 'string') {
                    //   return option;
                    // }
                    return option.Name;
                  }}
                  isOptionEqualToValue={(option, value) => {
                    return option.id === value.id;
                  }}
                  onInputChange={handleInputChange}
                  renderOption={(props, option) => (
                    <AutoCompleteOption props={props} option={option} />
                  )}
                  ListboxComponent={ListboxComponent}
                  slotProps={{
                    paper: {
                      sx: {
                        mt: 1,
                        borderRadius: '12px',
                        border: '1px solid #E5E7EB',
                        boxShadow:
                          '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
                        '& .MuiAutocomplete-listbox': {
                          p: 1,
                        },
                      },
                    },
                  }}
                  renderInput={(params) => (
                    <TextField {...params} placeholder="Search hotel name..." />
                  )}
                  noOptionsText={
                    searchText ? (
                      <div className="p-2">
                        <p className="mb-2">No property found with "{searchText}"</p>
                        <Button
                          variant="contained"
                          size="small"
                          onClick={handleAddEditClick}
                          startIcon={<Add />}
                          fullWidth
                        >
                          Create Property
                        </Button>
                      </div>
                    ) : (
                      'Start typing to search...'
                    )
                  }
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MyPropertyManagement;

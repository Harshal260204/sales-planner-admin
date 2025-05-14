import { BedroomParent, CameraAlt, Delete } from '@mui/icons-material';
import {
  Autocomplete,
  Button,
  Chip,
  CircularProgress,
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import { useFormik } from 'formik';
import { useEffect, useRef, useState } from 'react';
import ReactQuill from 'react-quill';
import toastr from 'toastr';
import * as Yup from 'yup';
import {
  addHotelImages,
  deleteHotelImage,
  getAllCountriesFromDBAPI,
  getCityByCountryFromDBAPI,
  getHotelImages,
  modifiedUrl,
} from '../DashboardAPI';
import RoomsForm from './RoomsForm';

const PropertyForm = ({ property, onSubmit }) => {
  const [isTextFieldDisabled, setisTextFieldDisabled] = useState(false);
  const initialHotelFacilities = [
    'Swimming Pool',
    'Gym',
    'Restaurant',
    'Spa',
    'Conference Room',
    'Wi-Fi',
    'Parking',
    'Room Service',
    'Bar/Lounge',
    'Business Center',
  ];

  const initialRoomFacilities = [
    'Air Conditioning',
    'Mini Bar',
    'TV',
    'Safe',
    'Hair Dryer',
    'Coffee Maker',
    'Iron',
    'Desk',
    'Balcony',
    'Free Wi-Fi',
  ];

  const starRanking = [
    {
      id: 1,
      name: '1 star',
    },
    {
      id: 3,
      name: '2 star',
    },
    {
      id: 5,
      name: '3 star',
    },
    {
      id: 7,
      name: '4 star',
    },
    {
      id: 9,
      name: '5 star',
    },
  ];

  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [roomFormModalOpen, setRoomFormModalOpen] = useState(false);
  const [hotelImages, setHotelImages] = useState([]);
  const [imageLoading, setImageLoading] = useState(false);
  const [cities, setCities] = useState([]);
  const fileInputRef = useRef(null);

  const [HotelFacilities, setHotelFacilities] = useState(initialHotelFacilities);
  const [RoomFacilities, setRoomFacilities] = useState(initialRoomFacilities);

  const fetchData = async () => {
    const countriesData = await getAllCountriesFromDBAPI();
    console.log('fetchData countriesData : ', countriesData);
    setCountries(countriesData);
  };

  const fetchHotelImages = async () => {
    if (property?.id) {
      try {
        const response = await getHotelImages(property?.id);
        if (response.success) {
          setHotelImages(response?.data);
        }
      } catch (error) {
        console.error('Error fetching hotel images:', error);
        toastr.error('Failed to fetch hotel images');
      }
    }
  };

  useEffect(() => {
    setisTextFieldDisabled(property?.id ? true : false);
  }, [property]);

  useEffect(() => {
    fetchData();
  }, []);

  const validationSchema = Yup.object({
    Name: Yup.string().required('Hotel name is required'),
    Address: Yup.string().required('Address is required'),
    Country: Yup.string().required('Country is required'),
    City: Yup.string().required('City is required'),
    Phone: Yup.string().required('Phone is required'),
    Stars: Yup.string().required('Stars is required'),
  });

  const formik = useFormik({
    initialValues: {
      Name: property?.Name || '',
      Address: property?.Address || '',
      Location: property?.Location || '',
      Phone: property?.Phone || '',
      Fax: property?.Fax || '',
      Description: property?.Description || '',
      Longitude: property?.Longitude || '',
      Latitude: property?.Latitude || '',
      Stars: property?.Stars || '',
      StarsID: property?.StarsID || '',
      Country: property?.Country || '',
      CountryId: property?.CountryId || '',
      IsoCode: property?.IsoCode || '',
      City: property?.City || '',
      CityId: property?.CityId || '',
      HotelFacilities: property?.HotelFacilities || [],
      RoomFacilities: property?.RoomFacilities || [],
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      await onSubmit(values);
      setLoading(false);
    },
  });

  const handleOpenRoomModal = () => {
    setRoomFormModalOpen(true);
  };

  const handleCloseRoomModal = () => {
    setRoomFormModalOpen(false);
  };

  const handleDeleteImage = async (imageId) => {
    if (!property?.id || !imageId) return;
    try {
      const response = await deleteHotelImage(imageId);
      if (response.success) {
        toastr.success('Image deleted successfully', '', {
          closeButton: true,
          extendedTimeOut: 0,
        });
        fetchHotelImages();
      } else {
        toastr.error('Failed to delete image');
      }
    } catch (error) {
      console.error('Error deleting image:', error);
      toastr.error('Error deleting image');
    }
  };

  const handleImageUpload = async (event) => {
    const files = event.target.files;
    if (!files || !property?.id) return;

    setImageLoading(true);
    const formData = new FormData();

    Array.from(files).forEach((file) => {
      formData.append('images', file);
    });

    try {
      const response = await addHotelImages(property.id, formData);
      if (response.success) {
        toastr.success('Images uploaded successfully');
        fetchHotelImages();
      } else {
        toastr.error(response?.message || 'Error uploading!');
      }
    } catch (error) {
      console.error('Error uploading images:', error);
      toastr.error('Error uploading images');
    } finally {
      setImageLoading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const fetchCities = async () => {
    const cityData = await getCityByCountryFromDBAPI(formik.values.CountryId);
    setCities(cityData);
  };

  useEffect(() => {
    if (property) {
      fetchHotelImages();
    }
  }, [property]);

  useEffect(() => {
    if (formik.values.CountryId && countries.length > 0) {
      fetchCities();
    }
  }, [formik.values.CountryId, countries]);

  console.log('========>', JSON.stringify(formik.values));
  return (
    <Grid container spacing={4}>
      <Grid item xs={12} sm={isTextFieldDisabled ? 6 : 12}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <TextField
              size="small"
              disabled={isTextFieldDisabled}
              label="Hotel Name"
              name="Name"
              value={formik.values.Name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              fullWidth
              error={formik.touched.Name && Boolean(formik.errors.Name)}
              helperText={formik.touched.Name && formik.errors.Name}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              size="small"
              disabled={isTextFieldDisabled}
              label="Address"
              name="Address"
              value={formik.values.Address}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              fullWidth
              multiline
              minRows={4}
              maxRows={6}
              error={formik.touched.Address && Boolean(formik.errors.Address)}
              helperText={formik.touched.Address && formik.errors.Address}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              size="small"
              disabled={isTextFieldDisabled}
              label="Location"
              name="Location"
              value={formik.values.Location}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              fullWidth
              error={formik.touched.Location && Boolean(formik.errors.Location)}
              helperText={formik.touched.Location && formik.errors.Location}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={formik.touched.Stars && Boolean(formik.errors.Stars)}>
              <InputLabel id="country-select-label">Select Stars</InputLabel>
              <Select
                size="small"
                disabled={isTextFieldDisabled}
                label="Select Stars"
                labelId="category-select-label"
                name="Stars"
                value={formik.values.StarsID || 0}
                onChange={(e) => {
                  const selectedStar = starRanking.find(
                    (item) => Number(item.id) === Number(e.target.value),
                  );
                  formik.setFieldValue('StarsID', selectedStar?.id);
                  formik.setFieldValue('Stars', selectedStar?.name);
                }}
                onBlur={formik.handleBlur}
                error={formik.touched.Stars && Boolean(formik.errors.Stars)}
              >
                <MenuItem value={0}>
                  <em>--Please choose a star--</em>
                </MenuItem>
                {starRanking?.map((item, index) => (
                  <MenuItem key={index} value={item.id}>
                    {item.name}
                  </MenuItem>
                ))}
              </Select>
              {formik.touched.Stars && formik.errors.Stars && (
                <FormHelperText>{formik.errors.Stars}</FormHelperText>
              )}
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              size="small"
              disabled={isTextFieldDisabled}
              label="Phone Number"
              name="Phone"
              value={formik.values.Phone}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              fullWidth
              error={formik.touched.Phone && Boolean(formik.errors.Phone)}
              helperText={formik.touched.Phone && formik.errors.Phone}
              InputProps={{
                inputMode: 'numeric',
              }}
              onInput={(e) => {
                e.target.value = e.target.value.replace(/[^0-9]/g, '');
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              size="small"
              disabled={isTextFieldDisabled}
              label="Fax Number"
              name="Fax"
              value={formik.values.Fax}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              fullWidth
              error={formik.touched.Fax && Boolean(formik.errors.Fax)}
              helperText={formik.touched.Fax && formik.errors.Fax}
              InputProps={{
                inputMode: 'numeric',
              }}
              onInput={(e) => {
                e.target.value = e.target.value.replace(/[^0-9]/g, '');
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl
              fullWidth
              error={formik.touched.HotelFacilities && Boolean(formik.errors.HotelFacilities)}
            >
              <Autocomplete
                size="small"
                disabled={isTextFieldDisabled}
                multiple
                freeSolo
                options={HotelFacilities}
                value={formik.values.HotelFacilities}
                onChange={(event, newValue) => {
                  formik.setFieldValue('HotelFacilities', newValue);
                  // Add new custom options to the facilities list
                  const customOptions = newValue.filter(
                    (option) => !HotelFacilities.includes(option),
                  );
                  if (customOptions.length > 0) {
                    setHotelFacilities([...HotelFacilities, ...customOptions]);
                  }
                }}
                renderTags={(value, getTagProps) =>
                  value.map((option, index) => (
                    <Chip
                      color="primary"
                      variant="filled"
                      label={option}
                      {...getTagProps({ index })}
                    />
                  ))
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Hotel Facilities"
                    placeholder="Type to add new facility"
                    error={formik.touched.HotelFacilities && Boolean(formik.errors.HotelFacilities)}
                    helperText={formik.touched.HotelFacilities && formik.errors.HotelFacilities}
                  />
                )}
              />
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl
              fullWidth
              error={formik.touched.RoomFacilities && Boolean(formik.errors.RoomFacilities)}
            >
              <Autocomplete
                size="small"
                disabled={isTextFieldDisabled}
                multiple
                freeSolo
                options={RoomFacilities}
                value={formik.values.RoomFacilities}
                onChange={(event, newValue) => {
                  formik.setFieldValue('RoomFacilities', newValue);
                  // Add new custom options to the facilities list
                  const customOptions = newValue.filter(
                    (option) => !RoomFacilities.includes(option),
                  );
                  if (customOptions.length > 0) {
                    setRoomFacilities([...RoomFacilities, ...customOptions]);
                  }
                }}
                renderTags={(value, getTagProps) =>
                  value.map((option, index) => (
                    <Chip
                      color="primary"
                      variant="filled"
                      label={option}
                      {...getTagProps({ index })}
                    />
                  ))
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Room Facilities"
                    placeholder="Type to add new facility"
                    error={formik.touched.RoomFacilities && Boolean(formik.errors.RoomFacilities)}
                    helperText={formik.touched.RoomFacilities && formik.errors.RoomFacilities}
                  />
                )}
              />
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={formik.touched.Country && Boolean(formik.errors.Country)}>
              <InputLabel id="country-select-label">Select a country</InputLabel>
              <Select
                size="small"
                disabled={isTextFieldDisabled}
                label="Select a Country"
                labelId="country-select-label"
                name="Country"
                value={formik.values.CountryId || 0}
                onChange={(e) => {
                  const selectedCountry = countries.find(
                    (item) => Number(item.country_id) === Number(e.target.value),
                  );
                  formik.setFieldValue('CountryId', selectedCountry?.country_id);
                  formik.setFieldValue('Country', selectedCountry?.country);
                  formik.setFieldValue('IsoCode', selectedCountry?.iso_code);
                }}
                onBlur={formik.handleBlur}
              >
                <MenuItem value={0}>
                  <em>--Please choose a country--</em>
                </MenuItem>
                {countries?.map((item, index) => (
                  <MenuItem key={index} value={item?.country_id}>
                    {item?.country}
                  </MenuItem>
                ))}
              </Select>
              {formik.touched.Country && formik.errors.Country && (
                <FormHelperText>{formik.errors.Country}</FormHelperText>
              )}
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={formik.touched.City && Boolean(formik.errors.City)}>
              <InputLabel id="city-select-label">Select a City</InputLabel>
              <Select
                size="small"
                disabled={isTextFieldDisabled}
                label="Select a City"
                labelId="city-select-label"
                name="City"
                value={formik.values.CityId || 0}
                onChange={(e) => {
                  const selectedCity = cities.find(
                    (item) => Number(item.city_id) === Number(e.target.value),
                  );
                  formik.setFieldValue('CityId', selectedCity?.city_id);
                  formik.setFieldValue('City', selectedCity?.city);
                }}
                onBlur={formik.handleBlur}
              >
                <MenuItem value={0}>
                  <em>--Please choose a city--</em>
                </MenuItem>
                {cities.length > 0 &&
                  cities?.map((item, index) => (
                    <MenuItem key={index} value={item.city_id}>
                      {item.city}
                    </MenuItem>
                  ))}
              </Select>
              {formik.touched.City && formik.errors.City && (
                <FormHelperText>{formik.errors.City}</FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              size="small"
              disabled={isTextFieldDisabled}
              label="Latitude"
              name="Latitude"
              value={formik.values.Latitude}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              fullWidth
              error={formik.touched.Latitude && Boolean(formik.errors.Latitude)}
              helperText={formik.touched.Latitude && formik.errors.Latitude}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              size="small"
              disabled={isTextFieldDisabled}
              label="Longitude"
              name="Longitude"
              value={formik.values.Longitude}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              fullWidth
              error={formik.touched.Longitude && Boolean(formik.errors.Longitude)}
              helperText={formik.touched.Longitude && formik.errors.Longitude}
            />
          </Grid>
          <Grid item xs={12}>
            <Typography variant="h6" gutterBottom>
              Hotel Description
            </Typography>
            <ReactQuill
              readOnly={isTextFieldDisabled}
              value={formik.values.Description}
              onChange={(content) => formik.setFieldValue('Description', content)}
              className="custom-quill"
              modules={{
                toolbar: [
                  [{ header: '1' }, { header: '2' }, { font: [] }],
                  [{ list: 'ordered' }, { list: 'bullet' }],
                  ['bold', 'italic', 'underline'],
                  [{ align: [] }],
                  ['link'],
                  [{ color: [] }, { background: [] }],
                  ['clean'],
                ],
              }}
            />
          </Grid>
        </Grid>

        <Grid container mt={0} spacing={2} display="flex" justifyContent="end">
          <Grid item>
            <Button
              disabled={!property?.id}
              variant="contained"
              color="primary"
              startIcon={<BedroomParent />}
              onClick={handleOpenRoomModal}
            >
              Manage Rooms
            </Button>
          </Grid>
          <Grid item>
            <Button
              onClick={formik.submitForm}
              variant="contained"
              color="primary"
              disabled={loading}
              startIcon={loading && <CircularProgress size={24} />}
            >
              {loading ? 'Submitting...' : 'Submit'}
            </Button>
          </Grid>
        </Grid>

        {property?.id && (
          <Grid mt={{ xs: 5, sm: 2 }} item xs={12} lg={12}>
            <Grid container>
              <Grid item xs={12} sm={12}>
                <Grid container spacing={2}>
                  {hotelImages.length > 0 &&
                    hotelImages?.map((image) => (
                      <Grid item xs={12} sm={4} key={image.id}>
                        <div key={image.id} className="relative w-full h-52 group">
                          <img
                            src={`${modifiedUrl}${image.image_path}`}
                            alt={image.image_path}
                            className="w-full h-full object-cover rounded-md hover:opacity-90 cursor-pointer"
                          />
                          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              className="bg-red-500 text-white rounded-xl p-2 hover:bg-red-700"
                              onClick={() => handleDeleteImage(image.id)}
                              title="Delete Image"
                            >
                              <Delete />
                            </button>
                          </div>
                        </div>
                      </Grid>
                    ))}

                  <Grid item xs={12} sm={4}>
                    <div
                      className="relative w-full h-52 bg-gray-400 rounded-md hover:bg-gray-300 cursor-pointer flex flex-col items-center justify-center"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      {imageLoading ? (
                        <CircularProgress />
                      ) : (
                        <div className="flex flex-col justify-center items-center w-full h-full relative">
                          <CameraAlt fontSize="large" className="text-white" />
                          <Typography color="white" variant="h6">
                            Add Image
                          </Typography>
                          <div className="absolute bottom-1 w-full p-1 text-center text-white underline text-sm">
                            The maximum image size should be <b>3 MB</b>
                          </div>
                        </div>
                      )}
                      <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept="image/*"
                        multiple
                        onChange={handleImageUpload}
                        disabled={imageLoading || !property?.id}
                      />
                    </div>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        )}
      </Grid>

      <Grid item xs={12} sm={6}>
        <RoomsForm
          roomFormModalOpen={roomFormModalOpen}
          closeRoomModal={handleCloseRoomModal}
          hotel={property}
        />
      </Grid>
    </Grid>
  );
};

export default PropertyForm;

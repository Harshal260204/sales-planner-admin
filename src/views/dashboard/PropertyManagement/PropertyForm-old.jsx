import { BedroomParent, CameraAlt, Delete } from '@mui/icons-material';
import {
  Autocomplete,
  Box,
  Button,
  Chip,
  CircularProgress,
  FormControl,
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

  const hotelCategories = ['1 Star', '2 Star', '3 Star', '4 Star', '5 Star'];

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
    fetchData();
    fetchHotelImages();
  }, []);

  const validationSchema = Yup.object({
    hotel_name: Yup.string().required('Hotel name is required'),
    country: Yup.string().required('Country is required'),
    city: Yup.string().required('City is required'),
    go_global_location: Yup.string().required('Location is required'),
    category: Yup.string().required('Category is required'),
    address: Yup.string().required('Address is required'),
    phone: Yup.string().required('Phone is required'),
    fax: Yup.string().required('Fax is required'),
    HotelFacilities: Yup.array().min(1, 'Select at least one hotel facility'),
    RoomFacilities: Yup.array().min(1, 'Select at least one room facility'),
    longitude: Yup.string(),
    latitude: Yup.string(),
  });

  const formik = useFormik({
    initialValues: {
      hotel_name: property?.hotel_name || '',
      country: property?.country || '',
      go_global_location: property?.go_global_location || '',
      address: property?.address || '',
      phone: property?.phone || '',
      fax: property?.fax || '',
      city: property?.city || '',
      category: property?.category || '',
      description: property?.description || '',
      longitude: property?.longitude || '',
      latitude: property?.latitude || '',
      HotelFacilities: property?.HotelFacilities || [],
      RoomFacilities: property?.RoomFacilities || [],
    },
    validationSchema,
    onSubmit: async (values) => {
      values.go_global_country_id = countries.find(
        (country) => country.country === values.country,
      )?.country_id;
      values.go_global_city_id = cities.find((country) => country.city === values.city)?.city_id;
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
    const country_id = countries.find(
      (country) => country.country === formik.values.country,
    )?.country_id;
    const cityData = await getCityByCountryFromDBAPI(country_id);
    setCities(cityData);
  };

  useEffect(() => {
    if (formik.values.country && countries.length > 0) {
      fetchCities();
    }
  }, [formik.values.country, countries]);

  return (
    <div className="flex flex-col gap-16">
      <div className={`grid gap-12 ${property?.id ? 'md:grid-cols-2' : 'md:grid-cols-1'}`}>
        <Box component="form" onSubmit={formik.handleSubmit}>
          <TextField
            label="Hotel Name"
            name="hotel_name"
            value={formik.values.hotel_name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            fullWidth
            margin="normal"
            error={formik.touched.hotel_name && Boolean(formik.errors.hotel_name)}
            helperText={formik.touched.hotel_name && formik.errors.hotel_name}
          />
          <TextField
            label="Address"
            name="address"
            value={formik.values.address}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            fullWidth
            margin="normal"
            multiline
            minRows={4}
            maxRows={6}
            error={formik.touched.address && Boolean(formik.errors.address)}
            helperText={formik.touched.address && formik.errors.address}
          />

          <div className="flex gap-7">
            <TextField
              label="Location"
              name="go_global_location"
              value={formik.values.go_global_location}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              fullWidth
              margin="normal"
              error={formik.touched.go_global_location && Boolean(formik.errors.go_global_location)}
              helperText={formik.touched.go_global_location && formik.errors.go_global_location}
            />

            <FormControl
              fullWidth
              margin="normal"
              error={formik.touched.category && Boolean(formik.errors.category)}
            >
              <InputLabel id="country-select-label">Select category</InputLabel>
              <Select
                labelId="category-select-label"
                name="category"
                value={formik.values.category}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                <MenuItem value="">
                  <em>--Please choose a category--</em>
                </MenuItem>
                {hotelCategories?.map((category, index) => (
                  <MenuItem key={index} value={category}>
                    {category}
                  </MenuItem>
                ))}
              </Select>
              {formik.touched.category && formik.errors.category && (
                <Typography color="error" variant="caption">
                  {formik.errors.category}
                </Typography>
              )}
            </FormControl>
          </div>
          <div className="flex gap-7">
            <TextField
              label="Phone Number"
              name="phone"
              value={formik.values.phone}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              fullWidth
              margin="normal"
              error={formik.touched.phone && Boolean(formik.errors.phone)}
              helperText={formik.touched.phone && formik.errors.phone}
              InputProps={{
                inputMode: 'numeric',
              }}
              onInput={(e) => {
                e.target.value = e.target.value.replace(/[^0-9]/g, '');
              }}
            />

            <TextField
              label="Fax Number"
              name="fax"
              value={formik.values.fax}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              fullWidth
              margin="normal"
              error={formik.touched.fax && Boolean(formik.errors.fax)}
              helperText={formik.touched.fax && formik.errors.fax}
              InputProps={{
                inputMode: 'numeric',
              }}
              onInput={(e) => {
                e.target.value = e.target.value.replace(/[^0-9]/g, '');
              }}
            />
          </div>

          <div className="flex gap-7">
            <FormControl
              fullWidth
              margin="normal"
              error={formik.touched.HotelFacilities && Boolean(formik.errors.HotelFacilities)}
            >
              <Autocomplete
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

            {/* Add Room Facilities field */}
            <FormControl
              fullWidth
              margin="normal"
              error={formik.touched.RoomFacilities && Boolean(formik.errors.RoomFacilities)}
            >
              <Autocomplete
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
          </div>

          <div className="flex gap-7">
            <FormControl
              fullWidth
              margin="normal"
              error={formik.touched.country && Boolean(formik.errors.country)}
            >
              <InputLabel id="country-select-label">Select a country</InputLabel>
              <Select
                labelId="country-select-label"
                name="country"
                value={formik.values.country}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                <MenuItem value="">
                  <em>--Please choose a country--</em>
                </MenuItem>
                {countries.length > 0 &&
                  countries
                    ?.map((c) => c.country)
                    ?.map((country, index) => (
                      <MenuItem key={index} value={country}>
                        {country}
                      </MenuItem>
                    ))}
              </Select>
              {formik.touched.country && formik.errors.country && (
                <Typography color="error" variant="caption">
                  {formik.errors.country}
                </Typography>
              )}
            </FormControl>
            <FormControl
              fullWidth
              margin="normal"
              error={formik.touched.city && Boolean(formik.errors.city)}
            >
              <InputLabel id="city-select-label">Select a City</InputLabel>
              <Select
                labelId="city-select-label"
                name="city"
                value={formik.values.city}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                <MenuItem value="">
                  <em>--Please choose a city--</em>
                </MenuItem>
                {cities.length > 0 &&
                  cities
                    ?.map((c) => c.city)
                    ?.map((city, index) => (
                      <MenuItem key={index} value={city}>
                        {city}
                      </MenuItem>
                    ))}
              </Select>
              {formik.touched.city && formik.errors.city && (
                <Typography color="error" variant="caption">
                  {formik.errors.city}
                </Typography>
              )}
            </FormControl>
          </div>

          <div className="flex gap-7">
            <TextField
              label="Latitude"
              name="latitude"
              value={formik.values.latitude}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              fullWidth
              margin="normal"
              error={formik.touched.latitude && Boolean(formik.errors.latitude)}
              helperText={formik.touched.latitude && formik.errors.latitude}
            />
            <TextField
              label="Longitude"
              name="longitude"
              value={formik.values.longitude}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              fullWidth
              margin="normal"
              error={formik.touched.longitude && Boolean(formik.errors.longitude)}
              helperText={formik.touched.longitude && formik.errors.longitude}
            />
          </div>

          {/* Rich Text Editor for Description */}
          <div>
            <Typography sx={{ marginY: 1 }} variant="h6">
              Hotel Description
            </Typography>
            <ReactQuill
              value={formik.values.description}
              onChange={(content) => formik.setFieldValue('description', content)}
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
              style={{ height: '200px' }}
            />
            {formik.touched.description && formik.errors.description && (
              <Typography color="error" variant="caption">
                {formik.errors.description}
              </Typography>
            )}
          </div>

          <div className="mt-16 flex gap-5" style={{ backgroundColor: 'red' }}>
            <Button
              disabled={!property?.id}
              variant="contained"
              color="primary"
              startIcon={<BedroomParent />}
              onClick={handleOpenRoomModal}
            >
              Manage Rooms
            </Button>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={loading}
              startIcon={loading && <CircularProgress size={24} />}
            >
              {loading ? 'Submitting...' : 'Submit'}
            </Button>
          </div>
        </Box>

        {property?.id && (
          <div>
            <div className="py-4">
              <Typography variant="h5">Hotel Images</Typography>
            </div>
            <div className="border grid grid-cols-2 md:grid-cols-3 gap-4 rounded-lg p-4">
              {hotelImages.length > 0 &&
                hotelImages?.map((image) => (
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
                ))}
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
            </div>
          </div>
        )}
      </div>

      {roomFormModalOpen && (
        <RoomsForm
          roomFormModalOpen={roomFormModalOpen}
          closeRoomModal={handleCloseRoomModal}
          hotel={property}
        />
      )}
    </div>
  );
};

export default PropertyForm;

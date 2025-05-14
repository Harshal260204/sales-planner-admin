import {
  Box,
  Button,
  CircularProgress,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { getAllCountriesAPI, getRolesAPI } from '../../DashboardAPI';

const UserForm = ({ user, onSubmit }) => {
  const [roles, setRoles] = useState([]);
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);

  const itineraryRoles = [
    { id: 'admin', name: 'Admin' },
    { id: 'user', name: 'User' },
    { id: 'liberty-manager', name: 'Liberty Manager' },
    { id: 'ceo', name: 'CEO' },
  ];

  const hotelBookingRoles = structuredClone(itineraryRoles);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: countryData } = await getAllCountriesAPI();
        const countryList = countryData?.map((country) => country.name.common).sort();
        setCountries(countryList);
      } catch (error) {
        console.error('Error fetching countries:', error);
      }

      try {
        const { data: roleData, success, message } = await getRolesAPI();
        if (success) {
          setRoles(roleData);
        } else {
          console.log('Failed to fetch roles:', message);
        }
      } catch (error) {
        console.error('Error fetching roles:', error);
      }
    };
    fetchData();
  }, []);

  const validationSchema = Yup.object({
    first_name: Yup.string().required('First name is required'),
    last_name: Yup.string().required('Last name is required'),
    email: Yup.string()
      .email('Invalid email address')
      .matches(
        /^[a-zA-Z0-9]+([._-]?[a-zA-Z0-9]+)*@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        'Invalid email address: no special characters or consecutive periods allowed',
      )
      .required('Email is required'),
    password: Yup.string().when('user', {
      is: () => !user?.id,
      then: Yup.string()
        .min(8, 'Password should be at least 8 characters')
        .required('Password is required'),
      otherwise: Yup.string().notRequired(),
    }),
    bio: Yup.string(),
    country_name: Yup.string().required('Please select a country'),
    role: Yup.string().required('Please select a network role'),
    // itinerary_role: Yup.string().required('Please select an itinerary role'),
    // hotel_booking_role: Yup.string().required('Please select a hotel booking role'),
  });

  const formik = useFormik({
    initialValues: {
      first_name: user?.first_name || '',
      last_name: user?.last_name || '',
      email: user?.email || '',
      password: '',
      bio: user?.bio || '',
      country_name: user?.country_name || '',
      role: user?.role || '',
      // itinerary_role: user?.itinerary_role || '',
      // hotel_booking_role: user?.hotel_booking_role || '',
    },
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      await onSubmit(values);
      setLoading(false);
    },
  });

  return (
    <Box component="form" onSubmit={formik.handleSubmit}>
      <TextField
        label="First Name"
        name="first_name"
        value={formik.values.first_name}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        fullWidth
        margin="normal"
        error={formik.touched.first_name && Boolean(formik.errors.first_name)}
        helperText={formik.touched.first_name && formik.errors.first_name}
      />
      <TextField
        label="Last Name"
        name="last_name"
        value={formik.values.last_name}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        fullWidth
        margin="normal"
        error={formik.touched.last_name && Boolean(formik.errors.last_name)}
        helperText={formik.touched.last_name && formik.errors.last_name}
      />
      <FormControl
        fullWidth
        margin="normal"
        error={formik.touched.country_name && Boolean(formik.errors.country_name)}
      >
        <InputLabel id="country-select-label">Select a country</InputLabel>
        <Select
          labelId="country-select-label"
          name="country_name"
          value={formik.values.country_name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        >
          <MenuItem value="">
            <em>--Please choose a country--</em>
          </MenuItem>
          {countries.map((country, index) => (
            <MenuItem key={index} value={country}>
              {country}
            </MenuItem>
          ))}
        </Select>
        {formik.touched.country_name && formik.errors.country_name && (
          <Typography color="error" variant="caption">
            {formik.errors.country_name}
          </Typography>
        )}
      </FormControl>
      <TextField
        label="Email"
        name="email"
        value={formik.values.email}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        fullWidth
        margin="normal"
        error={formik.touched.email && Boolean(formik.errors.email)}
        helperText={formik.touched.email && formik.errors.email}
      />
      <TextField
        label="Password"
        name="password"
        value={formik.values.password}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        fullWidth
        margin="normal"
        type="password"
        error={formik.touched.password && Boolean(formik.errors.password)}
        helperText={formik.touched.password && formik.errors.password}
      />
      <TextField
        label="Bio"
        name="bio"
        value={formik.values.bio}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        fullWidth
        margin="normal"
        error={formik.touched.bio && Boolean(formik.errors.bio)}
        helperText={formik.touched.bio && formik.errors.bio}
        multiline={true}
        rows={4}
      />
      <FormControl
        fullWidth
        margin="normal"
        error={formik.touched.role && Boolean(formik.errors.role)}
      >
        <InputLabel>Network Role</InputLabel>
        <Select
          name="role"
          value={formik.values.role}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        >
          {roles.map((role) => (
            <MenuItem key={role.id} value={role.name}>
              {role.name}
            </MenuItem>
          ))}
        </Select>
        {formik.touched.role && formik.errors.role && (
          <Typography color="error" variant="caption">
            {formik.errors.role}
          </Typography>
        )}
      </FormControl>
      {/* <FormControl
        fullWidth
        margin="normal"
        error={formik.touched.itinerary_role && Boolean(formik.errors.itinerary_role)}
      >
        <InputLabel>Itinerary Role</InputLabel>
        <Select
          name="itinerary_role"
          value={formik.values.itinerary_role}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        >
          {itineraryRoles.map((role) => (
            <MenuItem key={role.id} value={role.id}>
              {role.name}
            </MenuItem>
          ))}
        </Select>
        {formik.touched.itinerary_role && formik.errors.itinerary_role && (
          <Typography color="error" variant="caption">
            {formik.errors.itinerary_role}
          </Typography>
        )}
      </FormControl>
      <FormControl
        fullWidth
        margin="normal"
        error={formik.touched.hotel_booking_role && Boolean(formik.errors.hotel_booking_role)}
      >
        <InputLabel>Hotel Booking Role</InputLabel>
        <Select
          name="hotel_booking_role"
          value={formik.values.hotel_booking_role}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        >
          {hotelBookingRoles.map((role) => (
            <MenuItem key={role.id} value={role.id}>
              {role.name}
            </MenuItem>
          ))}
        </Select>
        {formik.touched.hotel_booking_role && formik.errors.hotel_booking_role && (
          <Typography color="error" variant="caption">
            {formik.errors.hotel_booking_role}
          </Typography>
        )}
      </FormControl> */}
      <Button
        type="submit"
        variant="contained"
        color="primary"
        disabled={loading}
        startIcon={loading && <CircularProgress size={24} />}
      >
        {loading ? 'Submitting...' : 'Submit'}
      </Button>
    </Box>
  );
};

export default UserForm;

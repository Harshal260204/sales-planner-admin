import {
  Apartment,
  ArrowBack,
  CalendarToday,
  Check,
  Close,
  Description,
  FamilyRestroom,
  Group,
  Hotel,
  MoreVert,
  Pause,
  Payment,
  Place,
  SupportAgent,
  Visibility,
  Warning,
} from '@mui/icons-material';
import {
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  IconButton,
  InputLabel,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Select,
  TextField,
} from '@mui/material';
import dayjs from 'dayjs';
import { useFormik } from 'formik';
import { MaterialReactTable } from 'material-react-table';
import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import PageContainer from 'src/components/container/PageContainer';
import DashboardCard from 'src/components/shared/DashboardCard';
import { authSelector } from 'src/redux/authSlice';
import { getBookingsAction, updateBookingsAction } from 'src/redux/middleware';
import toastr from 'toastr';
import * as Yup from 'yup';
import { changeBookingStatusAPI } from '../DashboardAPI';
import { formatCurrency } from 'src/utils/helper';

const BookingHistory = () => {
  const dispatch = useDispatch();
  const { bookingListData } = useSelector(authSelector);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [createUpdateBooking, setCreateUpdateBooking] = useState(false);
  const [showBooking, setShowBooking] = useState(false);

  const [checkin_date, setCheckinDate] = useState(null);
  const [checkout_date, setCheckoutDate] = useState(null);

  const getBookings = async () => {
    const query = {
      checkin_date: checkin_date || '',
      checkout_date: checkout_date || '',
    };

    await dispatch(getBookingsAction(query));
  };

  useEffect(() => {
    getBookings();
  }, [dispatch, checkin_date, checkout_date]);

  const handleView = (booking) => {
    setSelectedBooking(booking);
    setShowBooking(true);
  };

  const close = () => {
    setCreateUpdateBooking(false);
    setShowBooking(false);
    setSelectedBooking(null);
  };

  const changeBookingstatus = async (booking, status) => {
    const response = await changeBookingStatusAPI(booking.id, { status });
    if (response?.success) {
      toastr.success(response?.message);
      await getBookings();
    } else {
      toastr.error(response?.message);
    }
  };

  const columns = useMemo(
    () => [
      {
        accessorKey: 'id',
        header: 'Id',
        size: 50,
      },
      {
        accessorKey: 'hotelname',
        header: 'Hotel',
        size: 150,
      },
      {
        header: 'Pax',
        size: 50,
        Cell: ({ row }) => row.original.persons?.length || '0',
      },
      {
        accessorKey: 'checkin',
        header: 'Check-in',
        size: 100,
        Cell: ({ row }) => dayjs(row.original.checkin_date).format('DD-MM-YYYY'),
      },
      {
        accessorKey: 'checkout',
        header: 'Checkout',
        size: 100,
        Cell: ({ row }) => dayjs(row.original.checkout_date).format('DD-MM-YYYY'),
      },
      {
        accessorKey: 'cxldeadline',
        header: 'Cancellation Date',
        size: 100,
        Cell: ({ row }) => dayjs(row.original.checkout_date).format('DD-MM-YYYY'),
      },
      {
        accessorKey: 'totalprice',
        header: 'Price',
        size: 100,
        Cell: ({ row }) => formatCurrency(row.original.totalprice),
      },
      {
        accessorKey: 'payment_type',
        header: 'Payment',
        size: 100,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        size: 100,
        Cell: ({ row }) => {
          return (
            <span
              style={{
                fontWeight: 600,
                borderRadius: '6px',
                padding: '5px 10px',
                color:
                  row.original.status?.toLowerCase() === 'confirmed'
                    ? '#FFFFFF'
                    : row.original.status?.toLowerCase() === 'cancelled'
                    ? '#FFFFFF'
                    : row.original.status?.toLowerCase() === 'pending'
                    ? '#000000'
                    : '#FFFFFF',
                backgroundColor:
                  row.original.status?.toLowerCase() === 'confirmed'
                    ? 'green'
                    : row.original.status?.toLowerCase() === 'cancelled'
                    ? 'red'
                    : row.original.status?.toLowerCase() === 'pending'
                    ? 'yellow'
                    : 'gray',
              }}
            >
              {row.original.status}
            </span>
          );
        },
      },
      {
        header: 'Company',
        size: 100,
        Cell: ({ row }) => {
          return <p>{row.original.company?.company_name || '-'}</p>;
        },
      },
      {
        header: 'Booking By',
        size: 100,
        Cell: ({ row }) => {
          return (
            <p>
              {row.original.bookedBy?.first_name + ' ' + row.original.bookedBy?.last_name || '-'}
            </p>
          );
        },
      },
      {
        id: 'actions',
        header: 'Actions',
        size: 100,
        Cell: ({ row }) => {
          const [anchorEl, setAnchorEl] = useState(null);

          const handleMenuClick = (event) => {
            setAnchorEl(event.currentTarget);
          };

          const handleMenuClose = () => {
            setAnchorEl(null);
          };

          const handleStatusChange = async (status) => {
            await changeBookingstatus(row.original, status);
            handleMenuClose(); // Close the menu after status change
          };

          return (
            <>
              <IconButton onClick={handleMenuClick} title="Menu">
                <MoreVert />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'right',
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'left',
                }}
                sx={{
                  marginTop: '0px', // Custom vertical offset
                  marginLeft: '-18px', // Custom horizontal offset
                }}
              >
                {(row.original?.status === 'Confirmed' || row.original?.status === 'Cancelled') && (
                  <MenuItem onClick={() => handleStatusChange('Pending')}>
                    <ListItemIcon>
                      <Pause fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Pending" />
                  </MenuItem>
                )}
                {(row.original?.status === 'Pending' || row.original?.status === 'Cancelled') && (
                  <MenuItem onClick={() => handleStatusChange('Confirmed')}>
                    <ListItemIcon>
                      <Check fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Confirm" />
                  </MenuItem>
                )}
                {(row.original?.status === 'Pending' || row.original?.status === 'Confirmed') && (
                  <MenuItem onClick={() => handleStatusChange('Cancelled')}>
                    <ListItemIcon>
                      <Close fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Cancel" />
                  </MenuItem>
                )}
                <MenuItem onClick={() => handleView(row.original)}>
                  <ListItemIcon>
                    <Visibility fontSize="small" />
                  </ListItemIcon>
                  <ListItemText primary="View details" />
                </MenuItem>
              </Menu>
            </>
          );
        },
      },
    ],
    [],
  );

  if (createUpdateBooking)
    return (
      <EditBooking selectedBooking={selectedBooking} getBookings={getBookings} close={close} />
    );

  if (showBooking) return <ViewBooking selectedBooking={selectedBooking} close={close} />;

  const handleClearFilters = () => {
    setCheckinDate('');
    setCheckoutDate('');
  };

  return (
    <PageContainer title="Booking History" description="Booking History">
      <DashboardCard title="Booking History">
        <div className="flex items-center gap-4 my-3">
          <TextField
            label="Checkin"
            type="date"
            value={checkin_date}
            onChange={(e) => setCheckinDate(e.target.value)}
            InputLabelProps={{
              shrink: true,
            }}
            size="small"
          />

          <TextField
            label="Checkout"
            type="date"
            value={checkout_date}
            onChange={(e) => setCheckoutDate(e.target.value)}
            InputLabelProps={{
              shrink: true,
            }}
            inputProps={{
              min: checkin_date || undefined,
            }}
            size="small"
          />

          {(checkin_date || checkout_date) && (
            <Button variant="contained" size="small" onClick={handleClearFilters}>
              Clear Filters
            </Button>
          )}
        </div>
        <MaterialReactTable
          columns={columns}
          data={bookingListData}
          state={{
            showSkeletons: !bookingListData,
          }}
        />
      </DashboardCard>
    </PageContainer>
  );
};

export default BookingHistory;

const EditBooking = ({ selectedBooking, close, getBookings }) => {
  const dispatch = useDispatch();
  const formik = useFormik({
    initialValues: {
      pnr: selectedBooking.pnr || '',
      hotelname: selectedBooking.hotelname || '',
      destination: selectedBooking.destination || '',
      totalprice: selectedBooking.totalprice || '',
      currency: selectedBooking.currency || '',
      city: selectedBooking.city || '',
      citycode: selectedBooking.citycode || '',
      roomtype: selectedBooking.roomtype || '',
      roombasis: selectedBooking.roombasis || '',
      checkin_date: selectedBooking.checkin_date || '',
      checkout_date: selectedBooking.checkout_date || '',
      country: selectedBooking.country || '',
      countrycode: selectedBooking.countrycode || '',
      arrival_date: selectedBooking.arrival_date || '',
      cxldeadline: selectedBooking.cxldeadline || '',
      rating: selectedBooking.rating || '',
      nights: selectedBooking.nights || '',
      roomcount: selectedBooking.roomcount || '',
      adults: selectedBooking.adults || '',
      childcount: selectedBooking.childcount || '',
      agency_reference: selectedBooking.agency_reference || '',
      agency_remarks: selectedBooking.agency_remarks || '',
      is_late_arrival: selectedBooking.is_late_arrival || false,
      late_arrival_hour: selectedBooking.late_arrival_hour || '',
      late_arrival_minute: selectedBooking.late_arrival_minute || '',
      connecting_room: selectedBooking.connecting_room || false,
      adjoining_room: selectedBooking.adjoining_room || false,
      non_smoking_room: selectedBooking.non_smoking_room || false,
      extra_bed: selectedBooking.extra_bed || false,
      status: selectedBooking.status || '',
      payment_type: selectedBooking.payment_type || '',
    },
    validationSchema: Yup.object({
      pnr: Yup.number().required('PNR is required'),
      hotelname: Yup.string().required('Hotel Name is required'),
      destination: Yup.string().required('Destination is required'),
      totalprice: Yup.number().required('Total Price is required').positive(),
      currency: Yup.string()
        .length(3, 'Currency must be 3 characters')
        .required('Currency is required'),
      city: Yup.string().required('City is required'),
      roomtype: Yup.string().required('Room Type is required'),
      country: Yup.string().required('Country is required'),
      arrival_date: Yup.date().required('Arrival Date is required').nullable(),
      cxldeadline: Yup.date().required('Cancellation Deadline is required').nullable(),
      rating: Yup.string().required('Rating is required'),
      nights: Yup.number().required('Nights are required').positive(),
      roomcount: Yup.number().required('Room Count is required').positive(),
      adults: Yup.number().required('Number of Adults is required').positive(),
      childcount: Yup.number().min(0),
      agency_reference: Yup.string().required('Agency Reference is required'),
      agency_remarks: Yup.string(),
      late_arrival_hour: Yup.number().min(0, 'Hour must be 0-23').max(23, 'Hour must be 0-23'),
      late_arrival_minute: Yup.number()
        .min(0, 'Minute must be 0-59')
        .max(59, 'Minute must be 0-59'),
      status: Yup.string().required('Status is required'),
      payment_type: Yup.string().required('Payment status is required'),
    }),
    enableReinitialize: true,
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  const handleSubmit = async (values) => {
    await dispatch(
      updateBookingsAction({ ...values, id: selectedBooking.id, userid: selectedBooking.userid }),
    );
    getBookings();
    close();
  };

  const statusOptions = ['Pending', 'Confirmed', 'Cancelled'];
  const paymentTypeOptions = ['Credit', 'Rayzorpay'];

  return (
    <div className="p-6 bg-white rounded-lg shadow-md max-w-5xl mx-auto">
      <div className="flex items-center mb-4">
        <Button onClick={close} className="mr-4">
          <ArrowBack />
        </Button>
        <h1 className="text-2xl font-bold text-gray-800">
          Edit Booking ID - {selectedBooking?.id}
        </h1>
      </div>
      <form onSubmit={formik.handleSubmit}>
        <div className="grid grid-cols-2 gap-4">
          <TextField
            fullWidth
            variant="outlined"
            id="pnr"
            name="pnr"
            label="PNR"
            type="number"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.pnr}
            error={formik.touched.pnr && Boolean(formik.errors.pnr)}
            helperText={formik.touched.pnr && formik.errors.pnr}
          />
          <TextField
            fullWidth
            variant="outlined"
            id="hotelname"
            name="hotelname"
            label="Hotel Name"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.hotelname}
            error={formik.touched.hotelname && Boolean(formik.errors.hotelname)}
            helperText={formik.touched.hotelname && formik.errors.hotelname}
          />
          <TextField
            fullWidth
            variant="outlined"
            id="destination"
            name="destination"
            label="Destination"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.destination}
            error={formik.touched.destination && Boolean(formik.errors.destination)}
            helperText={formik.touched.destination && formik.errors.destination}
          />
          <TextField
            fullWidth
            variant="outlined"
            id="totalprice"
            name="totalprice"
            label="Total Price"
            type="number"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.totalprice}
            error={formik.touched.totalprice && Boolean(formik.errors.totalprice)}
            helperText={formik.touched.totalprice && formik.errors.totalprice}
          />
          <TextField
            fullWidth
            variant="outlined"
            id="currency"
            name="currency"
            label="Currency"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.currency}
            error={formik.touched.currency && Boolean(formik.errors.currency)}
            helperText={formik.touched.currency && formik.errors.currency}
          />
          <TextField
            fullWidth
            variant="outlined"
            id="city"
            name="city"
            label="City"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.city}
            error={formik.touched.city && Boolean(formik.errors.city)}
            helperText={formik.touched.city && formik.errors.city}
          />
          <TextField
            fullWidth
            variant="outlined"
            id="roomtype"
            name="roomtype"
            label="Room Type"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.roomtype}
            error={formik.touched.roomtype && Boolean(formik.errors.roomtype)}
            helperText={formik.touched.roomtype && formik.errors.roomtype}
          />
          <TextField
            fullWidth
            variant="outlined"
            id="country"
            name="country"
            label="Country"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.country}
            error={formik.touched.country && Boolean(formik.errors.country)}
            helperText={formik.touched.country && formik.errors.country}
          />
          <TextField
            fullWidth
            variant="outlined"
            id="arrival_date"
            name="arrival_date"
            label="Arrival Date"
            type="date"
            InputLabelProps={{
              shrink: true,
            }}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.arrival_date}
            error={formik.touched.arrival_date && Boolean(formik.errors.arrival_date)}
            helperText={formik.touched.arrival_date && formik.errors.arrival_date}
          />
          <TextField
            fullWidth
            variant="outlined"
            id="cxldeadline"
            name="cxldeadline"
            label="Cancellation Deadline"
            type="date"
            InputLabelProps={{
              shrink: true,
            }}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.cxldeadline}
            error={formik.touched.cxldeadline && Boolean(formik.errors.cxldeadline)}
            helperText={formik.touched.cxldeadline && formik.errors.cxldeadline}
          />
          <TextField
            fullWidth
            variant="outlined"
            id="rating"
            name="rating"
            label="Rating"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.rating}
            error={formik.touched.rating && Boolean(formik.errors.rating)}
            helperText={formik.touched.rating && formik.errors.rating}
          />
          <TextField
            fullWidth
            variant="outlined"
            id="nights"
            name="nights"
            label="Nights"
            type="number"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.nights}
            error={formik.touched.nights && Boolean(formik.errors.nights)}
            helperText={formik.touched.nights && formik.errors.nights}
          />
          <TextField
            fullWidth
            variant="outlined"
            id="roomcount"
            name="roomcount"
            label="Room Count"
            type="number"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.roomcount}
            error={formik.touched.roomcount && Boolean(formik.errors.roomcount)}
            helperText={formik.touched.roomcount && formik.errors.roomcount}
          />
          <TextField
            fullWidth
            variant="outlined"
            id="adults"
            name="adults"
            label="Adults"
            type="number"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.adults}
            error={formik.touched.adults && Boolean(formik.errors.adults)}
            helperText={formik.touched.adults && formik.errors.adults}
          />
          <TextField
            fullWidth
            variant="outlined"
            id="childcount"
            name="childcount"
            label="Children Count"
            type="number"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.childcount}
            error={formik.touched.childcount && Boolean(formik.errors.childcount)}
            helperText={formik.touched.childcount && formik.errors.childcount}
          />
          <TextField
            fullWidth
            variant="outlined"
            id="agency_reference"
            name="agency_reference"
            label="Agency Reference"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.agency_reference}
            error={formik.touched.agency_reference && Boolean(formik.errors.agency_reference)}
            helperText={formik.touched.agency_reference && formik.errors.agency_reference}
          />
          <TextField
            fullWidth
            variant="outlined"
            id="agency_remarks"
            name="agency_remarks"
            label="Agency Remarks"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.agency_remarks}
          />
          <TextField
            fullWidth
            variant="outlined"
            id="late_arrival_hour"
            name="late_arrival_hour"
            label="Late Arrival Hour"
            type="number"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.late_arrival_hour}
            error={formik.touched.late_arrival_hour && Boolean(formik.errors.late_arrival_hour)}
            helperText={formik.touched.late_arrival_hour && formik.errors.late_arrival_hour}
          />
          <TextField
            fullWidth
            variant="outlined"
            id="late_arrival_minute"
            name="late_arrival_minute"
            label="Late Arrival Minute"
            type="number"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.late_arrival_minute}
            error={formik.touched.late_arrival_minute && Boolean(formik.errors.late_arrival_minute)}
            helperText={formik.touched.late_arrival_minute && formik.errors.late_arrival_minute}
          />
          <FormControl
            fullWidth
            variant="outlined"
            error={formik.touched.status && Boolean(formik.errors.status)}
          >
            <InputLabel id="status-label">Status</InputLabel>
            <Select
              labelId="status-label"
              id="status"
              name="status"
              value={formik.values.status}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            >
              {statusOptions.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </Select>
            {formik.touched.status && formik.errors.status && (
              <div className="error">{formik.errors.status}</div>
            )}
          </FormControl>
          <FormControl
            fullWidth
            variant="outlined"
            error={formik.touched.payment_type && Boolean(formik.errors.payment_type)}
          >
            <InputLabel id="payment_type-label">Status</InputLabel>
            <Select
              labelId="payment_type-label"
              id="payment_type"
              name="payment_type"
              value={formik.values.payment_type}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            >
              {paymentTypeOptions.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </Select>
            {formik.touched.payment_type && formik.errors.payment_type && (
              <div className="error">{formik.errors.payment_type}</div>
            )}
          </FormControl>
          <FormControlLabel
            control={
              <Checkbox
                id="is_late_arrival"
                name="is_late_arrival"
                checked={formik.values.is_late_arrival}
                onChange={formik.handleChange}
              />
            }
            label="Late Arrival"
          />
          <FormControlLabel
            control={
              <Checkbox
                id="connecting_room"
                name="connecting_room"
                checked={formik.values.connecting_room}
                onChange={formik.handleChange}
              />
            }
            label="Connecting Room"
          />
          <FormControlLabel
            control={
              <Checkbox
                id="adjoining_room"
                name="adjoining_room"
                checked={formik.values.adjoining_room}
                onChange={formik.handleChange}
              />
            }
            label="Adjoining Room"
          />
          <FormControlLabel
            control={
              <Checkbox
                id="non_smoking_room"
                name="non_smoking_room"
                checked={formik.values.non_smoking_room}
                onChange={formik.handleChange}
              />
            }
            label="Non-Smoking Room"
          />
          <FormControlLabel
            control={
              <Checkbox
                id="extra_bed"
                name="extra_bed"
                checked={formik.values.extra_bed}
                onChange={formik.handleChange}
              />
            }
            label="Extra Bed"
          />
        </div>
        <div className="mt-6">
          <Button type="submit" variant="contained" color="primary">
            Update Booking
          </Button>
        </div>
      </form>
    </div>
  );
};

const ViewBooking = ({ selectedBooking, close }) => {
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const sections = [
    {
      title: 'Hotel Details',
      icon: <Hotel className="w-5 h-5" />,
      items: [
        { label: 'Hotel Name', value: selectedBooking?.hotelname },
        { label: 'Room Type', value: selectedBooking?.roomtype },
        { label: 'Room Basis', value: selectedBooking?.roombasis },
        { label: 'Rating', value: selectedBooking?.rating && `${selectedBooking.rating} Stars` },
        { label: 'Room Count', value: selectedBooking?.roomcount },
      ],
    },
    {
      title: 'Location',
      icon: <Place className="w-5 h-5" />,
      items: [
        { label: 'Destination', value: selectedBooking?.destination },
        { label: 'City', value: `${selectedBooking?.city}` },
        {
          label: 'Country',
          value: `${selectedBooking?.country}`,
        },
      ],
    },
    {
      title: 'Dates',
      icon: <CalendarToday className="w-5 h-5" />,
      items: [
        {
          label: 'Check-in',
          value:
            selectedBooking?.checkin_date &&
            dayjs(selectedBooking?.checkin_date).format('D MMM YYYY'),
        },
        {
          label: 'Check-out',
          value:
            selectedBooking?.checkout_date &&
            dayjs(selectedBooking?.checkout_date).format('D MMM YYYY'),
        },
        {
          label: 'Arrival Date',
          value:
            selectedBooking?.arrival_date &&
            dayjs(selectedBooking?.arrival_date).format('D MMM YYYY'),
        },
        {
          label: 'Cancellation Deadline',
          value:
            selectedBooking?.cxldeadline &&
            dayjs(selectedBooking?.cxldeadline).format('D MMM YYYY'),
        },
        { label: 'Nights', value: selectedBooking?.nights },
      ],
    },
    {
      title: 'Payment Details',
      icon: <Payment className="w-5 h-5" />,
      items: [
        {
          label: 'Total Price',
          value: formatCurrency(selectedBooking?.totalprice),
        },
        { label: 'Payment ID', value: selectedBooking?.payment_id },
        { label: 'Payment Type', value: selectedBooking?.payment_type },
        { label: 'Payment Status', value: selectedBooking?.status },
      ],
    },
    {
      title: 'Booking Information',
      icon: <Description className="w-5 h-5" />,
      items: [
        { label: 'Booking ID', value: selectedBooking?.id },
        { label: 'User ID', value: selectedBooking?.userid },
        { label: 'PNR', value: selectedBooking?.pnr },
        { label: 'Agency Reference', value: selectedBooking?.agency_reference },
        { label: 'Agency Remarks', value: selectedBooking?.agency_remarks },
      ],
    },
  ];

  const preferences = [
    { label: 'Late Arrival', value: selectedBooking?.is_late_arrival },
    { label: 'Connecting Room', value: selectedBooking?.connecting_room },
    { label: 'Adjoining Room', value: selectedBooking?.adjoining_room },
    { label: 'Non-Smoking Room', value: selectedBooking?.non_smoking_room },
    { label: 'Extra Bed', value: selectedBooking?.extra_bed },
  ];

  const persons = selectedBooking?.persons || [];

  const bookedBy = {
    title: 'Booked By',
    icon: <Description className="w-5 h-5" />,
    items: [
      // { label: "ID", value: selectedBooking?.bookedBy?.id },
      {
        label: 'Name',
        value: selectedBooking?.bookedBy?.first_name + ' ' + selectedBooking?.bookedBy?.last_name,
      },
      { label: 'Email', value: selectedBooking?.bookedBy?.email },
      // { label: "Contact No", value: selectedBooking?.bookedBy?.pnr },
      { label: 'Role', value: selectedBooking?.bookedBy?.role },
    ],
  };

  const company = {
    title: 'Company',
    icon: <Description className="w-5 h-5" />,
    items: [
      // { label: "ID", value: selectedBooking?.company?.id },
      { label: 'Name', value: selectedBooking?.company?.company_name },
      { label: 'Email', value: selectedBooking?.company?.email },
      // { label: "Contact No", value: selectedBooking?.bookedBy?.pnr },
      // { label: "Role", value: selectedBooking?.bookedBy?.role },
    ],
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <IconButton onClick={close}>
                <ArrowBack className="w-6 h-6 text-gray-600" />
              </IconButton>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Booking Details</h1>
                {/* <p className="text-gray-500">ID: {selectedBooking?.id}</p> */}
              </div>
            </div>
            <div className={`px-4 py-2 rounded-full ${getStatusColor(selectedBooking?.status)}`}>
              {selectedBooking?.status}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {sections?.map((section, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center space-x-2 mb-4">
                  {section?.icon}
                  <h2 className="text-lg font-semibold text-gray-800">{section?.title}</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {section?.items?.map(
                    (item, index) =>
                      item?.value && (
                        <div key={index} className="flex flex-col">
                          <span className="text-sm text-gray-500">{item?.label}</span>
                          <span className="font-medium text-gray-900">{item?.value}</span>
                        </div>
                      ),
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Guests Section */}
            {persons?.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Group className="w-5 h-5" />
                  <h2 className="text-lg font-semibold text-gray-800">Guests</h2>
                </div>
                <div className="space-y-3">
                  {persons?.map((person, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded-lg">
                      <div className="font-medium text-gray-900">
                        {`${person?.gender} ${person?.first_name} ${person?.last_name}`}
                      </div>
                      <div className="text-sm text-gray-500">Age: {person?.age}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Preferences Section */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Warning className="w-5 h-5" />
                <h2 className="text-lg font-semibold text-gray-800">Preferences</h2>
              </div>
              <div className="space-y-2">
                {preferences?.map((pref, index) => (
                  <div key={index} className="flex items-center justify-between p-2">
                    <span className="text-gray-600">{pref?.label}</span>
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        pref?.value ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {pref?.value ? 'Yes' : 'No'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Guest Summary */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center space-x-2 mb-4">
                <FamilyRestroom className="w-5 h-5" />
                <h2 className="text-lg font-semibold text-gray-800">Guest Summary</h2>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Adults</span>
                  <span className="font-medium text-gray-900">{selectedBooking?.adults}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Children</span>
                  <span className="font-medium text-gray-900">{selectedBooking?.childcount}</span>
                </div>
              </div>
            </div>

            {/* Booked by */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center space-x-2 mb-4">
                <SupportAgent className="w-5 h-5" />
                <h2 className="text-lg font-semibold text-gray-800">Booked By</h2>
              </div>
              <div className="space-y-2">
                {bookedBy?.items?.map((data, index) => (
                  <div key={index} className="flex items-center justify-between p-2">
                    <span className="text-gray-600">{data?.label}</span>
                    <span className="font-medium text-gray-900">{data?.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Company by */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Apartment className="w-5 h-5" />
                <h2 className="text-lg font-semibold text-gray-800">Company</h2>
              </div>
              <div className="space-y-2">
                {company?.items?.map((data, index) => (
                  <div key={index} className="flex items-center justify-between p-2">
                    <span className="text-gray-600">{data?.label}</span>
                    <span className="font-medium text-gray-900">{data?.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

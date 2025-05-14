import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  TextField,
  IconButton,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
} from '@mui/material';
import { Add, Delete, RestoreFromTrash } from '@mui/icons-material';
import { useEffect, useState } from 'react';
import {
  createHotelsRoomAPI,
  getHotelsRoomAPI,
  updateHotelsRoomAPI,
  deleteHotelsRoomAPI,
} from './PropertyAPI';
import toastr from 'toastr';

const currencies = [
  'SHP',
  'XCD',
  'CHF',
  'SLL',
  'HUF',
  'TWD',
  'XPF',
  'BBD',
  'NZD',
  'XOF',
  'TND',
  'EUR',
  'IDR',
  'CVE',
  'LAK',
  'USD',
  'UGX',
  'BIF',
  'ZAR',
  'LYD',
  'MXN',
  'XAF',
  'MKD',
  'CNY',
  'YER',
  'GBP',
  'SBD',
  'NOK',
  'DKK',
  'UZS',
  'EGP',
  'LKR',
  'BDT',
  'PEN',
  'SGD',
  'TRY',
  'AFN',
  'AWG',
  'CKD',
  'ZMW',
  'AUD',
  'AZN',
  'DJF',
  'KPW',
  'MUR',
  'COP',
  'MAD',
  'DZD',
  'SDG',
  'FJD',
  'NPR',
  'GEL',
  'PKR',
  'BWP',
  'LBP',
  'PGK',
  'DOP',
  'QAR',
  'MGA',
  'INR',
  'SYP',
  'SZL',
  'PYG',
  'UAH',
  'NAD',
  'AED',
  'BGN',
  'KHR',
  'IQD',
  'SEK',
  'CUC',
  'KGS',
  'RUB',
  'MYR',
  'STN',
  'CAD',
  'MWK',
  'SAR',
  'BAM',
  'ETB',
  'OMR',
  'MOP',
  'LSL',
  'ANG',
  'ISK',
  'ARS',
  'CRC',
  'THB',
  'HTG',
  'HNL',
  'BYN',
  'PHP',
  'GIP',
  'GNF',
  'BHD',
  'SRD',
  'CDF',
  'SOS',
  'CZK',
  'VUV',
  'KES',
  'RWF',
  'RON',
  'TTD',
  'GYD',
  'VND',
  'UYU',
  'HKD',
  'TMT',
  'MZN',
  'PAB',
  'ERN',
  'TZS',
  'KRW',
  'JOD',
  'MRU',
  'AOA',
  'KZT',
  'MDL',
  'FKP',
  'AMD',
  'WST',
  'JPY',
  'BOB',
  'CLP',
  'BMD',
  'SCR',
  'GTQ',
  'TJS',
  'GMD',
  'NGN',
  'BSD',
  'KWD',
  'MVR',
  'SSP',
  'IRR',
  'ALL',
  'BRL',
  'RSD',
  'BZD',
  'MMK',
  'BTN',
  'VES',
  'LRD',
  'JMD',
  'PLN',
  'KYD',
  'BND',
  'KMF',
  'TOP',
  'GHS',
  'ZWL',
  'MNT',
  'ILS',
  'NIO',
];

const RoomsForm = ({ roomFormModalOpen, closeRoomModal, hotel }) => {
  const [roomsData, setRoomsData] = useState([]);

  const closeModal = () => {
    closeRoomModal();
    setRoomsData([]); // Reset rooms data on modal close
  };

  const today = new Date().toISOString().split('T')[0]; // Today's date in YYYY-MM-DD format

  const formik = useFormik({
    initialValues: {
      rooms: [
        {
          hotel_code: hotel?.HotelID || hotel?.id,
          room_type: '',
          price: '',
          currency: 'EUR',
          from_date: today,
          to_date: today,
          deleted: false,
        },
      ],
    },
    enableReinitialize: true,
    validationSchema: Yup.object({
      rooms: Yup.array().of(
        Yup.object({
          room_type: Yup.string().required('Room type is required'),
          price: Yup.number()
            .typeError('Price must be a number')
            .min(0.01, 'Price must be greater than 0')
            .required('Price is required'),

          currency: Yup.string()
            .oneOf(currencies, 'Invalid currency')
            .required('Currency is required'),
          from_date: Yup.date()
            .min(today, 'From date must be today or later')
            .required('From date is required')
            .nullable(),
          to_date: Yup.date()
            .min(Yup.ref('from_date'), 'To date must be after from date')
            .required('To date is required')
            .nullable(),
        }),
      ),
    }),
    onSubmit: async (values) => {
      const roomsToCreate = values.rooms.filter((room) => !room.id && !room.deleted);
      const roomsToUpdate = values.rooms.filter((room) => room.id && !room.deleted);
      const roomsToDelete = values.rooms.filter((room) => room.deleted);

      try {
        // Create new rooms
        if (roomsToCreate.length > 0) {
          const createResponse = await createHotelsRoomAPI(hotel?.id, roomsToCreate);
          if (createResponse?.success) {
            toastr.success('Rooms created successfully');
            await fetchData();
            closeRoomModal();
            return;
          } else {
            toastr.error('Error creating rooms');
            return;
          }
        }

        // Delete rooms
        if (roomsToDelete.length > 0) {
          const room_ids = roomsToDelete.map((room) => room.id);
          const deleteResponse = await deleteHotelsRoomAPI(hotel?.id, room_ids);
          if (deleteResponse?.success) {
            toastr.success('Rooms deleted successfully');
            await fetchData();
            closeRoomModal();
            return;
          } else {
            toastr.error('Error deleting rooms');
            return;
          }
        }

        // Update existing rooms
        if (roomsToUpdate.length > 0) {
          const updateResponse = await updateHotelsRoomAPI(hotel?.id, roomsToUpdate);
          if (updateResponse?.success) {
            toastr.success('Rooms updated successfully');
            await fetchData();
            closeRoomModal();
            return;
          } else {
            toastr.error('Error updating rooms');
            return;
          }
        }

        closeModal();
      } catch (error) {
        toastr.error('Error processing rooms');
      }
    },
  });

  const handleAddRoom = () => {
    formik.setFieldValue('rooms', [
      ...formik.values.rooms,
      {
        room_type: '',
        price: '',
        currency: 'EUR',
        from_date: today,
        to_date: today,
        deleted: false,
      },
    ]);
  };

  const handleUndoDeletion = (index) => {
    formik.setFieldValue(`rooms[${index}].deleted`, false);
  };

  const handleRemoveRoom = (index) => {
    const room = formik.values.rooms[index];
    if (!room.id) {
      const newRooms = formik.values.rooms.filter((_, idx) => idx !== index);
      formik.setFieldValue('rooms', newRooms);
    } else {
      formik.setFieldValue(`rooms[${index}].deleted`, true);
    }
  };

  const fetchData = async () => {
    if (hotel?.id) {
      const roomResponse = await getHotelsRoomAPI(hotel?.id);
      if (roomResponse?.data) {
        const mappedData = roomResponse.data.map((room) => ({
          id: room.id || undefined,
          hotel_code: hotel?.HotelID || hotel?.id,
          room_type: room.room_type || '',
          price: room.price || '',
          currency: room.currency || '',
          from_date: room.from_date || today,
          to_date: room.to_date || today,
          deleted: false,
        }));

        setRoomsData(mappedData);
      }
    }
  };

  useEffect(() => {
    // Reset room data when hotel changes
    if (hotel?.id) {
      fetchData();
    }
  }, [hotel?.id]); // Re-run the effect when hotel ID changes

  useEffect(() => {
    if (roomsData.length > 0) {
      formik.setValues({ rooms: roomsData });
    } else {
      formik.setValues({
        rooms: [
          {
            id: undefined,
            hotel_code: hotel?.HotelID || hotel?.id,
            room_type: '',
            price: '',
            currency: 'EUR',
            from_date: today,
            to_date: today,
            deleted: false,
          },
        ],
      });
    }
  }, [roomsData]);

  return (
    // <Dialog
    //   PaperProps={{ elevation: 1 }}
    //   maxWidth="lg"
    //   open={roomFormModalOpen}
    //   onClose={closeRoomModal}
    // >
    //   <DialogTitle>Rooms</DialogTitle>
    //   <DialogContent>
        <form className="mt-5" onSubmit={formik.handleSubmit}>
          {formik.values.rooms.map((room, index) => (
            <div
              key={index}
              className={`flex gap-4 items-center my-2 ${
                room.deleted ? 'opacity-50 bg-gray-200' : ''
              }`}
            >
              <TextField
                fullWidth
                size="small"
                variant="outlined"
                label="Room Type"
                name={`rooms[${index}].room_type`}
                value={room.room_type}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.rooms?.[index]?.room_type &&
                  Boolean(formik.errors.rooms?.[index]?.room_type)
                }
                helperText={
                  formik.touched.rooms?.[index]?.room_type &&
                  formik.errors.rooms?.[index]?.room_type
                }
              />
              <TextField
                fullWidth
                size="small"
                variant="outlined"
                label="From Date"
                name={`rooms[${index}].from_date`}
                type="date"
                inputProps={{
                  min: today,
                }}
                value={room.from_date ? room.from_date?.split('T')[0] : today}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.rooms?.[index]?.from_date &&
                  Boolean(formik.errors.rooms?.[index]?.from_date)
                }
                helperText={
                  formik.touched.rooms?.[index]?.from_date &&
                  formik.errors.rooms?.[index]?.from_date
                }
              />
              <TextField
                fullWidth
                size="small"
                variant="outlined"
                label="To Date"
                name={`rooms[${index}].to_date`}
                type="date"
                inputProps={{
                  min: room.from_date ? room.from_date?.split('T')[0] : today,
                }}
                value={room.to_date ? room.to_date?.split('T')[0] : today}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.rooms?.[index]?.to_date &&
                  Boolean(formik.errors.rooms?.[index]?.to_date)
                }
                helperText={
                  formik.touched.rooms?.[index]?.to_date && formik.errors.rooms?.[index]?.to_date
                }
              />

              <TextField
                fullWidth
                size="small"
                variant="outlined"
                label="Price"
                name={`rooms[${index}].price`}
                value={room.price}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.rooms?.[index]?.price &&
                  Boolean(formik.errors.rooms?.[index]?.price)
                }
                helperText={
                  formik.touched.rooms?.[index]?.price && formik.errors.rooms?.[index]?.price
                }
              />
              <FormControl
                fullWidth
                size="small"
                variant="outlined"
                error={
                  formik.touched.rooms?.[index]?.currency &&
                  Boolean(formik.errors.rooms?.[index]?.currency)
                }
              >
                <InputLabel>Currency</InputLabel>
                <Select
                  disabled
                  label="Currency"
                  name={`rooms[${index}].currency`}
                  value={room.currency}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                >
                  {currencies.map((currency, i) => (
                    <MenuItem key={i} value={currency}>
                      {currency}
                    </MenuItem>
                  ))}
                </Select>
                {formik.touched.rooms?.[index]?.currency &&
                  formik.errors.rooms?.[index]?.currency && (
                    <div className="text-red-600 text-sm">
                      {formik.errors.rooms?.[index]?.currency}
                    </div>
                  )}
              </FormControl>
              {room.deleted ? (
                <IconButton onClick={() => handleUndoDeletion(index)}>
                  <RestoreFromTrash />
                </IconButton>
              ) : (
                <IconButton onClick={() => handleRemoveRoom(index)}>
                  <Delete />
                </IconButton>
              )}
            </div>
          ))}
          <div className="flex justify-between mt-7">
            <Button variant="contained" color="primary" onClick={handleAddRoom}>
              <Add />
              Add Room
            </Button>
            <div className="flex items-center gap-4">
              <Button onClick={closeModal} variant="contained" color="error">
                Cancel
              </Button>
              <Button type="submit" variant="contained" color="primary">
                Save
              </Button>
            </div>
          </div>
        </form>
    //   </DialogContent>
    // </Dialog>
  );
};

export default RoomsForm;

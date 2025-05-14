/* eslint-disable no-unused-expressions */
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControl,
  FormLabel,
  TextField,
  Typography
} from '@mui/material';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { fetchHotelListAction, updateRoomPriceAction } from 'src/redux/middleware';

const PreviewModal = ({ openPreviewModal, setOpenPreviewModal, hotelData }) => {
  const [makePriceEditable, setMakePriceEditable] = useState([]);
  const [priceChangeData, setPriceChangeData] = useState([]);
  const dispatch = useDispatch();
  const { hotel_name, go_global_hotel_code, rooms } = hotelData;
  const handleClose = () => {
    setOpenPreviewModal(false);
  };
  useEffect(() => {
    if (!rooms?.room_types) {
      setTimeout(() => {
        setOpenPreviewModal(false);
        return
      }, 1500);
    }
  }, [rooms.room_types])
  const handleSave = () => {
    // Add save logic here
    priceChangeData.forEach((item) => {
      if (item.isSubmit) {
        delete item.isSubmit;
        dispatch(updateRoomPriceAction({ ...item, hotel_id: go_global_hotel_code })).then((res) => {
          handleClose();

        });
      }
    })
  };

  const checkIsEditable = (id, array) => {
    const index = priceChangeData && priceChangeData?.findIndex((item) => item.id === id);
    if (index !== -1 && !priceChangeData[index].isSubmit) {
      return true;
    }
    return false;
  }

  useEffect(() => {
    return () => {
      dispatch(fetchHotelListAction())
    }
  }, [])

  return (
    <Dialog
      open={openPreviewModal}
      onClose={handleClose}
      closeAfterTransition
      fullWidth
      maxWidth="lg"
    >
      <DialogTitle>{hotel_name}</DialogTitle>
      <DialogContent>
        <Box sx={{ mt: 2 }}>
          {rooms?.room_types ? rooms?.room_types?.map((room, index) => {
            const editable = checkIsEditable(room.id);
            const findIndex = priceChangeData?.findIndex((item) => item.id === room.id);
            return (
              <Box
                key={room.id}
                sx={{
                  mt: 2,
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 4,
                  borderBottom: '.1px solid lightgrey',
                  paddingBottom: '10px',
                }}
              >
                <Typography
                  variant="body1"
                  component="p"
                  flex={1}
                  alignItems={'center'}
                  display="flex"
                >
                  Room Type: {room.room_type}
                </Typography>
                <FormControl
                  sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    gap: 2,
                    alignItems: 'center',
                  }}
                >
                  <FormLabel>Price :</FormLabel>
                  <TextField
                    type="number"
                    label=""
                    value={priceChangeData[findIndex]?.price || room?.price || '-'}
                    disabled={!checkIsEditable(room?.id)}
                    size="small"
                    sx={{
                      '& .MuiInputBase-root  > fieldset': {
                        border: checkIsEditable(room?.id) ? '1px solid black' : 'none',
                      },
                    }}
                    InputProps={{
                      style: checkIsEditable(room?.id) ? {} : { border: 'none' },
                    }}
                    onChange={(e) => {
                      // const newRooms = rooms?.room_types.map((r) => {
                      //   if (r.room_id === room.room_id) {
                      //     return { ...r, price: e.target.value };
                      //   }
                      //   return r;
                      // });
                      // let data = priceChangeData || [];
                      const findIndex = priceChangeData ? priceChangeData.findIndex((item) => item?.id === room?.id) : -1
                      if (findIndex != -1) {
                        const newArray = priceChangeData.map((item, index) => {
                          if (index === findIndex) {
                            return {
                              ...item,
                              price: e.target.value,
                              isSubmit: false
                            };
                          }
                          return item;
                        })
                        setPriceChangeData(newArray);

                      }
                      // setHotelData({ ...hotelData, rooms: newRooms });
                    }}
                  />
                </FormControl>

                {checkIsEditable(room.id) ? (
                  <Button
                    variant="contained"
                    onClick={() => {
                      const arrayData = priceChangeData.map((item) => {
                        if (item.id === room.id && item.price) {
                          return { ...item, isSubmit: true };
                        }
                        return item;
                      })
                      setPriceChangeData(arrayData);
                      setMakePriceEditable(null);
                    }}
                    size="small"
                  >
                    Save
                  </Button>
                ) : (
                  <Button
                    variant="contained"
                    onClick={() => {
                      const findIndex = priceChangeData ? priceChangeData.findIndex((item) => item?.id === room?.id) : -1
                      setMakePriceEditable(room)
                      if (findIndex == -1) {
                        setPriceChangeData(
                          [...priceChangeData,
                          { ...room, isSubmit: false }
                          ]
                        );
                      }
                      else {
                        setPriceChangeData(priceChangeData.map((item) => {
                          if (item.id === room.id) {
                            return { ...item, isSubmit: false };
                          }
                          return item;
                        }));
                      }
                    }}
                    size="small"
                  >
                    Edit
                  </Button>
                )}
              </Box>
            )
          }) : <Typography>No rooms found</Typography>}
        </Box>
        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
          <Button onClick={handleClose} sx={{ mr: 1 }}>
            Cancel
          </Button>
          <Button onClick={handleSave} variant="contained">
            Save
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default PreviewModal;

import React, { useState } from 'react';
import ProductPerformance from '../User/comp/ProductPerformance';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material';

const HotelBooking = () => {
  const [open, setOpen] = useState(false);
  const data = [
    {
      id: '1',
      name: 'admin',
    },
    {
      id: '2',
      name: 'user',
    },
    {
      id: '3',
      name: 'liberty manager',
    },
    {
      id: '4',
      name: 'ceo',
    },
  ];

  const handleDialogToggle = () => {
    setOpen((prev) => !prev);
  };

  return (
    <>
      <ProductPerformance
        products={data}
        allHeaders={['Id', 'Name', 'Actions']}
        type={'hotel-booking'}
        handleView={handleDialogToggle}
      />

      <Dialog
        fullWidth
        maxWidth="md"
        scroll="paper"
        open={open}
        onClose={handleDialogToggle}
        aria-labelledby="scroll-dialog-title"
        aria-describedby="scroll-dialog-description"
      >
        <DialogTitle id="scroll-dialog-title">Hotel Bookings</DialogTitle>
        <DialogContent dividers sx={{ maxHeight: '40vh' }}>
          {[...new Array(50)]
            .map(
              () => `Cras mattis consectetur purus sit amet fermentum.
Cras justo odio, dapibus ac facilisis in, egestas eget quam.
Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
Praesent commodo cursus magna, vel scelerisque nisl consectetur et.`,
            )
            .join('\n')}
        </DialogContent>
        <DialogActions>
          <Button variant="contained" onClick={handleDialogToggle}>
            close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default HotelBooking;

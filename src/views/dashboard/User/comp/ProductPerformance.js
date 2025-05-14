import {
  Backdrop,
  Box,
  Button,
  Fade,
  Modal,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import dayjs from 'dayjs';
import { Fragment, useState } from 'react';

const DeleteConfirmationModal = ({ open, handleClose, handleConfirm }) => (
  <Modal
    open={open}
    onClose={handleClose}
    closeAfterTransition
    BackdropComponent={Backdrop}
    BackdropProps={{ timeout: 500 }}
  >
    <Fade in={open}>
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 400,
          bgcolor: 'background.paper',
          border: '2px solid #000',
          boxShadow: 24,
          p: 4,
        }}
      >
        <Typography variant="h6">Confirm Deletion</Typography>
        <Typography sx={{ mt: 2 }}>Do you really want to delete this item?</Typography>
        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
          <Button onClick={handleClose} sx={{ mr: 1 }}>
            Cancel
          </Button>
          <Button onClick={handleConfirm} variant="contained" color="secondary">
            Delete
          </Button>
        </Box>
      </Box>
    </Fade>
  </Modal>
);

const ProductPerformance = ({
  products = [],
  handleDelete = () => { },
  handleEdit = () => { },
  handleCreate,
  allHeaders = [],
  type,
  fetchPermissions,
  handleView = () => { },
}) => {
  const [open, setOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleOpen = (productUuid) => {
    setSelectedProduct(productUuid);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedProduct(null);
  };

  const handleConfirm = () => {
    handleDelete(selectedProduct);
    handleClose();
  };

  const renderActionButtons = (product) => type !== "itinerary" && (
    <Fragment>
      {type !== 'creditusage' && type !== 'booking' && <Button onClick={() => handleEdit(product)}>Edit</Button>}
      {type !== 'hotel-booking' || type !== 'booking' && (
        <Button onClick={() => handleOpen(type === 'users' ? product?.uuid : product.id)}>Delete</Button>
      )}
      {(type === 'hotel-booking' || type === 'booking' || type === 'creditusage') && (
        <Button variant="contained" onClick={() => handleView(product)}>
          View
        </Button>
      )}
    </Fragment>
  );

  const renderTableRows = () => {
    return products.map((product) => (
      <TableRow key={product.id}>
        <TableCell>
          <Typography sx={{ fontSize: '15px', fontWeight: 500 }}>{product.id}</Typography>
        </TableCell>
        <TableCell>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Box>
              <Typography variant="subtitle2" fontWeight={600}>
                {type === 'users' ? product.first_name : product.name}
                {type === 'booking' && product?.hotelname}
                {type === 'creditusage' && (product?.user?.first_name + " " + product?.user?.last_name)}
              </Typography>
            </Box>
          </Box>
        </TableCell>
        {type === 'booking' && (
          <Fragment>
            <TableCell>
              <Typography color="textSecondary" variant="subtitle2" fontWeight={400}>
                {product?.checkin_date && dayjs(product?.checkin_date).format('D MMM YYYY')}
              </Typography>
            </TableCell>
            <TableCell>
              <Typography color="textSecondary" variant="subtitle2" fontWeight={400}>
                {product?.checkout_date && dayjs(product?.checkout_date).format('D MMM YYYY')}
              </Typography>
            </TableCell>
            <TableCell>
              <Typography color="textSecondary" variant="subtitle2" fontWeight={400}>
                {product?.totalprice}
              </Typography>
            </TableCell>
            <TableCell>
              <Typography color="textSecondary" variant="subtitle2" fontWeight={400}>
                {product?.payment_type}
              </Typography>
            </TableCell>
          </Fragment>
        )}
        {type === 'creditusage' && (
          <Fragment>
            <TableCell>
              <Typography color="textSecondary" variant="subtitle2" fontWeight={400}>
                {product?.user?.email}
              </Typography>
            </TableCell>
            <TableCell>
              <Typography color="textSecondary" variant="subtitle2" fontWeight={400}>
                {product?.total_credit}
              </Typography>
            </TableCell>
            <TableCell>
              <Typography color="textSecondary" variant="subtitle2" fontWeight={400}>
                {product?.credit}
              </Typography>
            </TableCell>
            <TableCell>
              <Typography color="textSecondary" variant="subtitle2" fontWeight={400}>
                {product?.used_credit}
              </Typography>
            </TableCell>
          </Fragment>
        )}
        {type === 'users' && (
          <Fragment>
            <TableCell>
              <Typography color="textSecondary" variant="subtitle2" fontWeight={400}>
                {product.email}
              </Typography>
            </TableCell>
            <TableCell>
              <Typography color="textSecondary" variant="subtitle2" fontWeight={400}>
                {product.role}
              </Typography>
            </TableCell>
          </Fragment>
        )}
        <TableCell>{renderActionButtons(product)}</TableCell>
      </TableRow>
    ));
  };

  return (
    <Box sx={{ overflow: 'auto', width: { xs: '280px', sm: 'auto' } }}>
      <Table sx={{ whiteSpace: 'nowrap', mt: 2 }}>
        <TableHead>
          <TableRow>
            {allHeaders.map((header) => (
              <TableCell key={header}>
                <Typography variant="subtitle2" fontWeight={600}>
                  {header}
                </Typography>
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>{renderTableRows()}</TableBody>
      </Table>
      <DeleteConfirmationModal
        open={open}
        handleClose={handleClose}
        handleConfirm={handleConfirm}
      />
    </Box>
  );
};

export default ProductPerformance;

import {
  AccountBalance,
  Add,
  Business,
  Delete,
  Edit,
  Email,
  FileDownload,
  History,
  LocationOn,
  MoreVert,
  Paid,
  People,
  Percent,
  Receipt,
  Remove,
  TrendingDown,
  TrendingUp,
  Visibility,
} from '@mui/icons-material';
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Drawer,
  Grid,
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Modal,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import { G, PDFDownloadLink } from '@react-pdf/renderer';
import { MaterialReactTable } from 'material-react-table';
import { useEffect, useMemo, useState } from 'react';
import PageContainer from 'src/components/container/PageContainer';
import DashboardCard from 'src/components/shared/DashboardCard';
import {
  createCategoryApi,
  deleteCategoryApi,
  downloadCompanyCreditReport,
  fetchCategoriesApi,
  fetchcategoryDataAsync,
  getCreditDetailsByIdAPI,
  updateCategoryApi,
  updateCreditAsync,
} from 'src/redux/services';
import toastr from 'toastr';
import * as XLSX from 'xlsx';
import { setCompanyMarkupAsync } from '../DashboardAPI';
import SquareSwitch from './MySwitch';
import PDFReports from './PdfReports';
import { formatCurrency } from 'src/utils/helper';
import { getValue } from '@testing-library/user-event/dist/utils';
import { statusData } from 'src/views/utilities/helper';
import { showConfirmation } from 'src/components/shared/showConfirmation';

const CategoryMasters = () => {
  const [categoryDataData, setCategoryData] = useState([]);

  const [openCategoryModal, setOpenCategoryModal] = useState({
    open: false,
    data: null,
  });
  const [categoryName, setCategoryName] = useState('');
  const [categoryNameError, setCategoryNameError] = useState('');
  const open = Boolean(openCategoryModal.open);

  const handleStatusChange = async (value, data) => {
    const payload = {
      status: value ? 1 : 0,
      id: data?.id,
      name: data?.name,
    };
    const response = await updateCategoryApi(data?.id, payload);
    if (response) {
      fetchData();
    }
  };
  const columns = useMemo(
    () => [
      {
        accessorKey: 'name',
        header: 'Category Name',
        size: 250,
        flex: 1,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        // size: 150,
        Cell: ({ cell }) => {
          console.log('cellasasd', cell.getValue(), cell.row?.original?.id);
          return (
            <Switch
              checked={cell.getValue() == 1}
              color="success"
              inputProps={{ 'aria-label': 'controlled' }}
              size="small"
              onChange={(e) => handleStatusChange(e.target.checked, cell.row.original)}
              // value={cell.getValue()}
            />
          );
        },
      },
      {
        id: 'actions',
        header: 'Actions',
        // size: 224,
        Cell: ({ row }) => {
          return (
            <>
              <IconButton onClick={() => handleOpenCategoryModal(row.original)}>
                <Edit />
              </IconButton>
              <IconButton onClick={() => deleteCategoryConfirmation(row.original)}>
                <Delete />
              </IconButton>
            </>
          );
        },
      },
    ],
    [],
  );

  const closeCategoryModal = () => {
    setOpenCategoryModal({
      open: false,
      data: null,
    });
  };
  const handleOpenCategoryModal = (data) => {
    setOpenCategoryModal({
      open: true,
      data: data || null,
    });
    setCategoryName(data?.name || '');
  };

  const confirmDeleteCategory = async (data) => {
    const response = await deleteCategoryApi(data.id);
      fetchData();
  };
  const deleteCategoryConfirmation = (data) => {
    showConfirmation(
      'Delete Category',
      'Are you sure you want to delete this category?',
      'Yes',
      'No',
      'warning',
      () => {
        confirmDeleteCategory(data);
      },
    );
  };
  const handleSubmitCategory = async () => {
    try {
      if (!categoryName) {
        setCategoryNameError('Category name is required');
        return;
      }
      setCategoryNameError('');
      const payload = {
        name: categoryName,

      };
      if (openCategoryModal.data) {
        // payload.id = openCategoryModal.data.id;
        payload.status = openCategoryModal.data.status;
        payload.id = openCategoryModal.data.id;
        const response = await updateCategoryApi(openCategoryModal.data.id, payload);
        if (response) {
          closeCategoryModal();
        }
      } else {
        const response = await createCategoryApi(payload);
        if (response) {
          closeCategoryModal();
        }
      }
      fetchData();
      // setCategoryData(response);
    } catch (error) {
      console.error('Error:', error);
    }
  };
  const fetchData = async () => {
    // const query = {
    //   from_date: from_date || '',
    //   to_date: to_date || '',
    // };
    const response = await fetchCategoriesApi();
    if (response) {
      setCategoryData(response);
    }
    // setCategoryData(response);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // const downloadExcel = (data) => {
  //   try {
  //     const wb = XLSX.utils.book_new();

  //     // Prepare consolidated addition/deduction records
  //     const consolidatedAdditionDeductionRecords = [];
  //     const consolidatedBookingRecords = [];

  //     data?.forEach((company) => {
  //       // Process Addition Records
  //       const additionRecords = (company?.companycreditAdditionRecords || []).map((record) => ({
  //         ...record,
  //         type: 'Addition',
  //         company_name: company.company_name,
  //       }));

  //       // Process Deduction Records
  //       const deductionRecords = (company?.creditDeductionRecords || []).map((record) => ({
  //         ...record,
  //         type: 'Deduction',
  //         company_name: company.company_name,
  //       }));

  //       // Combine and sort addition/deduction records by created_at (latest first)
  //       const allAdditionDeductionRecords = [...additionRecords, ...deductionRecords].sort(
  //         (a, b) => new Date(b.created_at) - new Date(a.created_at),
  //       );

  //       allAdditionDeductionRecords.forEach((record) => {
  //         consolidatedAdditionDeductionRecords.push([
  //           record.company_name,
  //           record.type,
  //           record.id,
  //           record.company_id,
  //           record.credit,
  //           new Date(record.created_at).toLocaleString(),
  //         ]);
  //       });

  //       // Process Booking Records and sort by booking_date (latest first)
  //       const sortedBookingRecords = (company?.bookingDeductionDetails || []).sort(
  //         (a, b) => new Date(b.booking_date) - new Date(a.booking_date),
  //       );

  //       sortedBookingRecords.forEach((record) => {
  //         consolidatedBookingRecords.push([
  //           company.company_name,
  //           record.booking_id,
  //           new Date(record.booking_date).toLocaleString(),
  //           record.price,
  //           record.payment_type,
  //           record.user.email,
  //           record.user.role,
  //         ]);
  //       });
  //     });

  //     // Addition/Deduction Sheet
  //     const additionDeductionSheetData = [
  //       ['Company Name', 'Type', 'Credit ID', 'Company ID', 'Credit', 'Created At'],
  //       ...consolidatedAdditionDeductionRecords,
  //     ];
  //     const additionDeductionWs = XLSX.utils.aoa_to_sheet(additionDeductionSheetData);
  //     additionDeductionWs['!cols'] = [
  //       { wch: 25 }, // Company Name
  //       { wch: 15 }, // Type
  //       { wch: 15 }, // Credit ID
  //       { wch: 15 }, // Company ID
  //       { wch: 15 }, // Credit
  //       { wch: 25 }, // Created At
  //     ];
  //     XLSX.utils.book_append_sheet(wb, additionDeductionWs, 'Additions-Deductions');

  //     // Booking Records Sheet
  //     const bookingSheetData = [
  //       [
  //         'Company Name',
  //         'Booking ID',
  //         'Booking Date',
  //         'Price',
  //         'Payment Type',
  //         'Agent Email',
  //         'Agent Role',
  //       ],
  //       ...consolidatedBookingRecords,
  //     ];
  //     const bookingWs = XLSX.utils.aoa_to_sheet(bookingSheetData);
  //     bookingWs['!cols'] = [
  //       { wch: 25 }, // Company Name
  //       { wch: 15 }, // Booking ID
  //       { wch: 25 }, // Booking Date
  //       { wch: 15 }, // Price
  //       { wch: 20 }, // Payment Type
  //       { wch: 30 }, // User Email
  //       { wch: 15 }, // User Role
  //     ];
  //     XLSX.utils.book_append_sheet(wb, bookingWs, 'Booking Details');

  //     // Generate filename with timestamp
  //     const filename = `company_credits_report_${
  //       new Date().toISOString().replace(/:/g, '-').split('.')[0]
  //     }.xlsx`;

  //     XLSX.writeFile(wb, filename);
  //   } catch (error) {
  //     console.error('Excel download error:', error);
  //     toastr.error('Failed to download Excel report');
  //   }
  // };

  return (
    <PageContainer title="Category Masters" description="This is Category Masters">
      <DashboardCard title="Category Masters">
        {/* <div className="flex items-center justify-between"> */}
        {/* <div className="flex items-center gap-4 my-3">
            <TextField
              label="From"
              type="date"
              value={from_date}
              onChange={(e) => setFromDate(e.target.value)}
              InputLabelProps={{
                shrink: true,
              }}
              size="small"
            />
            <TextField
              label="To"
              type="date"
              value={to_date}
              onChange={(e) => setToDate(e.target.value)}
              InputLabelProps={{
                shrink: true,
              }}
              inputProps={{
                min: from_date || undefined,
              }}
              size="small"
            />
            {(from_date || to_date) && (
              <Button variant="contained" size="small" onClick={handleClearFilters}>
                Clear Filters
              </Button>
            )}
          </div> */}

        <Box display="flex" justifyContent="flex-end" alignItems="center" mb={2}>
          <Button
            variant="contained"
            size="small"
            onClick={()=>handleOpenCategoryModal()}
            startIcon={<Add />}
          >
            Add Category
          </Button>
        </Box>

        {/* </div> */}

        <MaterialReactTable columns={columns} data={categoryDataData || []} />

        {/* <Modal
          open={markupModalOpen}
          onClose={closeMarkupModal}
          aria-labelledby="markup-modal"
          aria-describedby="modal-to-apply-markup"
        >
          <Box className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 bg-white shadow-lg rounded-lg p-4">
            <h2 id="markup-modal" className="text-lg font-semibold mb-7">
              Apply Markup for {editableRow?.company_name}
            </h2>
            <div className="flex flex-col gap-3">
              <TextField
                variant="outlined"
                type="number"
                label="Markup Percentage"
                value={markupPercentage}
                onChange={(e) => {
                  const value = e.target.value;
                  // Ensure the value is a number and within the range [0, 100]
                  if (value >= 0 && value <= 100) {
                    setMarkupPercentage(value);
                    setMarkupError('');
                  } else {
                    setMarkupError('Value must be between 0 and 100');
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'e') {
                    e.preventDefault();
                  }
                }}
                inputProps={{ min: 0, max: 100 }}
                fullWidth
                size="small"
              />

              <div className="flex gap-2 justify-end">
                <Button variant="contained" color="error" onClick={closeMarkupModal}>
                  Cancel
                </Button>
                <Button variant="contained" color="primary" onClick={applyMarkup}>
                  Apply
                </Button>
              </div>
            </div>
          </Box>
        </Modal> */}

        <Drawer
          anchor="right"
          open={openCategoryModal.open}
          onClose={closeCategoryModal}
          variant="temporary"
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            '& .MuiDrawer-paper': {
              width: '100%',
              maxWidth: '400px',
            },
          }}
        >
          <Box
            spacing={2}
            padding={2}
            border={1}
            height={'100%'}
            display="flex"
            flexDirection="column"
          >
            <Typography variant="h6" gutterBottom>
              {openCategoryModal.data ? 'Edit Category' : 'Add Category'}
            </Typography>
            <Box container spacing={2} flex={1} py={2}>
              <TextField
                label="Category Name"
                variant="outlined"
                fullWidth
                name="name"
                value={categoryName || ''}
                onChange={(e) => {
                  setCategoryName(e.target.value);
                }}
                error={!!categoryNameError}
                helperText={categoryNameError}
                onBlur={() => {
                  if (!categoryName) {
                    setCategoryNameError('Category name is required');
                  } else {
                    setCategoryNameError('');
                  }
                }}
              />
            </Box>

            <Button
              variant="contained"
              color="primary"
              fullWidth
              onClick={() => {
                // Handle save logic here
                handleSubmitCategory();
                // closeCategoryModal();
              }}
            >
              Save
            </Button>
          </Box>
        </Drawer>
      </DashboardCard>
    </PageContainer>
  );
};

export default CategoryMasters;

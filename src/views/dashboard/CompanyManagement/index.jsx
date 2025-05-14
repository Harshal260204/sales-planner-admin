import { Done, Delete, DoneAll, Percent, Close } from '@mui/icons-material';
import ReviewsIcon from '@mui/icons-material/Reviews';
import {
  Box,
  Button,
  FormHelperText,
  IconButton,
  MenuItem,
  Modal,
  Stack,
  TextField,
} from '@mui/material';
import { MaterialReactTable } from 'material-react-table';
import { useEffect, useState } from 'react';
import DashboardCard from 'src/components/shared/DashboardCard';
import toastr from 'toastr';
import {
  deleteCompanyAPI,
  getAllCompaniesAPI,
  getAllCountriesFromDBAPI,
  setCompanyMarkupAsync,
  updateCompanyAPI,
} from '../DashboardAPI';
import PageContainer from 'src/components/container/PageContainer';
import * as Yup from 'yup';
import { useFormik } from 'formik';

const Company = () => {
  const [companies, setCompanies] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [markupError, setMarkupError] = useState('');
  const [markupPercentage, setMarkupPercentage] = useState(15);
  const [markupModalOpen, setMarkupModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);

  const validationSchema = Yup.object({
    company_name: Yup.string().required('Company name is required'),
    email: Yup.string()
      .email('Invalid email address')
      .matches(
        /^[a-zA-Z0-9]+([._-]?[a-zA-Z0-9]+)*@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        'Invalid email address: no special characters or consecutive periods allowed',
      )
      .required('Email is required'),
    address: Yup.string().required('Address is required'),
    city: Yup.string().required('City is required'),
    state: Yup.string().required('State is required'),
    pincode: Yup.string()
        .matches(/^\d+$/, "Zipcode must be a number")
        .min(3, "Zipcode must be at least 3 characters")
        .max(10, "Zipcode cannot exceed 10 characters")
        .required("Zipcode is required"),
    country_name: Yup.string().required('Please select a country'),
  });

  const formik = useFormik({
    initialValues: {
      id: selectedCompany?.id || null,
      company_name: selectedCompany?.company_name || '',
      email: selectedCompany?.email || '',
      address: selectedCompany?.address || '',
      city: selectedCompany?.city || '',
      state: selectedCompany?.state || '',
      pincode: selectedCompany?.pincode || '',
      country_name: selectedCompany?.country_name?.toLocaleLowerCase() || '',
      is_verified: selectedCompany?.is_verified || '0',
      is_approved: selectedCompany?.is_approved || '0',
    },
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      setLoading(true);
      updateStatus(values, 'review');
      closeReviewModal();
      setLoading(false);
    },
  });

  const handleCompanyReject = () => {
    updateStatus(selectedCompany, 'reject');
    closeReviewModal();
  };

  const closeReviewModal = () => {
    setReviewModalOpen(false);
  };

  const closeMarkupModal = () => {
    setMarkupModalOpen(false);
    setMarkupPercentage(15);
  };

  const applyMarkup = async () => {
    if (Number(markupPercentage) <= 0) {
      setMarkupError('Markup percentage must be greater than 0');
      return;
    }

    const payload = {
      company_id: selectedCompany.id,
      markup: Number(markupPercentage),
    };

    const response = await setCompanyMarkupAsync(payload);

    if (response?.success) {
      toastr.success(response?.message);
      fetchCompanies();
    } else {
      toastr.error(response?.message);
    }

    setMarkupModalOpen(false);
    setMarkupPercentage(0);
  };

  const openReviewModal = (company) => {
    setSelectedCompany(company);
    setReviewModalOpen(true);
  };

  const openMakupModal = (company) => {
    setSelectedCompany(company);
    setMarkupError('');
    setMarkupModalOpen(true);
  };

  const fetchCompanies = async () => {
    const response = await getAllCompaniesAPI();
    console.log('response', response);
    const sortedResponse = response?.sort((a, b) => b.id - a.id);
    const countryData = await getAllCountriesFromDBAPI();
    const countryList = countryData?.map((country) => country.country).sort();
    setCountries(countryList);
    setCompanies(sortedResponse || []);
  };

  useEffect(() => {
    fetchCompanies();
    
  }, []);

  const updateStatus = async (data = {}, type = '') => {
    let payload;
    if (type === 'review') {
      payload = { ...data, is_verified: '1' };
    } else if (type === 'verify') {
      payload = { ...data, is_verified: '1' };
    } else if (type === 'approve') {
      payload = { ...data, is_approved: '1' };
    } else {
      payload = { ...data, is_verified: '1', is_approved: '2' };
    }
    const response = await updateCompanyAPI(payload?.id, payload);
    if (response?.success) {
      toastr.success(
        type === 'verify' || type === 'review'
          ? 'Company verified'
          : type === 'approve'
          ? 'Company Approved'
          : 'Company Rejected',
      );
    } else {
      console.error('Error:', response.error);
      toastr.error(response.message);
      return;
    }
    fetchCompanies();
  };

  const deleteCompany = async () => {
    const response = await deleteCompanyAPI(selectedCompany?.id);
    if (response?.success) {
      toastr.success('Company deleted successfully');
      fetchCompanies();
    } else {
      toastr.error(response?.message || 'Failed to delete company');
    }
    setDeleteModalOpen(false);
  };

  const deleteCompanyConfirmation = (company) => {
    setSelectedCompany(company);
    setDeleteModalOpen(true);
  };

  const columns = [
    { accessorKey: 'company_name', header: 'Company Name' },
    { accessorKey: 'email', header: 'Email' },
    { accessorKey: 'country_name', header: 'Country' },
    {
      accessorKey: 'markup',
      header: 'Markup',
      Cell: ({ row }) => {
        return row.original.markup ? `${row.original.markup}%` : '-';
      },
    },
    {
      accessorKey: 'is_verified',
      header: 'Verified',
      Cell: ({ row }) => (row.original.is_verified == 0 ? 'No' : 'Yes'),
    },
    {
      accessorKey: 'is_approved',
      header: 'Approved',
      Cell: ({ row }) => (row.original.is_approved == 0 ? 'No' : 'Yes'),
    },
    {
      accessorKey: 'actionOrder',
      header: 'Actions',
      Cell: ({ row }) => {
        const { is_verified, is_approved, markup } = row.original;
        const renderReviewActions = () => (
          <IconButton onClick={() => openReviewModal(row.original, 'review')} title="Review & Verify">
            <Done />
          </IconButton>
        );

        // const renderVerifiedActions = () => (
        //   <IconButton onClick={() => updateStatus(row.original, 'verify')} title="Verify">
        //     <Done />
        //   </IconButton>
        // );

        const renderApprovedActions = () => (
          <IconButton onClick={() => updateStatus(row.original, 'approve')} title="Approve">
            <DoneAll />
          </IconButton>
        );

        const renderAddMarkupAction = () => (
          <IconButton onClick={() => openMakupModal(row.original)} title="Add Markup">
            <Percent />
          </IconButton>
        );

        const renderDeleteCompanyAction = () => (
          <IconButton
            onClick={() => deleteCompanyConfirmation(row.original)}
            title="Delete Company"
          >
            <Delete />
          </IconButton>
        );
        return (
          <>
            {is_verified == '1' &&
              is_approved != '0' &&
              (is_approved == '1' ? (
                <span className="bg-green-200 px-2 py-1 rounded">Approved</span>
              ) : (
                <span className="bg-red-200 px-2 py-1 rounded">Rejected</span>
              ))}
            {is_verified == '0' && renderReviewActions()}
            {/* {is_verified == '0' && renderVerifiedActions()} */}
            {is_verified == '1' && is_approved == '0' && markup <= 0 && renderAddMarkupAction()}
            {is_verified == '1' && markup > 0 && is_approved == '0' && renderApprovedActions()}

            {renderDeleteCompanyAction()}
          </>
        );
      },
    },
  ];

  return (
    <PageContainer title="Company Management">
      <DashboardCard title="Company">
        <MaterialReactTable
          columns={columns}
          data={companies || []}
          enableFullScreenToggle={false}
        />
      </DashboardCard>

      <Modal
        open={reviewModalOpen}
        onClose={closeReviewModal}
        aria-labelledby="review-modal"
        aria-describedby="modal-to-apply-markup"
      >
        <Box className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 bg-white shadow-lg rounded-lg p-4">
          <Stack mb={2} direction="row" justifyContent="space-between" alignItems="center">
            <h2 id="review-modal" className="text-lg font-semibold">
              Verify or reject company
            </h2>

            <IconButton onClick={closeReviewModal}>
              <Close className="primary-text-color" />
            </IconButton>
          </Stack>

          <div className="flex flex-col gap-5">
            <TextField
              size="small"
              disabled
              label="Email"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              fullWidth
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
            />

            <TextField
              size="small"
              label="Company Name"
              name="company_name"
              value={formik.values.company_name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              fullWidth
              error={formik.touched.company_name && Boolean(formik.errors.company_name)}
              helperText={formik.touched.company_name && formik.errors.company_name}
            />

            <TextField
              size="small"
              label="Address"
              name="address"
              value={formik.values.address}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              fullWidth
              error={formik.touched.address && Boolean(formik.errors.address)}
              helperText={formik.touched.address && formik.errors.address}
              multiline
              rows={2}
            />

            <TextField
              size="small"
              label="City"
              name="city"
              value={formik.values.city}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              fullWidth
              error={formik.touched.city && Boolean(formik.errors.city)}
              helperText={formik.touched.city && formik.errors.city}
            />
            <TextField
              size="small"
              label="State"
              name="state"
              value={formik.values.state}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              fullWidth
              error={formik.touched.state && Boolean(formik.errors.state)}
              helperText={formik.touched.state && formik.errors.state}
            />
            <TextField
              size="small"
              label="Zipcode"
              name="pincode"
              value={formik.values.pincode}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              fullWidth
              error={formik.touched.pincode && Boolean(formik.errors.pincode)}
              helperText={formik.touched.pincode && formik.errors.pincode}
            />

            {/* Country Dropdown */}
            <TextField
              size="small"
              select
              label="Country"
              name="country_name"
              value={formik.values.country_name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              fullWidth
              error={formik.touched.country_name && Boolean(formik.errors.country_name)}
              helperText={formik.touched.country_name && formik.errors.country_name}
            >
              <MenuItem value="">
                <em>--Please choose a country--</em>
              </MenuItem>
              {countries.map((country, index) => (
                <MenuItem key={index} value={country?.toLocaleLowerCase()}>
                  {country}
                </MenuItem>
              ))}
            </TextField>

            <div className="flex gap-2 justify-end">
              <Button variant="contained" color="error" onClick={handleCompanyReject}>
                Reject
              </Button>

              <Button variant="contained" color="primary" onClick={formik.handleSubmit}>
                Verify
              </Button>
            </div>
          </div>
        </Box>
      </Modal>

      <Modal
        open={markupModalOpen}
        onClose={closeMarkupModal}
        aria-labelledby="markup-modal"
        aria-describedby="modal-to-apply-markup"
      >
        <Box className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 bg-white shadow-lg rounded-lg p-4">
          <h2 id="markup-modal" className="text-lg font-semibold mb-7">
            Apply Markup for {selectedCompany?.company_name}
          </h2>
          <div className="flex flex-col gap-3">
            <TextField
              variant="outlined"
              type="number"
              label="Markup Percentage"
              value={markupPercentage}
              onChange={(e) => {
                setMarkupPercentage(e.target.value);
                setMarkupError('');
              }}
              inputProps={{ min: 0, max: 100 }}
              fullWidth
              size="small"
            />
            <FormHelperText error>{markupError}</FormHelperText>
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
      </Modal>

      <Modal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        aria-labelledby="delete-company-modal"
        aria-describedby="modal-to-confirm-delete"
      >
        <Box className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 bg-white shadow-lg rounded-lg p-4">
          <h2 id="delete-company-modal" className="text-lg mb-7">
            Are you sure you want to delete <b>{selectedCompany?.company_name || 'Company'}</b>?
          </h2>
          <div className="flex gap-2 justify-end">
            <Button variant="contained" color="error" onClick={() => setDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="contained" color="primary" onClick={deleteCompany}>
              Confirm
            </Button>
          </div>
        </Box>
      </Modal>
    </PageContainer>
  );
};

export default Company;

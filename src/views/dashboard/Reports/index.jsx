import ViewHeadlineIcon from '@mui/icons-material/ViewHeadline';
import { Button, Grid, IconButton, TextField, Typography } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import {
  getAllCompaniesAPI,
  getDashboardReportsAPI,
  getDashboardReportsBookingCreditUtilisedAPI,
  getDashboardReportsBookingsCancellationsAPI,
  getDashboardReportsBookingsCreatedAPI,
  getDashboardReportsBookingsMarginEarnedAPI,
  getDashboardReportsBookingsNonRefundableAPI,
  getDashboardReportsBookingsProfitAPI,
  getDashboardReportsBookingsRefundableAPI,
  getDashboardReportsBookingsRevenueAPI,
} from '../DashboardAPI';
import BookingByMonth from './BookingByMonth';
import DashboardMetrics from './DashboardMetrics';
import PopularDestination from './PopularDestination';
import SelectCompanies from './SelectCompanies';
import TopCheckInsByAgencyCountry from './TopCheckInsByAgencyCountry';
import TopPerformingAgencies from './TopPerformingAgencies';
import TopPerformingProperties from './TopPerformingProperties';
import * as XLSX from 'xlsx';
import { formatCurrency } from 'src/utils/helper';

const Dashboard = () => {
  const today = dayjs();
  const threeMonthsAgo = today.subtract(2, 'month');
  const [startDate, setStartDate] = useState(threeMonthsAgo);
  const [endDate, setEndDate] = useState(today);
  const [selectedCompany, setSelectedCompany] = useState([]);
  const [anchorEl2, setAnchorEl2] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isCity, setIsCity] = useState(true);
  const [companies, setCompanies] = useState([]);
  const [metricsData, setMetricsData] = useState([]);
  const [topCheckInDataByCountryData, setTopCheckInDataByCountryData] = useState([]);
  const [bookingByMonthData, setBookingByMonthData] = useState([]);
  const [topPerformingAgenciesData, setTopPerformingAgenciesData] = useState([]);
  const [popularDestinationByCountryData, setPopularDestinationByCountryData] = useState([]);
  const [popularDestinationByCityData, setPopularDestinationByCityData] = useState([]);
  const [topPerformingPropertiesData, setTopPerformingPropertiesData] = useState([]);

  const getCompanyIds = () => {
    if (selectedCompany.length === 0 || selectedCompany.length === companies.length) {
      return 'all';
    } else {
      const companyIds = selectedCompany?.map((it) => it.value);
      return companyIds?.join(',') || '';
    }
  };

  const fetchData = async () => {
    setLoading(true);
    const response = await getDashboardReportsAPI({
      company: getCompanyIds(),
      startDate: dayjs(startDate).startOf('month').format('YYYY-MM-DD'),
      endDate: dayjs(endDate).endOf('month').format('YYYY-MM-DD'),
    });

    if (response?.success) {
      setLoading(false);
      // for cards start
      setMetricsData([
        {
          title: 'Bookings Created',
          value: response.data.metricsData.bookingsCreated || 0,
          subTitle: 'Cancellations',
          subValue: response.data.metricsData.cancellations || 0,
        },
        {
          title: 'Credit Utilised',
          value: formatCurrency(response?.data?.metricsData?.creditUtilised),
          subTitle: 'Margin Earned',
          subValue: formatCurrency(response?.data?.metricsData?.margin),
        },
        {
          title: 'Revenue',
          value: formatCurrency(response?.data?.metricsData?.revenue),
          subTitle: 'Profit',
          subValue: formatCurrency(response?.data?.metricsData?.profit),
        },
        {
          title: 'Lead Time in Days',
          value: `${response?.data?.metricsData?.maxLeadTime} ${
            response?.data?.metricsData?.maxLeadTime > 1 ? 'Days' : 'Day'
          }`,
          subTitle: 'Min Lead Time',
          subValue: `${response?.data?.metricsData?.minLeadTime} ${
            response?.data?.metricsData?.minLeadTime > 1 ? 'Days' : 'Day'
          }`,
        },
        {
          title: 'Refundable',
          value: response.data.metricsData.refundable || 0,
          subTitle: 'Non-Refundable',
          subValue: response.data.metricsData.nonRefundable || 0,
        },
      ]);

      setTopCheckInDataByCountryData(response.data.topCheckInDataByCountryData);
      setBookingByMonthData(response.data.bookingByMonthData);

      setTopPerformingAgenciesData(response.data.topPerformingAgenciesData);
      setPopularDestinationByCountryData(response.data.popularDestinationByCountryData);
      setPopularDestinationByCityData(response.data.popularDestinationByCityData);
      setTopPerformingPropertiesData(response.data.topPerformingPropertiesData);
    } else {
      setLoading(false);
      console.error('Error fetching users:', response.message);
    }
  };

  const handleChangeSelectCompany = (event, newValue) => {
    if (newValue.some((option) => option.value === 'select-all')) {
      setSelectedCompany(selectedCompany.length === companies.length ? [] : companies);
    } else {
      setSelectedCompany(newValue);
    }
  };

  const calculateTurnoverDiff = ({ previousTurnover, currentTurnover }) => {
    let percentageDifference;

    if (parseFloat(previousTurnover) === 0) {
      if (parseFloat(currentTurnover) === 0) {
        percentageDifference = 0;
      } else {
        percentageDifference = 100;
      }
    } else {
      percentageDifference =
        ((parseFloat(currentTurnover) - parseFloat(previousTurnover)) /
          parseFloat(previousTurnover)) *
        100;
    }

    return `${parseFloat(percentageDifference).toFixed(2)}%`;
  };

  const calculateBookingDiff = ({ previousBookings, currentBookings }) => {
    let percentageDifference;

    if (previousBookings === 0) {
      if (currentBookings === 0) {
        percentageDifference = 0;
      } else {
        percentageDifference = 100;
      }
    } else {
      percentageDifference = ((currentBookings - previousBookings) / previousBookings) * 100;
    }

    return `${parseFloat(percentageDifference).toFixed(2)}%`;
  };

  const fetchCompanyData = async () => {
    setLoading(true);
    const response = await getAllCompaniesAPI();
    const companyOutput = response?.map((item) => ({
      label: item.company_name,
      value: item.id,
    }));
    setCompanies(companyOutput || []);
    setSelectedCompany(companyOutput || []);
  };

  // Top Check-Ins by Agency Country
  const prepareXlsxDataForCheckins = () => {
    const data = [
      [
        'Country',
        'Total Bookings',
        'Total Check-Ins',
        'Previous Turnover',
        'Current Turnover',
        '% Diff Turnover',
        'Previous Bookings',
        'Current Bookings',
        '% Diff Bookings',
        'CXL % Previous',
        'CXL % Current',
      ],
    ];

    topCheckInDataByCountryData.forEach((item) => {
      const country = item.country;
      const totalCheckIns = item.totalCheckIns;
      const previousTurnover = formatCurrency(item.previousTurnover);
      const currentTurnover = formatCurrency(item.currentTurnover);
      const currentBookings = item.currentBookings;
      const previousBookings = item.previousBookings;
      const currentCancelledBookings = item.currentCancelledBookings;
      const previousCancelledBookings = item.previousCancelledBookings;
      const totalBookings = currentBookings + previousBookings;

      const diffTurnover = calculateTurnoverDiff({
        currentTurnover: parseFloat(item.currentTurnover),
        previousTurnover: parseFloat(item.previousTurnover),
      });

      const diffBookings = calculateBookingDiff({
        currentBookings: Number(currentBookings),
        previousBookings: Number(previousBookings),
      });

      data.push([
        country,
        totalBookings,
        totalCheckIns,
        previousTurnover,
        currentTurnover,
        diffTurnover,
        previousBookings,
        currentBookings,
        diffBookings,
        previousCancelledBookings,
        currentCancelledBookings,
      ]);
    });
    return XLSX.utils.aoa_to_sheet(data);
  };

  // Booking by Month
  const prepareXlsxDataForBooking = () => {
    const data = [
      [
        'Month',
        'Previous Turnover',
        'Current Turnover',
        '% Diff Turnover',
        'Previous Bookings',
        'Current Bookings',
        '% Diff Bookings',
        'Previous CheckIns',
        'Current CheckIns',
        'CXL % Previous',
        'CXL % Current',
      ],
    ];

    bookingByMonthData.forEach((item) => {
      const date = new Date(item.year, item.month - 1);
      const month = date.toLocaleString('default', { month: 'long' });

      const previousTurnover = formatCurrency(item.previousTurnover);
      const currentTurnover = formatCurrency(item.currentTurnover);
      const currentBookings = item.currentBookings;
      const previousBookings = item.previousBookings;
      const currentCheckIns = item.currentCheckIns;
      const previousCheckIns = item.previousCheckIns;
      const currentCancelledBookings = item.currentCancelledBookings;
      const previousCancelledBookings = item.previousCancelledBookings;

      const diffTurnover = calculateTurnoverDiff({
        currentTurnover: parseFloat(item.currentTurnover),
        previousTurnover: parseFloat(item.previousTurnover),
      });

      const diffBookings = calculateBookingDiff({
        currentBookings: Number(currentBookings),
        previousBookings: Number(previousBookings),
      });

      data.push([
        month,
        previousTurnover,
        currentTurnover,
        diffTurnover,
        previousBookings,
        currentBookings,
        diffBookings,
        previousCheckIns,
        currentCheckIns,
        previousCancelledBookings,
        currentCancelledBookings,
      ]);
    });
    return XLSX.utils.aoa_to_sheet(data);
  };

  // Top Performing Agencies
  const prepareXlsxDataForTopPerformingAgencies = () => {
    const data = [['Agency', 'Bookings', 'Revenue']];
    topPerformingAgenciesData.forEach((agency) => {
      const agencyName = agency.name;
      const bookings = parseInt(agency.bookings, 10);
      const revenue = formatCurrency(agency.revenue);
      data.push([agencyName, bookings, revenue]);
    });
    return XLSX.utils.aoa_to_sheet(data);
  };

  // Popular Destination by City
  const prepareXlsxDataForPopularCityDestination = () => {
    const data = [['City', 'Country', 'Bookings', 'Revenue']];
    popularDestinationByCityData.forEach((destination) => {
      const city = destination.city;
      const country = destination.country;
      const bookings = parseInt(destination.bookings, 10);
      const revenue = formatCurrency(destination.revenue);
      data.push([city, country, bookings, revenue]);
    });
    return XLSX.utils.aoa_to_sheet(data);
  };

  // Popular Destination by Country
  const prepareXlsxDataForPopularCountryDestination = () => {
    const data = [['Country', 'Bookings', 'Revenue']];
    popularDestinationByCountryData.forEach((destination) => {
      const country = destination.country;
      const bookings = parseInt(destination.bookings, 10);
      const revenue = formatCurrency(destination.revenue);
      data.push([country, bookings, revenue]);
    });
    return XLSX.utils.aoa_to_sheet(data);
  };

  // Top Performing Properties
  const prepareXlsxDataForTopPerformingProperties = () => {
    const data = [['Name', 'Country', 'Bookings', 'Revenue']];
    topPerformingPropertiesData.forEach((property) => {
      const hotelName = property.name;
      const country = property.country;
      const bookings = parseInt(property.bookings, 10);
      const revenue = formatCurrency(property.revenue);
      data.push([hotelName, country, bookings, revenue]);
    });
    return XLSX.utils.aoa_to_sheet(data);
  };

  // Bookings Created
  const prepareXlsxDataForBookingCreated = async () => {
    const data = [['Id', 'Hotel Name', 'Country', 'Destination']];

    const response = await getDashboardReportsBookingsCreatedAPI({
      company: getCompanyIds(),
      startDate: dayjs(startDate).startOf('month').format('YYYY-MM-DD'),
      endDate: dayjs(endDate).endOf('month').format('YYYY-MM-DD'),
    });

    if (response?.success) {
      response.data.bookingsCreatedData.forEach((item) => {
        const id = item.id;
        const hotelName = item.hotelname;
        const country = item.country;
        const destination = item.destination;
        data.push([id, hotelName, country, destination]);
      });
    }

    return XLSX.utils.aoa_to_sheet(data);
  };

  // Bookings Cancellations
  const prepareXlsxDataForBookingCancellation = async () => {
    const data = [['Id', 'Hotel Name', 'Country', 'Destination']];

    const response = await getDashboardReportsBookingsCancellationsAPI({
      company: getCompanyIds(),
      startDate: dayjs(startDate).startOf('month').format('YYYY-MM-DD'),
      endDate: dayjs(endDate).endOf('month').format('YYYY-MM-DD'),
    });

    if (response?.success) {
      response.data.bookingsCancellationsData.forEach((item) => {
        const id = item.id;
        const hotelName = item.hotelname;
        const country = item.country;
        const destination = item.destination;
        data.push([id, hotelName, country, destination]);
      });
    }
    return XLSX.utils.aoa_to_sheet(data);
  };

  // Credit Utilised
  const prepareXlsxDataForBookingCreditUtilised = async () => {
    const data = [['Id', 'Hotel Name', 'Country', 'Destination', 'Credit']];

    const response = await getDashboardReportsBookingCreditUtilisedAPI({
      company: getCompanyIds(),
      startDate: dayjs(startDate).startOf('month').format('YYYY-MM-DD'),
      endDate: dayjs(endDate).endOf('month').format('YYYY-MM-DD'),
    });

    if (response?.success) {
      response.data.bookingsCreditUtilisedData.forEach((item) => {
        const id = item.id;
        const hotelName = item.hotelname;
        const country = item.country;
        const destination = item.destination;
        const credit = formatCurrency(item.totalprice);
        data.push([id, hotelName, country, destination, credit]);
      });
    }
    return XLSX.utils.aoa_to_sheet(data);
  };

  // Margin Earned
  const prepareXlsxDataForMarginEarned = async () => {
    const data = [['Id', 'Hotel Name', 'Country', 'Destination', 'Margin']];

    const response = await getDashboardReportsBookingsMarginEarnedAPI({
      company: getCompanyIds(),
      startDate: dayjs(startDate).startOf('month').format('YYYY-MM-DD'),
      endDate: dayjs(endDate).endOf('month').format('YYYY-MM-DD'),
    });

    if (response?.success) {
      response.data.bookingsMarginEarnedData.forEach((item) => {
        const id = item.id;
        const hotelName = item.hotelname;
        const country = item.country;
        const destination = item.destination;
        const margin = formatCurrency(item.margin);
        data.push([id, hotelName, country, destination, margin]);
      });
    }
    return XLSX.utils.aoa_to_sheet(data);
  };

  // Booking Revenue
  const prepareXlsxDataForBookingRevenue = async () => {
    const data = [['Id', 'Hotel Name', 'Country', 'Destination', 'Revenue']];

    const response = await getDashboardReportsBookingsRevenueAPI({
      company: getCompanyIds(),
      startDate: dayjs(startDate).startOf('month').format('YYYY-MM-DD'),
      endDate: dayjs(endDate).endOf('month').format('YYYY-MM-DD'),
    });

    if (response?.success) {
      response.data.bookingsRevenueData.forEach((item) => {
        const id = item.id;
        const hotelName = item.hotelname;
        const country = item.country;
        const destination = item.destination;
        const revenue = formatCurrency(item.revenue);
        data.push([id, hotelName, country, destination, revenue]);
      });
    }
    return XLSX.utils.aoa_to_sheet(data);
  };

  // Booking Profit
  const prepareXlsxDataForBookingProfit = async () => {
    const data = [['Id', 'Hotel Name', 'Country', 'Destination', 'Profit']];

    const response = await getDashboardReportsBookingsProfitAPI({
      company: getCompanyIds(),
      startDate: dayjs(startDate).startOf('month').format('YYYY-MM-DD'),
      endDate: dayjs(endDate).endOf('month').format('YYYY-MM-DD'),
    });

    if (response?.success) {
      response.data.bookingsProfitData.forEach((item) => {
        const id = item.id;
        const hotelName = item.hotelname;
        const country = item.country;
        const destination = item.destination;
        const profit = formatCurrency(item.profit);
        data.push([id, hotelName, country, destination, profit]);
      });
    }
    return XLSX.utils.aoa_to_sheet(data);
  };

  // Booking refundable
  const prepareXlsxDataForBookingRefundable = async () => {
    const data = [['Id', 'Hotel Name', 'Country', 'Destination', 'Refundable']];

    const response = await getDashboardReportsBookingsRefundableAPI({
      company: getCompanyIds(),
      startDate: dayjs(startDate).startOf('month').format('YYYY-MM-DD'),
      endDate: dayjs(endDate).endOf('month').format('YYYY-MM-DD'),
    });

    if (response?.success) {
      response.data.bookingsRefundableData.forEach((item) => {
        const id = item.id;
        const hotelName = item.hotelname;
        const country = item.country;
        const destination = item.destination;
        data.push([id, hotelName, country, destination, 'Yes']);
      });
    }
    return XLSX.utils.aoa_to_sheet(data);
  };

  // Booking non-refundable
  const prepareXlsxDataForBookingNonRefundable = async () => {
    const data = [['Id', 'Hotel Name', 'Country', 'Destination', 'Refundable']];

    const response = await getDashboardReportsBookingsNonRefundableAPI({
      company: getCompanyIds(),
      startDate: dayjs(startDate).startOf('month').format('YYYY-MM-DD'),
      endDate: dayjs(endDate).endOf('month').format('YYYY-MM-DD'),
    });

    if (response?.success) {
      response.data.bookingsNonRefundableData.forEach((item) => {
        const id = item.id;
        const hotelName = item.hotelname;
        const country = item.country;
        const destination = item.destination;
        data.push([id, hotelName, country, destination, 'No']);
      });
    }
    return XLSX.utils.aoa_to_sheet(data);
  };

  // download detailed reports for booking created and Cancellations
  const handleDownloadReportBookingCreatedAndCancellations = async () => {
    const wb = XLSX.utils.book_new();
    const bookingCreated = await prepareXlsxDataForBookingCreated();
    const bookingCancellations = await prepareXlsxDataForBookingCancellation();
    XLSX.utils.book_append_sheet(wb, bookingCreated, 'Bookings Created');
    XLSX.utils.book_append_sheet(wb, bookingCancellations, 'Bookings Cancellations');
    XLSX.writeFile(wb, 'report-booking-create-cancel.xlsx');
  };

  // download detailed reports for Credit Utilised and Margin Earned
  const handleDownloadReportCreditUtilisedAndMarginEarned = async () => {
    const wb = XLSX.utils.book_new();
    const creditUtilised = await prepareXlsxDataForBookingCreditUtilised();
    const marginEarned = await prepareXlsxDataForMarginEarned();

    XLSX.utils.book_append_sheet(wb, creditUtilised, 'Credit Utilised');
    XLSX.utils.book_append_sheet(wb, marginEarned, 'Margin Earned');
    XLSX.writeFile(wb, 'report-booking-credit-utilised-margin-earned.xlsx');
  };

  // download detailed reports for revenue and profit
  const handleDownloadReportRevenueAndProfit = async () => {
    const wb = XLSX.utils.book_new();
    const revenue = await prepareXlsxDataForBookingRevenue();
    const profit = await prepareXlsxDataForBookingProfit();

    XLSX.utils.book_append_sheet(wb, revenue, 'Revenue');
    XLSX.utils.book_append_sheet(wb, profit, 'Profit');
    XLSX.writeFile(wb, 'report-booking-revenue-profit.xlsx');
  };

  // download detailed reports for refundable and non-refundable
  const handleDownloadReportRefundableAndNonRefundable = async () => {
    const wb = XLSX.utils.book_new();
    const refundable = await prepareXlsxDataForBookingRefundable();
    const nonRefundable = await prepareXlsxDataForBookingNonRefundable();

    XLSX.utils.book_append_sheet(wb, refundable, 'Refundable');
    XLSX.utils.book_append_sheet(wb, nonRefundable, 'Non-Refundable');
    XLSX.writeFile(wb, 'report-booking-refundable-non-refundable.xlsx');
  };

  // download detailed reports
  const handleDownloadDetailReport = async () => {
    const wb = XLSX.utils.book_new();
    const checkinsSheet = await prepareXlsxDataForCheckins();
    const bookingSheet = await prepareXlsxDataForBooking();
    const agenciesSheet = await prepareXlsxDataForTopPerformingAgencies();
    const popularDestinationsCitySheet = await prepareXlsxDataForPopularCityDestination();
    const popularDestinationsCountrySheet = await prepareXlsxDataForPopularCountryDestination();
    const propertiesSheet = await prepareXlsxDataForTopPerformingProperties();

    XLSX.utils.book_append_sheet(wb, checkinsSheet, 'Top Check-Ins by Agency Country');
    XLSX.utils.book_append_sheet(wb, bookingSheet, 'Booking by Month');
    XLSX.utils.book_append_sheet(wb, agenciesSheet, 'Top Performing Agencies');
    XLSX.utils.book_append_sheet(wb, popularDestinationsCitySheet, 'Popular Destination City');
    XLSX.utils.book_append_sheet(
      wb,
      popularDestinationsCountrySheet,
      'Popular Destination Country',
    );
    XLSX.utils.book_append_sheet(wb, propertiesSheet, 'Top Performing Properties');
    XLSX.writeFile(wb, 'details-report.xlsx');
  };

  useEffect(() => {
    // fetchData();
    // fetchCompanyData();
  }, []);

  return (
    <Grid container p={2} spacing={2}>
      <Grid item xs={12}>
        <Grid container spacing={2} display="flex" alignItems="center">
          <Grid item xs={12} xl={2}>
            <Typography variant="h4" gutterBottom>
              Dashboard
            </Typography>
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  );
};

export default Dashboard;

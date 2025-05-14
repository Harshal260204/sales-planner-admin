import { Box, Card, CardContent, CircularProgress, Typography } from '@mui/material';
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Title,
  Tooltip,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const BookingByMonth = ({ data, loading, startDate, endDate }) => {
  const gData = {
    labels: data.map((it) => it.name),
    datasets: [
      {
        label: 'Bookings',
        backgroundColor: '#626ae7',
        data: data.map((it) => it.currentBookings),
      },
      {
        label: 'Check-ins',
        backgroundColor: '#22ccb2',
        data: data.map((it) => it.currentCheckIns),
      },
      {
        label: 'Cancellations',
        backgroundColor: '#e8618c',
        data: data.map((it) => it.currentCancelledBookings),
      },
    ],
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" mb={2}>
          Booking by Month
        </Typography>
        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" height={380}>
            <CircularProgress size={50} />
          </Box>
        ) : (
          <Bar data={gData} />
        )}
      </CardContent>
    </Card>
  );
};

export default BookingByMonth;

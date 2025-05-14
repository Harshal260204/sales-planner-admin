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

const TopCheckInsByAgencyCountry = ({ data, loading }) => {
  const gData = {
    labels: data.map((item) => item.country),
    datasets: [
      {
        label: 'Bookings',
        backgroundColor: '#626ae7',
        data: data.map((item) => Number(item?.currentBookings || 0)),
      },
      {
        label: 'Cancellations',
        backgroundColor: '#e8618c',
        data: data.map((item) => Number(item?.currentCancelledBookings || 0)),
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
    interaction: {
      intersect: false,
    },
    scales: {
      x: {
        stacked: true,
      },
      y: {
        stacked: true,
      },
    },
    indexAxis: 'y',
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" mb={2}>
          Top Check-Ins by Agency Country
        </Typography>
        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" height={380}>
            <CircularProgress size={50} />
          </Box>
        ) : (
          <Bar data={gData} options={options} />
        )}
      </CardContent>
    </Card>
  );
};

export default TopCheckInsByAgencyCountry;

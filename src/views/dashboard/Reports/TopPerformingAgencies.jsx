import {
  Card,
  CardContent,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import SkeletonLoading from './SkeletonLoading';
import { formatCurrency } from 'src/utils/helper';

const TopPerformingAgencies = ({ data, loading }) => {
  return (
    <Card>
      <CardContent>
        <Stack mb={2} direction="row" alignItems="center" justifyContent="space-between">
          <Typography variant="h6">Top Performing Agencies</Typography>
        </Stack>

        <TableContainer component={Paper} sx={{ minHeight: 312 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Bookings</TableCell>
                <TableCell>Revenue</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <SkeletonLoading cols={3} rows={5} />
              ) : (
                data.map((agency, index) => (
                  <TableRow
                    key={index}
                    sx={{
                      '&:nth-of-type(even)': {
                        backgroundColor: '#F5F5F4',
                      },
                    }}
                  >
                    <TableCell>{agency.name}</TableCell>
                    <TableCell>{agency.bookings}</TableCell>
                    <TableCell>{formatCurrency(agency.revenue)}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
};

export default TopPerformingAgencies;

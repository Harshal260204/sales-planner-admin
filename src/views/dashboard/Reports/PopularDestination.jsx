import {
  Card,
  CardContent,
  Paper,
  Stack,
  Switch,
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

const PopularDestination = ({ data, loading, isCity, handleSwitch }) => {
  return (
    <Card>
      <CardContent>
        <Stack
          sx={{ marginBottom: '11px' }}
          direction="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Typography variant="h6">Popular Destination/Country</Typography>
          <Switch value={isCity} size="small" color="primary" onChange={handleSwitch} />
        </Stack>

        <TableContainer component={Paper} sx={{ minHeight: 312 }}>
          <Table>
            <TableHead>
              <TableRow>
                {isCity && <TableCell>City</TableCell>}
                <TableCell>Country</TableCell>
                <TableCell>Bookings</TableCell>
                <TableCell>Revenue</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <SkeletonLoading cols={isCity ? 4 : 3} rows={5} />
              ) : (
                data.map((popular, index) => (
                  <TableRow
                    key={index}
                    sx={{
                      '&:nth-of-type(even)': {
                        backgroundColor: '#F5F5F4',
                      },
                    }}
                  >
                    {isCity && <TableCell>{popular.city}</TableCell>}
                    <TableCell>{popular.country}</TableCell>
                    <TableCell>{popular.bookings}</TableCell>
                    <TableCell>{formatCurrency(popular.revenue)}</TableCell>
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

export default PopularDestination;

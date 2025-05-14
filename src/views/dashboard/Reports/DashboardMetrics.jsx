import { Card, CardContent, Grid, Typography } from '@mui/material';

const DashboardMetrics = ({ metric, handleDownload }) => {
  return (
    <Card variant="outlined" sx={{ backgroundColor: '#f2f2fc' }}>
      <CardContent sx={{ minHeight: 120 }}>
        <Grid container>
          <Grid item xs={6}>
            <Grid container>
              <Grid item xs={12}>
                <Typography variant="body1" fontWeight={600}>
                  {metric.title}
                </Typography>
              </Grid>
              <Grid item xs={12} mt={1}>
                <Typography variant="h4">{metric.value}</Typography>
              </Grid>
            </Grid>
          </Grid>

          <Grid item xs={6}>
            <Grid container>
              <Grid item xs={12}>
                <Typography align="right" variant="body1" fontWeight={600}>
                  {metric.subTitle}
                </Typography>
              </Grid>

              <Grid item xs={12} mt={1}>
                <Typography variant="h4" align="right">
                  {metric.subValue}
                </Typography>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </CardContent>
      {/* <CardActions>
        <Button
          fullWidth
          variant="text"
          size="small"
          sx={{
            backgroundColor: '#dee1e6',
            color: '#374151',
            borderRadius: 10,
            padding: '2px 16px',
          }}
          onClick={handleDownload}
        >
          View Detailed Report
        </Button>
      </CardActions> */}
    </Card>
  );
};

export default DashboardMetrics;

import { ArrowBack } from '@mui/icons-material';
import { Box, CardContent, IconButton, Stack, Typography } from '@mui/material';

const DashboardCard = ({
  title,
  subtitle,
  children,
  action,
  footer,
  cardheading,
  headtitle,
  headsubtitle,
  middlecontent,
  backCallback,
  showBackButton = false,
}) => {

  return (
    <div >
      {cardheading ? (
        <CardContent>
          <Typography variant="h5">{headtitle}</Typography>
          <Typography variant="subtitle2" color="textSecondary">
            {headsubtitle}
          </Typography>
        </CardContent>
      ) : (
        <CardContent sx={{ p: "30px" }}>
          {title && <Stack direction="row" spacing={2} justifyContent="space-between" alignItems={'center'} mb={3} >
            <Box>
              <div className='flex items-center gap-2'>
                {showBackButton &&
                  <IconButton onClick={backCallback}>
                    <ArrowBack />
                  </IconButton>}
                {title ? <Typography variant="h5">{title}</Typography> : ''}
              </div>
              {subtitle && <Typography variant="subtitle2" color="textSecondary"> {subtitle} </Typography>}
            </Box>
            {action}
          </Stack>}
          {children}
        </CardContent>
      )}
      {middlecontent}
      {footer}
    </div>
  );
};

export default DashboardCard;

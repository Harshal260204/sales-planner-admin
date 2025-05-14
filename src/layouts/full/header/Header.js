import { AppBar, Box, IconButton, Stack, Toolbar, styled } from '@mui/material';
import { IconMenu } from '@tabler/icons';
import PropTypes from 'prop-types';
import Profile from './Profile';

const Header = (props) => {
  const AppBarStyled = styled(AppBar)(({ theme }) => ({
    boxShadow: 'none',
    justifyContent: 'center',
    backgroundColor: 'none',
    [theme.breakpoints.up('lg')]: { minHeight: '70px' },
  }));

  const ToolbarStyled = styled(Toolbar)(({ theme }) => ({
    width: '100%',
    color: theme.palette.text.secondary,
  }));

  return (
    <AppBarStyled position="sticky" color="default">
      <ToolbarStyled>
        <IconButton color="inherit" aria-label="menu" onClick={props.toggleSidebar}>
          <IconMenu width="20" height="20" />
        </IconButton>

        <Box flexGrow={1} />
        <Stack spacing={1} direction="row" alignItems="center">
          <Profile />
        </Stack>
      </ToolbarStyled>
    </AppBarStyled>
  );
};

Header.propTypes = {
  sx: PropTypes.object,
};

export default Header;

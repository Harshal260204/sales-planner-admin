import { Drawer } from '@mui/material';
import Logo from '../shared/logo/Logo';
import SidebarItems from './SidebarItems';

const SIDEBAR_WIDTH = '280px';

const Sidebar = ({ isSidebarOpen, onSidebarClose, setOpen }) => {
  const drawerProps = {
    anchor: 'left',
    PaperProps: { sx: { 
      width: SIDEBAR_WIDTH
     } },
  };

  return (
    <Drawer
      {...drawerProps}
      open={isSidebarOpen}
      onClose={onSidebarClose}
      variant="temporary"
      PaperProps={{
        sx: {
          ...drawerProps.PaperProps.sx,
          boxShadow: (theme) => theme.shadows[4],
          borderRadius: 0,
        },
      }}
    >
      <Logo />
      <SidebarItems setOpen={setOpen} onSidebarClose={onSidebarClose} />
    </Drawer>
  );
};

export default Sidebar;

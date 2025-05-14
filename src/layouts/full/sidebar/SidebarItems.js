import { Box, List } from '@mui/material';
import { useLocation } from 'react-router';
import { MenuItems, HotelNetworkNavLink } from './MenuItems';
import NavGroup from './NavGroup/NavGroup';
import NavItem from './NavItem';

const SidebarItems = (props) => {
  const { pathname } = useLocation();
  const pathDirect = pathname;

  return (
    <Box
      sx={{
        px: 3,
        position: 'relative',
        minHeight: '75vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <List sx={{ pt: 0 }} className="sidebarNav">
        {MenuItems.map((item) =>
          item.subheader ? (
            <NavGroup item={item} key={item.subheader} />
          ) : (
            <NavItem
              onClick={() => {
                props.onSidebarClose();
                if (item?.title === 'Add New Property') {
                  props.setOpen(true);
                }
              }}
              item={item}
              key={item.id}
              pathDirect={pathDirect}
            />
          ),
        )}
        <div style={{ flex: 1 }} /> {/* This div pushes the footer to the bottom */}
      </List>

      <div style={{ position: 'fixed', bottom: 5 }}>
        <NavItem
          item={HotelNetworkNavLink}
          key={HotelNetworkNavLink.id}
          pathDirect={HotelNetworkNavLink}
          onClick={props.onSidebarClose}
        />
      </div>
    </Box>
  );
};

export default SidebarItems;

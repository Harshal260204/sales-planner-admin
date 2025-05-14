import { Box, styled } from '@mui/material';
import { useCallback, useState } from 'react';
import { Outlet } from 'react-router-dom';
import MyPropertyManagement from 'src/views/dashboard/MyPropertyManagement';
import Header from './header/Header';
import Sidebar from './sidebar/Sidebar';

const MIN_HEIGHT = 'calc(100vh - 170px)'; // For Box minHeight

const MainWrapper = styled('div')({
  display: 'flex',
  minHeight: '100vh',
  width: '100%',
});

const PageWrapper = styled('div')({
  display: 'flex',
  flexGrow: 1,
  paddingBottom: '60px',
  flexDirection: 'column',
  zIndex: 1,
  backgroundColor: 'transparent',
});

const FullLayout = () => {
  const [open, setOpen] = useState(false);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const toggleSidebar = useCallback(() => setSidebarOpen((prev) => !prev), []);

  return (
    <MainWrapper>
      {open && <MyPropertyManagement handleClose={() => setOpen(false)} />}
      <Sidebar setOpen={setOpen} isSidebarOpen={isSidebarOpen} onSidebarClose={toggleSidebar} />
      <PageWrapper>
        <Header toggleSidebar={toggleSidebar} />
        <Box sx={{ minHeight: MIN_HEIGHT }}>
          <Outlet />
        </Box>
      </PageWrapper>
    </MainWrapper>
  );
};

export default FullLayout;

'use client';
//import modules
import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { AppBar, Box, Container, Drawer, Link, ListItemIcon, Toolbar } from '@mui/material';

// import components
import SidebarComponent from '@/components/layouts/Photographer/Sidebar';
import NoMobileComponent from '@/components/pages/photographer/main/noMobile';

// import interfaces
import { IResponseAccountSetting, IResponseUser } from '@/libs/interfaces/common';

// import services
import { signOutService } from '@/libs/services';
import { ENVIRONTMENT } from '@/libs/common/constant';

interface DashboardLayoutPageProps {
  children: React.ReactNode;
  window?: () => Window;
  accSetting: IResponseAccountSetting;
}

const drawerWidth = 320;
const DashboardLayoutContent: React.FC<DashboardLayoutPageProps> = props => {
  const router = useRouter();
  const isStaging = ENVIRONTMENT == 'staging';
  const { window } = props;
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [isClosing, setIsClosing] = React.useState(false);

  const handleDrawerClose = () => {
    setIsClosing(true);
    setMobileOpen(false);
  };

  const handleDrawerTransitionEnd = () => {
    setIsClosing(false);
  };

  const handleDrawerToggle = () => {
    if (!isClosing) {
      setMobileOpen(!mobileOpen);
    }
  };

  const container = window !== undefined ? () => window().document.body : undefined;

  const [userProfile, setUserProfile] = React.useState<IResponseUser>({
    fullname: 'User',
    imageUrl: '/assets/profile-photographer.png'
  });

  return (
    <Container className="bgDashboard" maxWidth={false} sx={{ p: '0 !important' }}>
      <Box sx={{ display: 'flex' }}>
        <AppBar
          position="fixed"
          sx={{ display: { xs: 'none', sm: 'block' }, backgroundColor: isStaging ? 'rgb(255 0 0)' : '#000000' }}
        >
          <Toolbar>
            <ListItemIcon>
              <Link
                onClick={() => {
                  router.push(`/photographer`);
                }}
              >
                <Image width={295} height={28} alt="icon" src={'/assets/logo-photographer.png'} />
              </Link>
            </ListItemIcon>
          </Toolbar>
        </AppBar>
        <Box
          component="nav"
          className="sidebar"
          sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
          aria-label="mailbox folders"
        >
          {/* The implementation can be swapped with js to avoid SEO duplication of links. */}
          <Drawer
            variant="permanent"
            sx={{
              display: { xs: 'none', sm: 'block' },
              '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth }
            }}
            open
          >
            <SidebarComponent accSetting={props.accSetting} user={userProfile} signOut={signOutService} />
          </Drawer>
        </Box>
        <Box
          component="main"
          className="contentDashboard"
          sx={{ flexGrow: 1, width: { sm: `calc(100% - ${drawerWidth}px)` }, display: { xs: 'none', sm: 'block' } }}
        >
          {props.children}
        </Box>
      </Box>
      <NoMobileComponent />
    </Container>
  );
};

export default DashboardLayoutContent;

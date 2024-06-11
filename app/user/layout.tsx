'use client';
//import modules
import React from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { AppBar, Box, Container, Drawer, IconButton, Link, ListItemIcon, Toolbar } from '@mui/material';
import { Menu } from '@mui/icons-material';
import { useRouter } from 'next/navigation';

// import components
import SidebarComponent from '@/components/layouts/User/Sidebar';
import SidebarMobileComponent from '@/components/layouts/User/SidebarMobile';

// import interfaces
import { IResponseUser } from '@/libs/interfaces/common';

// import services
import { signOutService, userProfileService } from '@/libs/services';

interface DashboardLayoutPageProps {
  children: React.ReactNode;
  window?: () => Window;
}

const drawerWidth = 320;
const DashboardLayout: React.FC<DashboardLayoutPageProps> = props => {
  const router = useRouter();

  const path = usePathname();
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

  const [facescan, setFacescan] = React.useState(() => path === '/user/facescan');

  const [userProfile, setUserProfile] = React.useState<IResponseUser>({
    fullname: 'Loading ...',
    imageUrl: '/assets/profile-photographer.png'
  });

  const fetchData = async () => {
    const response = await userProfileService();
    const { data } = response;

    if (data?.user) {
      setUserProfile({
        fullname: data?.user?.fullname!,
        imageUrl: data?.user?.imageUrl!
      });
    }
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  React.useEffect(() => {
    if (path !== '/user/facescan') {
      setFacescan(false);
    }
  }, [path]);

  return (
    <>
      {!facescan ? (
        <Container className="bgDashboard" maxWidth={false} sx={{ p: '0 !important' }}>
          <Box sx={{ display: 'flex' }}>
            <AppBar position="fixed">
              <Toolbar>
                <ListItemIcon>
                  <Link
                    onClick={() => {
                      router.push(`/`);
                    }}
                  >
                    <Image width={176.23} height={28} alt="icon" src={'/assets/logo.png'} />
                  </Link>
                </ListItemIcon>
                <IconButton
                  color="inherit"
                  aria-label="open drawer"
                  edge="start"
                  onClick={handleDrawerToggle}
                  sx={{ mr: 2, display: { sm: 'none' } }}
                >
                  <Menu />
                </IconButton>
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
                container={container}
                variant="temporary"
                open={mobileOpen}
                className="mobileDrawer"
                onTransitionEnd={handleDrawerTransitionEnd}
                onClose={handleDrawerClose}
                anchor={'bottom'}
                ModalProps={{
                  keepMounted: true // Better open performance on mobile.
                }}
                sx={{
                  display: { xs: 'block', sm: 'none' },
                  '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth }
                }}
              >
                <SidebarMobileComponent user={userProfile} signOut={signOutService} />
              </Drawer>
              <Drawer
                variant="permanent"
                sx={{
                  display: { xs: 'none', sm: 'block' },
                  '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth }
                }}
                open
              >
                <SidebarComponent user={userProfile} signOut={signOutService} />
              </Drawer>
            </Box>
            <Box
              component="main"
              className="contentDashboard"
              sx={{ flexGrow: 1, width: { sm: `calc(100% - ${drawerWidth}px)` } }}
            >
              {props.children}
            </Box>
          </Box>
        </Container>
      ) : (
        <>{props.children}</>
      )}
    </>
  );
};

export default DashboardLayout;

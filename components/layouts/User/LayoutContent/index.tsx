'use client';
//import modules
import React from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { AppBar, Box, Container, Drawer, IconButton, Link, ListItemIcon, Toolbar, Typography } from '@mui/material';
import { Menu } from '@mui/icons-material';
import { useRouter } from 'next/navigation';

// import components
import SidebarComponent from '@/components/layouts/User/Sidebar';
import SidebarMobileComponent from '@/components/layouts/User/SidebarMobile';

// import interfaces
import { IResponseAccountSetting, IResponseUser } from '@/libs/interfaces/common';

// import services
import { signOutService, userCheckSelfieService } from '@/libs/services';
import ModalRetakeSelfie from '@/components/pages/user/facescan/modalRetakeSelfie';
import ModalCooldown from '@/components/pages/user/facescan/modalCooldown';
import { useAppDispatch } from '@/store';
import { updateNotification } from '@/store/slices/notificationSlice';
import { ENVIRONTMENT } from '@/libs/common/constant';

interface DashboardLayoutPageProps {
  children: React.ReactNode;
  window?: () => Window;
  userProfile: IResponseUser;
  accSetting: IResponseAccountSetting;
}

const drawerWidth = 320;
const DashboardLayoutContent: React.FC<DashboardLayoutPageProps> = props => {
  const { userProfile, accSetting } = props;
  const router = useRouter();
  const dispatch = useAppDispatch();
  const isStaging = ENVIRONTMENT === 'staging';

  const path = usePathname();
  const { window } = props;
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [isClosing, setIsClosing] = React.useState(false);
  const [showModalRetake, setShowModalRetake] = React.useState(false);
  const [isRetake, setIsRetake] = React.useState(false);
  const [showModalCooldown, setShowModalCooldown] = React.useState(false);
  const [isCooldown, setIsCooldown] = React.useState<boolean | undefined>(false);

  const fetchCheckSelfie = async () => {
    setIsCooldown(false);
    try {
      const response = await userCheckSelfieService();
      const { data } = response;
      setIsCooldown(data?.allowed);
    } catch (error: any) {
      dispatch(
        updateNotification({
          show: true,
          message: error.message || '',
          type: 'warning',
          position: {
            vertical: 'top',
            horizontal: 'center'
          }
        })
      );
    }
  };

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

  const handleOpenModalRetake = () => {
    if (!isCooldown) {
      setShowModalCooldown(true);
    } else {
      setShowModalRetake(true);
    }
  };

  const handleCloseModalRetake = () => {
    setShowModalRetake(false);
  };

  const onSubmitRetake = () => {
    const params = {
      is_retake: 'true'
    };
    const queryString = new URLSearchParams(params).toString();
    setFacescan(true);
    setShowModalRetake(false);
    setMobileOpen(false);
    router.push(`/user/facescan?${queryString}`);
  };

  const container = window !== undefined ? () => window().document.body : undefined;

  const [facescan, setFacescan] = React.useState(() => path === '/user/facescan');

  React.useEffect(() => {
    if (mobileOpen) {
      handleDrawerClose();
    }
  }, [path]);

  React.useEffect(() => {
    setIsRetake(false);
    if (path !== '/user/facescan') {
      setFacescan(false);
    } else if (path == '/user/facescan') {
      setIsRetake(true);
    }
  }, [path]);

  React.useEffect(() => {
    if (path !== '/user/facescan') {
      fetchCheckSelfie();
    }
  }, [path]);

  return (
    <>
      {!facescan ? (
        <Container className="bgDashboard" maxWidth={false} sx={{ p: '0 !important' }}>
          <ModalRetakeSelfie open={showModalRetake} handleClose={handleCloseModalRetake} onSubmit={onSubmitRetake} />
          <ModalCooldown open={showModalCooldown} onSubmit={() => setShowModalCooldown(false)} />
          <Box sx={{ display: 'flex' }}>
            <AppBar position="fixed" sx={{ backgroundColor: isStaging ? 'rgb(255 0 0)' : '#000000' }}>
              <Toolbar sx={{ position: 'relative' }}>
                <ListItemIcon sx={{ zIndex: 1 }}>
                  <Link
                    onClick={() => {
                      router.push(`/`);
                    }}
                  >
                    <Image width={176.23} height={28} alt="icon" src={'/assets/logo.png'} />
                  </Link>
                </ListItemIcon>
                {isStaging && (
                  <Box
                    sx={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      top: 0,
                      bottom: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden',
                      pointerEvents: 'none',
                      zIndex: 0
                    }}
                  >
                    <Box
                      sx={{
                        display: 'inline-block',
                        whiteSpace: 'nowrap',
                        animation: 'marquee 25s linear infinite',
                        '@keyframes marquee': {
                          '0%': {
                            transform: 'translateX(100%)'
                          },
                          '100%': {
                            transform: 'translateX(-100%)'
                          }
                        }
                      }}
                    >
                      <Typography variant="h6" sx={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
                        Attention: You are in the HolyMoment development staging environment. For live use, please
                        visit: Customer Portal: https://new.holymoment.hwgroup.id Photographer Portal:
                        https://new.holymoment.hwgroup.id/auth/photographer Thank you.
                      </Typography>
                    </Box>
                  </Box>
                )}
                <IconButton
                  color="inherit"
                  aria-label="open drawer"
                  edge="start"
                  onClick={handleDrawerToggle}
                  sx={{ mr: 2, display: { sm: 'none' }, zIndex: 1 }}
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
                <SidebarMobileComponent
                  user={userProfile}
                  accSetting={accSetting}
                  signOut={signOutService}
                  showRetake={handleOpenModalRetake}
                />
              </Drawer>
              <Drawer
                variant="permanent"
                sx={{
                  display: { xs: 'none', sm: 'block' },
                  '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth }
                }}
                open
              >
                <SidebarComponent
                  user={userProfile}
                  accSetting={accSetting}
                  signOut={signOutService}
                  showRetake={handleOpenModalRetake}
                />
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
        <>{isRetake && props.children}</>
      )}
    </>
  );
};

export default DashboardLayoutContent;

'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  Avatar,
  Button,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  MenuItem,
  Popover,
  Stack,
  Toolbar,
  Typography,
  useTheme
} from '@mui/material';
import {
  House,
  Bell,
  Question,
  SignOut,
  Lightbulb,
  Download,
  Control,
  CaretDown,
  Gear,
  UserFocus,
  GooglePhotosLogo
} from '@phosphor-icons/react';
import { IResponseAccountSetting, IResponseUser } from '@/libs/interfaces/common';
import { localStorageUtils } from '@/utils';

interface SidebarComponentProps {
  user: IResponseUser;
  signOut: () => Promise<void>;
  accSetting: IResponseAccountSetting;
  showRetake: () => void;
}

const SidebarComponent: React.FC<SidebarComponentProps> = ({ user, signOut, accSetting, showRetake }) => {
  const pathname = usePathname();
  const router = useRouter();
  const theme = useTheme();

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const isHolywingsApp = window.navigator.userAgent.includes('Holywings');

  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLink = () => {
    window.open(accSetting.account_setting_link, '_blank');
    setAnchorEl(null);
  };

  const menuItems = [
    { text: 'Dashboard', icon: <House size={24} />, path: '/user' },
    { text: 'Notification', icon: <Bell size={24} />, path: '/user/notification' },
    { text: 'Gallery', icon: <GooglePhotosLogo size={24} />, path: '/user/download' },
    { text: 'How It Works', icon: <Lightbulb size={24} />, path: '/user/information' },
    { text: 'Help', icon: <Question size={24} />, path: '/user/help' }
  ];

  const renderMenuItem = (text: string, icon: JSX.Element, path: string) => {
    const isActive = path === '/user' ? pathname === path : pathname.startsWith(path);

    return (
      <ListItem key={path} className={isActive ? 'active' : ''}>
        <ListItemButton onClick={() => router.push(path)}>
          <ListItemIcon>{icon}</ListItemIcon>
          <ListItemText primary={text} />
        </ListItemButton>
      </ListItem>
    );
  };

  return (
    <Stack pb={4} height={'100%'} flexDirection={'column'} justifyContent={'space-between'}>
      <div>
        <Toolbar />
        <Divider />
        <List>{menuItems.map(item => renderMenuItem(item.text, item.icon, item.path))}</List>
      </div>
      <Stack>
        <Button
          className="btnContent withBg"
          sx={{ mx: 3 }}
          endIcon={
            anchorEl ? (
              <CaretDown
                style={{
                  color: '#8d8d8d',
                  marginRight: '5px'
                }}
              />
            ) : (
              <Control
                style={{
                  color: '#8d8d8d',
                  marginTop: '5px',
                  marginRight: '5px'
                }}
              />
            )
          }
          onClick={handleClick}
          disableRipple
        >
          <Stack width={'100%'} flexDirection={'row'} alignItems={'center'} gap={2}>
            <Avatar alt={user.fullname} src={user.imageUrl} />
            <Typography
              component="h4"
              fontWeight={500}
              style={{
                fontSize: 14,
                fontWeight: 400,
                width: '100%',
                textAlign: 'left',
                textTransform: 'capitalize'
              }}
            >
              {user.fullname}
            </Typography>
          </Stack>
        </Button>
        <Popover
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          anchorOrigin={{
            vertical: 'top',
            horizontal: 'left'
          }}
          transformOrigin={{
            vertical: 'bottom',
            horizontal: 'left'
          }}
          slotProps={{
            paper: {
              square: false,
              style: {
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                background: 'rgba(26, 26, 26, 1)',
                width: '271px'
              }
            }
          }}
        >
          {!isHolywingsApp && (
            <MenuItem
              onClick={() => {
                localStorageUtils.remove('cartPhotos');
                localStorageUtils.remove('promo_code');
                localStorageUtils.clear();
                signOut();
              }}
              sx={{ paddingY: '10px' }}
            >
              <Button className="btnMenu" startIcon={<SignOut size={24} />}>
                Logout
              </Button>
            </MenuItem>
          )}
          <MenuItem onClick={showRetake} sx={{ paddingY: '10px' }}>
            <Button className="btnMenu" startIcon={<UserFocus size={24} />}>
              Retake Selfie
            </Button>
          </MenuItem>
          {/* <MenuItem onClick={handleLink} sx={{ paddingY: '10px' }}>
            <Button className="btnMenu" startIcon={<Gear size={24} />}>
              Account Settings
            </Button>
          </MenuItem> */}
        </Popover>
      </Stack>
    </Stack>
  );
};

export default SidebarComponent;

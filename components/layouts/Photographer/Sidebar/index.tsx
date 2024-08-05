'use client';
import React from 'react';
import { usePathname } from 'next/navigation';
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
  Toolbar
} from '@mui/material';
import {
  House,
  Bell,
  Question,
  SignOut,
  ChartBar,
  PlusCircle,
  Control,
  CaretDown,
  Gear,
  Wallet
} from '@phosphor-icons/react';
import { IResponseAccountSetting, IResponseUser } from '@/libs/interfaces/common';
import { localStorageUtils } from '@/utils';

interface SidebarComponentProps {
  user: IResponseUser;
  signOut: () => Promise<void>;
  accSetting: IResponseAccountSetting;
}

const SidebarComponent: React.FC<SidebarComponentProps> = ({ user, signOut, accSetting }) => {
  const pathname = usePathname();

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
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
    { text: 'Dashboard', icon: <House size={24} />, path: '/photographer' },
    { text: 'Notification', icon: <Bell size={24} />, path: '/photographer/notification' },
    { text: 'Upload Content', icon: <PlusCircle size={24} />, path: '/photographer/upload' },
    { text: 'Content Status', icon: <ChartBar size={24} />, path: '/photographer/content' },
    { text: 'Withdraw', icon: <Wallet size={24} />, path: '/photographer/withdraw' },
    { text: 'Help', icon: <Question size={24} />, path: '/photographer/help' }
  ];

  const renderMenuItem = (text: string, icon: JSX.Element, path: string) => {
    const isActive = path === '/photographer' ? pathname === path : pathname.startsWith(path);

    return (
      <ListItem key={path} className={isActive ? 'active' : ''}>
        <ListItemButton onClick={() => (window.location.pathname = path)}>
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
          <Stack flexDirection={'row'} alignItems={'center'} gap={2}>
            <Avatar alt={user.fullname} src={user.imageUrl} />
            <h4
              style={{
                fontSize: 14,
                fontWeight: 400,
                maxWidth: '120px',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                textTransform: 'capitalize'
              }}
            >
              {user.fullname}
            </h4>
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

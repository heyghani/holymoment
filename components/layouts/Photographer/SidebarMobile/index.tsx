'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import {
  Avatar,
  Box,
  Button,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack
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
  Wallet,
  CaretRight,
  ShoppingCart
} from '@phosphor-icons/react';
import { IResponseAccountSetting, IResponseUser } from '@/libs/interfaces/common';
import { localStorageUtils } from '@/utils';

interface SidebarMobileComponentProps {
  user: IResponseUser;
  accSetting: IResponseAccountSetting;

  signOut: () => Promise<void>;
}

const SidebarMobileComponent: React.FC<SidebarMobileComponentProps> = ({ user, signOut, accSetting }) => {
  const pathname = usePathname();

  const handleLink = () => {
    window.open(accSetting.account_setting_link, '_blank');
  };

  const menuItems = [
    { text: 'Dashboard', icon: <House size={24} />, path: '/photographer/' },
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
    <Stack pb={4} px={3} height={'100%'} flexDirection={'column'} justifyContent={'space-between'}>
      <Box sx={{ mb: 1, mt: 4, position: 'relative' }}>
        <Stack className="btnProfile" flexDirection={'row'} px={2}>
          <Avatar alt={user.fullname} src="https://i.pravatar.cc/150?img=12" />
          <Stack ml={2} flexDirection={'column'} justifyContent={'center'}>
            <h4>{user.fullname}</h4>
            {/* <Stack flexDirection={'row'} alignItems={'center'}>
              <p> Account Settings </p>
              <CaretRight />
            </Stack> */}
          </Stack>
        </Stack>
        <Stack
          mt={5}
          mb={2}
          className="btnContent withBg"
          px={2}
          flexDirection={'row'}
          alignItems={'center'}
          justifyContent={'space-between'}
        >
          <Stack flexDirection={'row'} alignItems={'center'}>
            <ShoppingCart size={34} weight="fill" />
            <Stack ml={2} flexDirection={'column'}>
              <h4>0 PHOTOS ON LIST</h4>
              <p>Checkout photos to download</p>
            </Stack>
          </Stack>
          <CaretRight color="#FFC90D" size={24} />
        </Stack>
        <List className="menuList">{menuItems.map(item => renderMenuItem(item.text, item.icon, item.path))}</List>
      </Box>

      <Button
        color="primary"
        variant="contained"
        className="btn btnPrimary"
        onClick={async () => {
          localStorageUtils.remove('cartPhotos');
          localStorageUtils.remove('promo_code');
          localStorageUtils.clear();
          await signOut();
        }}
        startIcon={<SignOut size={24} />}
      >
        Logout
      </Button>
    </Stack>
  );
};

export default SidebarMobileComponent;

'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  Avatar,
  Box,
  Button,
  ButtonBase,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  useTheme
} from '@mui/material';
import {
  House,
  ShoppingCart,
  SignOut,
  Bell,
  CaretRight,
  Question,
  GooglePhotosLogo,
  Lightbulb,
  X
} from '@phosphor-icons/react';
import { IResponseAccountSetting, IResponseUser } from '@/libs/interfaces/common';
import { localStorageUtils } from '@/utils';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/rootReducer';
import Image from 'next/image';

interface SidebarMobileComponentProps {
  user: IResponseUser;
  accSetting: IResponseAccountSetting;
  signOut: () => Promise<void>;
  showRetake: () => void;
  closeDrawer: () => void;
}

const SidebarMobileComponent: React.FC<SidebarMobileComponentProps> = ({
  user,
  signOut,
  accSetting,
  showRetake,
  closeDrawer
}) => {
  const { totalCart } = useSelector((state: RootState) => state.cart);
  const isHolywingsApp = window.navigator.userAgent.includes('Holywings');

  const pathname = usePathname();
  const router = useRouter();
  const theme = useTheme();

  const handleLink = () => {
    window.open(accSetting.account_setting_link, '_blank');
  };

  const menuItems = [
    { text: 'Home', icon: <House size={24} />, path: '/user' },
    { text: 'Notification', icon: <Bell size={24} />, path: '/user/notification' },
    { text: 'Gallery', icon: <GooglePhotosLogo size={24} />, path: '/user/download' },
    { text: 'How It Works', icon: <Lightbulb size={24} />, path: '/user/information' },
    { text: 'Help', icon: <Question size={24} />, path: '/user/help' }
  ];

  const renderMenuItem = (text: string, icon: JSX.Element, path: string) => {
    const isActive = path === '/user' ? pathname === path : pathname.startsWith(path);

    return (
      <ListItem key={path} className={`bg-black border-b border-[#303030] ${isActive ? 'active' : ''}`}>
        <ListItemButton onClick={() => router.push(path)}>
          <ListItemIcon>{icon}</ListItemIcon>
          <ListItemText primary={text} />
        </ListItemButton>
      </ListItem>
    );
  };

  return (
    <Stack pb={4} height={'100%'} flexDirection={'column'}>
      <Box sx={{ mb: '72px', mt: 4, position: 'relative' }}>
        <Stack flexDirection={'row'} px={2} className="mb-20 justify-between items-center">
          <Image width={176.23} height={28} alt="icon" src={'/assets/logo.png'} />
          <X size={24} onClick={closeDrawer} />
        </Stack>
        <Stack className="btnProfile" flexDirection={'row'} px={2}>
          <Avatar alt={user.fullname} src={user.imageUrl} />
          <Stack ml={2} flexDirection={'column'} justifyContent={'center'}>
            <h4>{user.fullname}</h4>
            <Stack onClick={showRetake} flexDirection={'row'} alignItems={'center'}>
              <p> Retake Selfie </p>
              <CaretRight />
            </Stack>
            {/* <Stack onClick={handleLink} flexDirection={'row'} alignItems={'center'}>
              <p> Account Settings </p>
              <CaretRight />
            </Stack> */}
          </Stack>
        </Stack>
        {/* <Stack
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
              <h4> {totalCart} PHOTOS ON LIST</h4>
              <p>Checkout photos to download</p>
            </Stack>
          </Stack>
          <CaretRight color={theme.palette.primary.main} size={24} onClick={async () => router.push('/user/cart')} />
        </Stack> */}
        <Box className={'relative mt-8 bg-black menuOverlay'}>
          <List className="menuList ">{menuItems.map(item => renderMenuItem(item.text, item.icon, item.path))}</List>
        </Box>
      </Box>

      {!isHolywingsApp && (
        <Button
          color="primary"
          variant="contained"
          className="btn btnPrimary !w-[85%] self-center"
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
      )}
    </Stack>
  );
};

export default SidebarMobileComponent;

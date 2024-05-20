'use client';

import React from 'react';
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Typography
} from '@mui/material';
import Image from 'next/image';

import {
  House,
  ShoppingCart,
  SignOut,
  Bell,
  PlusCircle,
  CaretRight,
  ChartBar,
  Wallet,
  Question
} from '@phosphor-icons/react';
import { userLogoutService } from '@/_lib/services';

interface SidebarMobileComponentProps {}

const SidebarMobileComponent: React.FC<SidebarMobileComponentProps> = () => {
  return (
    <Stack pb={4} px={3} height={'100%'} flexDirection={'column'} justifyContent={'space-between'}>
      {/* <div className='overlay'></div> */}
      <div>
        <Box sx={{ mb: 1, mt: 4, position: 'relative' }}>
          <Stack className="btnProfile" flexDirection={'row'}>
            <Avatar alt="Jeremy Albertus" src="https://i.pravatar.cc/150?img=12" />
            <Stack ml={2} flexDirection={'column'}>
              <h4 style={{ fontSize: 14, fontWeight: 400 }}>Jeremy Albertus</h4>
              <Button className="btnText" variant="text" endIcon={<CaretRight />}>
                Account Settings
              </Button>
            </Stack>
          </Stack>
          <Stack mt={2} className="btnProfileCart" flexDirection={'row'} justifyContent={'space-between'}>
            <Stack flexDirection={'row'}>
              <ShoppingCart size={34} weight="fill" />
              <Stack ml={2} flexDirection={'column'}>
                <h3 style={{ fontSize: 18 }}>0 PHOTOS ON LIST</h3>
                <p>Checkout photos to download</p>
              </Stack>
            </Stack>
            <CaretRight color="#FFC90D" size={24} />
          </Stack>
        </Box>
        <div>
          <List className="menuList">
            <ListItem className="active">
              <ListItemButton>
                <ListItemIcon>
                  <House size={24} />
                </ListItemIcon>
                <ListItemText primary="Dashboard" />
              </ListItemButton>
            </ListItem>
            <Divider />

            <ListItem>
              <ListItemButton>
                <ListItemIcon>
                  <Bell size={24} />
                </ListItemIcon>
                <ListItemText primary="Notification" />
              </ListItemButton>
            </ListItem>
            <Divider />

            <ListItem>
              <ListItemButton>
                <ListItemIcon>
                  <PlusCircle size={24} />
                </ListItemIcon>
                <ListItemText primary="Upload Content" />
              </ListItemButton>
            </ListItem>
            <Divider />

            <ListItem>
              <ListItemButton>
                <ListItemIcon>
                  <ChartBar size={24} />
                </ListItemIcon>
                <ListItemText primary="Content Status" />
              </ListItemButton>
            </ListItem>
            <Divider />

            <ListItem>
              <ListItemButton>
                <ListItemIcon>
                  <Wallet size={24} />
                </ListItemIcon>
                <ListItemText primary="Withdraw" />
              </ListItemButton>
            </ListItem>
            <Divider />

            <ListItem>
              <ListItemButton>
                <ListItemIcon>
                  <Question size={24} />
                </ListItemIcon>
                <ListItemText primary="Help" />
              </ListItemButton>
            </ListItem>
          </List>
        </div>
      </div>
      <Button
        color="secondary"
        variant="outlined"
        className="btn btnOutline"
        href=""
        onClick={async () => {
          userLogoutService();
        }}
        startIcon={<SignOut size={24} />}
      >
        Logout
      </Button>
    </Stack>
  );
};

export default SidebarMobileComponent;

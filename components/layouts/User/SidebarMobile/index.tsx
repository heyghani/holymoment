'use client';
// import modules
import React from 'react';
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
import { House, ShoppingCart, SignOut, Bell, CaretRight, Question, Download, Lightbulb } from '@phosphor-icons/react';

// import interfaces
import { IResponseUser } from '@/libs/interfaces/common';

interface SidebarMobileComponentProps {
  user: IResponseUser;
  signOut: () => Promise<void>;
}

const SidebarMobileComponent: React.FC<SidebarMobileComponentProps> = props => {
  const { user, signOut } = props;
  return (
    <Stack pb={4} px={3} height={'100%'} flexDirection={'column'} justifyContent={'space-between'}>
      {/* <div className='overlay'></div> */}
      <div>
        <Box sx={{ mb: 1, mt: 4, position: 'relative' }}>
          <Stack className="btnProfile" flexDirection={'row'}>
            <Avatar alt={user.fullname} src="https://i.pravatar.cc/150?img=12" />
            <Stack ml={2} flexDirection={'column'}>
              <h4 style={{ fontSize: 14, fontWeight: 400 }}>{user.fullname}</h4>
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
                  <Download size={24} />
                </ListItemIcon>
                <ListItemText primary="Download Center" />
              </ListItemButton>
            </ListItem>
            <Divider />

            <ListItem>
              <ListItemButton>
                <ListItemIcon>
                  <Lightbulb size={24} />
                </ListItemIcon>
                <ListItemText primary="How It Works" />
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

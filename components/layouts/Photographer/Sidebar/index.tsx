'use client';

import React from 'react';
import {
  Avatar,
  Button,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar
} from '@mui/material';
import { House, Bell, PlusCircle, CaretRight, ChartBar, Wallet, Question, SignOut } from '@phosphor-icons/react';
import { signOutService } from '@/libs/services';
import { localStorageUtils } from '@/utils';

interface SidebarComponentProps {}

const SidebarComponent: React.FC<SidebarComponentProps> = () => {
  return (
    <Stack pb={4} height={'100%'} flexDirection={'column'} justifyContent={'space-between'}>
      <div>
        <Toolbar />
        <Divider />
        <List>
          <ListItem className="active">
            <ListItemButton>
              <ListItemIcon>
                <House size={24} />
              </ListItemIcon>
              <ListItemText primary="Dashboard" />
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton>
              <ListItemIcon>
                <Bell size={24} />
              </ListItemIcon>
              <ListItemText primary="Notification" />
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton>
              <ListItemIcon>
                <PlusCircle size={24} />
              </ListItemIcon>
              <ListItemText primary="Upload Content" />
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton>
              <ListItemIcon>
                <ChartBar size={24} />
              </ListItemIcon>
              <ListItemText primary="Content Status" />
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton>
              <ListItemIcon>
                <Wallet size={24} />
              </ListItemIcon>
              <ListItemText primary="Withdraw" />
            </ListItemButton>
          </ListItem>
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
      <Stack gap={2}>
        <Stack className="btnContent" flexDirection={'row'}>
          <Avatar alt="Jeremy Albertus" src="https://i.pravatar.cc/150?img=12" />
          <Stack ml={2} flexDirection={'column'}>
            <h4 style={{ fontSize: 14, fontWeight: 400 }}>Jeremy Albertus</h4>
            <Button className="btnText" variant="text" endIcon={<CaretRight />}>
              Account Settings
            </Button>
          </Stack>
        </Stack>
        <Stack paddingX={3}>
          <Button
            color="secondary"
            variant="outlined"
            className="btn btnOutline"
            href=""
            onClick={async () => {
              await signOutService();
              localStorageUtils.remove('cartPhotos');
            }}
            startIcon={<SignOut size={24} />}
          >
            Logout
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default SidebarComponent;

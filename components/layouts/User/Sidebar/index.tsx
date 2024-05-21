'use client';
// import modules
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
import { House, Bell, CaretRight, Question, SignOut, Lightbulb, Download } from '@phosphor-icons/react';

// import interfaces
import { IResponseUser } from '@/libs/interfaces/common';

interface SidebarComponentProps {
  user: IResponseUser;
  signOut: () => Promise<void>;
}

const SidebarComponent: React.FC<SidebarComponentProps> = props => {
  const { user, signOut } = props;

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
                <Download size={24} />
              </ListItemIcon>
              <ListItemText primary="Download Center" />
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton>
              <ListItemIcon>
                <Lightbulb size={24} />
              </ListItemIcon>
              <ListItemText primary="How It Works" />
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
        <Stack className="btnProfile" flexDirection={'row'}>
          <Avatar alt={user.fullname} src="https://i.pravatar.cc/150?img=12" />
          <Stack ml={2} flexDirection={'column'}>
            <h4 style={{ fontSize: 14, fontWeight: 400 }}>{user.fullname}</h4>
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
              await signOut();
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

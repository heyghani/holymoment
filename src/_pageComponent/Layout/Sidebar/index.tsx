'use client';

import React from 'react';
import {
  AppBar,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography
} from '@mui/material';
import Image from 'next/image';
import { House, Bell, PlusCircle, ChartBar, Wallet, Question } from '@phosphor-icons/react';

interface SidebarComponentProps {}

const SidebarComponent: React.FC<SidebarComponentProps> = () => {
  return (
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
  );
};

export default SidebarComponent;

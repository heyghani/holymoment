'use client';

// import modules
import React from 'react';
import { Box, Stack, Typography, Link, Button, ButtonBase, Divider, Chip } from '@mui/material';
import Image from 'next/image';
import {
  ListBullets,
  File,
  LockSimple,
  CaretRight,
  WhatsappLogo,
  Bug,
  Flag,
  Circle,
  Images,
  Receipt,
  Money,
  Bell
} from '@phosphor-icons/react';
import { useRouter, usePathname } from 'next/navigation';
import { INotification } from '@/libs/interfaces/common';
import { readNotificationService } from '@/libs/services';

interface NotificationListProps {
  data: INotification;
}

const iconList = [
  {
    name: 'Content',
    icon: <Images size={24} color="white" />
  },
  {
    name: 'Redirect',
    icon: <Flag size={24} color="white" />
  },
  {
    name: 'DirectAccess',
    icon: <Money size={24} color="white" />
  },
  {
    name: 'OpenApp',
    icon: <Receipt size={24} color="white" />
  }
];

const notificationIcon = (name: string) => {
  const result = iconList.filter(item => item.name === name);
  if (result.length === 1) {
    return result[0].icon;
  }

  return <Bell size={24} color="white" />;
};

const NotificationList: React.FC<NotificationListProps> = props => {
  const router = useRouter();
  const pathname = usePathname();

  const handleNotification = async (id: string) => {
    router.push(`${pathname}/${id}`);
    await readNotificationService(id);
  };

  return (
    <ButtonBase className="btnNotif" onClick={() => handleNotification(props.data.id.toString())}>
      <Stack className="btnContent" flexDirection={'row'} justifyContent={'space-between'} alignItems={'flex-start'}>
        <Stack flexGrow={2} flexDirection={'row'} alignItems={'flex-start'} justifyContent={'flex-start'}>
          <Box py={0.5}>{notificationIcon(props.data.notification_type)}</Box>
          <Stack ml={3} alignItems={'flex-start'} flexGrow={2}>
            <Typography component={'h4'} fontSize={'18px !important'} fontWeight={500}>
              {props.data.title}
            </Typography>
            <Typography noWrap mb={3} component={'p'} fontSize={'16px !important'}>
              {props.data.short_content}
            </Typography>
            <Chip label="READ" variant="outlined" deleteIcon={<CaretRight size={16} color="white" />} />
          </Stack>
        </Stack>
        <Stack flexGrow={1} alignItems={'flex-end'} gap={2}>
          <Typography component={'h6'} fontSize={12} color={'#8D8D8D'} fontWeight={500}>
            April 18, 2024
          </Typography>
          {props.data.is_read ? <></> : <Circle size={12} color={'#FFC90D'} weight="fill" />}
        </Stack>
      </Stack>
    </ButtonBase>
  );
};

export default NotificationList;

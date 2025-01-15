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
import dayjs from 'dayjs';
import { date } from 'yup';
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
          <Stack ml={3} alignItems={'flex-start'}>
            <Typography component={'h4'} fontSize={'18px !important'} fontWeight={500}>
              {props.data.title}
            </Typography>
            <Typography
              mb={3}
              component={'p'}
              fontSize={'16px !important'}
              sx={{
                display: '-webkit-box',
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'normal',
                WebkitLineClamp: 2,
                lineHeight: '1.5em',
                maxWidth: '100%',
                wordWrap: 'break-word',
                textAlign: 'left'
              }}
            >
              {props.data.short_content}
            </Typography>
            <Chip label="READ" variant="outlined" deleteIcon={<CaretRight size={16} color="white" />} />
          </Stack>
        </Stack>
        <Stack justifyContent={'center'} alignItems={'flex-end'} gap={2}>
          <Typography
            noWrap
            mt={'3px'}
            component={'h4'}
            fontSize={'16px !important'}
            color={'#8D8D8D'}
            fontWeight={500}
          >
            {dayjs(props.data.created_at).format('MMM DD, YYYY')}
          </Typography>
          {props.data.is_read ? <></> : <Circle size={12} color={'#FFC90D'} weight="fill" />}
        </Stack>
      </Stack>
    </ButtonBase>
  );
};

export default NotificationList;

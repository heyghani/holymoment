'use client';

// import modules
import React from 'react';
import { Box, Stack, Typography, Link, Button, ButtonBase, Divider, Chip } from '@mui/material';
import Image from 'next/image';
import { ListBullets, File, LockSimple, CaretRight, WhatsappLogo, Bug, Flag, Circle } from '@phosphor-icons/react';
import { useRouter } from 'next/navigation';
import { INotification } from '@/libs/interfaces/common';

interface NotificationListProps {
  data: INotification;
}

const NotificationList: React.FC<NotificationListProps> = props => {
  const router = useRouter();

  const handleNotification = async (id: string) => {
    router.push(`/user/notification/${id}`);

    // const resRead = await readNotificationUserService(id)
  };

  return (
    <ButtonBase className="btnNotif" onClick={() => handleNotification(props.data.id.toString())}>
      <Stack className="btnContent" flexDirection={'row'} justifyContent={'space-between'} alignItems={'flex-start'}>
        <Stack flexGrow={2} mr={1} flexDirection={'row'} alignItems={'flex-start'} justifyContent={'flex-start'}>
          <Flag size={24} color="white" />
          <Stack ml={2} alignItems={'flex-start'} flexGrow={2}>
            <Typography noWrap component={'h4'} fontSize={'18px !important'} fontWeight={500}>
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

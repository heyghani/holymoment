'use client';

// import modules
import React from 'react';
import { Box, Stack, Typography, Link, Button, ButtonBase, Divider, Chip } from '@mui/material';
import Image from 'next/image';
import { ListBullets, File, LockSimple, CaretRight, WhatsappLogo, Bug, Flag, Circle } from '@phosphor-icons/react';
import { useRouter } from 'next/navigation';

interface NotificationListProps {}

const NotificationList: React.FC<NotificationListProps> = props => {
  const router = useRouter();

  return (
    <ButtonBase className="btnNotif" onClick={() => router.push('/user/notification/1')}>
      <Stack className="btnContent" flexDirection={'row'} justifyContent={'space-between'} alignItems={'flex-start'}>
        <Stack flexGrow={2} flexDirection={'row'} alignItems={'flex-start'} justifyContent={'flex-start'}>
          <Flag size={24} color="white" />
          <Stack ml={3} alignItems={'flex-start'} flexGrow={2}>
            <Typography component={'h4'} fontSize={'18px !important'} fontWeight={500}>
              Report #81237422 Success
            </Typography>
            <Typography noWrap mb={3} component={'p'} fontSize={'16px !important'}>
              Thank you for reporting the issue. We have received your report and...
            </Typography>
            <Chip
              label="READ"
              variant="outlined"
              deleteIcon={<CaretRight size={16} color="white" />}
              onDelete={() => {}}
            />
          </Stack>
        </Stack>
        <Stack flexGrow={1} alignItems={'flex-end'} gap={2}>
          <Typography component={'h6'} fontSize={12} color={'#8D8D8D'} fontWeight={500}>
            April 18, 2024
          </Typography>
          <Circle size={12} color={'#FFC90D'} weight="fill" />
        </Stack>
      </Stack>
    </ButtonBase>
  );
};

export default NotificationList;

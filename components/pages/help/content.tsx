'use client';

// import modules
import React from 'react';
import {
  Box,
  Grid,
  Stack,
  Button,
  Typography,
  Link,
  Checkbox,
  Divider,
  FormControl,
  MenuItem,
  Select,
  IconButton,
  SelectChangeEvent
} from '@mui/material';
import Image from 'next/image';
import {
  Circle,
  CheckCircle,
  CaretLeft,
  ListBullets,
  File,
  LockSimple,
  CaretRight,
  WhatsappLogo,
  Bug
} from '@phosphor-icons/react';

// import utils
import { numberUtils } from '@/utils';

interface HelpContentProps {}

const HelpContent: React.FC<HelpContentProps> = props => {
  return (
    <>
      <Stack flexDirection={'column'} gap={4}>
        <Box>
          <h1>Help Page</h1>
          <Typography mt={1} component={'p'} fontSize={20} fontWeight={300}>
            Explore FAQs and find answer to the most common question or reach out directly for assistance
          </Typography>
        </Box>
        <Box>
          <Stack
            className="btnContent withBg"
            flexDirection={'row'}
            justifyContent={'space-between'}
            alignItems={'center'}
            sx={{ borderBottomLeftRadius: '0 !important', borderBottomRightRadius: '0 !important' }}
          >
            <Stack flexDirection={'row'} alignItems={'center'}>
              <ListBullets size={24} color="white" />
              <Box ml={2}>
                <h4>FAQs</h4>
                <p>Find our most common question</p>
              </Box>
            </Stack>
            <CaretRight size={18} color={'#FFC90D'} />
          </Stack>
          <Stack
            className="btnContent withBg"
            flexDirection={'row'}
            justifyContent={'space-between'}
            alignItems={'center'}
            sx={{ borderRadius: '0 !important', borderTop: '0 !important' }}
          >
            <Stack flexDirection={'row'} alignItems={'center'}>
              <LockSimple size={24} color="white" />
              <Box ml={2}>
                <h4>Privacy Concern</h4>
                <p>Learn how your data used on our platform</p>
              </Box>
            </Stack>
            <CaretRight size={18} color={'#FFC90D'} />
          </Stack>
          <Stack
            className="btnContent withBg"
            flexDirection={'row'}
            justifyContent={'space-between'}
            alignItems={'center'}
            sx={{ borderRadius: '0 !important', borderTop: '0 !important' }}
          >
            <Stack flexDirection={'row'} alignItems={'center'}>
              <File size={24} color="white" />
              <Box ml={2}>
                <h4>Terms of Service</h4>
                <p>Explore our Terms of Service details</p>
              </Box>
            </Stack>
            <CaretRight size={18} color={'#FFC90D'} />
          </Stack>
          <Stack
            className="btnContent withBg"
            flexDirection={'row'}
            justifyContent={'space-between'}
            alignItems={'center'}
            sx={{ borderRadius: '0 !important', borderTop: '0 !important' }}
          >
            <Stack flexDirection={'row'} alignItems={'center'}>
              <WhatsappLogo size={24} color={'white'} />
              <Box ml={2}>
                <h4>Direct chat</h4>
                <p>Chat with our customer service now</p>
              </Box>
            </Stack>
            <CaretRight size={18} color={'#FFC90D'} />
          </Stack>
          <Stack
            className="btnContent withBg"
            flexDirection={'row'}
            justifyContent={'space-between'}
            alignItems={'center'}
            sx={{
              borderTopLeftRadius: '0 !important',
              borderTopRightRadius: '0 !important',
              borderTop: '0 !important'
            }}
          >
            <Stack flexDirection={'row'} alignItems={'center'}>
              <Bug size={24} color="white" />
              <Box ml={2}>
                <h4>Report bug</h4>
                <p>Found a bug or want to share ideas?</p>
              </Box>
            </Stack>
            <CaretRight size={18} color={'#FFC90D'} />
          </Stack>
        </Box>
        <Stack
          className="btnContent withBg"
          flexDirection={'row'}
          justifyContent={'space-between'}
          alignItems={'center'}
        >
          <Stack flexDirection={'row'} alignItems={'center'}>
            <Image src={'/assets/logo-notext.png'} alt={''} height={24} width={24} />

            <Box ml={2}>
              <h4>Go to HW Group Website</h4>
              <p>https://hwgroup.id</p>
            </Box>
          </Stack>
          <CaretRight size={18} color={'#FFC90D'} />
        </Stack>
      </Stack>
    </>
  );
};

export default HelpContent;

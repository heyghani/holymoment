'use client';
// import modules
import React from 'react';
import Image from 'next/image';
import { Box, Button, ButtonBase, Link, Stack, useTheme } from '@mui/material';
import { ArrowForward, ArrowBackIosNewOutlined } from '@mui/icons-material';
import { User, Tag, Gift } from '@phosphor-icons/react';
// import component
import FormSignUp from '@/components/pages/auth/signup/form';
import { useRouter } from 'next/navigation';

export const ContentSignUpComponent = () => {
  const theme = useTheme();
  const [checked, setChecked] = React.useState(true);

  const handleChange = () => {
    setChecked(false);
  };

  const listItems = [
    {
      id: 1,
      icon: (
        <User
          size={36}
          style={{
            color: theme.palette.primary.main
          }}
        />
      ),
      title: 'All in One Account With Holywings ID',
      content: 'you can enjoy streaming HSS PVV, plus various other cool services'
    },
    {
      id: 1,
      icon: (
        <Tag
          size={36}
          style={{
            color: theme.palette.primary.main
          }}
        />
      ),
      title: 'Spectacular Promos',
      content: 'Enjoy special promos from Holywings discounts, special offers, and other surprises'
    },
    {
      id: 1,
      icon: (
        <Gift
          size={36}
          style={{
            color: theme.palette.primary.main
          }}
        />
      ),
      title: 'Exclusive Prizes and Surprises',
      content: 'Take part in events and loyalty programs from Holywings and get attractive prizes every month'
    }
  ];

  const Items = ({ icon, title, content }: { icon: any; title: string; content: string }) => (
    <div className="flex flex-row gap-4 mb-2">
      <div className="h-min p-2 rounded-full bg-[#1E1E1E]">{icon}</div>
      <div className="flex flex-col text-left">
        <h5>{title}</h5>
        <p>{content}</p>
      </div>
    </div>
  );

  return (
    <Box className={checked ? 'backdrop' : 'mobileHidden'}>
      <Box className="content">
        <Image src={'/assets/logo2.png'} width={88} height={88} alt="logo" className="mx-auto" />
        <h2>Enjoy your Holywings ID</h2>
        <p>
          Register now and enjoy various exclusive benefits from the HSS streaming platform integrated with your
          Holywings Apps account:
        </p>
        <Box>
          {listItems.map(item => (
            <Items key={item.id} icon={item.icon} title={item.title} content={item.content} />
          ))}
        </Box>
        <Button
          color="primary"
          endIcon={<ArrowForward />}
          variant="contained"
          className="btn btnPrimary btnIcon desktopHidden"
          onClick={handleChange}
        >
          Continue
        </Button>
      </Box>
    </Box>
  );
};

export const WrapperSignUpComponent = () => {
  const router = useRouter();

  return (
    <Box className="cardComponent overlay">
      <Stack flexDirection="column" className="header" spacing={1}>
        <Link className="linkBack" onClick={() => router.back()} mb={0.5}>
          <ArrowBackIosNewOutlined sx={{ fontSize: '12px' }} />
          <span className="mobileHidden">Back</span>
        </Link>
        <h2>Register</h2>
      </Stack>
      <FormSignUp />
    </Box>
  );
};

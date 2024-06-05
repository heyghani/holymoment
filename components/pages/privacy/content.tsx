/* eslint-disable react/no-unescaped-entities */
'use client';

// import modules
import React from 'react';
import { Box, Grid, Stack, IconButton, SelectChangeEvent, Typography } from '@mui/material';
import Image from 'next/image';
import { Circle, CheckCircle, CaretLeft } from '@phosphor-icons/react';

import { useRouter } from 'next/navigation';

interface PrivacyContentProps {}

const PrivacyContent: React.FC<PrivacyContentProps> = props => {
  const router = useRouter();

  return (
    <>
      <Stack
        mt={6}
        mb={8}
        className="contentHeader"
        flexDirection={'row'}
        alignItems={'center'}
        justifyContent={'space-between'}
      >
        <IconButton aria-label="back" onClick={() => router.back()}>
          <CaretLeft size={24} />
        </IconButton>
        <h2>Privacy Concern</h2>
        <Box width={32}></Box>
      </Stack>
      <Box className="privacyContent">
        <h1>
          See HOW YOUR DATA USED<br></br>
          ON OUR PLATFORM
        </h1>
        <Typography mt={1} mb={6} fontSize={16} color={'#515151'} component={'h6'}>
          Last updated: April 29, 2024
        </Typography>
        <p>
          At HW Group, we prioritize your privacy above all else. We recognize the importance of safeguarding your
          personal information and are dedicated to maintaining the highest standards of data protection.
        </p>
        <p>
          Our Privacy Concern section is designed to address any questions or apprehensions you may have about how we
          handle your data. We believe in transparency and strive to provide you with clear and comprehensive
          information regarding our data practices.
        </p>

        <p>Here is what you can expect from our Privacy Concern section:</p>

        <ol>
          <li>
            Data Collection: We outline the types of information we collect from you and how we gather it. Whether it's
            through your interactions with our platform, the use of cookies, or the submission of forms, we ensure that
            you understand what data we collect and why.
          </li>
          <li>
            Data Usage: We explain how we utilize the information we collect from you. From personalizing your
            experience on our platform to improving our services, we are committed to using your data responsibly and
            ethically.
          </li>
          <li>
            Data Security: Protecting your data is paramount to us. We detail the measures we have in place to safeguard
            your information against unauthorized access, disclosure, alteration, or destruction. Your privacy and
            security are our top priorities.
          </li>
          <li>
            Data Sharing: We provide insights into how and when we may share your information with third parties.
            Whether it's for processing payments, providing customer support, or complying with legal obligations, we
            ensure that your data is shared only when necessary and with trusted partners.
          </li>
          <li>
            Your Rights: We respect your rights when it comes to your personal information. From accessing and updating
            your data to opting out of certain data processing activities, we empower you to take control of your
            privacy.
          </li>
        </ol>
        <p>
          At HW Group, we are committed to earning and maintaining your trust. If you have any questions, concerns, or
          feedback regarding your privacy, please don't hesitate to contact us. We value your privacy and are here to
          support you every step of the way
        </p>
      </Box>
    </>
  );
};

export default PrivacyContent;

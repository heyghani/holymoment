/* eslint-disable react/no-unescaped-entities */
'use client';

// import modules
import React from 'react';
import { Box, Grid, Stack, IconButton, SelectChangeEvent, Typography } from '@mui/material';
import Image from 'next/image';
import { Circle, CheckCircle, CaretLeft } from '@phosphor-icons/react';

import { useRouter } from 'next/navigation';

interface TncContentProps {}

const TncContent: React.FC<TncContentProps> = props => {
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
        <h2>TERMS OF SERVICE</h2>
        <Box width={32}></Box>
      </Stack>
      <Box className="privacyContent">
        <h1>
          HOLYMOMENT<br></br>
          TERMS OF SERVICE
        </h1>
        <Typography mt={1} mb={6} fontSize={16} color={'#515151'} component={'h6'}>
          Last updated: April 29, 2024
        </Typography>
        <p>
          Welcome to our platform! We're excited to have you here. Before you get started, it's important to familiarize
          yourself with our Terms of Service. These terms govern your use of our website and outline the rules, rights,
          and responsibilities associated with being a user.
        </p>

        <p>Let's delve deeper into what our Terms of Service cover</p>

        <ol>
          <li>
            Account Creation: When you create an account on our platform, you agree to provide accurate and up-to-date
            information. You are responsible for maintaining the confidentiality of your account credentials and for all
            activities that occur under your account. This helps ensure the security of our platform and protects your
            personal information.
          </li>
          <li>
            Content Usage: Our platform may contain various types of content, including text, images, videos, and more.
            While using our services, you agree not to infringe upon the intellectual property rights of others and to
            only use content in accordance with applicable laws and regulations. This ensures that our platform remains
            a safe and respectful environment for all users.
          </li>
          <li>
            User Conduct: We strive to maintain a respectful and inclusive community. By using our platform, you agree
            to refrain from engaging in any conduct that is harmful, offensive, or disruptive to others. This includes,
            but is not limited to, harassment, spamming, and unauthorized access to our systems. Our goal is to foster a
            positive and welcoming atmosphere for everyone
          </li>
          <li>
            Privacy and Data Protection: We take the privacy and security of your personal information seriously. Our
            Privacy Policy outlines how we collect, use, and protect your data. By using our services, you consent to
            the collection and use of your information as described in our Privacy Policy. We are committed to
            safeguarding your privacy and ensuring that your data is handled responsibly.
          </li>
          <li>
            Termination of Services: While we hope that your experience with our platform is positive, we reserve the
            right to suspend or terminate your access to our platform at any time, for any reason, without prior notice.
            This may include instances where you violate our Terms of Service or engage in behavior that is harmful to
            our community. However, we will always strive to communicate with you openly and transparently about any
            issues that may arise.
          </li>
        </ol>
        <p>
          Please take the time to review our complete Terms of Service document for a thorough understanding of your
          rights and obligations as a user. If you have any questions or concerns, our support team is here to help.
          Thank you for choosing to be a part of our community!
        </p>
      </Box>
    </>
  );
};

export default TncContent;

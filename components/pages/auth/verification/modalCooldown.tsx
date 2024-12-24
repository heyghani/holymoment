'use client';

import React, { useState, useEffect } from 'react';
import { Box, Dialog, DialogContent, Stack, Typography } from '@mui/material';

interface ModalWrongOtpProps {
  open: boolean;
  mobileNumber: string;
  onClose: () => void;
}

const ModalWrongOTP = ({ open, mobileNumber, onClose }: ModalWrongOtpProps) => {
  const [timeLeft, setTimeLeft] = useState<number>(0);

  useEffect(() => {
    const now = new Date().getTime();
    let otpData: Record<string, any>;

    try {
      otpData = JSON.parse(localStorage.getItem('otpData') || '{}') || {};
    } catch (error) {
      console.error("Failed to parse 'otpData' from localStorage:", error);
      otpData = {};
    }

    // Check if cooldownEndTime exists and if it's in the past
    if (otpData[mobileNumber]?.cooldownEndTime) {
      const endTime = otpData[mobileNumber].cooldownEndTime;

      if (endTime > now) {
        // If cooldown is still valid, calculate remaining time
        const remainingTime = Math.max(0, Math.floor((endTime - now) / 1000));
        setTimeLeft(remainingTime);
      } else {
        // If cooldown has expired, reset for the new login attempt
        delete otpData[mobileNumber].cooldownEndTime;
        localStorage.setItem('otpData', JSON.stringify(otpData));
        setTimeLeft(0);
      }
    } else if (open) {
      // If no cooldown exists, start a new cooldown timer
      const endTime = now + 3600 * 1000; // 1 hour from now
      otpData[mobileNumber] = {
        ...otpData[mobileNumber],
        cooldownEndTime: endTime
      };
      localStorage.setItem('otpData', JSON.stringify(otpData));
      setTimeLeft(3600);
    }
  }, [open, mobileNumber]);

  useEffect(() => {
    if (timeLeft <= 0) return; // Stop the timer if countdown reaches zero

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);

          // Cleanup cooldownEndTime when countdown reaches zero
          const otpData = JSON.parse(localStorage.getItem('otpData') || '{}');
          if (otpData[mobileNumber]) {
            delete otpData[mobileNumber].cooldownEndTime;
            localStorage.setItem('otpData', JSON.stringify(otpData));
          }

          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer); // Cleanup on component unmount
  }, [timeLeft, mobileNumber]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return [
      { name: 'Hour', time: hours },
      { name: 'Minutes', time: minutes },
      { name: 'Second', time: secs }
    ];
  };

  const formattedTime = formatTime(timeLeft);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      className="modalRetake"
      PaperProps={{
        sx: {
          position: 'relative',
          background: '#0A0A0A',
          borderRadius: '12px',
          border: '1px solid #FFFFFF12',
          padding: '58px 18px 18px 18px',
          overflow: 'visible'
        }
      }}
    >
      <>
        <Box
          className="imgSuccess"
          component="img"
          src={'/assets/gif/general-negative.gif'}
          alt="icon-success"
          sx={{ width: '133px', position: 'absolute', top: '-65px', zIndex: '9999' }}
        />
        <DialogContent sx={{ p: 1 }}>
          <Stack flexDirection="column" alignItems="center" justifyContent="center" sx={{ mb: 4 }}>
            <Box sx={{ mb: 2, mt: 2 }}>
              <h3>YOU’VE ENTERED THE WRONG CODE 5 TIMES</h3>
            </Box>
            <Typography component="h6" fontSize={14} textAlign="center">
              You need to wait before you can enter a new code.
            </Typography>
            <div className="flex mt-8 gap-4">
              {formattedTime.map((item, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <div className="bg-[#1E1E1E] w-20 h-16 p-3 rounded-lg text-center">
                    <p className="text-white font-bold text-4xl">{item.time}</p>
                  </div>
                  <p className="mt-2 text-[#B9B9B9] text-center text-base font-normal">{item.name}</p>
                </div>
              ))}
            </div>
          </Stack>
        </DialogContent>
      </>
    </Dialog>
  );
};

export default ModalWrongOTP;

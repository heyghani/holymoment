'use client';
// import modules
import React from 'react';
import { Box, ButtonBase, Chip, Dialog, DialogContent, IconButton, Stack, Typography } from '@mui/material';
import FormDiscount from '@/components/form/Discount/form';
import { CaretRight, X } from '@phosphor-icons/react';
import { localStorageUtils, numberUtils } from '@/utils';
import { IResponseCart, IResponseDirectCheckout } from '@/libs/interfaces/common';

interface ModalDiscountProps {
  open: boolean;
  cart?: IResponseCart | IResponseDirectCheckout;

  // totalPaid: number;
  // promoCode: string;
  handleClose: () => void;
  fetchCurrentCart: (promo_code?: string) => void;
}

const ModalDiscount = (props: ModalDiscountProps) => {
  const { open, handleClose, cart } = props;
  const paid = props.cart?.paid_photos.reduce((sum, item) => sum + item.photo.price, 0) || 0;

  const removeDiscount = async () => {
    localStorageUtils.remove('promo_code');
    await props.fetchCurrentCart('');
  };
  return (
    <React.Fragment>
      <Dialog
        open={open}
        maxWidth={'sm'}
        fullWidth
        className="modalDiscount"
        onClose={handleClose}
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
            className="imgDiscount"
            component="img"
            src={'/assets/discount.png'}
            alt=""
            sx={{ width: '133px', position: 'absolute', top: '-65px', left: '5px', zIndex: '9999' }}
          />
          <DialogContent sx={{ p: 1, mb: 2 }}>
            <Stack flexDirection={'row'} justifyContent={'space-between'}>
              <Box sx={{ mb: 2 }}>
                <h3>DISCOUNT</h3>
              </Box>
              <IconButton aria-label="back" onClick={handleClose}>
                <X size={24} />
              </IconButton>
            </Stack>
            {cart?.promos.map(promo => {
              let totalPaid: number = 0;
              if (promo.discount_type == 'Percentage') {
                const discountPercentage = parseFloat(promo.value) / 100;
                totalPaid = paid * discountPercentage;
              }

              if (promo.discount_type == 'FixPrice') totalPaid = promo.raw_value;
              return (
                <Box key={promo.code} className="btnRemoveDiscount" mb={2} mt={2}>
                  <Box
                    sx={{
                      padding: '5px 20px'
                    }}
                  >
                    <Typography component={'h6'} fontSize={12}>
                      APPLIED DISCOUNT
                    </Typography>
                  </Box>
                  <Box sx={{ background: '#000000', borderRadius: '20px' }}>
                    <Stack
                      className="btnContent withBg btnDiscount"
                      flexDirection={'row'}
                      justifyContent={'space-between'}
                      alignItems={'center'}
                    >
                      <ButtonBase>
                        <Stack flexDirection={'row'} alignItems={'center'}>
                          <Box component="img" src={'/assets/discount.png'} alt="" width={36} height={36} />
                          <Stack ml={2} flexDirection={'column'} alignItems={'flex-start'}>
                            <h4>- IDR{numberUtils(totalPaid, ',') || ''}</h4>
                            <p>Code: {promo.code}</p>
                          </Stack>
                        </Stack>
                      </ButtonBase>
                      <Chip className={`btnDelete`} label={'Remove'} onClick={() => removeDiscount()} />
                    </Stack>
                  </Box>
                </Box>
              );
            })}

            <FormDiscount fetchCurrentCart={props.fetchCurrentCart} handleClose={handleClose} />
          </DialogContent>
        </>
      </Dialog>
    </React.Fragment>
  );
};

export default ModalDiscount;

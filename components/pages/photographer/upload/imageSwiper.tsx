// import modules
import { ChangeEvent, FC } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { Button, Card, CardContent, Grid, Stack, Tooltip, TooltipProps, tooltipClasses } from '@mui/material';
import { ArrowBackIosNew, ArrowForwardIos, Cancel } from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { PlusCircle } from '@phosphor-icons/react';

interface ImageListProps {
  imagesList: Array<{
    url: string;
  }>;
  handleSelect: (event: React.ChangeEvent<HTMLInputElement>) => Promise<void>;
  handleMainImage: (image: string) => void;
}

const BootstrapTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip {...props} arrow classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.arrow}`]: {
    color: '#FFC90D'
  },
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: '#FFC90D',
    color: 'black',
    padding: '12px',
    fontSize: '12px'
  }
}));

const CardImage: React.FC<{
  image: string | null;
  handleMainImage: (image: string) => void;
}> = ({ image, handleMainImage }) => {
  return (
    <>
      {image ? (
        <BootstrapTooltip arrow title="Click photos to set individual photo settings" placement="bottom-start">
          <Card
            sx={{
              borderRadius: '12px',
              background: 'none',
              boxShadow: 'none',
              width: '150px',
              height: '150px'
            }}
            onClick={() => handleMainImage(image)}
          >
            <CardContent
              sx={{
                width: '100%',
                height: '100%',
                position: 'relative'
              }}
            >
              <Image src={image} alt="Image" fill style={{ objectFit: 'cover' }} />
            </CardContent>
          </Card>
        </BootstrapTooltip>
      ) : (
        <></>
      )}
    </>
  );
};

const ImageSwiper: FC<ImageListProps> = ({ imagesList, handleSelect, handleMainImage }) => {
  return (
    <Grid position={'relative'} mt={1}>
      <div
        className="swiper-button image-swiper-button-prevNFC"
        style={{ position: 'absolute', top: '40%', left: '0', zIndex: '999' }}
      >
        <ArrowBackIosNew color="primary" />
      </div>
      <Swiper
        slidesPerView={'auto'}
        modules={[Navigation]}
        navigation={{
          nextEl: '.image-swiper-button-nextNFC',
          prevEl: '.image-swiper-button-prevNFC',
          disabledClass: 'swiper-button-disabledNFC'
        }}
      >
        {imagesList.map((item, index) => (
          <>
            <SwiperSlide key={index} style={{ maxWidth: '160px' }}>
              <CardImage image={item.url} handleMainImage={handleMainImage} />
            </SwiperSlide>
            {index === imagesList.length - 1 && (
              <SwiperSlide style={{ maxWidth: '160px' }}>
                <Card
                  sx={{
                    borderRadius: '12px',
                    background: 'none',
                    boxShadow: 'none',
                    width: '150px',
                    height: '150px',
                    border: '1px dashed white',
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}
                >
                  <Button
                    component="label"
                    sx={{
                      ':hover': {
                        background: 'none'
                      }
                    }}
                    disableRipple
                  >
                    <Stack alignItems={'center'}>
                      <PlusCircle size={56} />
                      <input type="file" hidden accept="image/png,  image/jpeg" onChange={handleSelect} multiple />
                    </Stack>
                  </Button>
                </Card>
              </SwiperSlide>
            )}
          </>
        ))}
      </Swiper>
      <div
        className="swiper-button image-swiper-button-nextNFC"
        style={{ position: 'absolute', top: '40%', right: '0', zIndex: '999' }}
      >
        <ArrowForwardIos color="primary" />
      </div>
    </Grid>
  );
};

export default ImageSwiper;

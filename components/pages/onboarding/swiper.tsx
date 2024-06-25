'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import Image from 'next/image';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface SwiperComponentProps {}

const Images = ['/assets/background/landing1.jpeg'];

const SwiperComponent: React.FC<SwiperComponentProps> = () => {
  return (
    <Swiper
      spaceBetween={30}
      effect={'fade'}
      autoplay={{ delay: 5000 }}
      loop={true}
      pagination={true}
      modules={[EffectFade, Autoplay, Pagination]}
    >
      {Images.map(item => (
        <SwiperSlide key={item}>
          <Image
            src={item}
            alt=""
            fill
            style={{ opacity: 0.6, transform: 'scale(2)' }}
            objectPosition="-20vw center"
            objectFit="cover"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default SwiperComponent;

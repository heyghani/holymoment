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

const Images = [
  '/assets/background/bg-default.png',
  '/assets/background/bg-default-mobile.png'
  // '/assets/background/landing2.jpeg',
  // '/assets/background/landing3.jpeg'
];

const halloween = '/assets/gif/background-desktop.mp4';
const halloweenMobile = '/assets/gif/background-mobile.mp4';

const SwiperComponent: React.FC<SwiperComponentProps> = () => {
  return (
    <Swiper
      spaceBetween={30}
      effect={'fade'}
      autoplay={{ delay: 5000, disableOnInteraction: false }}
      loop={true}
      pagination={true}
      modules={[EffectFade, Autoplay, Pagination]}
    >
      <SwiperSlide>
        <Image
          src={Images[0]}
          alt=""
          fill
          style={{ opacity: 0.6 }}
          objectPosition="-20vw center"
          objectFit="cover"
          className="desktop"
        />
        <Image
          src={Images[1]}
          alt=""
          fill
          style={{ opacity: 0.6 }}
          objectPosition="-20vw center"
          objectFit="cover"
          className="mobile"
        />
      </SwiperSlide>

      {/* <SwiperSlide>
        <video loop autoPlay muted playsInline className="desktop">
          <source src={halloween} type="video/mp4"></source>
        </video>
        <video loop autoPlay muted playsInline className="mobile">
          <source src={halloweenMobile} type="video/mp4"></source>
        </video>
      </SwiperSlide> */}
    </Swiper>
  );
};

export default SwiperComponent;

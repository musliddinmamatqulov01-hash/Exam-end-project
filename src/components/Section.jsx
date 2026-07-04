import React from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import Logo from "../assets/йййй 1.png"
import Logo1 from "../assets/18482116 1.png"
import Catalog from './Catalog';

export default function Section() {
  const slidesData = [
    {
      id: 1,
      title: "Новинка в России",
      subtitle: "Север - теплоизоляция для сурового климата",
      price: "от 850 ₽ за 3м²",
      buttonText: "ПОДРОБНЕЕ",
      productImg: Logo, 
      bgImg: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1920&q=80" 
    },
    {
      id: 2,
      title: "Надежная защита",
      subtitle: "Минеральная вата для кровли и фасадов",
      price: "от 950 ₽ за 3м²",
      buttonText: "КАТАЛОГ",
      productImg: Logo1,
      bgImg: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=1920&q=80"
    }
  ];

  return (
    <Box 
      sx={{ 
        width: '100%', 
        mt: 2, 
        borderRadius: '8px', 
        overflow: 'hidden',
        '& .swiper-button-next, & .swiper-button-prev': {
          color: '#fff',
          transform: 'scale(0.7)',
          display: { xs: 'none', md: 'flex' }
        },
        '& .swiper-pagination-bullet-active': {
          bgcolor: '#1e4ed8 !important'
        }
      }}
    >
      <Swiper
        spaceBetween={0}
        centeredSlides={true}
        autoplay={{
          delay: 4000, 
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        style={{ width: '100%', height: 'auto' }}
      >
        {slidesData.map((slide) => (
          <SwiperSlide key={slide.id}>
            <Box
              sx={{
                position: 'relative',
                minHeight: { xs: '380px', md: '460px' },
                display: 'flex',
                alignItems: 'center',
                background: `linear-gradient(90deg, rgba(26,26,26,0.92) 0%, rgba(26,26,26,0.8) 50%, rgba(26,26,26,0.4) 100%), url(${slide.bgImg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                color: '#fff',
                py: 4
              }}
            >
              <Container maxWidth="xl">
                <Box 
                  sx={{ 
                    display: 'flex', 
                    flexDirection: { xs: 'column', md: 'row' }, 
                    alignItems: 'center', 
                    justifyContent: 'space-between',
                    gap: 4 
                  }}
                >
                  <Box sx={{ flex: 1, textAlign: { xs: 'center', md: 'left' }, pl: { md: 6 } }}>
                    <Typography 
                      variant="h3" 
                      sx={{ 
                        fontWeight: 700, 
                        fontSize: { xs: '28px', sm: '36px', md: '46px' }, 
                        mb: 2,
                        letterSpacing: '0.5px'
                      }}
                    >
                      {slide.title}
                    </Typography>
                    
                    <Typography 
                      variant="h6" 
                      sx={{ 
                        fontWeight: 400, 
                        color: '#cbd5e1', 
                        fontSize: { xs: '16px', sm: '18px', md: '22px' }, 
                        mb: 3,
                        maxWidth: '500px',
                        lineHeight: 1.4
                      }}
                    >
                      {slide.subtitle}
                    </Typography>

                    <Typography 
                      variant="h4" 
                      sx={{ 
                        fontWeight: 800, 
                        fontSize: { xs: '24px', sm: '32px', md: '38px' }, 
                        mb: 4,
                        fontFamily: 'monospace, sans-serif'
                      }}
                    >
                      {slide.price}
                    </Typography>

                    <Button 
                      variant="contained" 
                      sx={{ 
                        bgcolor: '#2563eb', 
                        color: '#fff', 
                        px: 4, 
                        py: 1.5, 
                        fontWeight: 600, 
                        fontSize: '15px',
                        borderRadius: '4px',
                        boxShadow: 'none',
                        '&:hover': { bgcolor: '#1d4ed8', boxShadow: 'none' }
                      }}
                    >
                      {slide.buttonText}
                    </Button>
                  </Box>

                  <Box 
                    sx={{ 
                      flex: 1, 
                      display: 'flex', 
                      justifyContent: 'center', 
                      alignItems: 'center',
                      pr: { md: 6 },
                      maxHeight: { xs: '200px', md: '350px' }
                    }}
                  >
                    <Box
                      component="img"
                      src={slide.productImg}
                      alt={slide.title}
                      sx={{
                        maxWidth: '100%',
                        height: 'auto',
                        objectFit: 'contain',
                        filter: 'drop-shadow(0px 20px 30px rgba(0,0,0,0.7))',
                        transform: { md: 'rotate(-2deg)' } 
                      }}
                    />
                  </Box>
                </Box>
              </Container>
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>
      <Box>
        <Catalog/>
      </Box>
    </Box>
  );
}
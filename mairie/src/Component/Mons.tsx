import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';

const images = ['/31.jpg', , '/36.jpg', '/33.jpg',];

export default function FadeCarousel() {
  return (
    <div className="relative w-full h-screen ">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        speed={1000}
        className="w-full h-full"
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full">
              <img
                src={img}
                alt={`Slide ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black opacity-60 flex items-center justify-center flex-col">
              <p className='text-7xl font-bold text-center text-white  pb-5'> Arrondissement de Monsourou</p>
              <p className='text-5xl  text-white'>Bienvenue dans un univers où la terre nourrit l’espoir et où l’agriculture perpétue un héritage vivant.
                </p>
            
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

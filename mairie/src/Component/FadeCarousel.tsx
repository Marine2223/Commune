import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';

const images = ['/argileBio.webp','/5.jpg', , '/12.jpg', '/13.jpg',];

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
              <p className='text-7xl font-bold text-center text-white  pb-5'> Arrondissement de Oungbegamè </p>
              <p className='text-5xl  text-white'>Bienvenue dans un univers où chaque siège est une œuvre façonnée par la terre, <br />la passion et le geste ancestral.</p>
            
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

import { getSliders } from '@/services';
import SliderSwiper from './SliderSwiper';

const HeroSlider = async () => {
  const sliders = await getSliders();

  if (!sliders?.data?.length) return null;

  return (
    <section className='container py-4 md:py-6'>
      <SliderSwiper sliders={sliders.data} />
    </section>
  );
};

export default HeroSlider;

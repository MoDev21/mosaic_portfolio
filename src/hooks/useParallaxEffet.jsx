import { useRef } from 'react';
import { useScroll, useSpring, useTransform } from 'framer-motion';

export function useParallaxEffect({opacity_duration, opacity_value, scale_duration, scale_value, ...props}) {
  const paraRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: paraRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return {
    paraRef,
    sectionStyle: {
      opacity: useTransform(smoothProgress, opacity_duration, opacity_value),
      y: useTransform(smoothProgress, [0, 0.25, 0.8, 1], [120, 0, 0, -60]),
      scale: useTransform(smoothProgress, scale_duration, scale_value),
    },
    imageStyle: {
      y: useTransform(smoothProgress, [0, 0.5, 1], [70, 0, -40]),
    },
    infoStyle: {
      y: useTransform(smoothProgress, [0, 0.5, 1], [40, 0, -25]),
    },
  };
}



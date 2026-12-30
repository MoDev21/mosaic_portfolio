import { useEffect, useRef, useState } from 'react'
import '../../App.css'
import './Home.css'
import '../../css/embla.css'
import CTAButton from '../../components/atoms/CTAButton'
import Navbar from '../../components/organisme/Navbar'
import DiamondMosaic from '../../components/molecules/DiamondMosaic'
import { Carousel } from '../../components/organisme/Carousel'
import Christianity from '../../assets/images/svg/christianity-prayer-svgrepo-com.svg';
import Sports from '../../assets/images/svg/sports-basketball.svg'
import Music from '../../assets/images/svg/music-notes-svgrepo-com.svg'
import Motherboard from '../../assets/images/svg/motherboard.svg'
import VideoGames from '../../assets/images/svg/video-games-game-controller.svg'
import BlurBackground from '../../components/atoms/BlurBackground'
import antivirus from '../../assets/Portfolio/antivirus/4139e2805927715ce5873dc3d84.png'
import Footer from '../organisme/Footer'
// useScroll/useTransform create scroll-linked values; useSpring smooths them (same pattern as Carousel)
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion';
import HeaderTitle from '../molecules/HeaderTitle'
import { useParallaxEffect } from '../../hooks/useParallaxEffet'






export default function Home({ ...props }) {

  const header_second__title = [
    'Web Development',
    'Graphic Design',
    '3D Modeling',
    'UI/UX Design',
    // 'Game Development',
    'Animation',
  ]
  
  
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSeconds((prev) => (prev >= header_second__title.length - 1 ? 0 : prev + 1));
    }, 1000);
    
    return () => clearInterval(intervalId);
  }, [header_second__title.length]);

  // useEffect(() => {
  //   console.log('seconds changed:', seconds);
  //   if (seconds === 0) {
  //     console.log('reset');
  //   }
  // }, [seconds]);

  
  // Global page scroll (used by the hero shrink/fade effect below)
  const { scrollY } = useScroll();
  const navigationLinks = [
    {
      href: "#center",
      icon: "",
      label: "Home"
    },
    {
      href: "#next-steps",
      icon: "",
      label: "Next Steps"
    },
        {
      href: "#next-steps",
      icon: "",
      label: "Next Steps"
    },
  ]

  
  const { paraRef, sectionStyle, imageStyle, infoStyle } = useParallaxEffect({
    opacity_duration: [0, 0.2, 0.8, 1],
    opacity_value: [0, 1, 1, 0.35],
    scale_duration: [0, 0.25, 0.5, 1],
    scale_value: [0.92, 1, 1, 0.35],
  })
//   const heroRef = useRef(null);
// 
//   const { scrollYProgress: heroScrollProgress } = useScroll({
//     target: heroRef,
//     offset: ['start end', 'end start'],
//   });
// 
//   // 3) Smooth the raw scroll value so motion feels softer (no jittery jumps).
//   const smoothHeroProgress = useSpring(heroScrollProgress, {
//     stiffness: 100,
//     damping: 30,
//     restDelta: 0.001,
//   });
// 
//   // 4) Map scroll progress (0..1) to visual properties.
//   //    These ranges make the section fade/slide in, stay visible, then drift out slightly.
//   const heroOpacity = useTransform(smoothHeroProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.35]);
//   const heroY = useTransform(smoothHeroProgress, [0, 0.25, 0.8, 1], [120, 0, 0, -60]);
//   const heroScale = useTransform(smoothHeroProgress,[0, 0.25, 0.5, 1], [0, 1, 1, 0.35]);
// 
//   // Image/content move at slightly different speeds to create a subtle parallax depth effect.
//   const heroImageY = useTransform(smoothHeroProgress, [0, 0.5, 1], [70, 0, -40]);
//   const heroInfoY = useTransform(smoothHeroProgress, [0, 0.5, 1], [40, 0, -25]);
// 
// 
//   // Hero animation: as the user scrolls down, the hero scales down and fades out
//   const scale = useTransform(
//       smoothHeroProgress,
//       [0, 400],
//       ['1', '.002']
//   );
// 
//   const opacity = useTransform(
//       smoothHeroProgress,
//       [400, 1000],
//       ['1', '0']
//   );

  

  // --- About section scroll animation (similar approach to Carousel.jsx) ---
  // 1) Attach a ref to the section we want to animate.
  const aboutRef = useRef(null);

  // 2) Track scroll progress of ONLY this section.
  //    offset: when section top hits viewport bottom -> 0, when section bottom hits viewport top -> 1
  const { scrollYProgress: aboutScrollProgress } = useScroll({
    target: aboutRef,
    offset: ['start end', 'end start'],
  });

  // 3) Smooth the raw scroll value so motion feels softer (no jittery jumps).
  const smoothAboutProgress = useSpring(aboutScrollProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // 4) Map scroll progress (0..1) to visual properties.
  //    These ranges make the section fade/slide in, stay visible, then drift out slightly.
  const aboutOpacity = useTransform(smoothAboutProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.35]);
  const aboutY = useTransform(smoothAboutProgress, [0, 0.25, 0.8, 1], [120, 0, 0, -60]);
  const aboutScale = useTransform(smoothAboutProgress, [0, 0.25, 0.8, 1], [0.94, 1, 1, 0.97]);

  // Image/content move at slightly different speeds to create a subtle parallax depth effect.
  const aboutImageY = useTransform(smoothAboutProgress, [0, 0.5, 1], [70, 0, -40]);
  const aboutInfoY = useTransform(smoothAboutProgress, [0, 0.5, 1], [40, 0, -25]);

  // Decorative hobby icons drift a bit more, which makes the background feel layered.
  const hobbiesY = useTransform(smoothAboutProgress, [0, 0.5, 1], [90, 0, -70]);
  const hobbiesOpacity = useTransform(smoothAboutProgress, [0, 0.2, 0.85, 1], [0, 0.8, 0.8, 0.2]);


  return (
    <>
      
      <section
        id="center"
        ref={paraRef}
      >
        <Navbar activate_page={props.activate_page} active_page_name="Home"/>
        <motion.div
          className='hero_section__container'
          style={ sectionStyle }
          
        >
          <DiamondMosaic />
          <BlurBackground className='blur-background'/>
          <div className="hero-section-content">
            <HeaderTitle
              first_title={"Bringing imaginations into reality through"}
              second_title={header_second__title[seconds].toUpperCase()} />
            {/* <p>
              Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
            </p>
            <CountButton count={count} setCount={setCount} />*/}
          </div>

        </motion.div>

      </section>
      <section className="home__carousel">
        <Carousel
          activate_page={props.activate_page}
          setSelectedCategory={props.setSelectedCategory}

        />
      </section>

      {/* <div className="ticks"></div> */}
      {/*
        Scroll-animated "About me" section.
        - ref={aboutRef} lets Framer Motion measure this section's position in the viewport.
        - style={{ ... }} binds our scroll-driven motion values to real CSS properties.
        This is the same idea used in Carousel.jsx, applied to a different layout.
      */}
      <section className="home__about_me" ref={aboutRef}>
        {/* Main card: fades/slides/scales as the section enters the viewport */}
        <motion.div
          className="home__about_me_modalbox"
          style={{ opacity: aboutOpacity, y: aboutY, scale: aboutScale }}
        >
          {/* Image column gets its own parallax offset (moves slightly differently than text) */}
          <motion.div className="home__about_me_modalbox_image" style={{ y: aboutImageY }}>
            <img src={antivirus} alt="" />
          </motion.div>

          {/* Text/content column */}
          <motion.div className="home__about_me_modalbox_info" style={{ y: aboutInfoY }}>
            <h2>About me</h2>
            <p>
              I enjoy bringing what I imagine to life. Seeing my projects take shape is a cornerstone of my passion for design and programming. I am creative, full of ideas, adaptable, and have a keen eye for detail. I hold a DEC (Diploma of College Studies) in Multimedia Integration from Collège Maisonneuve. I have experience working with a variety of tools and technologies, including HTML, CSS, JavaScript, Adobe Photoshop, Adobe Illustrator, Adobe Premiere Pro, and Unity. I am eager to apply my skills and knowledge in a professional setting.
            </p>
            <CTAButton name="more about me" page="About" activate_page={props.activate_page} link="/portfolio"/>
          </motion.div>
        </motion.div>

        {/*
          Decorative background icons.
          They are also scroll-driven (slower/farther movement) to add depth behind the card.
          pointerEvents: 'none' keeps them from blocking clicks on the content.
        */}
        <motion.div
          className="hobbies_icons"
          style={{ y: hobbiesY, opacity: hobbiesOpacity, pointerEvents: 'none' }}
          aria-hidden="true"
        >
          <span className="hobby_icon" style={{ '--icon-url': `url("${Christianity}")` }} />
          <span className="hobby_icon" style={{ '--icon-url': `url("${Music}")` }} />
          <span className="hobby_icon" style={{ '--icon-url': `url("${VideoGames}")` }} />
          <span className="hobby_icon" style={{ '--icon-url': `url("${Motherboard}")` }} />
          <span className="hobby_icon" style={{ '--icon-url': `url("${Sports}")` }} />
        </motion.div>
      </section>
      <Footer />
    </>
  );
}

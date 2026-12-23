import { useEffect, useState } from 'react'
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
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import HeaderTitle from '../molecules/HeaderTitle'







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

  useEffect(() => {
    console.log('seconds changed:', seconds);
    if (seconds === 0) {
      console.log('reset');
    }
  }, [seconds]);

  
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

  const scale = useTransform(
      scrollY,
      [0, 400],
      ['1', '.002']
  );

  const opacity = useTransform(
      scrollY,
      [400, 1000],
      ['1', '0']
  );


  return (
    <>
      <Navbar activate_page={props.activate_page} active_page_name="Home"/>
      <section
        id="center"

      >

        <div
          className='hero_section__container'
          style={{
            scale,
            opacity
          }}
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

        </div>

      </section>
      <section className="home__carousel">
        <Carousel
          activate_page={props.activate_page}
          setSelectedCategory={props.setSelectedCategory}

        />
      </section>

      {/* <div className="ticks"></div> */}
      <section className="home__about_me">
        <div className="home__about_me_modalbox">
          <div className="home__about_me_modalbox_image">
            <img src={antivirus} alt="" />
          </div>
          <div className="home__about_me_modalbox_info">
            <h2>About me</h2>
            <p>
              I enjoy bringing what I imagine to life. Seeing my projects take shape is a cornerstone of my passion for design and programming. I am creative, full of ideas, adaptable, and have a keen eye for detail. I hold a DEC (Diploma of College Studies) in Multimedia Integration from Collège Maisonneuve. I have experience working with a variety of tools and technologies, including HTML, CSS, JavaScript, Adobe Photoshop, Adobe Illustrator, Adobe Premiere Pro, and Unity. I am eager to apply my skills and knowledge in a professional setting.
            </p>
            <CTAButton name="more about me" page="About" activate_page={props.activate_page} link="/portfolio"/>
          </div>
        </div>
        <div className="hobbies_icons">
          <span className="hobby_icon" style={{ '--icon-url': `url("${Christianity}")` }} role="img" aria-label="Christianity" />
          <span className="hobby_icon" style={{ '--icon-url': `url("${Music}")` }} role="img" aria-label="Music" />
          <span className="hobby_icon" style={{ '--icon-url': `url("${VideoGames}")` }} role="img" aria-label="Video games" />
          <span className="hobby_icon" style={{ '--icon-url': `url("${Motherboard}")` }} role="img" aria-label="Technology" />
          <span className="hobby_icon" style={{ '--icon-url': `url("${Sports}")` }} role="img" aria-label="Sports" />
        </div>
      </section>
      <Footer />
    </>
  );
}

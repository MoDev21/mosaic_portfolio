import {useEffect, useState} from 'react'
import Navbar from '../organisme/Navbar'
import ExpienceContainer from '../molecules/ExperianceContainer'
import './About.css'
import ExpertiseSectionContent from '../organisme/ExpertiseSectionContent'
import ExpertiseCategoriesContainer from '../organisme/ExpertiseCategoriesContainer'
import LanguageGrid from '../organisme/LanguageGrid'
import SoftSkillList from '../organisme/SoftSkillList'
import InterestDiv from '../organisme/InterestDiv'
import Footer from '../organisme/Footer'
import HeaderTitle from '../molecules/HeaderTitle'
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useParallaxEffect } from '../../hooks/useParallaxEffet'

export default function About({ ...props }) {

  const { paraRef, sectionStyle, imageStyle, infoStyle } = useParallaxEffect({
    opacity_duration: [0, 0.2, 0.8, 1],
    opacity_value: [0, 1, 1, 0.35],
    scale_duration: [0, 0.25, 0.8, 1],
    scale_value: [0.94, 1, 1, 0.97],
  })
    const [isMobile, setIsMobile] = useState(false)
    const [isTablet, setIsTablet] = useState(false)

    useEffect(() => {
        const mobileQuery = window.matchMedia('(max-width: 768px)')
        const tabletQuery = window.matchMedia('(min-width: 769px) and (max-width: 1024px)')

        const updateBreakpoints = () => {
            setIsMobile(mobileQuery.matches)
            setIsTablet(tabletQuery.matches)
        }

        updateBreakpoints()
        mobileQuery.addEventListener('change', updateBreakpoints)
        tabletQuery.addEventListener('change', updateBreakpoints)

        return () => {
            mobileQuery.removeEventListener('change', updateBreakpoints)
            tabletQuery.removeEventListener('change', updateBreakpoints)
        }
    }, [])

    const isCompactLayout = isMobile || isTablet

    const aboutMeImage = (
        <div className="about_me__section_image">
            <img src="src/assets/Portfolio/antivirus/4139e2805927715ce5873dc3d84.png" alt="Portrait" />
        </div>
    )

    const aboutMeInfo = isCompactLayout ? (
        <div className="about_me__section_info">
            <h2>About me</h2>
            {aboutMeImage}
            <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque tincidunt diam ac turpis tristique, ac sagittis justo tristique. Nullam cursus,
                ligula vitae consectetur vulputate, ligula ipsum placerat arcu, ut hendrerit orci augue non purus.
                Fusce vel ex euismod, tempor sapien ut, varius nunc.
            </p>
        </div>
    ) : (
        <div className="about_me__section_info">
            <h2>About me</h2>
            <p>
              I enjoy bringing what I imagine to life. Seeing my projects take shape is a cornerstone of my passion for design and programming. I am creative, full of ideas, adaptable, and have a keen eye for detail. I hold a DEC (Diploma of College Studies) in Multimedia Integration from Collège Maisonneuve. I have experience working with a variety of tools and technologies, including HTML, CSS, JavaScript, Adobe Photoshop, Adobe Illustrator, Adobe Premiere Pro, and Unity. I am eager to apply my skills and knowledge in a professional setting.
            </p>
        </div>
    )

    return (
        <div className='About_container'>
            <div className="about_background">
                <div className="gradiant_screen"></div>
                {/* {!isMobile && (
                    <img className='about_background__image' src='src/assets/images/Property 1=Default.png' alt="" />
                )} */}
                <img className='about_background__image' src='src/assets/images/Property 1=Default.png' alt="" />
            </div>
            <Navbar activate_page={props.activate_page} active_page_name="About"/>
            <header>
                <motion.div className="header_content__container">
                    <HeaderTitle first_title={"IT’S ME"} second_title={'MOMOLITO!'}/>
                    <p>{isMobile ? 'Learn more about my background and skills.' : 'Welcome to our about page!'}</p>
                </motion.div>
            </header>
            <section>
                <motion.div
                  ref={paraRef}
                  className="about_me__section"
                  style={sectionStyle}
                >
                    {isCompactLayout ? (
                        <>
                            {aboutMeInfo}
                        </>
                    ) : (
                        <>
                            {aboutMeImage}
                            {aboutMeInfo}
                        </>
                    )}
                </motion.div>
                <motion.div ref={paraRef} className="education__section" style={sectionStyle}>
                    <h2>Formation</h2>
                    <div className='education__section_content'>
                      <h4>2023</h4>
                      <h3>DCS in Multimedia Integration</h3>
                      <p>Maisonneuve College</p>
                    </div>
                </motion.div>
                <div className="experiences__section">
                    <h2>Experiences</h2>
                    <ExpertiseSectionContent />
                </div>
                <div className="expertise__section">
                    <h2>Expertise</h2>
                    <ExpertiseCategoriesContainer />
                </div>
                <div className="language__section">
                    <h2>Language</h2>
                    <LanguageGrid />
                </div>
                {/* <div className="soft_skills__section">
                    <h2>Soft Skills</h2>
                    <SoftSkillList />
                </div>*/}
                {/* <div className="interest__section">
                     <h2>Interest</h2>
                     <div className="interest__list">
                        {interests.map((interest, index) => (
                            <InterestDiv key={index} name={interest.name}/>
                        ))}
                     </div>
                </div>*/}
        </section>
        <Footer />
        </div>
    )
}

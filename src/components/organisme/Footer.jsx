import { useState } from "react";
import './Footer.css'
import LinkButton from '../../components/atoms/LinkButton'
import Behance from '../../assets/footer/behance-round-svgrepo-com.svg'
import GitHub from '../../assets/footer/github-142-svgrepo-com.svg'
import LinkedIn from '../../assets/footer/linkedin-round-svgrepo-com.svg'
export default function Footer() {
  const socialLinks = [
    {
      href: "https://github.com/vitejs/vite",
      icon: "github-icon",
      label: "GitHub"
    },
    {
      href: "https://chat.vite.dev/",
      icon: "discord-icon",
      label: "Discord"
    },
    {
      href: "https://x.com/vite_js",
      icon: "x-icon",
      label: "X.com"
    },
    {
      href: "https://bsky.app/profile/vite.dev",
      icon: "bluesky-icon",
      label: "Bluesky"
    },
    
  ];
  const documentationLinks = [
    {
      href: "https://vite.dev/",
      icon: "vite-icon",
      label: "Vite Documentation"
    },
    {
      href: "https://react.dev/",
      icon: "react-icon",
      label: "React Documentation"
    },
  ];





  return (
    <div style={{
      margin: 0,
      width: "100%",
    }}>
      <footer>
        <div className="footer_section">
          <h2>Contact</h2>
          <h4>Don’t worry. I'm frendly :)</h4>
        </div>
        <div className="footer_section">
          <h3>Email</h3>
          <p>mokadev21@gmail.com</p>
        </div>
        <div className="footer_section">
          <h3>Social</h3>
          <div className="link_list">
            <a href="https://www.behance.net/digitalmosaic7">
              <img src={Behance} alt="Behance" />
            </a>
            <a href="https://github.com/MoDev21">
               <img src={GitHub} alt="GitHub" />
            </a>
            <a href="https://www.linkedin.com/in/mo%C3%AFse-kaseka-394896221/">
              <img src={LinkedIn} alt="LinkedIn" />
            </a>
          </div>
          
        </div>

      </footer>
    </div>  
    
  )
}
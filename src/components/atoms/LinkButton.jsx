import React from 'react';
import './LinkButton.css';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const MotionLink = motion.create(Link);




const LinkButton = ({ link, active, ...props}) => {
  return (
    <li>
      <MotionLink
        className={active === true ? 'active' : ''}
        onClick={() => props.activate_page(link.label, 'All')}
        to={link.href}
        style={{
          color: props.color ,
          borderColor: props.borderColor
        }}>
          {link.label}
      </MotionLink>
    </li>
    
  );
}

export default LinkButton;
import React from 'react';
import './LinkButton.css';
import { Link } from 'react-router-dom';




const LinkButton = ({ link, active, ...props}) => {
  return (
    <li>
      <Link
        className={active === true ? 'active' : ''}
        onClick={() => props.activate_page(link.label, 'All')}
        to={link.href}
        style={{
          color: props.color,
          border: props.border
        }}>
          {link.label}
      </Link>
    </li>
    
  );
}

export default LinkButton;
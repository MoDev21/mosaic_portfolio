import React, {useState} from "react";
import './CTAButton.css'
import { Link } from 'react-router-dom';

export default function CTAButton({ ...props }) {
    return (
      <button className="CTAButton" >
        <Link to={props.link.href}>
          {props.name}
        </Link>
      </button>
    )
}
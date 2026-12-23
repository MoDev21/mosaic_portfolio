import React, {useState} from "react";
import './CTAButton.css'
import { Link } from 'react-router-dom';

export default function CTAButton({ ...props }) {
    return (
      <Link className="CTAButton" to={props.link}>
        {props.name}
      </Link>
    )
}
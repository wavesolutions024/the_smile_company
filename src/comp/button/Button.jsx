import React from 'react'
import "./Button.scss"
import teeth from "../../assets/header/tooth.png"
import { Link } from 'react-router-dom'
const Button = ({text,path}) => {
  return (
    <>
      <Link to={path || "/contact-us"} className="btn">
       
        <p className='btn_text'> {text || "Contact Us"}</p>
      </Link>
    </>
  )
}

export default Button

import React from 'react'
import { Link } from 'react-scroll'
import "./Hero.css"
import menu from "../../assets/icons8-menu-50.png"

const Hero = () => {
  return (
    <div className='hero container'>
    
      <div className="hero-text">
        <h1>Crafting the Future of School Uniforms</h1>
        <p>Quality Tailoring, Lasting Comfort. Trust Maverick Dresses for the Next Generation of Scholars.</p>
        <button className='btn'><Link className="react-scroll-link" to="products" smooth={true} duration={500} offset={-150} spy={true} 
          activeClass="active"> Explore</Link><img src={menu} alt="" /></button>

      
      </div>
    </div>
  )
}

export default Hero

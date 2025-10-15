import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.logo} alt=""/>
          <p>Craving something tasty? Tomato delivers happiness with every bite! Explore restaurants, order your favorite dishes, and enjoy hassle-free delivery — anytime, anywhere.</p>
          <div className="footer-social-icons">
            <img src={assets.facebook_icon} alt=""/>
            <img src={assets.twitter_icon} alt=""/>
            <img src={assets.linkedin_icon} alt=""/>
          </div>
        </div>
        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+91 9000290688</li>
            <li>contact@tomato.com</li>
          </ul>

        </div>
      </div>
      <hr/>
      <p className="footer-copyright">Copyright 2025 © Tomato.com - ALL Right Reserved</p>


      
    </div>
  )
}

export default Footer

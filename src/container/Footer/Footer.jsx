import React from 'react';
import { FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi';

import { FooterOverlay, Newsletter } from '../../components';
import { images } from '../../constants';
import './Footer.css';

const Footer = () => (
  <div className="app__footer section__padding" id="login">
    <FooterOverlay />
    <Newsletter />

    <div className="app__footer-links">
      <div className="app__footer-links_contact">
        <h1 className="app__footer-headtext">Contact Us</h1>
        <p className="p__opensans">14, 5th Cross, Indiranagar 2nd Stage, Bengaluru 560038</p>
        <p className="p__opensans">+91 80 4123 9090</p>
        <p className="p__opensans">hello@skyline-spice.in</p>
      </div>

      <div className="app__footer-links_logo">
        <img src={images.gericht} alt="footer_logo" />
        <p className="p__opensans">&quot;City lights, slow dinners, and flavours that belong to Bengaluru.&quot;</p>
        <img src={images.spoon} className="spoon__img" style={{ marginTop: 15 }} />
        <div className="app__footer-links_icons">
          <FiFacebook />
          <FiTwitter />
          <FiInstagram />
        </div>
      </div>

      <div className="app__footer-links_work">
        <h1 className="app__footer-headtext">Working Hours</h1>
        <p className="p__opensans">Monday-Thursday:</p>
        <p className="p__opensans">12:00 pm - 11:30 pm</p>
        <p className="p__opensans">Friday-Sunday:</p>
        <p className="p__opensans">12:00 pm - 12:30 am</p>
      </div>
    </div>

    <div className="footer__copyright">
      <p className="p__opensans">2025 Skyline Spice. All Rights reserved.</p>
    </div>

  </div>
);

export default Footer;

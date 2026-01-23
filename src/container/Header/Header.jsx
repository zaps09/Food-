import React from 'react';

import { SubHeading } from '../../components';
import { images } from '../../constants';
import './Header.css';

const Header = () => (
  <div className="app__header app__wrapper section__padding" id="home">
    <div className="app__wrapper_info">
      <SubHeading title="Bangalore's modern table" />
      <h1 className="app__header-h1">Skyline Spice & Modern Plates</h1>
      <p className="p__opensans" style={{ margin: '2rem 0' }}>
        A contemporary Bangalore restaurant blending local produce, South Indian flavours, and global technique in a warm, city-lit setting.
      </p>
      <button type="button" className="custom__button">Explore Bengaluru Menu</button>
    </div>

    <div className="app__wrapper_img">
      <img src={images.welcome} alt="header_img" />
    </div>
  </div>
);

export default Header;

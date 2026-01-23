import React from 'react';

import { SubHeading } from '../../components';
import { images } from '../../constants';

const FindUs = () => (
  <div className="app__bg app__wrapper section__padding" id="contact">
    <div className="app__wrapper_info">
      <SubHeading title="Contact" />
      <h1 className="headtext__cormorant" style={{ marginBottom: '3rem' }}>Visit Our Bangalore Table</h1>
      <div className="app__wrapper-content">
        <p className="p__opensans">14, 5th Cross, Indiranagar 2nd Stage, Bengaluru 560038</p>
        <p className="p__cormorant" style={{ color: '#DCCA87', margin: '2rem 0' }}>Opening Hours</p>
        <p className="p__opensans">Mon - Thu: 12:00 pm - 11:30 pm</p>
        <p className="p__opensans">Fri - Sun: 12:00 pm - 12:30 am</p>
      </div>
      <button type="button" className="custom__button" style={{ marginTop: '2rem' }}>Book a Table</button>
    </div>

    <div className="app__wrapper_img">
      <img src={images.findus} alt="finus_img" />
    </div>
  </div>
);

export default FindUs;

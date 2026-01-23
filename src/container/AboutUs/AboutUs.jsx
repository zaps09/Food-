import React from 'react';

import { images } from '../../constants';
import './AboutUs.css';

const AboutUs = () => (
  <div className="app__aboutus app__bg flex__center section__padding" id="about">
    <div className="app__aboutus-overlay flex__center">
      <img src={images.G} alt="G_overlay" />
    </div>

    <div className="app__aboutus-content flex__center">
      <div className="app__aboutus-content_about">
        <h1 className="headtext__cormorant">About Us</h1>
        <img src={images.spoon} alt="about_spoon" className="spoon__img" />
        <p className="p__opensans">
          Rooted in Bengaluru&apos;s energy, we curate seasonal plates that spotlight Karnataka farms, coastal spice, and modern technique.
        </p>
        <button type="button" className="custom__button">Discover Our Story</button>
      </div>

      <div className="app__aboutus-content_knife flex__center">
        <img src={images.knife} alt="about_knife" />
      </div>

      <div className="app__aboutus-content_history">
        <h1 className="headtext__cormorant">Our History</h1>
        <img src={images.spoon} alt="about_spoon" className="spoon__img" />
        <p className="p__opensans">
          From a tiny Indiranagar pop-up to a skyline dining room, we&apos;ve stayed focused on craft, community, and a modern Bangalore soul.
        </p>
        <button type="button" className="custom__button">View Our Journey</button>
      </div>
    </div>
  </div>
);

export default AboutUs;

import React from 'react';
import Banner from '../components/home/Banner';
import Experience from '../components/home/Experience';
import Services from '../components/home/Services';
import About from '../components/home/About';

const Home = () => {
  return (
    <div>
      <Banner/>
      <Experience/>
      <About/>
      <Services/>
    </div>
  );
};

export default Home;
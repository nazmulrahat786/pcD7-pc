import React from 'react';
import Header from './Header';
import Footer from './Footer';
import { Outlet } from 'react-router';

const MainPage = () => {
  return (
    <div className='h-screen flex flex-col justify-between'>
     <div>
       <Header></Header>
      <Outlet></Outlet>
     </div>
      <Footer></Footer>
      
    </div>
  );
};

export default MainPage;
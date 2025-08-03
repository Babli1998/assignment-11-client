import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Component/Header';
import Footer from '../Component/Footer';

const MainLayout = () => {
    return (
        <div>
            <Header></Header>
            {/* <div className='max-w-7xl mx-auto'> */}

            <div className='mx-auto gap-10 p-30'>
               <Outlet></Outlet>

            </div>
            
            <Footer></Footer>
        </div>
    );
};

export default MainLayout;
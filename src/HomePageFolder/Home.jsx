import { useState } from 'react'
import { createRoot } from 'react-dom/client';
import Navbar from '../HomePageFolder/Navbar';
import Header from '../HomePageFolder/Header';
import Input from '../HomePageFolder/Input';
// import Footer from '../HomePageFolder/Footer';


export default function Home()
{
    return(
    <>
    <Header />
    <Navbar />
    <Input />
    {/* <Footer /> */}
    </>
    )
}
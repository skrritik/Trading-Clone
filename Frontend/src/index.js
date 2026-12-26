import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import HomePage from './Landing Page/Home/HomePage';
import {BrowserRouter, Routes, Route} from "react-router-dom";


import AboutPage from './Landing Page/About/AboutPage';
import ProductPage from './Landing Page/Product/ProductPage';
import PricingPage from './Landing Page/Pricing/PricingPage';
import SupportPage from './Landing Page/Support/SupportPage';
import SignUp from './Landing Page/Signup/SignUp';
import Login from './Landing Page/Login/Login';

import Navbar from './Landing Page/Navbar';
import Footer from './Landing Page/Footer';
import NotFound from './Landing Page/notfound';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
 <BrowserRouter>
 <Navbar />
 <Routes>
  <Route   path='/' element={<HomePage />} />
  <Route   path='/about' element={<AboutPage />} />
  <Route   path='/product' element={<ProductPage />} />
  <Route   path='/pricing' element={<PricingPage />} />
  <Route   path='/support' element={<SupportPage />} />
  <Route   path='/signup' element={<SignUp />} />
  <Route   path='/login' element={<Login />} />

  <Route   path='*' element={<NotFound />} />
 </Routes>
 <Footer />
 </BrowserRouter>
);



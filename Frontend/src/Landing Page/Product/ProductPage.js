import React from 'react';

import Hero from './Hero';
import LeftSection from './LeftSection';
import RightSection from './RightSection';
import Universe from './Universe.';
function ProductPage() {
    return (
        <>

            <Hero />
            <LeftSection
                imageUrl="media/images/kite.png"
                productName="Kite"
                productDescription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
                firstLink="https://zerodha.com/products/kite"
                secondLink="https://kite-demo.zerodha.com/dashboard"
                googlePlay="https://play.google.com/store/apps/details?id=com.zerodha.kite3"
                appstore="https://apps.apple.com/in/app/kite-zerodha/id1449453802"
                firstLinkText="Learn More"
                secondLinkText="Try Demo"
            />
            <RightSection 
                imageUrl="media/images/console.png"
                productName="Console"
                productDescription="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
                firstLink="https://zerodha.com/products/kite"
                firstLinkText="Learn More"
       
            />
            <LeftSection
                imageUrl="media\images\coin.png"
                productName="Coin"
                productDescription="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
                firstLink="https://coin.zerodha.com/"
                firstLinkText="Coin"
                showSecondLink={false}
                googlePlay="https://play.google.com/store/apps/details?id=com.zerodha.kite3"
                appstore="https://apps.apple.com/in/app/kite-zerodha/id1449453802"
                
            />
            <RightSection
                   imageUrl="media/images/kiteconnect.png"
                productName="Kite Connect"
                productDescription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
                firstLink="https://zerodha.com/products/kite"
                firstLinkText="Kite Connect"
               
      
            />

            <LeftSection
                imageUrl="media/images/varsity.png"
                productName="Varsity Mobile"
                productDescription="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
                googlePlay="https://play.google.com/store/apps/details?id=com.zerodha.kite3"
                appstore="https://apps.apple.com/in/app/kite-zerodha/id1449453802"
                showLinks={false}
           
            />
         <p className="text-center my-5" style={{fontSize:"1.5rem",fontWeight:"400"}} >Want to know more about our technology stack? Check out the Zerodha.tech blog.</p>
            <Universe />

        </>
    );
}

export default ProductPage;
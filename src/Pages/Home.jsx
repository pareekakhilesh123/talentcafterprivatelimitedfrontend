import React from 'react';
import HeroBanner1 from '../Components/HeroBanner/HeroBanner1';
import Video1 from '../Components/Video/Video1';
import Process1 from '../Components/Process/Process1';
import Brand1 from '../Components/Brand/Brand1';
 
import Blog1 from '../Components/Blog/Blog1';
import Services4 from '../Components/Services/Services4';
 
import Testimonial4 from '../Components/Testimonial/Testimonial4';
 

const Home = () => {
    return (
        <div>
            <HeroBanner1></HeroBanner1>
        
            

            <Video1></Video1>
      <Services4 limit={4} />
           
            <Process1></Process1>
       
            <Brand1></Brand1>
       
                  
              <Testimonial4 />          
               <Blog1></Blog1>
        </div>
    );
};

export default Home;
import React from 'react';
import BreadCumb from '../Components/Common/BreadCumb';
import About1 from '../Components/About/About1';
import WhoWeAre2 from '../Components/WhoWeAre/WhoWeAre2';
import Team1 from '../Components/Team/Team1';
import Testimonial4 from '../Components/Testimonial/Testimonial4';
import Brand4 from '../Components/Brand/Brand4';

const AboutPage = () => {
    return (
        <div>
            <BreadCumb
                Title="About Us"
                content="Talent Crafter Private Limited empowers businesses with innovative strategies & creative agency solutions"
            ></BreadCumb>
            <About1></About1>
            <WhoWeAre2></WhoWeAre2>
           
            <Testimonial4></Testimonial4>
           
        </div>
    );
};

export default AboutPage;
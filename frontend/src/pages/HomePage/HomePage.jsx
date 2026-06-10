import React from "react";
import Header from "../../components/Header/Header";
import Banner from "../../components/Banner/Banner";
import FeaturedCars from "../../sections/FeaturedCars/FeaturedCars";
import TrustSection from "../../sections/TrustSection/TrustSection";
import Footer from "../../components/Footer/Footer";
import WhyChooseUs from "../../sections/WhyChooseUs/WhyChooseUs";
import BrowseByBrand from "../../sections/BrowseByBrand/BrowseByBrand";

function HomePage() {
  return (
    <div>
      <Header />
      <Banner />
      <FeaturedCars />

      <WhyChooseUs />
      <BrowseByBrand />
      <Footer />
    </div>
  );
}

export default HomePage;

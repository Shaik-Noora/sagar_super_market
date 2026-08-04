import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AboutSagar from "@/components/AboutSagar";
import WhyChooseUs from "@/components/WhyChooseUs";
import WhoWeServe from "@/components/WhoWeServe";
import ProductCategories from "@/components/ProductCategories";
import WholesaleOffers from "@/components/WholesaleOffers";
import Testimonials from "@/components/Testimonials";
import EnquiryForm from "@/components/EnquiryForm";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-sagar-white text-sagar-blue">
      {/* Sticky Header */}
      <Header />

      {/* Main Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. About Sagar B2B Layout */}
        <AboutSagar />

        {/* 3. Why Choose Sagar (About advantages) */}
        <WhyChooseUs />

        {/* 3. Who We Serve */}
        <WhoWeServe />

        {/* 4. Product Categories */}
        <ProductCategories />

        {/* 5. Wholesale Offers */}
        <WholesaleOffers />



        {/* 9. Customer Testimonials */}
        <Testimonials />

        {/* 10. Business Enquiry Form */}
        <EnquiryForm />



        {/* 13. Contact Directory & Map */}
        <Contact />
      </main>

      {/* Brand Footer */}
      <Footer />
    </div>
  );
}

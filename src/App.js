
import React from "react";

// STEP 1: Import React Router
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

// STEP 2: Import Header and Footer
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Servicedetails from "./Components/Servicedetails";
import ScrollToTop from "./Components/ScrollToTop";
import FloatingContact from "./Components/FloatingContact";

// STEP 3: Import Website Pages
import Home from "./Pages/Home";
import About from "./Pages/About";
import Services from "./Pages/Services";
import WhyChooseUs from "./Pages/Whychooseus";
import Contact from "./Pages/Contact";
import Blogs from "./Pages/Blogs";
import BlogDetails from "./Pages/BlogDetails";
import Faqs from "./Pages/Faqs";
import EMICalculatorPage from "./Pages/EMICalculatorPage";

// STEP 4: Import App CSS
import "./App.css";

// STEP 5: Create App Component
function App() {
  return (
    <BrowserRouter>

      {/* Automatically scroll to top when changing pages */}
      <ScrollToTop />

      {/* Main Website Container */}
      <div className="app-container">

        {/* Website Header */}
        <Header />

        {/* Main Page Content */}
        <main className="main-content">

          {/* Website Routes */}
          <Routes>

            {/* Home Page */}
            <Route path="/" element={<Home />} />

            {/* About Page */}
            <Route path="/about" element={<About />} />

            {/* Services Page */}
            <Route path="/services" element={<Services />} />

            {/* Service Details Page */}
            <Route
              path="/services/:serviceId"
              element={<Servicedetails />}
            />

            {/* EMI Calculator Page */}
            <Route
              path="/emi-calculator"
              element={<EMICalculatorPage />}
            />

            {/* Why Choose Us Page */}
            <Route
              path="/whychooseus"
              element={<WhyChooseUs />}
            />

            {/* Contact Page */}
            <Route path="/contact" element={<Contact />} />

            {/* Blogs Page */}
            <Route path="/blogs" element={<Blogs />} />

            {/* Individual Blog Details Page */}
            <Route
              path="/Blogs/:id"
              element={<BlogDetails />}
            />

            {/* FAQs Page */}
            <Route path="/faqs" element={<Faqs />} />

            
          </Routes>

        </main>

        {/* Website Footer */}
        <Footer />
           {/* Floating Contact Buttons */}
      <FloatingContact />

      </div>

    </BrowserRouter>
  );
}

// STEP 6: Export App
export default App;

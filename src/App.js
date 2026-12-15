
import React from "react";

// STEP 1: Import React Router
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

// STEP 2: Import Header, Footer, and Service Details
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Servicedetails from "./Components/Servicedetails";

// STEP 3: Import ScrollToTop Component
import ScrollToTop from "./Components/ScrollToTop";

// STEP 4: Import Website Pages
import Home from "./Pages/Home";
import About from "./Pages/About";
import Services from "./Pages/Services";
import WhyChooseUs from "./Pages/Whychooseus";
import Contact from "./Pages/Contact";
import Blogs from "./Pages/Blogs";
import BlogDetails from "./Pages/BlogDetails";
import Faqs from "./Pages/Faqs";
import EMICalculatorPage from "./Pages/EMICalculatorPage";

// STEP 5: Import App CSS
import "./App.css";

// STEP 6: Create App Component
function App() {
  return (
    <BrowserRouter>

      {/* Automatically Scroll to Top on Page Change */}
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
            <Route path="/blogs/:slug" element={<BlogDetails />} />
            <Route path="/blog/:slug" element={<BlogDetails />} />
            {/* FAQs Page */}
            <Route path="/faqs" element={<Faqs />} />

          </Routes>

        </main>

        {/* Website Footer */}
        <Footer />

      </div>

    </BrowserRouter>
  );
}

// STEP 7: Export App
export default App;

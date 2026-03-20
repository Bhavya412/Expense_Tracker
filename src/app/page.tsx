"use client"
import { useRouter } from "next/navigation";

import React, { useState } from 'react';
import { Menu, X, ArrowRight, Zap, Clock, Upload, Globe, Cpu, Rocket, Users, Target, CheckSquare } from 'lucide-react';

// --- Constants & Helper Components ---

const navLinks = [
  { name: 'About', targetId: 'about-section' },
  { name: 'Tools', targetId: 'tools-section' },
  { name: 'Services', targetId: 'offers-section' },
];

// Reusable component for the Navigation Bar
const Navbar = () => {
  // Use destructured useState
  const [isOpen, setIsOpen] = useState(false);

  // Define a dark blue color palette inspired by the design
  const primaryDark = 'bg-[#0A1931]'; // Deep Navy/Black
  const primaryAccent = 'bg-[#FF7F32]'; // Coral/Orange

  // Function to handle smooth scrolling to an element ID
  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      // Use 'smooth' behavior for in-page navigation
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsOpen(false); // Close mobile menu after click
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo - Clicks to Home section, including the new logo image before the text */}
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => handleScroll('home-section')}>
          {/* LOGO IMAGE (You will upload this to public/images/logo.png) */}
          <img 
            src="/images/MSME-logo.png" 
            alt="MSME 360 Logo Icon" 
            className="h-8 w-auto mr-1"
            // Simple onerror fallback in case the image path is broken
            onError={(e) => {
              e.target.onerror = null; 
              e.target.style.display = 'none'; 
            }}
          />
          {/* Logo Text */}
          <div className="text-xl font-bold tracking-tight text-[#0A1931] flex items-center">
            MSME <span className="text-orange-500 ml-1">360</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex space-x-8 text-gray-600 font-medium">
          {navLinks.map((link) => (
            <a
              key={link.name}
              onClick={() => handleScroll(link.targetId)}
              className="cursor-pointer hover:text-[#FF7F32] transition duration-150"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Contact Button - Desktop */}
        <a
          href="#contact-cta-section" // Link to the final CTA section
          className={`hidden md:block px-6 py-2 ${primaryAccent} text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition duration-300 transform hover:scale-105`}
        >
          Contact Now
        </a>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#0A1931] focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className={`md:hidden ${primaryDark} p-4 absolute w-full z-40 shadow-xl`}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              onClick={() => handleScroll(link.targetId)}
              className="block py-2 text-white hover:text-[#FF7F32] transition duration-150 border-b border-gray-700 cursor-pointer"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact-cta-section"
            className={`block mt-4 w-full text-center px-4 py-2 ${primaryAccent} text-white font-semibold rounded-lg hover:opacity-90 transition duration-300`}
          >
            Contact Now
          </a>
        </div>
      )}
    </header>
  );
};

// Reusable component for the Dark Feature Strip (Value Propositions)
const ValuePropItem = ({ icon: Icon, title, description }) => {
  return (
    <div className="flex flex-col items-center p-6 text-center">
      <div className="p-4 rounded-full bg-white/10 mb-4 border border-white/20">
        <Icon className="h-8 w-8 text-[#FF7F32]" />
      </div>
      <p className="text-white text-xl font-bold mb-2">{title}</p>
      <p className="text-gray-300 text-base">{description}</p>
    </div>
  );
};

// Reusable component for the 'What We Offer' cards
const ServiceCard = ({ iconUrl, title, description }) => {
    // Note: The iconUrl is used here for the visual element of the card.
    return (
      <div className="flex flex-col space-y-4 p-4">
        {/* Visual/Image block */}
        <div 
            className="w-full h-auto bg-gray-100 rounded-xl overflow-hidden shadow-md border border-gray-200"
            style={{minHeight: '150px'}}
        >
            <div className="flex items-center justify-center p-4">
                 {/* This img tag uses the URL passed from the main component */}
                 <img src={iconUrl} alt={`${title} Icon`} className="w-full h-32 object-contain" />
            </div>
        </div>

        <h3 className="text-xl font-semibold text-gray-800 pt-2">{title}</h3>
        <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
        <div className="flex items-center text-[#FF7F32] font-medium text-sm mt-2 cursor-pointer hover:underline">
          Learn More
          <ArrowRight className="ml-1 h-4 w-4" />
        </div>
      </div>
    );
  };

  const FloatingAIButton = () => {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push("/chatbot")}
      className="fixed bottom-6 right-6 z-50"
      aria-label="AI Chatbot"
    >
      <div className="w-30 h-30 bg-white rounded-full shadow-2xl border flex items-center justify-center hover:scale-105 transition">
        <img
          src="/images/ai_agent.webp"
          alt="AI Assistant"
          className="w-18 h-18 object-contain"
        />
      </div>
    </button>
  );
};

// --- Main Landing Page Component ---

const LandingPage = () => {
    // Define a consistent dark color for elements
    const primaryDarkBg = 'bg-[#0A1931]';
    const primaryAccentColor = 'text-[#FF7F32]';
    const primaryAccentBg = 'bg-[#FF7F32]';

  return (
    <div className="min-h-screen font-sans bg-gray-50">
      <Navbar />

      <main>
        {/* 1. Hero Section (Home - Screenshot 1) */}
        <section id="home-section" className="container mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 lg:pt-24 lg:pb-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content Column */}
            <div className="order-2 lg:order-1">
              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 text-gray-800">
                <span className="text-gray-800">"Launch</span> <span className={primaryAccentColor}>Smarter</span>,
                <br className="hidden sm:block" />
                <span className="text-gray-800">Scale</span> <span className={primaryAccentColor}>Faster.</span>"
              </h1>

              {/* Description */}
              <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg">
                We're a team of builders, dreamers, and problem-solvers passionate about turning ideas into powerful digital products. From stunning websites to AI-driven tools, we help startups launch faster, scale smarter, and stand out in today's competitive world. Our mission is simple: empower innovators with the right technology so they can focus on what matters most—growing their vision.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <a
                  href="#contact-cta-section"
                  className={`px-8 py-3 text-center ${primaryAccentBg} text-white font-semibold rounded-lg shadow-lg hover:opacity-90 transition duration-300 transform hover:scale-[1.02]`}
                >
                  Contact Now
                </a>
                <a
                  href="#contact-cta-section"
                  className="flex items-center justify-center px-8 py-3 text-center bg-white border border-gray-300 text-gray-700 font-semibold rounded-lg shadow-md hover:bg-gray-100 transition duration-300"
                >
                  Book a Demo Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </div>

            </div>

            {/* Right Image/Visual Column (Placeholder IMAGE 1 replaced) */}
            <div className="order-1 lg:order-2 flex justify-center items-center h-80 lg:h-[500px] w-full p-4">
              {/* IMAGE 1: Hero Visual */}
              <img 
                src="/images/hero-visual.png" 
                alt="Digital product development illustration" 
                className={`w-full h-full object-cover rounded-xl shadow-2xl ${primaryDarkBg}`}
              />
            </div>
          </div>
        </section>

        {/* 2. What We Do Section (About - Screenshot 2) */}
        <section id="about-section" className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Image/Visual Column (Placeholder IMAGE 2 replaced) */}
            <div className="order-2 lg:order-1 flex justify-center items-center h-80 lg:h-[400px] w-full p-4">
              {/* IMAGE 2: What We Do Visual */}
              <img 
                src="/images/what-we-do.png" 
                alt="Team working on a project" 
                className="w-full h-full object-cover rounded-xl shadow-lg bg-gray-200"
              />
            </div>

            {/* Right Content Column */}
            <div className="order-1 lg:order-2 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800">
                What We Do ?
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                We provide startups with everything they need to launch and grow in the digital space. From modern, high-performing websites to AI-powered tools, we build solutions that save time, boost efficiency, and make your brand stand out. Whether you're just starting or scaling up, our services are designed to turn your vision into reality.
              </p>

              {/* Service List */}
              <ul className="space-y-4 pt-4">
                {[
                  'User Friendly Websites',
                  'AI Tools To Manage Business',
                  'Startup Guidance'
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-gray-700 font-medium">
                    <CheckSquare className="h-5 w-5 text-[#FF7F32] mr-3 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              {/* Contact Button */}
              <a
                href="#contact-cta-section"
                className={`inline-flex items-center px-6 py-3 mt-6 ${primaryAccentBg} text-white font-semibold rounded-lg shadow-lg hover:opacity-90 transition duration-300`}
              >
                Contact Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* 3. Dark Feature Strip (Value Propositions - Screenshot 3 part 1) */}
        <section className={`w-full ${primaryDarkBg} py-16`}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              <ValuePropItem
                icon={Target}
                title="Goal-Oriented"
                description="We align every feature and strategy with your core business objectives to ensure tangible results."
              />
              <ValuePropItem
                icon={Users}
                title="Collaborative Approach"
                description="We work with you, not just for you. Your feedback drives our agile development process."
              />
              <ValuePropItem
                icon={Rocket}
                title="Future-Proof Technology"
                description="Our solutions are built using modern, scalable tech stacks ready for rapid growth."
              />
            </div>
          </div>
        </section>
        
        {/* 4. Tools We Provide Section (RESTORED - Screenshot 3 part 2) */}
        <section id="tools-section" className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content Column */}
            <div className="order-2 lg:order-1 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800">
                Tools We Provide
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                We equip startups with smart, easy-to-use tools that simplify their journey. From AI-driven solutions that automate everyday tasks to analytics dashboards that track growth, our tools are built to save time, cut costs, and unlock new opportunities. With the right tech in your hands, you can focus less on the hassle—and more on scaling your vision.
              </p>
              <p className="font-semibold text-gray-800 pt-2">
                We are making every business grow!
              </p>
            </div>

            {/* Right Image/Visual Column (Placeholder IMAGE 3 replaced) */}
            <div className="order-1 lg:order-2 flex justify-center items-center h-80 lg:h-[400px] w-full p-4">
              {/* IMAGE 3: Tools Visual */}
              <img 
                src="/images/tools-dashboard.png" 
                alt="Analytics dashboard visualization" 
                className="w-full h-full object-cover rounded-xl shadow-lg bg-gray-200"
              />
            </div>
          </div>
        </section>


        {/* 5. What We Offer (Services Grid - Screenshot 4 part 1) */}
        <section id="offers-section" className="bg-white py-16 lg:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-gray-800 mb-16">
                    What We Offer ?
                </h2>

                <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
                    {/* Note: Updated iconUrl paths for clarity */}
                    <ServiceCard
                        iconUrl="/images/service-website.png"
                        title="Website Builder"
                        description="Launch your online presence instantly with our AI-powered, drag-and-drop website builder designed for speed and performance."
                    />
                    <ServiceCard
                        iconUrl="/images/service-ai.png"
                        title="AI Tools"
                        description="Access top-tier AI tools for data analysis, market research, and content generation to automate tasks and drive insights."
                    />
                    <ServiceCard
                        iconUrl="/images/service-guidance.png"
                        title="Startup Guidance"
                        description="Get expert guidance, mentorship, and resources for each critical stage of your startup's development journey."
                    />
                </div>
            </div>
        </section>

        {/* 6. Contact/CTA Footer (Screenshot 4 part 2) */}
        <section id="contact-cta-section" className="bg-gray-100 py-16 lg:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content Column */}
                    <div className="order-2 lg:order-1 space-y-8 max-w-lg">
                        <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight text-gray-800">
                            Have an idea, project, or just a question? We'd love to hear from you! Reach out and let's start building something amazing together.
                        </h2>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
                            <a
                                href="#"
                                className={`px-8 py-3 text-center ${primaryAccentBg} text-white font-semibold rounded-lg shadow-lg hover:opacity-90 transition duration-300 transform hover:scale-[1.02]`}
                            >
                                Contact Now
                                <ArrowRight className="ml-2 h-4 w-4 inline-block" />
                            </a>
                            <a
                                href="#"
                                className="flex items-center justify-center px-8 py-3 text-center bg-white border border-gray-300 text-gray-700 font-medium rounded-lg shadow-md hover:bg-gray-100 transition duration-300"
                            >
                                Book a Demo Today
                            </a>
                        </div>
                    </div>

                    {/* Right Image/Visual Column (Placeholder IMAGE 4 replaced) */}
                    <div className="order-1 lg:order-2 flex justify-center items-center h-80 lg:h-[450px] w-full p-4">
                        {/* IMAGE 4: CTA Visual */}
                        <img 
                            src="/images/contact-cta.png" 
                            alt="Person reaching out for contact" 
                            className="w-full h-full object-contain rounded-xl shadow-xl bg-white border border-dashed border-gray-300"
                        />
                    </div>
                </div>
            </div>
        </section>

      </main>

      {/* Basic Footer Placeholder */}
      <footer className={`${primaryDarkBg} text-white py-8`}>
        <div className="container mx-auto text-center text-sm">
            &copy; {new Date().getFullYear()} MSME 360. All rights reserved.
        </div>
      </footer>
      <FloatingAIButton />
    </div>
  );
};

export default LandingPage;

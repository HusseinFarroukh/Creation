'use client';

import LINK from "next/link";
import Image from "next/image";
import { Lato } from 'next/font/google';
import Navbar from './components/Navbar';
import ServicePopup from './components/ServicePopup';
import { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const lato = Lato({
  weight: ['300', '400', '700', '900'],
  subsets: ['latin'],
  display: 'swap',
});

const services = [
  {
    id: 1,
    title: "Web Development",
    shortDesc: "Lorem ipsum dolor sit amet.",
    description: "Our web development service offers cutting-edge solutions for your digital presence. We specialize in creating responsive, user-friendly websites that drive engagement and deliver results. From simple landing pages to complex web applications, we ensure your online platform stands out in the digital landscape.",
    image: "/world-wide-web.png"
  },
  {
    id: 2,
    title: "Mobile App Development",
    shortDesc: "Lorem ipsum dolor sit amet.",
    description: "Transform your ideas into powerful mobile applications. Our mobile development team creates native and cross-platform apps that provide seamless user experiences across all devices. We focus on performance, security, and user engagement to deliver apps that users love.",
    image: "/mobile-development.png"
  },
  {
    id: 3,
    title: "UI/UX Design",
    shortDesc: "Lorem ipsum dolor sit amet.",
    description: "Create memorable user experiences with our UI/UX design services. We combine creativity with user-centered design principles to create interfaces that are both beautiful and functional. Our designs enhance user engagement and drive conversion rates.",
    image: "/ux-design.png"
  },
  {
    id: 4,
    title: "Digital Marketing",
    shortDesc: "Lorem ipsum dolor sit amet.",
    description: "Boost your online presence with our comprehensive digital marketing solutions. From SEO to social media marketing, we help you reach your target audience and achieve your business goals. Our data-driven approach ensures measurable results.",
    image: "/Digital marketing.png"
  },
  {
    id: 5,
    title: "Cloud Solutions",
    shortDesc: "Lorem ipsum dolor sit amet.",
    description: "Leverage the power of cloud computing with our expert solutions. We help businesses migrate to the cloud, optimize their cloud infrastructure, and implement scalable solutions that drive growth and efficiency.",
    image: "/solution.png"
  },
  {
    id: 6,
    title: "IT Consulting",
    shortDesc: "Lorem ipsum dolor sit amet.",
    description: "Get expert guidance on your technology decisions. Our IT consulting services help you align your technology strategy with your business goals. We provide insights and solutions that drive innovation and growth.",
    image: "/it-service.png"
  }
];

export default function Home() {
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);

  return (
    <div className={`bg-transparent ${lato.className} scroll-smooth`}>
      <Navbar />
      <header id="home" className="relative min-h-screen overflow-hidden">
        <video
          src="/Header.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-0 left-0 h-full w-full object-cover"
          poster="/video-poster.jpg"
        />
        <div className="absolute inset-0 text-white flex flex-col justify-center items-center bg-black/40 pt-[70px]">
          <h1 id="home-title" className="uppercase relative text-center text-6xl font-black mb-4 font-['Calibri'] tracking-wide animate-fade-in-up animation-delay-200">
            Welcome <br /> to our portfolio
          </h1>
          <button
            onClick={() => {
              const servicesTitle = document.getElementById('services-title');
              servicesTitle?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-orange-500 text-white px-8 py-3 rounded-full font-semibold border-2 border-orange-500 hover:bg-transparent hover:text-orange-500 transition-all duration-300"
          >
            Create with us
          </button>
        </div>
      </header>
      <section id="about" className="grid grid-cols-1 md:grid-cols-2 p-12 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-xl shadow-lg mt-10 mb-20 gap-8 items-stretch animate-fade-in-up animation-delay-200">
        <div className="w-full relative overflow-hidden rounded-2xl h-full">
          <video
            src="/About us.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
            poster="/video-poster.jpg"
          />
        </div>
        <div className="text-black flex flex-col ml-8 p-6 h-full justify-start">
          <h1 id="about-title" className="uppercase text-5xl font-black font-['Calibri'] tracking-wide mb-6">who we are !</h1>
          <p className="mt-0 text-[18px] font-light leading-relaxed text-gray-700 flex-grow overflow-auto">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eveniet cum nostrum ipsam tempore consequuntur, totam a odit, eius quisquam commodi distinctio. Repudiandae aut esse consectetur voluptatum dolorum quos cupiditate aliquam quibusdam, voluptates atque itaque exercitationem dolorem animi cum accusantium consequatur excepturi, harum tempora necessitatibus. Debitis aliquam quasi ad laborum veniam unde quo odio. Unde iusto culpa omnis quas ut ducimus vero, voluptates vel sit fuga animi, debitis beatae atque ullam. Perspiciatis fugit laborum ad animi aliquam. Amet fugit ipsa quos distinctio, doloribus nam aliquam a voluptatum delectus aut sapiente dolorum, dignissimos quibusdam. Sit corporis voluptatibus pariatur dolorem voluptatum perferendis dicta, incidunt doloremque dolore labore dolores nulla quam voluptates atque, eum autem id placeat obcaecati tenetur nemo! Adipisci ut beatae fugit facere, quisquam enim ab totam error dignissimos deleniti ea sunt officiis placeis est facilis voluptatum expedita fugiat nihil ullam, molestias neque excepturi. Vitae molestias architecto cumque optio.
          </p>
          <button className="bg-orange-500 text-white px-8 py-3 mt-8 rounded-full font-semibold border-2 border-orange-500 hover:bg-transparent hover:text-orange-500 transition-all duration-300">
            Know more
          </button>
        </div>
      </section>
      <section id="services" className="text-black py-12 bg-gray-50 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 bg-white animate-fade-in-up animation-delay-600">
        <h2 className="text-3xl font-bold mb-4">Services</h2>
        <p className="text-gray-600 mb-12 max-w-2xl">
          We offer a comprehensive range of services to help your business thrive in the digital age.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              onClick={() => setSelectedService(service)}
              className={`border border-gray-700 p-6 rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-orange-500 hover:bg-gray-50 cursor-pointer animate-fade-in-up animation-delay-${index * 100} text-center`}
            >
              <div className="flex justify-center">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={100}
                  height={200}
                  className="transform transition-transform duration-300 hover:rotate-12"
                ></Image>
              </div>
              <h1 className="text-[20px] font-bold font-['Calibri'] mt-4">{service.title}</h1>
              <p className="text-[15px] mt-2">{service.shortDesc}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-10">
          <button
            onClick={() => {
              const contactTitle = document.getElementById('contact-title');
              contactTitle?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-orange-500 text-white px-8 py-3 rounded-full font-semibold border-2 border-orange-500 hover:bg-transparent hover:text-orange-500 transition-all duration-300"
          >
            Start now
          </button>
        </div>
      </section>
      <section id="projects" className="text-black py-12 bg-gray-50 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 bg-white animate-fade-in-up animation-delay-600">
        <h2 className="text-3xl font-bold mb-4">Our Projects</h2>
        <p className="text-gray-600 mb-12 max-w-2xl">
          Take a look at some of our recent successful projects and achievements.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="relative rounded-lg shadow-md overflow-hidden group cursor-pointer">
            <Image
              src="/project1.png"
              alt="Project 1 Image"
              width={300}
              height={200}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center p-4 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <h3 className="font-bold text-xl mb-2 text-white">Project Title 1</h3>
              <p className="text-gray-200 text-sm">A brief description of project 1.</p>
            </div>
          </div>
          <div className="relative rounded-lg shadow-md overflow-hidden group cursor-pointer">
            <Image
              src="/project2.png"
              alt="Project 2 Image"
              width={300}
              height={200}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center p-4 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <h3 className="font-bold text-xl mb-2 text-white">Project Title 2</h3>
              <p className="text-gray-200 text-sm">A brief description of project 2.</p>
            </div>
          </div>
          <div className="relative rounded-lg shadow-md overflow-hidden group cursor-pointer">
            <Image
              src="/project3.png"
              alt="Project 3 Image"
              width={300}
              height={200}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center p-4 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <h3 className="font-bold text-xl mb-2 text-white">Project Title 3</h3>
              <p className="text-gray-200 text-sm">A brief description of project 3.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="clients" className="text-black py-12 bg-gray-50 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 bg-white animate-fade-in-up animation-delay-600">
        <h2 className="text-3xl font-bold mb-4">Our Clients</h2>
        <p className="text-gray-600 mb-12 max-w-2xl">
          We are proud to work with leading companies across various industries.
        </p>
        <div className="relative overflow-hidden bg-white rounded-2xl shadow-lg">
          <div className="flex animate-marquee">
            <div className="w-full flex-shrink-0">
              <div className="grid grid-cols-3 p-0 gap-8">
                <div className="flex justify-center items-center p-6 transform transition-all duration-300 hover:scale-110 animate-fade-in-up animation-delay-100">
                  <Image
                    src="/DR.Hussein.jpg"
                    alt="Client logo"
                    width={200}
                    height={200}
                    className="opacity-70 hover:opacity-100 transition-opacity"
                  ></Image>
                </div>
                <div className="flex justify-center items-center p-6 transform transition-all duration-300 hover:scale-110 animate-fade-in-up animation-delay-200">
                  <Image
                    src="/Nasser.png"
                    alt="Client logo"
                    width={200}
                    height={200}
                    className="opacity-70 hover:opacity-100 transition-opacity"
                  ></Image>
                </div>
                <div className="flex justify-center items-center p-6 transform transition-all duration-300 hover:scale-110 animate-fade-in-up animation-delay-300">
                  <Image
                    src="/DR.Hussein.jpg"
                    alt="Client logo"
                    width={200}
                    height={200}
                    className="opacity-70 hover:opacity-100 transition-opacity"
                  ></Image>
                </div>
              </div>
            </div>
            <div className="w-full flex-shrink-0">
              <div className="grid grid-cols-3 p-0 gap-8">
                <div className="flex justify-center items-center p-6 transform transition-all duration-300 hover:scale-110 animate-fade-in-up animation-delay-500">
                  <Image
                    src="/DR.Hussein.jpg"
                    alt="Client logo"
                    width={200}
                    height={200}
                    className="opacity-70 hover:opacity-100 transition-opacity"
                  ></Image>
                </div>
                <div className="flex justify-center items-center p-6 transform transition-all duration-300 hover:scale-110 animate-fade-in-up animation-delay-600">
                  <Image
                    src="/Nasser.png"
                    alt="Client logo"
                    width={200}
                    height={200}
                    className="opacity-70 hover:opacity-100 transition-opacity"
                  ></Image>
                </div>
                <div className="flex justify-center items-center p-6 transform transition-all duration-300 hover:scale-110 animate-fade-in-up animation-delay-700">
                  <Image
                    src="/DR.Hussein.jpg"
                    alt="Client logo"
                    width={200}
                    height={200}
                    className="opacity-70 hover:opacity-100 transition-opacity"
                  ></Image>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="contact" className="text-black py-12 bg-gray-50 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 bg-white animate-fade-in-up animation-delay-800">
        <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
        <p className="text-gray-600 mb-12 max-w-2xl">
          Get in touch with us to discuss how we can help your business grow.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="font-semibold font-['Calibri'] mb-4">Get in Touch</h3>
              <p className="text-gray-600 font-light">We'd love to hear from you. Please fill out this form or shoot us an email.</p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="bg-orange-500 p-3 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold font-['Calibri']">Email</h4>
                  <p className="text-gray-600">contact@example.com</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-orange-500 p-3 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold font-['Calibri']">Phone</h4>
                  <p className="text-gray-600">+1 (555) 000-0000</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-orange-500 p-3 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold font-['Calibri']">Location</h4>
                  <p className="text-gray-600">123 Business Street, City, Country</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                  <input
                    type="text"
                    id="firstName"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-orange-500 focus:border-orange-500"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                  <input
                    type="text"
                    id="lastName"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-orange-500 focus:border-orange-500"
                    placeholder="Doe"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-orange-500 focus:border-orange-500"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Your message here..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-orange-500 text-white px-8 py-3 rounded-full font-semibold border-2 border-orange-500 hover:bg-transparent hover:text-orange-500 transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
      <footer className="bg-black text-white py-12 rounded-tr-3xl rounded-tl-3xl">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Logo and Description */}
            <div className="col-span-1 md:col-span-1">
              <h3 className="font-['Calibri'] font-bold text-2xl mb-4">CreationLogo</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Building innovative digital solutions to empower your business.
              </p>
            </div>

            {/* Quick Links */}
            <div className="col-span-1 md:col-span-1">
              <h3 className="font-['Calibri'] font-bold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><LINK href="#home-title" className="hover:text-orange-500 transition-colors duration-200">Home</LINK></li>
                <li><LINK href="#about-title" className="hover:text-orange-500 transition-colors duration-200">About Us</LINK></li>
                <li><LINK href="#services-title" className="hover:text-orange-500 transition-colors duration-200">Services</LINK></li>
                <li><LINK href="#contact-title" className="hover:text-orange-500 transition-colors duration-200">Contact</LINK></li>
              </ul>
            </div>

            {/* Our Services */}
            <div className="col-span-1 md:col-span-1">
              <h3 className="font-['Calibri'] font-bold text-lg mb-4">Our Services</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Web Development</li>
                <li>Mobile App Development</li>
                <li>UI/UX Design</li>
                <li>Digital Marketing</li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="col-span-1 md:col-span-1">
              <h3 className="font-['Calibri'] font-bold text-lg mb-4">Contact Info</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Email: contact@example.com</li>
                <li>Phone: +1 (555) 000-0000</li>
                <li>Location: 123 Business Street, City, Country</li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} CreationLogo. All rights reserved.
          </div>
        </div>
      </footer>

      <ServicePopup
        isOpen={!!selectedService}
        onClose={() => setSelectedService(null)}
        title={selectedService?.title || ''}
        description={selectedService?.description || ''}
        image={selectedService?.image || null}
      />
    </div>
  );
}

import React from 'react';
import logo from "../assets/logo.png"

export default function Footer() {
  const footerLinks = [
    { name: 'Careers', url: '#' },
    { name: 'Privacy', url: '#' },
    { name: 'Terms & Conditions', url: '#' }
  ];

  return (
    <footer className="bg-[#2F3349] text-white py-16">
      <div className="container mx-auto px-6">
        {/* Logo et tagline */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="flex items-center gap-2">
            {/* <div className="w-10 h-10 bg-cyan-400 rounded-lg rotate-45"></div> */}
            <img src={logo} alt="" className='w-50'/>
          </div>
          <div className="w-px h-12 bg-gray-500"></div>
          <div className="text-sm">
            <div>Virtual Class</div>
            <div>for Zoom</div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="text-center mb-12">
          <h3 className="text-xl font-semibold mb-6">Subscribe to get our Newsletter</h3>
          <div className="flex items-center justify-center gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Your Email"
              className="flex-1 px-6 py-3 rounded-full bg-transparent border border-gray-500 text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
            />
            <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-full font-semibold transition-colors">
              Subscribe
            </button>
          </div>
        </div>

        {/* Footer Links */}
        <div className="flex items-center justify-center gap-8 mb-6 text-sm text-gray-300">
          {footerLinks.map((link, index) => (
            <React.Fragment key={link.name}>
              <a href={link.url} className="hover:text-white transition-colors">
                {link.name}
              </a>
              {index < footerLinks.length - 1 && (
                <span className="text-gray-500">|</span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Copyright */}
        <div className="text-center text-sm text-gray-400 mb-6">
          © 2021 Class Technologies Inc.
        </div>

        {/* Credits */}
        <div className="text-center text-sm text-gray-400">
          <div>Code By <span className="font-semibold">mhaecal</span></div>
          <div>UI/UX By <span className="font-semibold">Irvan Moses</span></div>
        </div>
      </div>
    </footer>
  );
}
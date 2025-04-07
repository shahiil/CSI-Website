import React from 'react';
import { Github, Twitter, Linkedin, Mail, Code2 } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black/90 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Code2 className="h-8 w-8 text-cyan-500" />
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-500 to-purple-600 bg-clip-text text-transparent">
                CSI Tech
              </span>
            </div>
            <p className="text-sm">
              Empowering the next generation of tech innovators through community,
              education, and cutting-edge technology.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="/about" className="hover:text-cyan-500 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="/events" className="hover:text-cyan-500 transition-colors">
                  Events
                </a>
              </li>
              <li>
                <a href="/team" className="hover:text-cyan-500 transition-colors">
                  Our Team
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-cyan-500 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-cyan-500 transition-colors">
                <Github className="h-6 w-6" />
              </a>
              <a href="#" className="hover:text-cyan-500 transition-colors">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="#" className="hover:text-cyan-500 transition-colors">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="#" className="hover:text-cyan-500 transition-colors">
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
            <form className="space-y-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-cyan-500"
              />
              <button
                type="submit"
                className="w-full px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg hover:opacity-90 transition-opacity"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} CSI Tech Committee. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
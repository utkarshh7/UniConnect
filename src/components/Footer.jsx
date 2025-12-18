import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND_COLORS } from '../constants';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div className="mb-6 md:mb-0">
            <Link to="/" className="flex items-center">
              <span className="text-2xl font-bold" style={{ color: BRAND_COLORS.black }}>
                UniConnect
              </span>
            </Link>
            <p className="mt-2 text-gray-600 max-w-md">
              A community platform for university students to share stories, ideas, and connect.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Company</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/about" className="text-gray-600 hover:text-gray-900">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/careers" className="text-gray-600 hover:text-gray-900">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link to="/press" className="text-gray-600 hover:text-gray-900">
                    Press
                  </Link>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Support</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/help" className="text-gray-600 hover:text-gray-900">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="text-gray-600 hover:text-gray-900">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="text-gray-600 hover:text-gray-900">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Connect</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/blog" className="text-gray-600 hover:text-gray-900">
                    Blog
                  </Link>
                </li>
                <li>
                  <a 
                    href="https://twitter.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-gray-900"
                  >
                    Twitter
                  </a>
                </li>
                <li>
                  <a 
                    href="https://linkedin.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-gray-900"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Legal</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/cookies" className="text-gray-600 hover:text-gray-900">
                    Cookie Policy
                  </Link>
                </li>
                <li>
                  <Link to="/guidelines" className="text-gray-600 hover:text-gray-900">
                    Community Guidelines
                  </Link>
                </li>
                <li>
                  <Link to="/accessibility" className="text-gray-600 hover:text-gray-900">
                    Accessibility
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-600 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} UniConnect. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6">
              <Link to="/privacy" className="text-gray-600 hover:text-gray-900 text-sm">
                Privacy
              </Link>
              <Link to="/terms" className="text-gray-600 hover:text-gray-900 text-sm">
                Terms
              </Link>
              <Link to="/sitemap" className="text-gray-600 hover:text-gray-900 text-sm">
                Sitemap
              </Link>
              <div className="text-gray-600 text-sm">
                Created By Utkarsh Dubey
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
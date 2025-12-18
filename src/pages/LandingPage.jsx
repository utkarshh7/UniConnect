import React from 'react';
import Footer from '../components/Footer';
import { BRAND_COLORS } from '../constants';

const LandingPage = ({ onOpenLoginModal, onOpenRegisterModal }) => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[85vh] bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center px-4 sm:px-6 lg:px-8 max-w-4xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Welcome to <span style={{ color: BRAND_COLORS.green }}>UniConnect</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              A vibrant community for university students to share stories, ideas, and experiences
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={onOpenLoginModal}
                className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-full text-lg font-medium transition-all duration-200 hover:bg-white hover:text-gray-900"
              >
                Sign In
              </button>
              <button
                onClick={onOpenRegisterModal}
                className="px-8 py-3 rounded-full text-white text-lg font-medium transition-all duration-200 hover:opacity-90 hover:shadow-lg"
                style={{ backgroundColor: BRAND_COLORS.green }}
              >
                Join UniConnect
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default LandingPage;
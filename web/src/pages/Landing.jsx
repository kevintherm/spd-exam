import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle, Smartphone, PlayCircle, ChevronRight } from 'lucide-react';
import HeroImage from '../assets/banner.jpg';
import logo from '../assets/logo.svg';

const Landing = () => {
  return (
    <div className="bg-white">
      <div className="relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto pt-16 pb-20 px-4 sm:px-6 lg:px-8 lg:pt-24 lg:pb-28">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
            <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left flex flex-col justify-center">
              <h1>
                <span className="block text-4xl tracking-tight font-extrabold sm:text-5xl xl:text-6xl text-gray-900">
                  <span className="block">Master your future</span>
                  <span className="block text-primary">with PREPTIME</span>
                </span>
              </h1>
              <p className="mt-4 text-lg text-gray-500 sm:mt-5 sm:max-w-xl sm:mx-auto md:mt-5 lg:mx-0">
                Unlock your potential with our comprehensive courses, expert-led video lectures, and curated study materials. Simple, effective learning for everyone.
              </p>
              <div className="mt-8 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0">
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                    <Link
                      to="/register"
                      className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-primary hover:bg-secondary md:py-4 md:text-lg md:px-10 transition-all shadow-md hover:shadow-lg"
                    >
                      Get Started
                    </Link>
                    <Link
                      to="/login"
                      className="inline-flex items-center justify-center px-8 py-3 border border-gray-200 text-base font-medium rounded-full text-gray-700 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10 transition-all"
                    >
                      Log in
                    </Link>
                </div>
              </div>
            </div>
            <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
              <div className="relative mx-auto w-full rounded-lg lg:max-w-md">
                <div className="relative block w-full bg-white rounded-lg overflow-hidden">
                    <div className="absolute top-10 left-10 w-64 h-64 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
                   <img
                    className="w-full relative z-10"
                    src={HeroImage}
                    alt="Student learning online"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Everything needed to succeed
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-gray-500 mx-auto">
                Review materials, watch lectures, and track your progress all in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                name: 'Video Lectures',
                description: 'Watch high-quality video lectures from top instructors anytime.',
                icon: PlayCircle,
                color: 'text-blue-500 bg-blue-50'
              },
              {
                name: 'Structured Courses',
                description: 'Follow a clear learning path designed to help you master subjects.',
                icon: BookOpen,
                color: 'text-purple-500 bg-purple-50'
              },
               {
                  name: 'Study Materials',
                  description: 'Download notes and assignments to practice offline.',
                  icon: CheckCircle,
                  color: 'text-pink-500 bg-pink-50'
              },
            ].map((feature) => (
              <div key={feature.name} className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-md transition-shadow">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${feature.color}`}>
                    <feature.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.name}</h3>
                  <p className="text-gray-500 leading-relaxed">
                    {feature.description}
                  </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Start Learning Today
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            Join Preptime and take your studies to the next level.
          </p>
          <div className="mt-8">
             <Link
                to="/register"
                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-primary hover:bg-secondary transition-all"
              >
                Create Free Account
                <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
          </div>
        </div>
      </div>

      <footer className="bg-gray-50 py-12 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-2">
                    <img src={logo} alt="PREPTIME" className="w-8 h-8" />
                    <span className="font-bold text-xl text-primary tracking-tight">PREPTIME</span>
               </div>
              <div className="text-sm text-gray-500">
                  &copy; {new Date().getFullYear()} Preptime Inc. All rights reserved.
              </div>
          </div>
      </footer>
    </div>
  );
};

export default Landing;

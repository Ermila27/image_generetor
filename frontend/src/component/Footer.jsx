import { motion } from 'framer-motion';

function Footer() {
  return (
    <div className="relative z-40  bg-black text-white py-2">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black opacity-50 z-10"></div>
      <div className="container mx-auto px-6 text-center relative z-20">
        <h2
      
          className="text-lg md:text-3xl font-bold tracking-widest text-white mb-6 transform "
        >
          Keep for your work , Keep generating
        </h2>

        <p className="text-lg md:text-xl text-gray-200 mb-6 tracking-wide">
          Stay motivated and track your progress every day. Push your limits !
        </p>

        <div className="flex justify-center items-center space-x-8 mb-8">
          <a href="" className="text-lg font-medium text-white hover:text-blue-300 transition-all duration-300">About</a>
          <a href="" className="text-lg font-medium text-white hover:text-blue-300 transition-all duration-300">Features</a>
          <a href="" className="text-lg font-medium text-white hover:text-blue-300 transition-all duration-300">Contact</a>
        </div>

        <div className="flex justify-center items-center space-x-4">
          <div className="w-14 h-1 bg-white rounded-full"></div>
          <div className="w-14 h-1 bg-white rounded-full"></div>
          <div className="w-14 h-1 bg-white rounded-full"></div>
        </div>

        <div className="mt-12 text-gray-200 text-sm">
          <p>&copy; 2025 Typing Test App | All rights reserved</p>
        </div>
      </div>
    </div>
  );
}

export default Footer;

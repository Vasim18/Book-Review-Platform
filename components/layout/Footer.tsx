import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Mail, Phone, MapPin, Twitter, Facebook, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-blue-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <Link to="/" className="flex items-center space-x-2 text-xl font-bold mb-4">
              <BookOpen className="h-6 w-6" />
              <span>BookNook</span>
            </Link>
            <p className="text-blue-200 mb-4">
              Your trusted platform for discovering, reviewing, and discussing books that matter.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-amber-400 transition duration-200">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-white hover:text-amber-400 transition duration-200">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-white hover:text-amber-400 transition duration-200">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-blue-700 pb-2">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-blue-200 hover:text-amber-400 transition duration-200">Home</Link>
              </li>
              <li>
                <Link to="/books" className="text-blue-200 hover:text-amber-400 transition duration-200">Books</Link>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-amber-400 transition duration-200">About Us</a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-amber-400 transition duration-200">FAQ</a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-amber-400 transition duration-200">Privacy Policy</a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-blue-700 pb-2">Categories</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-blue-200 hover:text-amber-400 transition duration-200">Fiction</a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-amber-400 transition duration-200">Non-Fiction</a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-amber-400 transition duration-200">Science Fiction</a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-amber-400 transition duration-200">Mystery & Thriller</a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-amber-400 transition duration-200">Biography</a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-blue-700 pb-2">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-amber-400 mt-0.5" />
                <span className="text-blue-200">123 Book Street, Reading City, RC 12345</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-amber-400" />
                <span className="text-blue-200">(555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-amber-400" />
                <span className="text-blue-200">contact@booknook.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-800 mt-8 pt-6 text-center text-blue-300">
          <p>&copy; {new Date().getFullYear()} BookNook. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
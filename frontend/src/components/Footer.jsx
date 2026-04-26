import { Leaf, Globe, Mail, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Leaf className="h-6 w-6 text-eco-500" />
              <span className="font-bold text-xl">EcoSync</span>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Smart waste management solutions for a cleaner, greener tomorrow.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li><a href="#" className="hover:text-eco-500 transition">About Us</a></li>
              <li><a href="/report" className="hover:text-eco-500 transition">Report Waste</a></li>
              <li><a href="/schedule" className="hover:text-eco-500 transition">Schedule Pickup</a></li>
              <li><a href="#" className="hover:text-eco-500 transition">Leaderboard</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li><a href="#" className="hover:text-eco-500 transition">Recycling Guide</a></li>
              <li><a href="#" className="hover:text-eco-500 transition">Community Impact</a></li>
              <li><a href="#" className="hover:text-eco-500 transition">FAQ</a></li>
              <li><a href="#" className="hover:text-eco-500 transition">Support</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-eco-500 transition">
                <Globe className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-eco-500 transition">
                <Mail className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-eco-500 transition">
                <Phone className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>&copy; {new Date().getFullYear()} EcoSync Smart Waste Management. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

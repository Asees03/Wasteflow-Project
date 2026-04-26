import { motion } from 'framer-motion';
import { ArrowRight, Recycle, Trash2, MapPin, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const stats = [
    { id: 1, name: 'Waste Collected', value: '10,000+ tons', icon: Trash2 },
    { id: 2, name: 'Recycled', value: '8,500+ tons', icon: Recycle },
    { id: 3, name: 'Active Users', value: '50,000+', icon: Award },
    { id: 4, name: 'Cities Covered', value: '12', icon: MapPin },
  ];

  return (
    <div className="bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-32 flex items-center min-h-[90vh]">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-eco-50 to-white dark:from-gray-900 dark:to-gray-800 opacity-90"></div>
          {/* Decorative blobs */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-eco-200 dark:bg-eco-900 blur-3xl opacity-50 animate-blob"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-blue-200 dark:bg-blue-900 blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-gray-900 dark:text-white"
            >
              Smart Waste Management for a <span className="text-transparent bg-clip-text bg-gradient-to-r from-eco-500 to-green-400">Greener Future</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl text-gray-600 dark:text-gray-300 mb-10"
            >
              Report issues, schedule pickups, and earn rewards for recycling. Join our community to make the world cleaner, one step at a time.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row justify-center gap-4"
            >
              <Link to="/report" className="px-8 py-4 bg-eco-500 text-white rounded-full font-bold text-lg hover:bg-eco-600 transition shadow-xl shadow-eco-500/30 flex items-center justify-center">
                Report Waste <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link to="/schedule" className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-full font-bold text-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition flex items-center justify-center">
                Schedule Pickup
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-eco-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass p-8 rounded-3xl text-center shadow-sm hover:shadow-md transition"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-eco-100 dark:bg-eco-900/30 mb-4">
                  <stat.icon className="h-6 w-6 text-eco-600 dark:text-eco-400" />
                </div>
                <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">{stat.name}</dt>
                <dd className="mt-1 text-3xl font-semibold tracking-tight text-gray-900 dark:text-white">{stat.value}</dd>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Outline */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-12 text-gray-900 dark:text-white">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { title: "1. Report & Locate", desc: "Found a garbage dump? Snap a picture and report its location on our interactive map." },
              { title: "2. Schedule & Collect", desc: "Book convenient pickup times for your household or commercial recyclable waste." },
              { title: "3. Earn & Redeem", desc: "Get eco-points for every successful recycling contribution and climb the leaderboard." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700"
              >
                <h3 className="text-xl font-semibold mb-4 text-eco-600 dark:text-eco-400">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

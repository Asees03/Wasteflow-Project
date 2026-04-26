import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, CheckCircle, Package } from 'lucide-react';

const SchedulePickup = () => {
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [address, setAddress] = useState('');
  const [wasteType, setWasteType] = useState('recyclable');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('Please login to schedule a pickup');
      
      const response = await fetch('http://localhost:5000/api/schedules', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ 
          date, 
          timeSlot, 
          address, 
          wasteType 
        })
      });
      
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Scheduling failed');
      }
      
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 3000);
      setAddress('');
      setDate('');
      setTimeSlot('');
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-extrabold mb-4 text-gray-900 dark:text-white">Schedule a Pickup</h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
          Book a convenient time for us to collect your recyclable or bulky waste directly from your doorstep.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="glass rounded-3xl p-8 shadow-sm"
      >
        {isSubmitted ? (
          <div className="text-center py-16">
            <CheckCircle className="h-20 w-20 text-eco-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">Pickup Scheduled!</h2>
            <p className="text-gray-500 dark:text-gray-400">Our team will be there on {date} between {timeSlot}.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Date */}
              <div>
                <label className="block text-sm font-medium mb-2 flex items-center">
                  <Calendar className="h-4 w-4 mr-2" /> Date
                </label>
                <input 
                  type="date" 
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-3 focus:ring-2 focus:ring-eco-500 focus:outline-none"
                  required
                />
              </div>

              {/* Time Slot */}
              <div>
                <label className="block text-sm font-medium mb-2 flex items-center">
                  <Clock className="h-4 w-4 mr-2" /> Time Slot
                </label>
                <select 
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-3 focus:ring-2 focus:ring-eco-500 focus:outline-none"
                  required
                >
                  <option value="">Select a time</option>
                  <option value="08:00 AM - 10:00 AM">08:00 AM - 10:00 AM</option>
                  <option value="10:00 AM - 12:00 PM">10:00 AM - 12:00 PM</option>
                  <option value="01:00 PM - 03:00 PM">01:00 PM - 03:00 PM</option>
                  <option value="03:00 PM - 05:00 PM">03:00 PM - 05:00 PM</option>
                </select>
              </div>
            </div>

            {/* Waste Type */}
            <div>
              <label className="block text-sm font-medium mb-2 flex items-center">
                <Package className="h-4 w-4 mr-2" /> Waste Category
              </label>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {['recyclable', 'electronic', 'bulky', 'hazardous'].map((type) => (
                  <div 
                    key={type}
                    onClick={() => setWasteType(type)}
                    className={`cursor-pointer border rounded-xl p-4 text-center transition ${
                      wasteType === type 
                      ? 'border-eco-500 bg-eco-50 dark:bg-eco-900/30' 
                      : 'border-gray-200 dark:border-gray-700 hover:border-eco-300'
                    }`}
                  >
                    <span className="capitalize font-medium">{type}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-medium mb-2 flex items-center">
                <MapPin className="h-4 w-4 mr-2" /> Pickup Address
              </label>
              <textarea 
                rows="3" 
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter complete address..."
                className="w-full bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-3 focus:ring-2 focus:ring-eco-500 focus:outline-none"
                required
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="w-full bg-eco-500 text-white rounded-xl py-4 font-bold text-lg hover:bg-eco-600 transition shadow-lg shadow-eco-500/30"
            >
              Confirm Scheduling
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
};

export default SchedulePickup;

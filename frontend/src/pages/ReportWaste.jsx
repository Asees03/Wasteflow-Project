import { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { motion } from 'framer-motion';
import { UploadCloud, MapPin, Send } from 'lucide-react';

// Fix typical leaflet icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

function LocationMarker({ position, setPosition }) {
  useMapEvents({
    click(e) {
      setPosition(e.latlng);
    },
  });

  return position === null ? null : (
    <Marker position={position}></Marker>
  );
}

const ReportWaste = () => {
  const [position, setPosition] = useState(null);
  const [image, setImage] = useState(null);
  const [description, setDescription] = useState('');
  const [wasteType, setWasteType] = useState('general');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('Please login to report waste');
      
      const formData = new FormData();
      if (position) {
        formData.append('lat', position.lat);
        formData.append('lng', position.lng);
      }
      formData.append('description', description);
      formData.append('wasteType', wasteType);
      if (image) {
        formData.append('image', image);
      }

      const response = await fetch('http://localhost:5000/api/reports', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Reporting failed');
      }

      alert('Report submitted successfully!');
      setPosition(null);
      setImage(null);
      setDescription('');
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-extrabold mb-4 text-gray-900 dark:text-white">Report Waste</h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
          Help us keep the city clean. Pin the location of uncollected waste or illegal dumping, and our teams will handle it.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form Container */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-3xl p-8 shadow-sm"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Upload Image</label>
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl p-8 text-center hover:bg-gray-50 dark:hover:bg-gray-800 transition cursor-pointer">
                <input 
                  type="file" 
                  accept="image/*" 
                  className="hidden" 
                  id="imageUpload"
                  onChange={(e) => setImage(e.target.files[0])}
                />
                <label htmlFor="imageUpload" className="cursor-pointer flex flex-col items-center">
                  <UploadCloud className="h-12 w-12 text-eco-500 mb-3" />
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {image ? image.name : "Click to browse or drag image here"}
                  </span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Waste Type</label>
              <select 
                value={wasteType}
                onChange={(e) => setWasteType(e.target.value)}
                className="w-full bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-3 focus:ring-2 focus:ring-eco-500 focus:outline-none"
              >
                <option value="general">General Waste</option>
                <option value="recyclable">Recyclable (Plastics, Paper)</option>
                <option value="hazardous">Hazardous</option>
                <option value="bulk">Bulk/Construction</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea 
                rows="4" 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Briefly describe the situation..."
                className="w-full bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-3 focus:ring-2 focus:ring-eco-500 focus:outline-none"
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="w-full bg-eco-500 text-white rounded-xl py-4 font-bold text-lg hover:bg-eco-600 transition flex items-center justify-center space-x-2"
            >
              <Send className="h-5 w-5" />
              <span>Submit Report</span>
            </button>
          </form>
        </motion.div>

        {/* Map Container */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-3xl p-8 shadow-sm flex flex-col h-full"
        >
          <div className="flex items-center space-x-2 mb-4">
            <MapPin className="text-eco-500 h-5 w-5" />
            <h3 className="font-semibold">Pin the Location</h3>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            Click on the map to drop a pin where the waste is located.
          </p>
          <div className="flex-1 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 min-h-[400px]">
            <MapContainer center={[51.505, -0.09]} zoom={13} style={{ height: '100%', width: '100%' }}>
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <LocationMarker position={position} setPosition={setPosition} />
            </MapContainer>
          </div>
          {position && (
            <div className="mt-4 p-3 bg-eco-50 dark:bg-eco-900/30 text-eco-700 dark:text-eco-300 rounded-xl text-sm break-all">
              Selected Coord: {position.lat.toFixed(4)}, {position.lng.toFixed(4)}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default ReportWaste;

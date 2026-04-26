import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, CheckCircle, TrendingUp, Award } from 'lucide-react';

const Dashboard = () => {
  const [recentReports, setRecentReports] = useState([]);
  const [recentSchedules, setRecentSchedules] = useState([]);
  const [stats, setStats] = useState({ pending: 0, resolved: 0, points: 0 });
  const [userName, setUserName] = useState('User');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const user = JSON.parse(localStorage.getItem('user'));
        if (user) {
          setUserName(user.name);
          setStats(s => ({ ...s, points: user.points || 0 }));
        }

        const headers = { 'Authorization': `Bearer ${token}` };

        const [reportsRes, schedulesRes] = await Promise.all([
          fetch('http://localhost:5000/api/reports', { headers }),
          fetch('http://localhost:5000/api/schedules', { headers })
        ]);

        if (reportsRes.ok && schedulesRes.ok) {
          const reports = await reportsRes.json();
          const schedules = await schedulesRes.json();
          
          setRecentReports(reports);
          setRecentSchedules(schedules);
          
          const pending = reports.filter(r => r.status !== 'resolved').length;
          const resolved = reports.filter(r => r.status === 'resolved').length;
          setStats(s => ({ ...s, pending, resolved }));
        }
      } catch (error) {
        console.error("Failed to fetch dashboard data");
      }
    };
    fetchData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Welcome back, {userName}!</h1>
          <p className="text-gray-500 dark:text-gray-400">Here's your waste management overview.</p>
        </div>
        <div className="bg-eco-100 dark:bg-eco-900/30 px-6 py-3 rounded-full flex items-center space-x-2">
          <Award className="h-6 w-6 text-eco-500" />
          <span className="font-bold text-eco-700 dark:text-eco-300">{stats.points} Eco Points</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-6 rounded-2xl border-l-4 border-yellow-400"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Pending Reports</p>
              <h3 className="text-3xl font-bold mt-1">{stats.pending}</h3>
            </div>
            <Clock className="h-8 w-8 text-yellow-400 opacity-50" />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass p-6 rounded-2xl border-l-4 border-eco-500"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Resolved Issues</p>
              <h3 className="text-3xl font-bold mt-1">{stats.resolved}</h3>
            </div>
            <CheckCircle className="h-8 w-8 text-eco-500 opacity-50" />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass p-6 rounded-2xl border-l-4 border-blue-500"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Recycled (kg)</p>
              <h3 className="text-3xl font-bold mt-1">45.2</h3>
            </div>
            <TrendingUp className="h-8 w-8 text-blue-500 opacity-50" />
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Reports */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-4 border-b border-gray-200 dark:border-gray-700 pb-2 text-gray-900 dark:text-white">Recent Reports</h2>
          <div className="space-y-4">
            {recentReports.length > 0 ? recentReports.map((report) => (
              <div key={report._id || report.id} className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <div>
                  <h4 className="font-semibold capitalize">{report.wasteType || report.type}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{report.createdAt ? new Date(report.createdAt).toLocaleDateString() : report.date}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                  report.status === 'resolved' || report.status === 'Resolved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {report.status}
                </span>
              </div>
            )) : (
              <p className="text-gray-500 text-sm">No recent reports found.</p>
            )}
          </div>
        </div>

        {/* Upcoming Pickups */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-4 border-b border-gray-200 dark:border-gray-700 pb-2 text-gray-900 dark:text-white">Upcoming Pickups</h2>
          <div className="space-y-4">
            {recentSchedules.length > 0 ? recentSchedules.map((schedule) => (
              <div key={schedule._id || schedule.id} className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <div>
                  <h4 className="font-semibold capitalize">{schedule.wasteType || schedule.type}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{schedule.date} at {schedule.timeSlot || schedule.time}</p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 capitalize">
                  {schedule.status || 'Scheduled'}
                </span>
              </div>
            )) : (
              <p className="text-gray-500 text-sm">No upcoming pickups.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

import express from 'express';
import Attack from '../models/Attack.js';

const router = express.Router();

// Helper to handle async route errors
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// GET /api/stats
router.get('/', asyncHandler(async (req, res) => {
  // Basic stats
  const totalAttacks = await Attack.countDocuments();
  
  // Today's attacks
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const todayAttacks = await Attack.countDocuments({ timestamp: { $gte: startOfToday } });
  
  // Unique IP count
  const uniqueIps = await Attack.distinct('ip');
  const uniqueIpCount = uniqueIps.length;
  
  // Aggregate Top Attacked Routes
  const topRoutes = await Attack.aggregate([
    { $group: { _id: '$route', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 5 }
  ]);
  
  const mostAttackedRoute = topRoutes.length > 0 ? topRoutes[0]._id : 'N/A';
  
  // Top Browsers
  const topBrowsers = await Attack.aggregate([
    { $group: { _id: '$browser', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 5 }
  ]);
  
  // Top OS
  const topOS = await Attack.aggregate([
    { $group: { _id: '$os', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 5 }
  ]);
  
  // Attacks per day (last 7 days)
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  
  const attacksPerDay = await Attack.aggregate([
    { $match: { timestamp: { $gte: sevenDaysAgo } } },
    { 
      $group: { 
        _id: { $dateToString: { format: "%Y-%m-%d", date: "$timestamp" } },
        count: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } }
  ]);

  // Format for charts
  const chartRoutes = topRoutes.map(item => ({ name: item._id, value: item.count }));
  const chartBrowsers = topBrowsers.map(item => ({ name: item._id, value: item.count }));
  const chartOS = topOS.map(item => ({ name: item._id, value: item.count }));
  const chartAttacksPerDay = attacksPerDay.map(item => ({ date: item._id, count: item.count }));

  return res.json({
    totalAttacks,
    todayAttacks,
    uniqueIpCount,
    mostAttackedRoute,
    chartRoutes,
    chartBrowsers,
    chartOS,
    chartAttacksPerDay
  });
}));

// GET /api/stats/recent
router.get('/recent', asyncHandler(async (req, res) => {
  const recentAttacks = await Attack.find().sort({ timestamp: -1 }).limit(50);
  return res.json(recentAttacks);
}));

export default router;

import express from 'express';
import Attack from '../models/Attack.js';
import { getIO } from '../sockets/socket.js';
import honeypotEndpoints from '../constants/honeypotEndpoints.js';
import { getClientIp } from '../utils/getClientIp.js';
import { parseUserAgent } from '../utils/parseUserAgent.js';
import { getLocation } from '../utils/getLocation.js';

const router = express.Router();

const handleHoneypotRequest = async (req, res) => {
  try {
    const ip = getClientIp(req);
    const { userAgentString, browser, os } = parseUserAgent(req);
    const { country, city } = getLocation(ip);

    const attack = new Attack({
      ip,
      country,
      city,
      route: req.originalUrl,
      method: req.method,
      userAgent: userAgentString,
      browser,
      os,
    });
    
    await attack.save();

    const io = getIO();
    io.emit('new_attack', attack);

    return res.status(403).json({ message: 'Access denied' });
  } catch (error) {
    console.error(`Error handling honeypot request: ${error.message}`);
    return res.status(403).json({ message: 'Access denied' });
  }
};

// Map all endpoints to the handler
honeypotEndpoints.forEach((endpoint) => {
  router.all(endpoint, handleHoneypotRequest);
});

export default router;

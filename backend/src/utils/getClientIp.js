export const getClientIp = (req) => {
  return req.headers['x-forwarded-for'] || req.socket.remoteAddress || req.ip;
};

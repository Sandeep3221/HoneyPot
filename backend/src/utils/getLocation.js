import geoip from 'geoip-lite';

export const getLocation = (ip) => {
  const geo = geoip.lookup(ip);
  return {
    country: geo ? geo.country : 'Unknown',
    city: geo ? geo.city : 'Unknown',
  };
};

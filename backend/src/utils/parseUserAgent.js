import { UAParser } from 'ua-parser-js';

export const parseUserAgent = (req) => {
  const userAgentString = req.headers['user-agent'] || 'Unknown';
  const parser = new UAParser(userAgentString);
  
  return {
    userAgentString,
    browser: parser.getBrowser().name || 'Unknown',
    os: parser.getOS().name || 'Unknown',
  };
};

const logger = (req, res, next) => {
  console.log(`${req.method} request made to ${req.originalUrl}`);
  next();
};

export default logger;

const logResquest = (req, res, next) => {
  const timestamps = new Date().toISOString();
  console.log(`${timestamps} - ${req.method} - ${req.url}  from ${req.ip}`);

  next();
};

module.exports = logResquest;

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  return res.status(200).json({
    googleClientId: process.env.GOOGLE_CLIENT_ID || ''
  });
};

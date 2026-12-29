const connectDB = require('../lib/db');
const { SiteConfig, DEFAULT_SEED } = require('../lib/models');
const { verifyAdminToken } = require('../lib/auth');

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json');

  try {
    await connectDB();

    if (req.method === 'GET') {
      let doc = await SiteConfig.findOne({ key: 'main' }).lean();
      if (!doc) {
        doc = await SiteConfig.create(DEFAULT_SEED);
      }
      return res.status(200).json(doc);
    }

    if (req.method === 'PUT') {
      const admin = verifyAdminToken(req);
      if (!admin) {
        return res.status(401).json({ error: 'Unauthorized. Please login as Admin.' });
      }

      const body = req.body || {};
      const updated = await SiteConfig.findOneAndUpdate(
        { key: 'main' },
        {
          $set: {
            name: body.name,
            tagline: body.tagline,
            subheadline: body.subheadline,
            motto: body.motto,
            profilePhoto: body.profilePhoto || '',
            contact: body.contact || {},
            cards: Array.isArray(body.cards) ? body.cards : [],
            certificates: Array.isArray(body.certificates) ? body.certificates : []
          }
        },
        { new: true, upsert: true }
      ).lean();

      return res.status(200).json(updated);
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API Error:', err);
    return res.status(500).json({ error: err.message || 'Internal Server Error' });
  }
};

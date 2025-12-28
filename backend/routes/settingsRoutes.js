// DELETED: Settings API removed per user request
// (file retained as placeholder to avoid 404 from accidental requires)
const express = require('express');
const router = express.Router();
router.get('/', (req, res) => res.status(410).json({ error: 'Settings endpoint removed' }));
module.exports = router;

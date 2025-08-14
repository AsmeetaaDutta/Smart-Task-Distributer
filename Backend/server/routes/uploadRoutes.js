const express = require('express');
const multer = require('multer');
const path = require('path');
const { uploadCSV, getAgentTasks } = require('../controllers/uploadController');
const auth = require('../middlewares/authMiddleware');

const router = express.Router();

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (_, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const fileFilter = (_, file, cb) => {
  const allowed = ['.csv', '.xlsx', '.xls'];
  const ext = path.extname(file.originalname).toLowerCase();
  cb(null, allowed.includes(ext));
};

const upload = multer({ storage, fileFilter });

router.post('/', auth, upload.single('file'), uploadCSV);
router.get('/tasks', auth, getAgentTasks);

module.exports = router;

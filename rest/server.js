import express from 'express';
import multer from 'multer';
import fs from 'fs';

const app = express();
const upload = multer({ dest: 'uploads/' });

// Fake AI model function
function fakeModel() {
  return { label: 'cat', confidence: 0.92 };
}

// Single or multiple uploads
// Field name: 'images'
app.post('/uploadImage', upload.array('images', 10), (req, res) => {
  const start = Date.now();

  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ error: 'No images uploaded' });
  }

  const results = req.files.map((file) => {
    const modelResult = fakeModel();

    // Clean up uploaded file
    fs.unlinkSync(file.path);

    return {
      filename: file.originalname,
      ...modelResult,
      size_bytes: file.size,
    };
  });

  res.json({
    results,
    time_ms: Date.now() - start,
    total_files: req.files.length,
  });
});

app.listen(3000, () => {
  console.log('REST server running on port 3000');
});

import express from 'express';
import multer from 'multer';
import fs from 'fs';

const app = express();
const upload = multer({ dest: 'uploads/' });

function fakeModel() {
  return { label: 'cat', confidence: 0.92 };
}

app.post('/uploadImage', upload.single('image'), (req, res) => {
  const start = Date.now();

  const result = fakeModel();

  const response = {
    ...result,
    time_ms: Date.now() - start,
    size_bytes: req.file.size
  };

  fs.unlinkSync(req.file.path);
  res.json(response);
});

app.listen(3000, () => {
  console.log('REST server running on port 3000');
});

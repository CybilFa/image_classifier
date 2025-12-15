import fetch from 'node-fetch';
import FormData from 'form-data';
import fs from 'fs';

async function upload(imagePath) {
  const form = new FormData();
  form.append('image', fs.createReadStream(imagePath));

  const start = Date.now();
  const res = await fetch('http://localhost:3000/uploadImage', {
    method: 'POST',
    body: form
  });

  const data = await res.json();
  console.log(data, 'RTT:', Date.now() - start, 'ms');
}

upload('../images/img1.jpg');

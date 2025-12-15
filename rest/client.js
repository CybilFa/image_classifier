import fs from 'fs';
import fetch from 'node-fetch';
import FormData from 'form-data';


const NUM_IMAGES = 5;


const IMAGE_FOLDER = '../images';


let images = fs.readdirSync(IMAGE_FOLDER)
  .filter(file => /\.(jpg|jpeg|png)$/i.test(file))
  .slice(0, NUM_IMAGES);

if (images.length === 0) {
  console.error('No images found in folder:', IMAGE_FOLDER);
  process.exit(1);
}


const form = new FormData();
images.forEach((img) => {
  form.append('images', fs.createReadStream(`${IMAGE_FOLDER}/${img}`));
});


(async () => {
  const start = Date.now();
  try {
    const res = await fetch('http://localhost:3000/uploadImage', {
      method: 'POST',
      body: form,
    });

    const roundtrip = Date.now() - start;
    const json = await res.json();

    console.log('Status:', res.status);
    console.log('Roundtrip_ms:', roundtrip);
    console.log('Response:', JSON.stringify(json, null, 2));
  } catch (err) {
    console.error('Error:', err);
  }
})();

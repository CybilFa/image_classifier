import fetch from 'node-fetch';

async function uploadImage() {
  const url = 'http://localhost:4000/trpc/uploadImage';

  const body = {
    id: 'uploadImage',
    json: true,
    params: [{}]
  };

  const start = Date.now();
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  const time = Date.now() - start;
  const data = await res.text();

  console.log('Status:', res.status);
  console.log('Time (ms):', time);
  console.log('Response:', data);
}

uploadImage();

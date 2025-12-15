import grpc from '@grpc/grpc-js';
import protoLoader from '@grpc/proto-loader';
import fs from 'fs';
import path from 'path';

const pkg = protoLoader.loadSync('proto/image.proto');
const proto = grpc.loadPackageDefinition(pkg).ImageClassifier;

const client = new proto('localhost:50051', grpc.credentials.createInsecure());

const IMAGE_FOLDER = '../images';
const NUM_IMAGES = 5;

const images = fs.readdirSync(IMAGE_FOLDER)
  .filter(f => /\.(jpg|jpeg|png)$/i.test(f))
  .slice(0, NUM_IMAGES);

images.forEach((img) => {
  const imageData = fs.readFileSync(path.join(IMAGE_FOLDER, img));
  const start = Date.now();

  client.UploadImage({ imageData }, (err, res) => {
    if (err) return console.error(err);
    console.log(`File: ${img}`);
    console.log(`Label: ${res.label}, Confidence: ${res.confidence}`);
    console.log(`Roundtrip_ms: ${Date.now() - start}\n`);
  });
});

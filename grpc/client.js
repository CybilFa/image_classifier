import grpc from '@grpc/grpc-js';
import protoLoader from '@grpc/proto-loader';
import fs from 'fs';

const pkg = protoLoader.loadSync('proto/image.proto');
const proto = grpc.loadPackageDefinition(pkg);

const client = new proto.ImageClassifier(
  'localhost:50051',
  grpc.credentials.createInsecure()
);

const img = fs.readFileSync('../images/img1.jpg');

const start = Date.now();
client.UploadImage({ imageData: img }, (err, res) => {
  console.log(res, 'RTT:', Date.now() - start);
});

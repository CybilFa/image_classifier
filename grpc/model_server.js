import grpc from '@grpc/grpc-js';
import protoLoader from '@grpc/proto-loader';

const pkg = protoLoader.loadSync('proto/image.proto');
const proto = grpc.loadPackageDefinition(pkg).ImageClassifier;

function UploadImage(call, callback) {
  // Fake model result
  callback(null, { label: 'cat', confidence: 0.92 });
}

const server = new grpc.Server();
server.addService(proto.service, { UploadImage });

server.bindAsync('0.0.0.0:50052', grpc.ServerCredentials.createInsecure(), () => {
  console.log('Model gRPC server running at 0.0.0.0:50052');
  server.start();
});

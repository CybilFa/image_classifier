import grpc from '@grpc/grpc-js';
import protoLoader from '@grpc/proto-loader';

const pkg = protoLoader.loadSync('proto/image.proto');
const proto = grpc.loadPackageDefinition(pkg).ImageClassifier;

// Connect to Model Service
const modelClient = new proto('localhost:50052', grpc.credentials.createInsecure());

function UploadImage(call, callback) {
  modelClient.UploadImage({ imageData: call.request.imageData }, (err, res) => {
    if (err) return callback(err);
    callback(null, res); // Forward to client
  });
}

const server = new grpc.Server();
server.addService(proto.service, { UploadImage });

server.bindAsync('0.0.0.0:50051', grpc.ServerCredentials.createInsecure(), () => {
  console.log('API gRPC server running at 0.0.0.0:50051');
  server.start();
});

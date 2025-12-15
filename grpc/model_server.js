import grpc from '@grpc/grpc-js';
import protoLoader from '@grpc/proto-loader';

const pkg = protoLoader.loadSync('proto/image.proto');
const proto = grpc.loadPackageDefinition(pkg);

function UploadImage(call, cb) {
  cb(null, { label: 'cat', confidence: 0.92 });
}

const server = new grpc.Server();
server.addService(proto.ImageClassifier.service, { UploadImage });

server.bindAsync('0.0.0.0:50051',
  grpc.ServerCredentials.createInsecure(),
  () => server.start()
);

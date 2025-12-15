function UploadImage(call, cb) {
  modelClient.UploadImage(
    { imageData: call.request.imageData },
    (err, res) => cb(null, res)
  );
}

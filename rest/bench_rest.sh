curl -w "\nTIME:%{time_total} SIZE:%{size_download}\n" \
  -F "image=@../images/img1.jpg" \
  http://localhost:3000/uploadImage

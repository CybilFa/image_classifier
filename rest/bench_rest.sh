#!/bin/bash

for img in ../images/*.jpeg ../images/*.jpg; do
  echo "Uploading $img"
  curl -X POST -F "image=@$img" http://localhost:3000/uploadImage
done

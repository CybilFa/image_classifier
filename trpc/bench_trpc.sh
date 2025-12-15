#!/bin/bash

URL="http://localhost:4000/trpc/uploadImage"

echo "Single request:"
curl -s -o response.json -w "\nHTTP_CODE:%{http_code}\nTIME_TOTAL:%{time_total}\nSIZE:%{size_download}\n" \
  -X POST $URL \
  -H "Content-Type: application/json" \
  -d '{"id":"uploadImage","json":true,"params":[{}]}'

echo
echo "Load test (10s, 50 connections)"
autocannon -d 10 -c 50 -m POST \
  -H "Content-Type: application/json" \
  -b '{"id":"uploadImage","json":true,"params":[{}]}' \
  $URL

# Image Classifier - REST, tRPC, gRPC

**Author:** Cybil Fatima  
**ID:** SP23-BAI-013

---

## Overview

This project implements an image classification service using **REST API**, **tRPC**, and **gRPC**.  
It allows uploading images and receiving classification results (label and confidence).  
The project also includes performance benchmarking for all three services.

---


---

## Setup Instructions

### REST API
```bash
cd rest
npm install
npm start
node client.js

### upload images using
node client.js

### trpc
cd trpc
npm install
npm start

### run trpc using
node client.js

### grpc
cd grpc
npm install
node model_server.js   # start model server
node api_server.js     # start API server
node client.js         # run client test


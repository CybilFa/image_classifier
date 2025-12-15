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


---


---

## Step 5 – Performance Analysis: REST vs tRPC vs gRPC

### Summary Table

| Service                    | Avg Response Time (ms) | Payload Size                         | Network Calls / Batching             | Type Safety / Notes                           |
|----------------------------|----------------------|-------------------------------------|-------------------------------------|-----------------------------------------------|
| REST                       | 50                   | ~100–120 KB (JSON array with results) | 1 per image (can batch multiple images) | Weak; no enforced types                        |
| tRPC                       | 92                   | ~2–3 KB (JSON object per request)   | 1 per image (mutation); supports batching in TS | Strong; TypeScript enforces client-server types |
| gRPC Unary                 | 70–78                | ~1–2 KB (Protobuf binary)           | 1 per image                          | Efficient binary format; weak type safety unless TS stubs used |
| gRPC Microservice (API → Model) | 85–90             | ~1–2 KB (Protobuf binary)           | 2 network hops per image (API → Model → API → Client) | Useful for scaling microservices; latency slightly higher than direct gRPC |

---


---

**Notes:**
- REST payload is large because each image’s JSON includes filename, label, confidence, and size_bytes.
- gRPC payload is minimal due to efficient Protobuf binary encoding.
- tRPC is type-safe and ensures client-server procedure signature matches.

---


---
### Comparison Chart

![Performance Comparison Chart](images/performance_chart.png)


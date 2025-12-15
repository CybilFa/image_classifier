import matplotlib.pyplot as plt

services = ['REST', 'tRPC', 'gRPC Unary', 'gRPC Microservice']
response_times = [50, 92, 74, 87]  # ms
payload_sizes = [110, 3, 2, 2]     # KB

plt.figure(figsize=(12,5))


plt.subplot(1,2,1)
plt.bar(services, response_times, color='skyblue')
plt.ylabel('Response Time (ms)')
plt.title('Avg Response Time Comparison')


plt.subplot(1,2,2)
plt.bar(services, payload_sizes, color='orange')
plt.ylabel('Payload Size (KB)')
plt.title('Payload Size Comparison')

plt.tight_layout()
plt.show()

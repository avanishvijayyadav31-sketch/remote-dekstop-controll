{
  "name": "remote-desktop-system",
  "version": "1.0.0",
  "description": "Remote Desktop System with WebRTC, Socket.IO, and real-time screen sharing",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "keywords": ["remote-desktop", "webrtc", "socket.io", "screen-sharing"],
  "author": "Remote Desktop System",
  "license": "MIT",
  "dependencies": {
    "express": "^4.18.2",
    "socket.io": "^4.7.2",
    "cors": "^2.8.5",
    "uuid": "^9.0.0"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}
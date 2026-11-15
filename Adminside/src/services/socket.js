import { io } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:5000';

let socket = null;

export const getSocket = () => {
  if (!socket) {
    socket = io(SOCKET_URL, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
    });

    socket.on('connect', () => {
      console.log('⚡ [Admin Real-Time] Connected to Aleyna backend server:', socket.id);
    });

    socket.on('disconnect', (reason) => {
      console.log('🔌 [Admin Real-Time] Disconnected:', reason);
    });

    socket.on('connect_error', (err) => {
      console.warn('⚠️ [Admin Real-Time] Connection warning:', err.message);
    });
  }
  return socket;
};

export default getSocket;


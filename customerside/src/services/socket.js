import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || (typeof window !== 'undefined' && (window.location.port === '5173' || window.location.port === '5174') ? 'http://localhost:5000' : (typeof window !== 'undefined' ? window.location.origin : ''));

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
      console.log('⚡ [Customer Real-Time] Connected to Aleyna backend server:', socket.id);
    });

    socket.on('disconnect', (reason) => {
      console.log('🔌 [Customer Real-Time] Disconnected:', reason);
    });

    socket.on('connect_error', (err) => {
      console.warn('⚠️ [Customer Real-Time] Connection warning:', err.message);
    });
  }
  return socket;
};

export default getSocket;


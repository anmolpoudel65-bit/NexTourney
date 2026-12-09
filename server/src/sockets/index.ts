import type { Server, Socket } from 'socket.io';

export interface RoomJoinPayload {
  readonly roomId: string;
}

export interface ClientToServerEvents {
  'room:join': (payload: RoomJoinPayload) => void;
  'room:leave': (payload: RoomJoinPayload) => void;
}

export interface ServerToClientEvents {
  'room:joined': (payload: { readonly roomId: string; readonly socketId: string }) => void;
}

export interface InterServerEvents {
  ping: () => void;
}

export interface SocketData {
  connectedAt?: string;
}

export type TypedSocketServer = Server<
  ClientToServerEvents,
  ServerToClientEvents,
  InterServerEvents,
  SocketData
>;

type TypedSocket = Socket<
  ClientToServerEvents,
  ServerToClientEvents,
  InterServerEvents,
  SocketData
>;

/**
 * Registers core Socket.io connection lifecycle and placeholder room logging.
 */
export function registerSocketHandlers(io: TypedSocketServer): void {
  io.on('connection', (socket: TypedSocket) => {
    socket.data.connectedAt = new Date().toISOString();
    const transport = socket.conn.transport.name;
    console.info(`[Socket.io] Client connected: id=${socket.id} transport=${transport}`);

    socket.on('room:join', ({ roomId }) => {
      const normalizedRoomId = roomId.trim();
      if (!normalizedRoomId) {
        return;
      }
      void socket.join(normalizedRoomId);
      console.info(`[Socket.io] Socket ${socket.id} joined room=${normalizedRoomId}`);
      socket.emit('room:joined', { roomId: normalizedRoomId, socketId: socket.id });
    });

    socket.on('room:leave', ({ roomId }) => {
      const normalizedRoomId = roomId.trim();
      if (!normalizedRoomId) {
        return;
      }
      void socket.leave(normalizedRoomId);
      console.info(`[Socket.io] Socket ${socket.id} left room=${normalizedRoomId}`);
    });

    socket.on('disconnect', (reason) => {
      console.info(`[Socket.io] Client disconnected: id=${socket.id} reason=${reason}`);
    });
  });
}

import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';

@Injectable({ providedIn: 'root' })
// @Service()
export class SocketIO {
  private socket: Socket;
  constructor() {
    this.socket = io('http://localhost:3000');
  }

  sendMessage(msg: string) {
    this.socket.emit('chat message', msg);
  }

  onMessage(callback: (msg: string) => void) {
    this.socket.on('chat message', callback);
  }

  offMessage(callback: (msg: string) => void) {
    this.socket.off('chat message', callback);
  }
}

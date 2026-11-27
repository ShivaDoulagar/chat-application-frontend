import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, OnDestroy, signal } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { SocketIO } from '../../services/socket-io';

@Component({
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-chat',
  styleUrl: './chat.css',
  templateUrl: './chat.html',
  standalone: true,
})
export class Chat implements OnInit, OnDestroy {
  private socket = inject(SocketIO);

  chats = signal<{ user: 'user' | 'other'; message: string }[]>([]);

  chatForm = new FormGroup({
    chatInput: new FormControl(''),
  });

  private messageHandler = (message: string) => {
    this.chats.update((chats) => [...chats, {
      user: 'other',
      message,
    }]);
  };

  onSubmit(e: Event) {
    e.preventDefault();

    const message = this.chatForm.get('chatInput')?.value?.trim();

    if (!message) return;
    this.chats.update((chats) => [...chats, { user: 'user', message }]);
    this.socket.sendMessage(message);

    this.chatForm.reset();
  }

  ngOnInit(): void {
    this.socket.onMessage(this.messageHandler);
  }

  ngOnDestroy(): void {
    this.socket.offMessage(this.messageHandler);
  }
}

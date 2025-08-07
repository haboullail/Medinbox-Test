import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Subject } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {
  private socket!: WebSocket;
  public equipmentUpdates$ = new Subject<any>();
  private wsUrl = environment.websocketUrl;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      this.connect();
    } else {
      console.warn('WebSocketService lancé côté serveur - connexion désactivée');
    }
  }

  connect(): void {
    this.socket = new WebSocket(this.wsUrl);

    this.socket.onopen = () => {
      console.log('WebSocket connecté');
    };

    this.socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log('Message reçu du serveur:', data);
      this.equipmentUpdates$.next(data);
    };

    this.socket.onclose = () => {
      console.log('WebSocket déconnecté, tentative de reconnexion dans 3s...');
      setTimeout(() => this.connect(), 3000);
    };

    this.socket.onerror = (error) => {
      console.error('WebSocket erreur:', error);
    };
  }

  send(data: any): void {
    if (this.socket?.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(data));
    }
  }
}

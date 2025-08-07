import { Component } from '@angular/core';
import { EquipmentListComponent } from './features/equipment/components/equipment-list/equipment-list.component';
import { HttpClient } from '@angular/common/http';
import { RouterModule, RouterOutlet } from "@angular/router";
import { WebSocketService } from './core/websocket/websocket.service';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule], 
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'medinbox-app';
  private apiUrl = environment.apiUrl + '/api/Auth/login';

  constructor(private http: HttpClient,public wsService: WebSocketService) {
    const credentials = {
      username: 'hamza',   
      password: '1234'
    };
    
    this.http.post<any>(`${this.apiUrl}`, credentials).subscribe({
      next: (res) => {
        localStorage.setItem('jwt', res.token);
        const role = res.role;
        console.log('Token reçu', res.token);
        console.log('Rôle assigné :', res.role);

        this.wsService.connect();
      },
      error: (err) => {
        console.error('Erreur de login', err);
      }
    });
  }

  

  
}


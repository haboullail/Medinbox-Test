import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

export interface Equipment {
  id: number;
  name: string;
  location: string;
  status: string;
  createdAt: string;
}
interface PagedResult<T> {
  items: T[];
  totalCount: number;
}

interface ApiResponse<T> {
  resultCode: number;
  message: string;
  data: T;
}

@Injectable({
  providedIn: 'root'
})
export class EquipmentService {
  // private readonly apiUrl = 'http://localhost:8082/api/Equipment';
  // private readonly apiUrl = 'http://localhost:7016/api/Equipment';
  private apiUrl = environment.apiUrl + '/api/Equipment';

  constructor(private http: HttpClient) {}

  getEquipments(): Observable<Equipment[]> {
    return this.http.get<Equipment[]>(this.apiUrl);
  }

  addEquipment(equipment: Partial<Equipment>): Observable<any> {
    const token = localStorage.getItem('jwt'); 
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    return this.http.post(this.apiUrl, equipment, { headers });
  }

  
  getEquipmentsPaged(
  page: number,
  pageSize: number,
  sortField: string = 'createdAt',
  sortOrder: string = 'desc'
    ): Observable<ApiResponse<PagedResult<Equipment>>> {
      return this.http.get<ApiResponse<PagedResult<Equipment>>>(
        `${this.apiUrl}/paged?page=${page}&pageSize=${pageSize}&sortField=${sortField}&sortOrder=${sortOrder}`
      );
}
}

  


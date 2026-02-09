import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ReclamationService {
  url: string = "http://localhost:3000/reclamations";

  constructor(private httpClient: HttpClient) { }

  getAllReclamations() {
    return this.httpClient.get<{ reclamations: any[] }>(this.url);
  }

  getReclamationById(id: string) {
    return this.httpClient.get<{ foundReclamation: any }>(this.url + '/' + id);
  }

  addReclamation(obj: any) {
    return this.httpClient.post<{ msg: string, isAdded: boolean }>(this.url, obj);
  }

  updateReclamationStatus(id: string, status: string) {
    return this.httpClient.put<{ msg: string, isUpdated: boolean }>(
      this.url + '/' + id, 
      { status }
    );
  }

  deleteReclamation(id: string) {
    return this.httpClient.delete<{ msg: string, isDeleted: boolean }>(this.url + '/' + id);
  }
}
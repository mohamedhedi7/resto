import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ChefService {
  url: any = "http://localhost:3000/chefs";
  constructor(private httpClient: HttpClient) { }
  getAllChefs() {
    return this.httpClient.get<{ chefs: any }>(this.url)
  }
  getChefById(id: any) {
    return this.httpClient.get<{ foundChef: any, msg: string }>(this.url + '/' + id)
  }
  addChef(obj: any) {
    return this.httpClient.post<{ msg: string }>(this.url, obj)
  }
  deleteChefById(id: any) {
    return this.httpClient.delete<{ msg: string, isDeleted: boolean }>(this.url + '/' + id)
  }
  editChef(obj: any) {
    return this.httpClient.put<{ msg: string, isUpdated: boolean }>(this.url, obj)
  }
}

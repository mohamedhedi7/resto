import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  url: any = "http://localhost:3000/menus";
  constructor(private httpClient: HttpClient) { }
  getAllMenu() {
    return this.httpClient.get<{ menus: any }>(this.url)
  }
  getMenuById(id: any) {
    return this.httpClient.get<{ foundMenu: any, msg: string }>(this.url + '/' + id)
  }
  addMenu(obj: any) {
    return this.httpClient.post<{ msg: string }>(this.url, obj)
  }
  deleteMenuById(id: any) {
    return this.httpClient.delete<{ msg: string, isDeleted: boolean }>(this.url + '/' + id)
  }
  editMenu(obj: any) {
    return this.httpClient.put<{ msg: string, isUpdated: boolean }>(this.url, obj)
  }
}

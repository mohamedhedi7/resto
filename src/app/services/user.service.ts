import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  userUrl: string = "http://localhost:3000/users"
  constructor(private httpClient: HttpClient) { }

  login(user: any) {
    return this.httpClient.post<{msg: string, user: any}>(this.userUrl + "/login", user)
  }

  signUp(user: any) {
    return this.httpClient.post<{msg: string}>(this.userUrl + "/signup", user)
  }

  editProfile(user: any) {
    return this.httpClient.put(this.userUrl, user)
  }

  getUserById(id: any) {
    return this.httpClient.get<{foundUser: any, msg: string}>(this.userUrl + "/" + id)
  }

}

import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm!: any;
  errorMessage!: string;
  constructor(private router: Router, private userService: UserService, private formBuilder: FormBuilder) { }
  ngOnInit() {
    this.loginForm = this.formBuilder.group({
      email: ['', Validators.required, Validators.email],
      pwd: ['', Validators.required]
    });
  }

  login() {
    console.log(this.loginForm.value);
    this.userService.login(this.loginForm.value).subscribe(
      (data) => {
        console.log("user : ", data);
        if(data.msg != "1"){
          this.errorMessage = "Please verify your email and password"
        } else {
          sessionStorage.setItem("token", data.user);
          const decoded: any = jwtDecode(data.user) 
          console.log("decoded token : ", decoded);
          decoded.user.role === 'admin' ? this.router.navigate(["/admin"]) : this.router.navigate(["/"])
        }
      }
    )
  }

}
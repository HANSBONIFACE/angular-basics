import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { json } from 'express';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  email:string=""
  password:string=""
  user:any={}

  login(){
    this.user=JSON.parse(sessionStorage.getItem('userData+')||"")
    if(this.email===this.email){
      if(this.password === this.user.password){
      alert('Login Successfull...')
      }
      else{
        alert('Password Mismatch...')
      }
  }
else{
  alert('Login Failed...')
}
  }
}

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { log } from 'console';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
    user:any={
    username:"",
    email:"",
    password:"",
    }

    register(){

      if(this.user.username && this.user.email && this.user.password){
        sessionStorage.setItem('userData',JSON.stringify(this.user))
        alert("Register Successfull...")
      }
      else{
        alert("Please Fill The Form")
      }
    }

}

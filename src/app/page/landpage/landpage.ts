import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landpage',
  imports: [],
  templateUrl: './landpage.html',
  styleUrl: './landpage.css',
})
export class Landpage {
  isStatus:boolean=true
  todos:any=[
    {
      "id": 1,
      "todo": "Do something nice for someone you care about",
      "completed": false,
      "userId": 152
    },
    {
      "id": 2,
      "todo": "Memorize a poem",
      "completed": true,
      "userId": 13
    },
    {
      "id": 3,
      "todo": "Watch a classic movie",
      "completed": true,
      "userId": 68
    },
    {
      "id": 4,
      "todo": "Watch a documentary",
      "completed": false,
      "userId": 84
    },
    {
      "id": 5,
      "todo": "Invest in cryptocurrency",
      "completed": false,
      "userId": 163
    },
    {
      "id": 6,
      "todo": "Contribute code or a monetary donation to an open-source software project",
      "completed": false,
      "userId": 69
    }
  ]
  //Dependency injection - constructor(access specifier var:classname)
  constructor(private route:Router){}
  databinding:string="Angular Basics"
  version:number=20
  imgUrl:string='https://www.bing.com/th/id/OGC.8e58373d767a3d87541b2e34b57c9b2b?o=7&pid=1.7&rm=3&rurl=https%3a%2f%2fangular.dev%2fassets%2fimages%2fpress-kit%2fangular_icon_gradient.gif&ehk=EImr40L3yuAF8HUZpAWe33hZFl8tWTGmXtsKTCt0fUM%3d'

  btnClick(){
     this.route.navigateByUrl('/login')
  }

  getDetails(event:any){
    console.log(event.target.value);
    
  }

  getName(name:any){
    console.log(name.value);
    
  }

}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {

  baseUrl:string='https://dummyjson.com/todos'

  constructor(private http:HttpClient){}

  getTodoAPI(){
    return this.http.get(this.baseUrl)
  }
  
}

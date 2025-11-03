import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthserverService {

  constructor() { 
   
  }
  login(email:string,password:string){
      if( email ==='' && password=='this'){
        return email;
      }
      else{
        return password;
      }
  }
}

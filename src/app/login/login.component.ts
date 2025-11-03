import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthserverService } from '../authserver.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit
{
  loginform:FormGroup;
  constructor(private auth:AuthserverService, private router:Router){}
  ngOnInit(): void 
  {
    this.loginform=new FormGroup
    ({
      email:new FormControl(null,[Validators.required,Validators.email]),
       password:new FormControl(null,Validators.required)
    })
    
  }
  login() {
    // Accessing the form values correctly
    if (this.loginform.valid) {
      const email = this.loginform.controls['email'].value;
      const password = this.loginform.controls['password'].value;
      
      // You can now use email and password for authentication
      console.log('Email:', email);
      console.log('Password:', password);

     // this.auth.login(email, password).subscribe(
     //   (response) => {

          // If login is successful, navigate to a different page
       //   console.log('Login successful', response);
          this.router.navigate(['/home']); // Adjust the route as needed
        //},
        (error) => {
          // Handle error during login
          console.error('Login failed', error);
        }
      //);
    

     
    } else {
      console.log('Form is invalid');
    }
  }
}



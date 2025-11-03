import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';


@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent implements OnInit {

  reactiveform: FormGroup;
  ngOnInit(): void {
    this.reactiveform = new FormGroup({
       firstname: new FormControl(null,Validators.required),
       lastname: new FormControl(null,Validators.required),
      email: new FormControl(null, [Validators.required, Validators.email]),
       password:new FormControl(null,Validators.required),
       checkpassword:new FormControl(null,Validators.required)
     
    
    });
  }
  submitform() {
    console.log(this.reactiveform);
  }

}



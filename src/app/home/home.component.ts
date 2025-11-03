import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
 getlocatation(){
  if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition((position)=>{
      console.log(position);
    }
  )
  }

 }
}

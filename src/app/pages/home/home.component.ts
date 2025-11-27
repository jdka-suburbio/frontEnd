import { Component, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { MenuComponent } from '../../commons/menu/menu.component';

@Component({
  selector: 'app-home',
  imports: [MenuComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  private http = inject(HttpClient);
  private baseUrl = 'https://designed-rank-unscowling.ngrok-free.dev';
  private headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'ngrok-skip-browser-warning': 'true' // Or any other value
    });  
  items:any = [];

  constructor()
  {
    this.getCarrers()
  }

  getCarrers(){
    this.http.get(this.baseUrl + "/career", { headers: this.headers }).subscribe(data=>{
        this.items = data;
    });
  }

  remove(id:any)
  {
    this.http.delete(this.baseUrl + "/career/"+id, { headers: this.headers }).subscribe(data=>{
        console.log(data)
    });
    this.getCarrers()
  }
}

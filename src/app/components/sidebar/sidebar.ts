import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from "@angular/material/icon";
import { Router } from '@angular/router';
 
@Component({
  selector: 'app-sidebar',
  imports: [MatIconModule, MatButtonModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar { 

  constructor (private router: Router) {}

  onClick(path: string) {
    this.router.navigate([path]);
  }

}

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; 
import { SidebarModule } from './components/sidebar/sidebar-module';
import { HomeModule } from './features/home/home-module';
import { MatIcon } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button'; 


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule,
    SidebarModule ,
    HomeModule,
    MatIcon,
    MatButtonModule,
    NgModule 
  ]
})
export class AppModule { }

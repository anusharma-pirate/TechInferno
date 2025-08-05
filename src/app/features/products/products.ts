import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { ProductCard } from "../../components/product-card/product-card";

@Component({
  selector: 'app-products',
  imports: [FormsModule, CommonModule, ProductCard],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {


  editingProduct: any = null;
  showForm = false;
  products = [
    {
      name: 'Classic T-Shirt',
      price: 20,
      description: 'A comfortable cotton t-shirt for everyday wear.',
      image: 'assets/image.png'
    },
    {
      name: 'Wireless Earbuds',
      price: 59,
      description: 'High quality sound with long-lasting battery life.',
      image: 'assets/image.png'
    }
  ];

}

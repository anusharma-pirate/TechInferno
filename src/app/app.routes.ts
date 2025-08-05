import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Products } from './features/products/products';
import { Billing } from './features/billing/billing';
import { Inventory } from './features/inventory/inventory';
import { ProductCard } from './components/product-card/product-card';

export
    const routes: Routes = [
        { path: '', redirectTo: 'home', pathMatch: 'full' },
        { path: 'home', component: Home },
        { path: 'products', component: ProductCard },
        { path: 'orders', component: Billing },
        { path: 'inventory', component: Inventory },
        
    ];

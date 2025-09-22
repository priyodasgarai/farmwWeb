import { Routes } from '@angular/router';
import { WebLayout } from './pages/web/web-layout/web-layout';
import { Home } from './pages/web/home/home';
import { Cart } from './pages/web/cart/cart';
import { Order } from './pages/web/order/order';



export const routes: Routes = [    
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
     {
        path: '',
        component: WebLayout,
       
        children: [
            {
                path: 'home',
                component: Home,
            },
            {
                path: 'cart',
                component: Cart,
            }, 
            {
                path: 'order',
                component: Order,
                //canMatch :[webGuard]
            }
        ]
    }
];

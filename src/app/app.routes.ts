import { Routes } from '@angular/router';
import { InicioComponent } from './paginas/inicio/inicio.component';

import { OfertasComponent } from './paginas/ofertas/ofertas.component';
import { ContactoComponent } from './paginas/contacto/contacto.component';
import { ProductosComponent } from './paginas/productos/productos.component';
import { CarritoComponent } from './compartidos/carrito/carrito.component';
import { CompraComponent } from './paginas/compra/compra.component';
import { FavoritosComponent } from './compartidos/favoritos/favoritos.component';
import { RegistroComponent } from './auth/registro/registro.component';
import { IniciarSesionComponent } from './auth/iniciar-sesion/iniciar-sesion.component';

export const routes: Routes = [
    { path: 'inicio', component: InicioComponent},
    { path: 'productos', component: ProductosComponent},
    { path: 'ofertas', component: OfertasComponent},
    { path: 'contacto', component: ContactoComponent},
    {path:'carrito', component: CarritoComponent},
    {path:'compra', component: CompraComponent},
    {path: 'favoritos', component: FavoritosComponent},
    {path: 'registro', component: RegistroComponent},
    {path: 'iniciar-sesion', component: IniciarSesionComponent},

    {path: '', redirectTo: 'inicio', pathMatch: 'full'},
    {path: '**', redirectTo: 'inicio'}
];

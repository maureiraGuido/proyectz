import { Component, OnInit } from '@angular/core';
import { Producto } from '../../modelos/producto.model';
import { CommonModule } from '@angular/common';
import { FavoritoService } from '../../servicios/favorito.service';
import { CarritoService } from '../../servicios/carrito.service';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-favoritos',
  templateUrl: './favoritos.component.html',
  standalone: true,
  imports: [CommonModule,RouterModule,FormsModule],
})
export class FavoritosComponent implements OnInit {
productosFavoritos: Producto[] = [];
constructor(
  private favoritosService: FavoritoService,  
  private carritoService: CarritoService      
) {}


ngOnInit(): void {
  this.favoritosService.favoritos$.subscribe((productos) => {
    this.productosFavoritos = productos;
  })
}
eliminarFavorito(productoId: number) {
  
  this.favoritosService.eliminarDeFavoritos(productoId);
}
agregarAlCarrito(producto: Producto) {
  this.carritoService.agregarAlCarrito(producto);
}
}
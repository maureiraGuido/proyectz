import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Producto } from '../modelos/producto.model';

@Injectable({
  providedIn: 'root'
})
export class FavoritoService {
private favoritosSubject = new BehaviorSubject<Producto[]>([]);
favoritos$ = this.favoritosSubject.asObservable();

agregarAFavoritos(producto: Producto) {
  const favoritos = this.favoritosSubject.getValue();
  const existe = favoritos.find(p => p.id === producto.id);
  if (!existe) {
    this.favoritosSubject.next([...favoritos, producto]);
  }
}

eliminarDeFavoritos(productoId: number) {
  const actualizados = this.favoritosSubject.getValue().filter(p => p.id !== productoId);
  this.favoritosSubject.next(actualizados);
}

vaciarFavoritos() {
  this.favoritosSubject.next([]);
}
}
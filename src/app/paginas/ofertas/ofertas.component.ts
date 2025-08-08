import { Component } from '@angular/core';
import {Producto} from '../../modelos/producto.model';
import {CommonModule} from '@angular/common';
import {RouterModule} from '@angular/router';
import { CarritoService } from '../../servicios/carrito.service';
import { FavoritoService } from '../../servicios/favorito.service';


@Component({
  selector: 'app-ofertas',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './ofertas.component.html',
  styleUrl: './ofertas.component.css'
})
export class OfertasComponent {
  Productos: Producto[] = [
    {
      id: 1,
      nombre: 'Genshin Impact',
      descripcion: 'Bienvenidos a Teyvat, un continente de mil maravillas donde incontables criaturas prosperan en armonía.',
      precio: 0.00,
      imagen: '/gi.jpeg',
      disponibilidad: true
    },
    {
      id: 2,
      nombre: 'Counter striker',
      descripcion: 'es un videojuego de acción-aventura de mundo abierto que sigue las historias de tres personajes principales.',
      precio: 0.00,
      imagen: '/sc.jpg',
      disponibilidad: true
    },
    {
      id: 3,
      nombre: 'DOTA 2',
      descripcion: 'Spider-Man 2 es un videojuego de acción y aventura de mundo abierto, publicado por Sony Interactive Entertainment. ',
      precio: 0.00,
      imagen: '/dota.jpg',
      disponibilidad: true
    },
    {
      id: 4,
      nombre: 'Honkai Star Rail',
      descripcion: 'es un juego RPG y estrategia ya que incluye el combate por turnos, es decir, donde tu haces por movimiento .',
      precio: 0.00,
      imagen: '/hon.png',
      disponibilidad: true
    },
    {
      id: 5,
      nombre: 'PUBG: Battlegrounds',
      descripcion: 'God of War Ragnarök es un videojuego de acción, aventuras desarrollado por Santa Monica Studio',
      precio: 0.00,
      imagen: '/pu.png',
      disponibilidad: true
    },
    {
      id: 6,
      nombre: 'Rocket League',
      descripcion: 'Red Dead Redemption 2 es la épica historia... ',
      precio: 0.00,
      imagen: '/rl.png',
      disponibilidad: true
    },
    {
      id: 7,
      nombre: 'zenless zone zero',
      descripcion: 'Crea tu estilo y juega con tus personajes favoritos en el mundo de Peppa.',
      precio: 0.00,
      imagen: '/zzz.jpg',
      disponibilidad: true
    },
    {
      id: 8,
      nombre: 'Fall Guys',
      descripcion: 'Es un RPG de aventura y acción de mundo abierto ambientado en el futuro sombrio.',
      precio: 0.00,
      imagen: '/fg.jpg',
      disponibilidad: true
    },
    {
      id: 9,
      nombre: 'Marvel Rivals',
      descripcion: 'leva a un nuevo nivel el legendario estilo de juego de la serie Budokai Tenkaichi.',
      precio: 0.00,
      imagen: '/mr.png',
      disponibilidad: true
    },
    {
      id: 10,
      nombre: 'Apex Legends™',
      descripcion: 'es el galardonado juego gratuito de acción en primera persona de Respawn Entertainment.',
      precio: 0.00,
      imagen: '/apex.png',
      disponibilidad: true
    },
    {
      id: 10,
      nombre: 'The Sims 4',
      descripcion: 'Set in the chaotic Bakumatsu period (between 1853 and 1867), Sakamoto...',
      precio: 0.00,
      imagen: '/s.jpeg',
      disponibilidad: true
    },
    {
      id: 10,
      nombre: 'Valorant',
      descripcion: 'es el galardonado juego gratuito de acción en primera persona de Respawn Entertainment.',
      precio: 0.00,
      imagen: '/v.png',
      disponibilidad: true
    },
  ]
    //constructor donde inyectamos el servivio del carrito
    constructor(private carritoService: CarritoService, private favoritoService: FavoritoService){}
  
    //metodo para agregar un producto al carrito
      agregar(producto: Producto){
  
        //llama
        this.carritoService.agregarAlCarrito(producto);
  
        alert('Producto agregado al carrito')
      }
      agregarAFav(producto: Producto) {
  this.favoritoService.agregarAFavoritos(producto);
  alert('Producto agregado a favoritos');
  }
  }

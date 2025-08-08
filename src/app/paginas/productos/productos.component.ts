import { Component } from '@angular/core';
import {Producto} from '../../modelos/producto.model';
import {CommonModule} from '@angular/common';
import {RouterModule} from '@angular/router';
import { CarritoService } from '../../servicios/carrito.service';
import { FavoritoService } from '../../servicios/favorito.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css'
})

export class ProductosComponent {

  //variable que almacena el texto que el usuario escribe para filtrar producto
  textoFiltroActual:string = '';

  Productos: Producto[] = [
    {
      id: 1,
      nombre: 'Assassin’s Creed Shadows',
      descripcion: 'Bienvenidos a Teyvat, un continente de mil maravillas donde incontables criaturas prosperan en armonía.',
      precio: 1629.95,
      imagen: '/ac.jpg',
      disponibilidad: true
    },
    {
      id: 2,
      nombre: 'GTA V',
      descripcion: 'es un videojuego de acción-aventura de mundo abierto que sigue las historias de tres personajes principales.',
      precio: 34938,
      imagen: '/gta.png',
      disponibilidad: true
    },
    {
      id: 3,
      nombre: 'Spider-Man 2',
      descripcion: 'Spider-Man 2 es un videojuego de acción y aventura de mundo abierto, publicado por Sony Interactive Entertainment. ',
      precio: 58.238,
      imagen: '/spider.png',
      disponibilidad: true
    },
    {
      id: 4,
      nombre: 'Avowed',
      descripcion: 'es un juego RPG y estrategia ya que incluye el combate por turnos, es decir, donde tu haces por movimiento .',
      precio: 52907,
      imagen: '/a.jpg',
      disponibilidad: true
    },
    {
      id: 5,
      nombre: 'God of War',
      descripcion: 'God of War Ragnarök es un videojuego de acción, aventuras desarrollado por Santa Monica Studio',
      precio: 58238,
      imagen: '/gw.png',
      disponibilidad: true
    },
    {
      id: 6,
      nombre: 'Red Dead Redemption 2',
      descripcion: 'Red Dead Redemption 2 es la épica historia... ',
      precio: 69888,
      imagen: '/rd.jpg',
      disponibilidad: true
    },
    {
      id: 7,
      nombre: 'Peppa Pig My Friends',
      descripcion: 'Crea tu estilo y juega con tus personajes favoritos en el mundo de Peppa.',
      precio: 46588,
      imagen: '/peppa.png',
      disponibilidad: true
    },
    {
      id: 8,
      nombre: 'Cyberpunk 2077',
      descripcion: 'Es un RPG de aventura y acción de mundo abierto ambientado en el futuro sombrio.',
      precio: 52413,
      imagen: '/cy.jpg',
      disponibilidad: true
    },
    {
      id: 9,
      nombre: 'Dragon Ball Sparking Zero',
      descripcion: 'leva a un nuevo nivel el legendario estilo de juego de la serie Budokai Tenkaichi.',
      precio: 65228,
      imagen: '/dbz.png',
      disponibilidad: true
    },
    {
      id: 10,
      nombre: 'Five Nights at Freddys 4',
      descripcion: 'In this last chapter of the Five Nights at Freddys original story... ',
      precio: 10075,
      imagen: '/fnaf.jpg',
      disponibilidad: true
    },
    {
      id: 10,
      nombre: 'Ryuu ga gotoku: Ishin!',
      descripcion: 'Set in the chaotic Bakumatsu period (between 1853 and 1867), Sakamoto...',
      precio: 69888,
      imagen: '/ya.jpg',
      disponibilidad: true
    },
    {
      id: 10,
      nombre: 'EA SPORTS FC™ 25',
      descripcion: 'es el galardonado juego gratuito de acción en primera persona de Respawn Entertainment.',
      precio: 87009 ,
      imagen: '/EA.png',
      disponibilidad: true
    },
  ];

  //Arreglo que contiene los productos que se muestran tras aplicar el filtro//iniciarmente contiene todos
  ProductoFiltrados: Producto[] = [...this.Productos];

  //constructor donde inyectamos el servivio del carrito
  constructor(private carritoService: CarritoService, private favoritoService: FavoritoService){}

  //metodo para agregar un producto al carrito
    agregar(producto: Producto){

      //llama
      this.carritoService.agregarAlCarrito(producto);

      alert('Producto agregado al carrito')
    }

    //
    buscar(){
      const filtro = this.textoFiltroActual.toLowerCase().trim();

      if(!filtro){
        //si el filtro esta vacio, muestre todos los productos
        this.ProductoFiltrados = [...this.Productos];
      }else{
        //Si hay texto, filtra los producto cuyo nombre o descripcion contiene ese texto
        this.ProductoFiltrados = this.Productos.filter(p =>
          p.nombre.toLowerCase().includes(filtro) ||
          p.descripcion.toLowerCase().includes(filtro)
        );
      }
    }

    agregarAFav(producto: Producto) {
this.favoritoService.agregarAFavoritos(producto);
alert('Producto agregado a favoritos');
}


//Metodo para limpiar el filtro y mostrar nuevamente todos los productos
limpiarFiltro() {
  this.textoFiltroActual = ''; //Limpia el texto del filtro
  this.buscar(); //Actualiza la lista para mostrar todos los productos
}

}



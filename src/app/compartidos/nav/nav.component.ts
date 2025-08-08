import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CarritoService } from '../../servicios/carrito.service';
import { Producto } from '../../modelos/producto.model';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css'
})
export class NavComponent implements OnInit{
  //variable que almacena la cantidad total de productos en el carrito
  cantidadProductos: number =   0;

  //indica si el modo oscuro esta activado o no
  modoOscuroActivado = false;

  constructor(private carritoService: CarritoService){}

  //metodo que que se ejecute al automaticamente cuando se inicializa el componente
  ngOnInit(): void {
    //-nos suscribimos al obser
    this.carritoService.carrito$.subscribe({
      next: (productos) =>{
        this.cantidadProductos= productos.reduce((total, item) => total + item.cantidad, 0);
      },
      //si ocu
      error:( err) =>{
        //Se muestra un mensaje de error en la consola para depurar
        console.error('Error al obtener el carrito', err);

        // Se asigna 0 como valor por defecto a cantidad Productos en caso de error 
        this.cantidadProductos = 0;
      }
    });

    //Al iniciar,
    if(typeof window !== 'undefined' && window.localStorage) {
      this.modoOscuroActivado=localStorage.getItem('modoOscuro') === 'true';
    }

    //
    this.aplicarModoOscuro();
  }

  //
  alternarModoOscuro(){
    //
    this.modoOscuroActivado = !this.modoOscuroActivado;

    //
    if( typeof window !== 'undefined' && window.localStorage){
      localStorage.setItem('modoOscuro', String(this.modoOscuroActivado))
    }

    //
    this.aplicarModoOscuro();
  }

  private aplicarModoOscuro(){
    //
    if (typeof document !== 'undefined'){
      if (this.modoOscuroActivado){
        //
        //
        document.body.classList.add('dark-mode');
      }else {
        //si el modo oscuro no esta activado, quitamos la clase 'dark-mode' del body
        //Asi vuelve al modo
        document.body.classList.remove('dark-mode')
      }
    }
  }

  onCarritoClick(){
    console.log('carrito clicked');
  }

}

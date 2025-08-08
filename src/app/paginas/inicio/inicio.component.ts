import { Component } from '@angular/core';
// IMPORTA CommonModule para que Angular reconozca directivas como *ngFor y *ngIf
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inicio',
  standalone: true,
  // AÑADE CommonModule aquí
  imports: [CommonModule],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent {

   // Lista de juegos que se retirarán pronto
gamesToBeRemoved = [
  {
title: 'Dragon ball Xenoverse 2',
    url: 'https://assets.nintendo.com/image/upload/ar_16:9,c_lpad,w_930/b_white/f_auto/q_auto/ncom/software/switch/70010000001144/b1a1b3f23de2aa67b2498d06d45b6c2fca75b6d3015c9a1d0804a5c69a2f7c74',
    tags: ['GAME PASS', '🎮']
  },
  {
    title: 'NieR:Automata The End of YoRHa Edition',
    url: 'https://assets.nintendo.com/image/upload/ar_16:9,c_lpad,w_930/b_white/f_auto/q_auto/ncom/software/switch/70010000045182/74fb568c43f9c43895db89d4ebb2b510894de7141b066b953aebda427a46af87',
    tags: ['GAME PASS']
  },
  {
    title: 'Mario Kart™ World',
    url: 'https://assets.nintendo.com/image/upload/ar_16:9,b_auto:border,c_lpad/b_white/f_auto/q_auto/dpr_1.5/c_scale,w_900/ncom/software/switch-2/70010000095431/b664445df3f7a3765a760822d725ea1853bc6f43d2aa96ccee81d6f45cb281ef',
    tags: ['🎮']
  },
  {
    title: 'Saint Seiya: Soldiers Soul',
    url: 'https://static.wixstatic.com/media/a27d24_1eeb555b40bc45548ddb7d1c36af48f8~mv2.jpg',
    tags: ['GAME PASS']
  },
  {
    title: 'NieR:Automata The End of YoRHa Edition',
    url: 'https://assets.nintendo.com/image/upload/ar_16:9,c_lpad,w_930/b_white/f_auto/q_auto/ncom/software/switch/70010000045182/74fb568c43f9c43895db89d4ebb2b510894de7141b066b953aebda427a46af87',
    tags: ['GAME PASS']
  },
];


  // Lista de imágenes para la galería
  images = [
    { title: 'Spider-Man 2', url: '/spider.png' },
    { title: 'Red Dead Redemption 2', url: '/rd.jpg' },
    { title: 'Genshin Impact', url: '/gi.jpeg' },
    { title: 'proyect zomboid', url: '/zom.jpeg' },
    { title: 'Call Of Duty Black ops 6', url: '/call.jpg' },
    { title: 'Forza Horizon 5', url: '/forz.jpg' },
    { title: 'DOOM: The Dark Ages', url: '/doom.jpeg' },
    { title: 'Fortnite', url: '/fort.jpg' },
    { title: 'Minecraft', url: '/mine.jpg' },
    { title: 'Dragon Ball Sparking Zero', url: '/dbz.png' },
    { title: 'Black Myth: Wukong', url: '/black.jpg' },
  ];

  // Imagen seleccionada para el modal
  selectedImage: any = null;

  // Abre el modal
  openImage(image: any) {
    this.selectedImage = image;
  }

  // Cierra el modal
  closeImage(event: any) {
    this.selectedImage = null;
  }
}

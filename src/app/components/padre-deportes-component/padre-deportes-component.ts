import { Component } from '@angular/core';

@Component({
  selector: 'app-padre-deportes-component',
  standalone: false,
  templateUrl: './padre-deportes-component.html',
  styleUrl: './padre-deportes-component.css',
})
export class PadreDeportesComponent {
  public deportes: Array<string>;
  public mensaje: string;

  constructor() {
    this.mensaje = '';
    this.deportes = ['Futbol', 'Basket', 'Beisbol', 'Natación', 'Dados'];
  }

  seleccionarFavoritoPadre(event: any): void {
    this.mensaje = 'Deporte favorito: ' + event;
  }
}

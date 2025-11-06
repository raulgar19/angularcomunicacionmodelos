import { Component } from '@angular/core';
import { Coche } from '../../models/coche';

@Component({
  selector: 'app-padre-coches-component',
  standalone: false,
  templateUrl: './padre-coches-component.html',
  styleUrl: './padre-coches-component.css',
})
export class PadreCochesComponent {
  public coches: Array<Coche>;

  constructor() {
    this.coches = [
      new Coche('Nissan', 'Skyline', 300, 50, false),
      new Coche('Ford', 'Mustang', 250, 30, false),
      new Coche('Nissan', 'GTR', 260, 20, false),
    ];
  }
}

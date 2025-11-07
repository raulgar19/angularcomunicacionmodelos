import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { App } from './app';
import { ListaProductos } from './components/lista-productos/lista-productos';
import { MenuComponent } from './components/menu-component/menu-component';
import { HomeComponent } from './components/home-component/home-component';
import { routing, appRoutingProvider } from './app.routing';
import { HijoCocheComponent } from './components/hijo-coche-component/hijo-coche-component';
import { PadreCochesComponent } from './components/padre-coches-component/padre-coches-component';
import { PadreDeportesComponent } from './components/padre-deportes-component/padre-deportes-component';
import { HijoDeporteComponent } from './components/hijo-deporte-component/hijo-deporte-component';
import { ComicComponent } from './components/comic-component/comic-component';
import { LibreriaComponent } from './components/libreria-component/libreria-component';
import { FormsModule } from '@angular/forms';
import { ServiceComics } from './services/serviceComic';

@NgModule({
  declarations: [
    App,
    ListaProductos,
    MenuComponent,
    HomeComponent,
    HijoCocheComponent,
    PadreCochesComponent,
    PadreDeportesComponent,
    HijoDeporteComponent,
    ComicComponent,
    LibreriaComponent,
  ],
  imports: [BrowserModule, routing, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), appRoutingProvider, ServiceComics],
  bootstrap: [App],
})
export class AppModule {}

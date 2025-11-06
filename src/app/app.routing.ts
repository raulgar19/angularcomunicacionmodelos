import { Router, RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home-component/home-component';
import { ListaProductos } from './components/lista-productos/lista-productos';
import { ModuleWithProviders } from '@angular/core';
import { PadreCochesComponent } from './components/padre-coches-component/padre-coches-component';
import { PadreDeportesComponent } from './components/padre-deportes-component/padre-deportes-component';
import { LibreriaComponent } from './components/libreria-component/libreria-component';

const appRoutes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'listaProductos', component: ListaProductos },
  { path: 'cochePadre', component: PadreCochesComponent },
  { path: 'deportePadre', component: PadreDeportesComponent },
  { path: 'libreria', component: LibreriaComponent },
];

export const appRoutingProvider: any[] = [];

export const routing: ModuleWithProviders<any> = RouterModule.forRoot(appRoutes);

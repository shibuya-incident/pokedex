import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        title: 'Pokedex',
        loadComponent: () => import('./features/home/home-page/home-page').then(m => m.HomePage)
    },
    {
      path: 'pokemon',
      loadChildren: () => 
        import('./features/pokemon/pokemon.routes').then(m => m.routes)
    }
];

import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/pokedex/layouts/pokedex-layout/pokedex-layout')
        .then(m => m.PokedexLayout),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/home/home-page/home-page')
            .then(m => m.HomePage),
      },
      {
        path: 'pokemon',
        loadComponent: () =>
          import(
            './features/pokemon/pages/pokemon-list-page/pokemon-list'
          ).then(m => m.PokemonListPage),
      },
      {
        path: 'pokemon/:id',
        loadComponent: () =>
          import(
            './features/pokemon/pages/pokemon-detail-page/pokemon-detail'
          ).then(m => m.PokemonDetailPage),
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
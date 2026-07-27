import { Routes } from '@angular/router';

export const POKEDEX_ROUTES: Routes = [
  {
    path: 'pokemon',
    loadComponent: () =>
      import('./layouts/pokedex-layout/pokedex-layout')
        .then(m => m.PokedexLayout),
    children: [
      {
        path: '',
        title: 'Pokédex',
        loadComponent: () =>
          import('../pokemon/pages/pokemon-list-page/pokemon-list')
            .then(m => m.PokemonListPage),
      },
      {
        path: ':id',
        title: 'Pokémon details',
        loadComponent: () =>
          import('../pokemon/pages/pokemon-detail-page/pokemon-detail')
            .then(m => m.PokemonDetailPage),
      },
    ],
  },
];
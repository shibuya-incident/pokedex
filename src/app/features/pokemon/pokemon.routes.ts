import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        title: 'Pokemons',
        loadComponent: () => import('./pokemon-list/pokemon-list-page').then(m => m.PokemonListPage)
    },
    {
        path: ':id',
        title: 'Pokemons',
        loadComponent: () => import('./pokemon-detail/pokemon-detail-page').then(m => m.PokemonDetailPage)
    }
];

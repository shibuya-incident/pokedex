import {Routes} from '@angular/router';

export const PokemonRoutes: Routes = [
    {
        path: '',
        title: 'Pokemon List',
        loadComponent: () => import('./pokemon-list/pokemon-list-page').then((m) => m.PokemonListPage)
    },
    {
        path: ':id',
        title: 'Pokemon Detail',
        loadComponent: () => import('./pokemon-detail/pokemon-detail-page').then((m) => m.PokemonDetailPage)
    },
    {
        path: ':id/area',
        title: 'Pokemon Area',
        loadComponent: () => import('./pokemon-area/pokemon-area-page').then((m) => m.PokemonAreaPage)
    },
    {
        path: ':id/forms',
        title: 'Pokemon Forms',
        loadComponent: () => import('./pokemon-forms/pokemon-forms-page').then((m) => m.PokemonFormsPage)
    }
];

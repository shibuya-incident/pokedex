import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  distinctUntilChanged,
  filter,
  finalize,
  map,
  switchMap,
} from 'rxjs';


import { PokemonDetail } from '../../models/pokemon-detail';
import { PokeApiService } from '../../services/poke-api.service';

@Component({
  selector: 'app-pokemon-detail-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './pokemon-detail.html',
  styleUrl: './pokemon-detail.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PokemonDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly pokeApi = inject(PokeApiService);
  private readonly destroyRef = inject(DestroyRef);

  readonly pokemon = signal<PokemonDetail | null>(null);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);

  constructor() {
    this.route.paramMap
      .pipe(
        map(params => params.get('id')),
        filter((id): id is string => Boolean(id)),
        distinctUntilChanged(),
        switchMap(id => {
          this.loading.set(true);
          this.error.set(null);
          this.pokemon.set(null);

          return this.pokeApi
            .getPokemon(id)
            .pipe(finalize(() => this.loading.set(false)));
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: pokemon => this.pokemon.set(pokemon),
        error: () => {
          this.error.set('Pokémon entry not found.');
        },
      });
  }

  getArtwork(pokemon: PokemonDetail): string | null {
    return (
      pokemon.sprites.other?.['official-artwork']?.front_default ??
      pokemon.sprites.front_default
    );
  }
}
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { PaginatedResponse } from '../../shared/models/api/paginated-response';
import { PokemonDetail } from '../models/pokemon-detail';
import { PokemonListItem } from '../models/pokemon-list-item';
import { NamedApiResource } from '../../shared/models/api/named-api-resource';


@Injectable({
  providedIn: 'root',
})
export class PokeApiService {
  private readonly http = inject(HttpClient);

  private readonly baseUrl = 'https://pokeapi.co/api/v2';

  getPokemonPage(
    limit = 20,
    offset = 0,
  ): Observable<PaginatedResponse<PokemonListItem>> {
    const params = new HttpParams()
      .set('limit', limit)
      .set('offset', offset);

    return this.http
      .get<PaginatedResponse<NamedApiResource>>(
        `${this.baseUrl}/pokemon`,
        { params },
      )
      .pipe(
        map(response => ({
          ...response,
          results: response.results.map(resource =>
            this.mapListItem(resource),
          ),
        })),
      );
  }

  getPokemon(idOrName: number | string): Observable<PokemonDetail> {
    return this.http.get<PokemonDetail>(
      `${this.baseUrl}/pokemon/${idOrName}`,
    );
  }

private mapListItem(resource: NamedApiResource): PokemonListItem {
  const id = this.extractId(resource.url);

  const spriteBaseUrl =
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';

  return {
    id,
    name: resource.name,
    spriteUrl: `${spriteBaseUrl}/${id}.png`,
    artworkUrl:
      `${spriteBaseUrl}/other/official-artwork/${id}.png`,
  };
}

  private extractId(url: string): number {
    const segments = url.split('/').filter(Boolean);
    const rawId = segments.at(-1);

    if (!rawId) {
      throw new Error(`Unable to extract Pokémon ID from URL: ${url}`);
    }

    const id = Number(rawId);

    if (!Number.isInteger(id)) {
      throw new Error(`Invalid Pokémon ID received from URL: ${url}`);
    }

    return id;
  }
}
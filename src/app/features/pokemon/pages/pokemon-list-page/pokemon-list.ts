import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { finalize } from 'rxjs';


import { PokemonDetail } from '../../models/pokemon-detail';
import { PokemonListItem } from '../../models/pokemon-list-item';
import { PokeApiService } from '../../services/poke-api.service';

type PokemonOrder = 'id-asc' | 'id-desc' | 'name-asc' | 'name-desc';

@Component({
  selector: 'app-pokemon-list-page',
  standalone: true,
  templateUrl: './pokemon-list.html',
  styleUrl: './pokemon-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PokemonListPage implements OnInit {
  private readonly pokeApi = inject(PokeApiService);

  private readonly pageSize = 10;

  readonly pokemon = signal<readonly PokemonListItem[]>([]);
  readonly selectedPokemon = signal<PokemonDetail | null>(null);

  readonly searchTerm = signal('');
  readonly order = signal<PokemonOrder>('id-asc');

  readonly page = signal(1);
  readonly total = signal(0);

  readonly listLoading = signal(false);
  readonly detailLoading = signal(false);
  readonly error = signal<string | null>(null);

  readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.total() / this.pageSize)),
  );

  readonly filteredPokemon = computed(() => {
    const search = this.searchTerm().trim().toLowerCase();
    const items = [...this.pokemon()];

    const filtered = search
      ? items.filter(item =>
          item.name.toLowerCase().includes(search) ||
          item.id.toString().includes(search),
        )
      : items;

    return filtered.sort((left, right) => {
      switch (this.order()) {
        case 'id-desc':
          return right.id - left.id;

        case 'name-asc':
          return left.name.localeCompare(right.name);

        case 'name-desc':
          return right.name.localeCompare(left.name);

        case 'id-asc':
        default:
          return left.id - right.id;
      }
    });
  });

  readonly visiblePages = computed(() => {
    const currentPage = this.page();
    const totalPages = this.totalPages();
    const maximumVisiblePages = 7;

    let start = Math.max(
      1,
      currentPage - Math.floor(maximumVisiblePages / 2),
    );

    const end = Math.min(
      totalPages,
      start + maximumVisiblePages - 1,
    );

    start = Math.max(1, end - maximumVisiblePages + 1);

    return Array.from(
      { length: end - start + 1 },
      (_, index) => start + index,
    );
  });

  readonly orderLabel = computed(() => {
    switch (this.order()) {
      case 'id-desc':
        return '# ↓';

      case 'name-asc':
        return 'A–Z';

      case 'name-desc':
        return 'Z–A';

      case 'id-asc':
      default:
        return '# ↑';
    }
  });

  ngOnInit(): void {
    this.loadPage();
  }

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }

  cycleOrder(): void {
    const nextOrder: Record<PokemonOrder, PokemonOrder> = {
      'id-asc': 'id-desc',
      'id-desc': 'name-asc',
      'name-asc': 'name-desc',
      'name-desc': 'id-asc',
    };

    this.order.update(current => nextOrder[current]);
  }

  selectPokemon(item: PokemonListItem): void {
    if (
      this.detailLoading() ||
      item.id === this.selectedPokemon()?.id
    ) {
      return;
    }

    this.loadPokemonDetail(item.id);
  }

  previousPage(): void {
    if (this.page() <= 1 || this.listLoading()) {
      return;
    }

    this.page.update(page => page - 1);
    this.loadPage();
  }

  nextPage(): void {
    if (
      this.page() >= this.totalPages() ||
      this.listLoading()
    ) {
      return;
    }

    this.page.update(page => page + 1);
    this.loadPage();
  }

  goToPage(page: number): void {
    if (
      page < 1 ||
      page > this.totalPages() ||
      page === this.page() ||
      this.listLoading()
    ) {
      return;
    }

    this.page.set(page);
    this.loadPage();
  }

  retry(): void {
    this.loadPage();
  }

  getArtwork(pokemon: PokemonDetail): string | null {
    return (
      pokemon.sprites.other?.['official-artwork']?.front_default ??
      pokemon.sprites.front_default
    );
  }

  private loadPage(): void {
    const offset = (this.page() - 1) * this.pageSize;

    this.listLoading.set(true);
    this.error.set(null);

    this.pokeApi
      .getPokemonPage(this.pageSize, offset)
      .pipe(finalize(() => this.listLoading.set(false)))
      .subscribe({
        next: response => {
          this.pokemon.set(response.results);
          this.total.set(response.count);

          const currentSelection = this.selectedPokemon();
          const selectionExistsInPage = response.results.some(
            item => item.id === currentSelection?.id,
          );

          if (!selectionExistsInPage && response.results.length > 0) {
            this.loadPokemonDetail(response.results[0].id);
          }
        },
        error: () => {
          this.error.set(
            'The Pokédex could not connect to PokéAPI.',
          );
        },
      });
  }

  private loadPokemonDetail(id: number): void {
    this.detailLoading.set(true);
    this.error.set(null);

    this.pokeApi
      .getPokemon(id)
      .pipe(finalize(() => this.detailLoading.set(false)))
      .subscribe({
        next: pokemon => {
          this.selectedPokemon.set(pokemon);
        },
        error: () => {
          this.error.set('The selected Pokémon could not be loaded.');
        },
      });
  }
}
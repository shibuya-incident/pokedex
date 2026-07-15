import {
  ChangeDetectionStrategy,
  Component,
  signal,
} from '@angular/core';

import { Router } from '@angular/router';
import { PokedexShell } from '../../pokedex/components/pokedex-shell/pokedex-shell';
import { PokedexState } from '../../pokedex/enums/pokedex-state';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [PokedexShell],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {
  readonly pokedexState = signal<PokedexState>('closed');

  constructor(private readonly router: Router) { }

  openPokedex(): void {
    if (this.pokedexState() !== 'closed') {
      return;
    }

    this.pokedexState.set('opening');
  }

  async onAnimationCompleted(state: PokedexState): Promise<void> {
    if (state !== 'opening') {
      return;
    }

    this.pokedexState.set('opened');

    await this.router.navigate(['/pokedex'], {
      state: {
        transition: 'pokedex-opening',
      },
    });
  }
}
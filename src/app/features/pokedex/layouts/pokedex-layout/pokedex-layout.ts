import {
  ChangeDetectionStrategy,
  Component,
  signal,
} from '@angular/core';
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';

import { PokedexShell } from '../../components/pokedex-shell/pokedex-shell';
import { PokedexState } from '../../enums/pokedex-state';

@Component({
  selector: 'app-pokedex-layout',
  standalone: true,
  imports: [
    PokedexShell,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
  ],
  templateUrl: './pokedex-layout.html',
  styleUrl: './pokedex-layout.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PokedexLayout {
  readonly state = signal<PokedexState>('closed');

  constructor(private readonly router: Router) {}

  open(): void {
    if (this.state() !== 'closed') {
      return;
    }

    this.state.set('opening');
  }

  close(): void {
    if (this.state() !== 'opened') {
      return;
    }

    this.state.set('closing');
  }

  async onAnimationCompleted(state: PokedexState): Promise<void> {
    if (state === 'opening') {
      this.state.set('opened');
      await this.router.navigateByUrl('/pokemon');
      return;
    }

    if (state === 'closing') {
      this.state.set('closed');
      await this.router.navigateByUrl('/');
    }
  }
}
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';

import { PokedexState } from '../../enums/pokedex-state';

@Component({
  selector: 'app-pokedex-shell',
  standalone: true,
  templateUrl: './pokedex-shell.html',
  styleUrl: './pokedex-shell.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PokedexShell {
  readonly state = input.required<PokedexState>();

  readonly openPressed = output<void>();
  readonly closePressed = output<void>();
  readonly animationCompleted = output<PokedexState>();

  readonly canOpen = computed(() => this.state() === 'closed');
  readonly canClose = computed(() => this.state() === 'opened');

  onOpenPressed(): void {
    if (!this.canOpen()) {
      return;
    }

    this.openPressed.emit();
  }

  onClosePressed(): void {
    if (!this.canClose()) {
      return;
    }

    this.closePressed.emit();
  }

  onAnimationEnd(event: AnimationEvent): void {
    if (event.target !== event.currentTarget) {
      return;
    }

    this.animationCompleted.emit(this.state());
  }
}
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

  readonly centerPressed = output<void>();
  readonly animationCompleted = output<PokedexState>();

  readonly isInteractive = computed(() => this.state() === 'closed');

  onCenterPressed(): void {
    if (!this.isInteractive()) {
      return;
    }

    this.centerPressed.emit();
  }

  onAnimationEnd(event: AnimationEvent): void {
    if (event.target !== event.currentTarget) {
      return;
    }

    this.animationCompleted.emit(this.state());
  }
}
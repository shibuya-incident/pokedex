import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';

@Component({
  selector: 'app-pokedex-close-button',
  standalone: true,
  templateUrl: './pokedex-close-button.html',
  styleUrl: './pokedex-close-button.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PokedexCloseButton {
  readonly disabled = input(false);
  readonly label = input('Close Pokédex');

  readonly closeRequested = output<void>();

  requestClose(): void {
    if (this.disabled()) {
      return;
    }

    this.closeRequested.emit();
  }
}
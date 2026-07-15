import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PokedexCloseButton } from './pokedex-close-button';

describe('PokedexCloseButton', () => {
  let component: PokedexCloseButton;
  let fixture: ComponentFixture<PokedexCloseButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokedexCloseButton],
    }).compileComponents();

    fixture = TestBed.createComponent(PokedexCloseButton);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

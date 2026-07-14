import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PokemonAreaPage } from './pokemon-area-page';

describe('PokemonAreaPage', () => {
  let component: PokemonAreaPage;
  let fixture: ComponentFixture<PokemonAreaPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokemonAreaPage],
    }).compileComponents();

    fixture = TestBed.createComponent(PokemonAreaPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

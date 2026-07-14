import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PokemonFormsPage } from './pokemon-forms-page';

describe('PokemonFormsPage', () => {
  let component: PokemonFormsPage;
  let fixture: ComponentFixture<PokemonFormsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokemonFormsPage],
    }).compileComponents();

    fixture = TestBed.createComponent(PokemonFormsPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

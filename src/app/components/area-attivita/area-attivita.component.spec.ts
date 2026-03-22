import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AreaAttivitaComponent } from './area-attivita.component';

describe('AreaAttivitaComponent', () => {
  let component: AreaAttivitaComponent;
  let fixture: ComponentFixture<AreaAttivitaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AreaAttivitaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AreaAttivitaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

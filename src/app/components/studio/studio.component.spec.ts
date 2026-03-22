import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoStudioComponent } from './studio.component';

describe('LoStudioComponent', () => {
  let component: LoStudioComponent;
  let fixture: ComponentFixture<LoStudioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoStudioComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoStudioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JourneySeatComponent } from './journey-seat.component';

describe('JourneySeatComponent', () => {
  let component: JourneySeatComponent;
  let fixture: ComponentFixture<JourneySeatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JourneySeatComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JourneySeatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

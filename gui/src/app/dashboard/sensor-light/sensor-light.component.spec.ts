import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SensorLightComponent } from './sensor-light.component';

describe('SensorLightComponent', () => {
  let component: SensorLightComponent;
  let fixture: ComponentFixture<SensorLightComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SensorLightComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SensorLightComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

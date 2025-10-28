import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservaDeViagens } from './reserva-de-viagens';

describe('ReservaDeViagens', () => {
  let component: ReservaDeViagens;
  let fixture: ComponentFixture<ReservaDeViagens>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReservaDeViagens]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReservaDeViagens);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

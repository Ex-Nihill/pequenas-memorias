import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Vlog } from './vlog';

describe('Vlog', () => {
  let component: Vlog;
  let fixture: ComponentFixture<Vlog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Vlog],
    }).compileComponents();

    fixture = TestBed.createComponent(Vlog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

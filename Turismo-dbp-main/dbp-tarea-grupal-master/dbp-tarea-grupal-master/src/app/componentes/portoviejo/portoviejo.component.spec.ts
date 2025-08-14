import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PortoviejoComponent } from './portoviejo.component';

describe('PortoviejoComponent', () => {
  let component: PortoviejoComponent;
  let fixture: ComponentFixture<PortoviejoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PortoviejoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PortoviejoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

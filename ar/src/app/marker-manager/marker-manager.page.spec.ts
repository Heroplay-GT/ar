import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MarkerManagerPage } from './marker-manager.page';

describe('MarkerManagerPage', () => {
  let component: MarkerManagerPage;
  let fixture: ComponentFixture<MarkerManagerPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MarkerManagerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

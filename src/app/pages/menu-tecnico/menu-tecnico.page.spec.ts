import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MenuTecnicoPage } from './menu-tecnico.page';

describe('MenuTecnicoPage', () => {
  let component: MenuTecnicoPage;
  let fixture: ComponentFixture<MenuTecnicoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MenuTecnicoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

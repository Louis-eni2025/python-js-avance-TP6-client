import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Callback } from './callback';
import { provideOAuthClient } from 'angular-oauth2-oidc';

describe('Callback', () => {
  let component: Callback;
  let fixture: ComponentFixture<Callback>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Callback],
      providers: [provideOAuthClient()],
    }).compileComponents();

    fixture = TestBed.createComponent(Callback);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

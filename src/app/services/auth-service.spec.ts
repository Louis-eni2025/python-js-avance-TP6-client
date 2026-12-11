import { TestBed } from '@angular/core/testing';

import { AuthService } from './auth-service';
import { provideOAuthClient } from 'angular-oauth2-oidc';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideOAuthClient()],
    });
    service = TestBed.inject(AuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

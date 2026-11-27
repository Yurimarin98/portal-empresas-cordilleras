import {
  CanActivateFn,
  Router
} from '@angular/router';

import {
  inject
} from '@angular/core';

import {
  SessionStore
} from '../state/session.store';

export const sessionActiveGuard:
  CanActivateFn = () => {

  const sessionStore =
    inject(SessionStore);

  const router =
    inject(Router);

  if (
    sessionStore.expired()
  ) {

    return router.parseUrl(
      '/movements'
    );

  }

  return true;
};

import { Routes } from '@angular/router';
import {sessionActiveGuard} from './presentation/guards/session-active.guard';

export const routes: Routes = [

  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'movements'
  },

  {
    path: 'movements',

    loadComponent: () =>
      import(
        './presentation/pages/account-movements-page/account-movements.page'
        ).then(
        m => m.AccountMovementsPage
      )
  },

  {
    path: 'beneficiaries/new',

    canActivate: [
      sessionActiveGuard
    ],

    loadComponent: () =>
      import(
        './presentation/pages/beneficiary-enrollment-page/beneficiary-enrollment.page'
        ).then(
        m =>
          m.BeneficiaryEnrollmentPage
      )
  },

  {
    path: '**',

    redirectTo: 'movements'
  }
];

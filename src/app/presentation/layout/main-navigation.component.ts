import {
  ChangeDetectionStrategy,
  Component
} from '@angular/core';

import {
  RouterLink,
  RouterLinkActive
} from '@angular/router';

@Component({
  selector: 'app-main-navigation',

  standalone: true,

  imports: [
    RouterLink,
    RouterLinkActive
  ],

  changeDetection:
  ChangeDetectionStrategy.OnPush,

  template: `
    <nav
      class="navbar navbar-expand navbar-light bg-light border-bottom">

      <div class="container">

        <a
          class="navbar-brand"
          routerLink="/movements">

          Banking Demo

        </a>

        <div class="navbar-nav">

          <a
            routerLink="/movements"
            routerLinkActive="active"
            class="nav-link">

            Movimientos

          </a>

          <a
            routerLink="/beneficiaries/new"
            routerLinkActive="active"
            class="nav-link">

            Beneficiarios

          </a>

        </div>

      </div>

    </nav>
  `
})
export class MainNavigationComponent {}

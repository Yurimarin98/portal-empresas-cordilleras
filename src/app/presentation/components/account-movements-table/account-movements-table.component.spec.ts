import { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { AccountMovementsTableComponent }
  from './account-movements-table.component';

import { AccountMovement }
  from '../../../domain/model/account-movement/account-movement.model';

describe(
  'AccountMovementsTableComponent',
  () => {

    let fixture:
      ComponentFixture<AccountMovementsTableComponent>;

    let component:
      AccountMovementsTableComponent;

    beforeEach(
      async () => {

        await TestBed.configureTestingModule({
          imports: [
            AccountMovementsTableComponent
          ]
        }).compileComponents();

        fixture =
          TestBed.createComponent(
            AccountMovementsTableComponent
          );

        component =
          fixture.componentInstance;
      }
    );

    it(
      'should calculate credit amount',
      () => {

        const movement =
          AccountMovement.create({
            id: '1',
            accountingDate: new Date(),
            timestampUtc: new Date(),
            description: '',
            reference: '',
            entryType: 'CREDIT',
            amount: 100
          });

        expect(
          component.signedAmount(
            movement
          )
        ).toBe(100);
      }
    );

    it(
      'should calculate debit amount',
      () => {

        const movement =
          AccountMovement.create({
            id: '1',
            accountingDate: new Date(),
            timestampUtc: new Date(),
            description: '',
            reference: '',
            entryType: 'DEBIT',
            amount: 100
          });

        expect(
          component.signedAmount(
            movement
          )
        ).toBe(-100);
      }
    );
  }
);

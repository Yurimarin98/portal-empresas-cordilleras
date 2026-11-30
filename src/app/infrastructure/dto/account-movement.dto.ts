export interface AccountMovementDto {
  readonly id: string;

  readonly fechaContable: string;

  readonly fechaHora: string;

  readonly descripcion: string;

  readonly referencia: string;

  readonly naturaleza:
    | 'C'
    | 'D';

  readonly monto: string;
}

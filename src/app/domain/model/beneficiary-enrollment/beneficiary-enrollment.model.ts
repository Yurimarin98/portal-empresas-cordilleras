import { AccountType } from './types/account-type.type';
import { DocumentType } from './types/document-type.type';
import { AccountNumberValueObject } from './value-objects/account-number.value-object';
import { AliasValueObject } from './value-objects/alias.value-object';
import { DocumentNumberValueObject } from './value-objects/document-number.value-object';
import { DynamicCodeValueObject } from './value-objects/dynamic-code.value-object';
import { HolderNameValueObject } from './value-objects/holder-name.value-object';

export interface BeneficiaryEnrollmentProps {
  id: string;
  documentType: DocumentType;
  documentNumber: string;
  holderName: string;
  bankCode: string;
  accountType: AccountType;
  accountNumber: string;
  alias: string;
  dynamicCode: string;
}

export class BeneficiaryEnrollment {

  private constructor(
    public readonly id: string,
    public readonly documentType: DocumentType,
    public readonly documentNumber: DocumentNumberValueObject,
    public readonly holderName: HolderNameValueObject,
    public readonly bankCode: string,
    public readonly accountType: AccountType,
    public readonly accountNumber: AccountNumberValueObject,
    public readonly alias: AliasValueObject,
    public readonly dynamicCode: DynamicCodeValueObject
  ) {
    Object.freeze(this);
  }

  static create(
    props: BeneficiaryEnrollmentProps
  ): BeneficiaryEnrollment {

    return new BeneficiaryEnrollment(
      props.id,
      props.documentType,
      DocumentNumberValueObject.create(
        props.documentNumber,
        props.documentType
      ),
      HolderNameValueObject.create(props.holderName),
      props.bankCode,
      props.accountType,
      AccountNumberValueObject.create(
        props.accountNumber
      ),
      AliasValueObject.create(props.alias),
      DynamicCodeValueObject.create(
        props.dynamicCode
      )
    );
  }
}

export abstract class DomainError extends Error {
  protected constructor(
    public readonly code: string,
    message: string,
    public readonly details?: any
  ) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

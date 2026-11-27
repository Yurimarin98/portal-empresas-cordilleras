export interface SessionGateway {
  extendSession(): Promise<number>;
}

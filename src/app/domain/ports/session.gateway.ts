export interface SessionGateway {
  extendSession(): Promise<void>;
}

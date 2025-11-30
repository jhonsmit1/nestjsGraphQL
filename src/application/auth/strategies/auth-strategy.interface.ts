export interface AuthStrategy {
  validate(...args: any[]): Promise<any>;
}

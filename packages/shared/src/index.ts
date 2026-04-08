export function getWelcomeMessage(scope: string): string {
    return `Hello from shared package: ${scope}`;
}

export * from './types';

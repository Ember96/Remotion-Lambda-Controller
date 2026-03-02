import { VERSION } from 'remotion';

export const SITE_NAME = 'remotion-lambda-site';
export const REGION = 'us-east-1';
export const RAM = 2048;
export const DISK = 2048;
export const TIMEOUT = 120;
export const FUNCTION_NAME = `remotion-render-${VERSION.replace(/\./g, '-')}`;

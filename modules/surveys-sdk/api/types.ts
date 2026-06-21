import { MODULE_NAME } from '@lidofinance/lido-csm-sdk';
import type { AuthErrorKind } from './auth-error-kind';

type Module = Lowercase<(typeof MODULE_NAME)[keyof typeof MODULE_NAME]>;

// Branded namespaced key, e.g. 'csm-42'. Always built via `operatorKey()`.
export type OperatorKey = `${Module}-${bigint}`;

export type SurveysFetchOptions = {
  // Bearer-style header value, e.g. `${token_type} ${access_token}`.
  // Required for authenticated requests.
  token?: string;
  // Invoked before throwing when a 401/403 resolves to a session-recovery
  // action. Receives the resolved KIND ('reauth' | 'logout'), never a raw code.
  // A domain 401/403 (non-JWT code) resolves to undefined and does NOT fire this.
  onAuthError?: (kind: AuthErrorKind) => void;
  query?: Record<string, string | number | boolean | undefined>;
  signal?: AbortSignal;
};

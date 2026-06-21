import { defineConfig } from '@hey-api/openapi-ts';

// Generates TypeScript types ONLY for the CSM Survey API from the vendored
// OpenAPI spec. No client/sdk/react-query plugins yet — those land in a later
// phase. Regenerate with `yarn survey:codegen`; refresh the spec with
// `yarn survey:openapi:pull`.
export default defineConfig({
  input: './modules/surveys-sdk/openapi/survey-api.json',
  output: {
    path: 'modules/surveys-sdk/generated',
    // Prepend an eslint-disable banner so the committed generated files pass
    // lint-staged (which runs eslint with `--ignore-path .gitignore`, ignoring
    // .eslintignore). `ctx.defaultValue` keeps the "auto-generated" notice.
    header: (ctx) => ['/* eslint-disable */', ...ctx.defaultValue],
    // Format the output with the project's Prettier config.
    postProcess: ['prettier'],
  },
  // TYPES ONLY for this phase.
  plugins: ['@hey-api/typescript'],
});

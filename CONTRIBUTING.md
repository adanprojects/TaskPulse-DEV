# Contributing

Thank you for helping improve TaskPulse. This is an experimental project; please keep reports and pull requests focused and describe the behaviour before and after a change.

1. Use an isolated checkout and `npm ci --ignore-scripts`.
2. Run `npm run build` and `npx vitest run --config vitest.oss.config.ts`.
3. Add or update tests for behaviour changes and explain any checks you could not run.
4. Never commit credentials, `.env.local`, personal data or production configuration. Do not run the older integration cleanup against a real user's project.

The repository does not yet provide a complete Supabase schema and policies. Contributions that document and safely test a reproducible disposable backend are especially useful. Please do not claim an integration, security property or accessibility standard has been verified without evidence.

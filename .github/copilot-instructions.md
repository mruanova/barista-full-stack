# Copilot instructions

- The frontend is a React and TypeScript app built with Create React App. Put UI components in `src/`, with feature components under `src/scenes/` and API clients under `src/services/`.
- Use Yarn and keep `yarn.lock` in sync with dependency changes. Useful commands: `yarn start`, `yarn test --watchAll=false`, and `yarn build`.
- The UI uses `@mui/material`; preserve existing styling with `src/styles.css` and MUI `sx` props. Avoid reintroducing Material UI v4 or `makeStyles`.
- Backend Lambda handlers live in `lambda/` and use DynamoDB. Preserve existing API and data shapes unless a task explicitly requires changing them.
- Make focused changes, follow nearby code patterns, and add or update targeted tests for behavior changes.

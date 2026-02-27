# AI Agent Guidelines

## Environment

- Use `bun` instead of `npm` or `node`
- Use `bunx` instead of `npx`
- Never use absolute paths in commands like `cd /Users/...`

## Scripts (use these exact commands)

- `bun run lint` - Check for linting errors
- `bun run lint:fix` - Auto-fix linting errors
- `bun run format` - Format all files with Prettier
- `bun run format:check` - Check formatting without changes
- `bun run typecheck` - Run TypeScript type checking
- `bun run test` - Run tests once
- `bun run test:watch` - Run tests in watch mode
- `bun run validate` - Run lint + format check + typecheck (full validation)

## Ignored Files

- Skip `app/_ui-kit-preview.tsx` and its TypeScript errors
- Leave `components/rn-chart/*` files unchanged

## Stack

- Expo SDK 54 + Expo Router 6
- React 19 + React Native 0.81
- NativeWind (Tailwind for RN)
- TanStack Query for server state
- Jotai for client state
- @rn-primitives for accessible UI components
- @shopify/flash-list for performant lists
- react-native-reanimated for animations

## Code Style

- TypeScript strict mode, no `any` types
- Use `@/*` path aliases for imports
- Prefer named exports over default exports
- Use `cn()` from `lib/utils` for conditional classNames
- Follow existing patterns in `lib/hooks/` for data fetching
- Follow existing patterns in `lib/store/` for Jotai atoms

## Component Guidelines

- Make use of components in /component/ui or install react-native-reusables components when needed
- Prefer native components or native focused components for when mobile UX is important
- Use functional components with hooks only
- Colocate styles using NativeWind `className` prop
- Use `@rn-primitives` components for accessibility
- Wrap lists in `FlashList` instead of `FlatList`
- Use `react-native-reanimated` for animations, not Animated API

## Performance

- Avoid inline object/array creation in render
- Use `FlashList` for long lists, with proper `estimatedItemSize`

## Data Fetching

- Use TanStack Query hooks from `lib/hooks/`
- Configure `staleTime` and `gcTime` appropriately
- Use query keys from `lib/query/client.ts`
- Handle loading, error, and empty states

## State Management

- Server state: TanStack Query
- UI/client state: Jotai atoms in `lib/store/`
- Form state: local `useState` or controlled inputs
- Never duplicate server state in client state

## Navigation

- Use Expo Router file-based routing
- Dynamic routes: `[param]` folders
- Tab navigation in `(tabs)` group
- Use `router.push()`, `router.replace()`, `router.back()`

## Testing

- Run tests with `bun run test` (single run) or `bun run test:watch` (watch mode)
- Unit tests with Jest + @testing-library/react-native
- Test files: `*.test.ts` or `*.test.tsx`
- Focus on behavior, not implementation details
- Use `fast-check` for property-based testing when appropriate

## Error Handling

- Use try/catch for async operations
- Display user-friendly error messages
- Use error boundaries for component errors
- Log errors for debugging, don't expose internals

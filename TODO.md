# Convert TSX to JSX Task

## Files to Convert and Rename
- [x] src/App.tsx → src/App.jsx (remove TS syntax)
- [x] src/main.tsx → src/main.jsx (remove TS syntax)
- [x] src/components/Home.tsx → src/components/Home.jsx (remove TS syntax)
- [x] src/components/Login.tsx → src/components/Login.jsx (remove TS syntax)
- [x] src/components/Signup.tsx → src/components/Signup.jsx (remove TS syntax)
- [x] src/components/MovieCard.tsx → src/components/MovieCard.jsx (remove TS syntax)
- [x] src/components/MovieDetails.tsx → src/components/MovieDetails.jsx (remove TS syntax)
- [x] src/components/ProtectedRoute.tsx → src/components/ProtectedRoute.jsx (remove TS syntax)
- [x] src/context/AuthContext.tsx → src/context/AuthContext.jsx (remove TS syntax)
- [x] src/lib/supabase.ts → src/lib/supabase.js (remove TS syntax)
- [x] vite.config.ts → vite.config.js (convert to JS)

## Files to Remove
- [x] src/types/movie.ts
- [x] src/vite-env.d.ts
- [x] tsconfig.json
- [x] tsconfig.app.json
- [x] tsconfig.node.json

## Files to Update
- [x] index.html (update script src to main.jsx)
- [x] package.json (remove TS deps and scripts)

## Followup Steps
- [x] Run npm install to update dependencies
- [x] Test the app with npm run dev

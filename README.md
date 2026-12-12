# μARCADE — The Obsidian District

A browser arcade for the μLearn SBCE Game Development Learning Circle.

Visitors can enter a small first-person Japanese-inspired arcade at night, play a
short game and then reach the Learning Circle joining section. They can also skip
the arcade and join directly from the landing page.

## Run it

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # type check and production build
```

## Host it on Vercel

The repository is ready for Vercel. `vercel.json` holds the build settings.

1. Go to <https://vercel.com/new> and sign in with GitHub.
2. Import the `3bin-05/MuARCADE` repository.
3. Keep the detected settings: framework Vite, build `npm run build`, output `dist`.
4. Click Deploy.

Every push to `main` deploys again. The app uses hash links (`#arcade`, `#join`),
so no extra routing setup is needed.

## Set the joining link

Open `src/config.ts` and set `JOIN_URL` to the current WhatsApp group invite link
of the Learning Circle. The placeholder value is shown to visitors as a note, so
the page never looks silently broken.

## Structure

```
src/
  landing/     Landing page: nav, hero, info panel, games, about
  arcade/      Three.js scene, first-person camera, HUD, 2D fallback
  games/       Mini-games, registry and the game panel
  join/        Joining panel and the standalone joining page
  data/        Machine positions and labels
  state/       Session state: visited machines, played games, best scores
  config.ts    Joining link
```

The landing page, the 3D environment, the mini-games and the joining section are
independent. If WebGL is not available, the arcade shows a scene list instead and
the joining path still works.

## Add a mini-game

1. Create `src/games/YourGame.tsx`. Export a component with the `GameProps` type
   from `src/games/types.ts`. Call `onFinish(score)` once, when a run ends.
2. Register it in `src/games/registry.ts` with a title, description, controls and
   creator credit.
3. Add a machine entry in `src/data/machines.ts` so the cabinet appears in the
   corridor. Use `side` (-1 left, 1 right) and `z` for its position.

Keep it short (two to three minutes), keyboard and touch friendly, and under a
few MB of assets. Then ask an LC reviewer to test it on desktop and mobile.

## Known gaps

- Ambient audio and interaction sounds are not built yet (Phase 6).
- Only two cabinets are playable. The third is reserved for a member game.
- Quality mode is a manual toggle. It starts low on touch devices.
- The joining link in `src/config.ts` is a placeholder until the LC sets it.

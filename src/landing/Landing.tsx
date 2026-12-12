import { GAMES } from '../games/registry';
import { MACHINES } from '../data/machines';

type LandingProps = {
  onEnter: () => void;
  onJoin: () => void;
};

function DistrictBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_118%,rgba(232,155,45,0.3),transparent_56%),radial-gradient(ellipse_at_84%_4%,rgba(155,107,158,0.16),transparent_46%),linear-gradient(180deg,#08080b_0%,#0A0A0C_46%,#0c0a09_100%)]" />

      {/* Keep the hero copy on dark ground */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_34%_46%,rgba(8,8,11,0.72)_0%,rgba(8,8,11,0.58)_38%,rgba(8,8,11,0.24)_68%,transparent_92%)]" />

      {/* Distant district silhouettes */}
      <div className="absolute inset-x-0 bottom-0 h-[64%]">
        <div className="absolute bottom-0 left-[1%] h-[78%] w-[20%] bg-[linear-gradient(180deg,#0b0b0f_0%,#060608_100%)]" />
        <div className="absolute bottom-0 left-[16%] h-[92%] w-[16%] bg-[linear-gradient(180deg,#09090d_0%,#050507_100%)]" />
        <div className="absolute bottom-0 right-[6%] h-[84%] w-[22%] bg-[linear-gradient(180deg,#0a0a0e_0%,#050507_100%)]" />
        <div className="absolute bottom-0 right-[24%] h-[66%] w-[12%] bg-[linear-gradient(180deg,#08080c_0%,#050507_100%)]" />
        <div className="absolute bottom-0 left-[36%] h-[52%] w-[28%] bg-[linear-gradient(180deg,#07070a_0%,#050507_100%)]" />

        {/* Lit windows */}
        <div className="absolute bottom-[34%] left-[6%] h-1.5 w-6 bg-amber/30" />
        <div className="absolute bottom-[46%] left-[9%] h-1.5 w-4 bg-amber/20" />
        <div className="absolute bottom-[40%] right-[10%] h-1.5 w-7 bg-amber/25" />
        <div className="absolute bottom-[56%] right-[14%] h-1.5 w-5 bg-honey/20" />
        <div className="absolute bottom-[30%] right-[28%] h-1 w-4 bg-amber/20" />
      </div>

      {/* Warm arcade glow on the wet street */}
      <div className="absolute inset-x-0 bottom-0 h-[38%] bg-[radial-gradient(ellipse_at_50%_100%,rgba(232,155,45,0.24),transparent_68%)] blur-2xl" />
      <div className="absolute inset-x-[18%] bottom-0 h-[26%] bg-[linear-gradient(180deg,transparent,rgba(240,192,120,0.12))] blur-xl" />

      {/* Sakura haze */}
      <div className="absolute -right-16 top-4 h-72 w-72 rounded-full bg-sakura/10 blur-3xl" />
      <div className="absolute -left-20 top-24 h-56 w-56 rounded-full bg-dusk/10 blur-3xl" />
    </div>
  );
}

function Nav({ onEnter, onJoin }: LandingProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-obsidian/70 backdrop-blur-md">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a href="#top" className="group flex items-baseline gap-2">
          <span className="font-display text-2xl tracking-[0.18em] text-cream">
            <span className="text-amber">μ</span>ARCADE
          </span>
          <span className="hidden text-[0.5rem] uppercase tracking-[0.3em] text-warm/50 sm:inline">Obsidian</span>
        </a>

        <div className="hidden items-center gap-7 text-[0.68rem] uppercase tracking-[0.22em] text-warm/80 sm:flex">
          <a href="#top" className="transition hover:text-cream">Home</a>
          <a href="#games" className="transition hover:text-cream">Games</a>
          <a href="#about" className="transition hover:text-cream">About</a>
          <button type="button" onClick={onJoin} className="transition hover:text-cream">Join LC</button>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden text-[0.58rem] uppercase tracking-[0.24em] text-warm/60 md:inline">μLearn · SBCE</span>
          <button
            type="button"
            onClick={onEnter}
            className="rounded-sm border border-amber/40 px-3 py-2 text-[0.58rem] uppercase tracking-[0.2em] text-honey transition hover:border-honey hover:bg-amber/10"
          >
            Enter
          </button>
        </div>
      </nav>
    </header>
  );
}

function Hero({ onEnter, onJoin }: LandingProps) {
  return (
    <section id="top" className="relative overflow-hidden">
      <DistrictBackdrop />

      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14 lg:pb-28">
        <div>
          <p className="eyebrow">Welcome to the district</p>
          <h1 className="mt-5 font-display text-[2.7rem] leading-[1.02] text-cream sm:text-6xl lg:text-7xl">
            Find your next
            <br />
            <span className="text-honey">adventure.</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-warm sm:text-lg">
            Explore the arcade. Discover something new.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onEnter}
              className="inline-flex items-center justify-center rounded-sm bg-amber px-7 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.26em] text-obsidian transition hover:bg-honey"
            >
              Enter the arcade
            </button>
            <button
              type="button"
              onClick={onJoin}
              className="inline-flex items-center justify-center rounded-sm border border-white/15 px-7 py-3.5 text-[0.7rem] uppercase tracking-[0.26em] text-warm transition hover:border-amber/60 hover:text-honey hover:shadow-[0_0_30px_-12px_rgba(232,155,45,0.8)]"
            >
              Skip and join the LC
            </button>
          </div>

          <p className="mt-6 max-w-sm text-xs leading-relaxed text-warm/60">
            A small night arcade built by the Game Development Learning Circle. Walk in, play a game, or go
            straight to the community.
          </p>
        </div>

        <div className="rounded-sm border border-amber/25 bg-charcoal/70 p-6 shadow-gold backdrop-blur-sm sm:p-7">
          <p className="text-[0.6rem] uppercase tracking-[0.3em] text-honey/90">Play · Explore · Learn</p>
          <p className="mt-3 font-display text-2xl text-cream">A collection of mini-games waiting for you!</p>
          <ul className="mt-5 space-y-3 text-sm text-warm">
            {['Play fun games.', 'Join the Game Dev LC.', 'Be part of the community.'].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-2 block h-1 w-1 shrink-0 rounded-full bg-amber" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-6 border-t border-white/10 pt-4 text-[0.6rem] uppercase tracking-[0.22em] text-warm/60">
            Enter the District · Play Your Story
          </div>
        </div>
      </div>
    </section>
  );
}

function GamesSection({ onEnter }: { onEnter: () => void }) {
  return (
    <section id="games" className="relative border-t border-white/5 bg-charcoal/40">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
        <p className="eyebrow">Inside the arcade</p>
        <h2 className="mt-4 font-display text-3xl text-cream sm:text-4xl">Three cabinets. Two are live.</h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-warm">
          Each machine holds a short game. Two to three minutes, simple controls, no account. The third cabinet
          is open for the next game made by an LC member.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {MACHINES.map((machine) => {
            const game = GAMES[machine.id];
            return (
              <article
                key={machine.id}
                className="flex flex-col justify-between rounded-sm border border-white/10 bg-graphite/60 p-6 transition hover:border-amber/40"
              >
                <div>
                  <p className="text-[0.55rem] uppercase tracking-[0.28em]" style={{ color: machine.accent }}>
                    {machine.id === 'open-slot' ? 'Open slot' : game?.tagline ?? machine.tagline}
                  </p>
                  <h3 className="mt-3 font-display text-2xl leading-tight text-cream">
                    {machine.title.join(' ')}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-warm">
                    {game ? game.description : 'Reserved for a game built by a member of the Learning Circle. Bring a small game, get it reviewed, and it goes in this cabinet.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onEnter}
                  className="mt-6 self-start text-[0.62rem] uppercase tracking-[0.22em] text-honey/90 transition hover:text-honey"
                >
                  {game ? 'Play in the arcade →' : 'See the arcade →'}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function AboutSection({ onJoin }: { onJoin: () => void }) {
  return (
    <section id="about" className="border-t border-white/5">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2">
        <div>
          <p className="eyebrow">About the district</p>
          <h2 className="mt-4 font-display text-3xl leading-tight text-cream sm:text-4xl">
            A quiet arcade, built to be explored.
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-warm">
            μARCADE is the joining experience of the μLearn SBCE Game Development Learning Circle. It is a
            virtual district at night: dark concrete, warm lamps, a narrow corridor of machines.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-warm">
            Walk through the district and play a game, or skip the arcade and join the community directly. Both
            paths end at the same place.
          </p>
        </div>

        <div className="rounded-sm border border-white/10 bg-graphite/50 p-6 sm:p-8">
          <p className="font-display text-2xl text-cream">Explore. Play. Create. Belong.</p>
          <dl className="mt-6 space-y-4 text-sm">
            <div className="flex justify-between gap-4 border-b border-white/5 pb-3">
              <dt className="text-warm/70">Community</dt>
              <dd className="text-right text-cream/90">μLearn · SBCE</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-white/5 pb-3">
              <dt className="text-warm/70">Circle</dt>
              <dd className="text-right text-cream/90">Game Development</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-warm/70">Entry</dt>
              <dd className="text-right text-cream/90">Free · open to students</dd>
            </div>
          </dl>
          <button
            type="button"
            onClick={onJoin}
            className="mt-7 w-full rounded-sm border border-amber/40 px-6 py-3 text-[0.66rem] uppercase tracking-[0.24em] text-honey transition hover:bg-amber/10"
          >
            Join the Game Dev LC
          </button>
        </div>
      </div>
    </section>
  );
}

export function Landing({ onEnter, onJoin }: LandingProps) {
  return (
    <div className="min-h-screen bg-obsidian">
      <Nav onEnter={onEnter} onJoin={onJoin} />
      <main>
        <Hero onEnter={onEnter} onJoin={onJoin} />
        <GamesSection onEnter={onEnter} />
        <AboutSection onJoin={onJoin} />
      </main>

      <footer className="border-t border-white/5 bg-obsidian">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-8 text-xs text-warm/60 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            <span className="font-display text-sm tracking-[0.2em] text-cream/80">μARCADE</span> — The Obsidian
            District
          </p>
          <p className="uppercase tracking-[0.22em]">μLearn · SBCE Game Development Learning Circle</p>
        </div>
      </footer>
    </div>
  );
}

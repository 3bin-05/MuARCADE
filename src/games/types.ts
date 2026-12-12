export type GameProps = {
  /** Call once, when the run ends. The score is kept for this session. */
  onFinish: (score: number) => void;
};

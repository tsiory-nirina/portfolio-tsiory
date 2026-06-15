"use client";

const STAR_COUNT = 48;

function createSeededRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

function createStars(count: number) {
  const random = createSeededRandom(0x5f3759df);

  return Array.from({ length: count }, (_, id) => ({
    id,
    left: `${random() * 100}%`,
    top: `${random() * 100}%`,
    size: random() * 2.5 + 1,
    delay: random() * 4,
    duration: 2 + random() * 3,
  }));
}

const stars = createStars(STAR_COUNT);

export function StarField() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {stars.map((star) => (
        <span
          key={star.id}
          className="absolute rounded-full bg-accent/40 animate-twinkle"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

const particles = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  left: `${(index * 37 + 11) % 100}%`,
  top: `${(index * 53 + 7) % 100}%`,
  delay: `${(index % 8) * -1.7}s`,
  duration: `${8 + (index % 6) * 1.8}s`,
  size: `${2 + (index % 3)}px`,
}));

export function Fireflies() {
  return (
    <div className="fireflies" aria-hidden="true">
      {particles.map((particle) => (
        <i
          key={particle.id}
          style={{
            left: particle.left,
            top: particle.top,
            animationDelay: particle.delay,
            animationDuration: particle.duration,
            width: particle.size,
            height: particle.size,
          }}
        />
      ))}
    </div>
  );
}

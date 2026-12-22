// Valores deterministas (sin Math.random) para que servidor y cliente rendericen igual.
const heroPetals = Array.from({ length: 6 }, (_, i) => ({
  left: `${8 + ((i * 37) % 90)}%`,
  delay: `${(i * 1.3).toFixed(2)}s`,
  duration: `${9 + ((i * 3) % 6)}s`,
}))

export function HeroPetals() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none motion-reduce:hidden">
      {heroPetals.map((petal, i) => (
        <span
          key={i}
          className="absolute -top-4 size-0.5 rounded-full bg-blue-100 shadow-[0_0_6px_1px_#79baff] animate-hero-petal"
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
          }}
        />
      ))}
    </div>
  )
}

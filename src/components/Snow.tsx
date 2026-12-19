export default function Snow() {
  return (
    <div className="snowfall" aria-hidden="true">
      {Array.from({ length: 58 }, (_, i) => (
        <span
          key={i}
          style={{
            left: ((i * 37) % 101) + "%",
            animationDuration: 10 + ((i * 7) % 13) + "s",
            animationDelay: -((i * 31) % 23) + "s",
            fontSize: 9 + ((i * 13) % 11),
            opacity: 0.52 + (i % 5) * 0.1,
          }}
        >
          {i % 3 === 0 ? "❄︎" : ""}
        </span>
      ))}
    </div>
  );
}

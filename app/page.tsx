export default function Home() {
  const names = ["Radames", "Marzuq", "Mari"];

  return (
    <main className="container">
      <ul>
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </main>
  );
}

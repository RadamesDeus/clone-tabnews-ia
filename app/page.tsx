import Confetti from "./confetti";

// Página estática regenerada a cada 60s (ISR): não bloqueia a requisição na API externa.
export const revalidate = 60;

async function getTotalContents() {
  try {
    const res = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?per_page=1",
      { signal: AbortSignal.timeout(3000) },
    );
    const total = Number(res.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) && total > 0 ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await getTotalContents();

  return (
    <main className="container">
      <Confetti />
      <h1>Em Construção</h1>
      <p>
        Estamos nesse exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>
      {total !== null && (
        <p className="total">
          <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados
          no TabNews
        </p>
      )}
      <a href="https://www.tabnews.com.br" target="_blank" rel="noreferrer">
        Visitar o site oficial
      </a>
    </main>
  );
}

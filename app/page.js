import Confetti from "./confetti";

export const revalidate = 60;

const TABNEWS_URL = "https://www.tabnews.com.br";
const FETCH_TIMEOUT_MS = 3000;

async function fetchTotalContents() {
  try {
    const response = await fetch(
      `${TABNEWS_URL}/api/v1/contents?page=1&per_page=1&strategy=new`,
      {
        next: { revalidate },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      },
    );

    if (!response.ok) return null;

    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const totalContents = await fetchTotalContents();

  return (
    <main className="container">
      <Confetti />
      <h1>Em construção</h1>
      <p className="description">
        Estamos neste exato momento reconstruindo um lugar na internet para
        quem trabalha com tecnologia e precisa consumir conteúdos com valor
        concreto.
      </p>
      <p className="total">
        {totalContents !== null ? (
          <>
            <strong>{totalContents.toLocaleString("pt-BR")}</strong> conteúdos
            já publicados no TabNews
          </>
        ) : (
          "Não foi possível carregar o total de conteúdos do TabNews."
        )}
      </p>
      <a href={TABNEWS_URL} target="_blank" rel="noopener noreferrer">
        Acesse o TabNews oficial
      </a>
    </main>
  );
}

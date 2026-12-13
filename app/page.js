import Confete from "./confete";

// Página estática regenerada em segundo plano (ISR) a cada 60 segundos:
// o HTML sai do cache na hora, sem esperar a API do TabNews a cada acesso.
export const revalidate = 60;

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      {
        next: { revalidate: 60 },
        // Evita que uma API lenta segure a geração da página.
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!resposta.ok) return null;
    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Page() {
  const total = await buscarTotalDeConteudos();

  return (
    <main>
      <Confete />
      <h1>Em construção</h1>
      <p className="frase">
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdo
        com valor concreto
      </p>
      <p className="total">
        {total === null
          ? "Não foi possível obter o total de conteúdos publicados agora."
          : `${total.toLocaleString("pt-BR")} conteúdos publicados no TabNews`}
      </p>
      <a
        href="https://www.tabnews.com.br"
        target="_blank"
        rel="noopener noreferrer"
      >
        Visite o TabNews oficial
      </a>
    </main>
  );
}

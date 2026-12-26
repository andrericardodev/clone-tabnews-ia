import Confete from "./confete";

export const revalidate = 60;

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?per_page=1&strategy=new",
      { signal: AbortSignal.timeout(5000) },
    );

    if (!resposta.ok) return null;

    const cabecalho = resposta.headers.get("x-pagination-total-rows");
    if (cabecalho === null || cabecalho.trim() === "") return null;

    const total = Number(cabecalho);
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await buscarTotalDeConteudos();

  return (
    <main>
      <Confete />
      <h1>Página quebrada</h1>
      <p className="frase">
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <p className="total">
        {total !== null
          ? `${total.toLocaleString("pt-BR")} conteúdos publicados no TabNews`
          : "Não foi possível carregar o total de conteúdos publicados no TabNews"}
      </p>
      <a href="https://www.tabnews.com.br">Acesse o TabNews oficial</a>
    </main>
  );
}

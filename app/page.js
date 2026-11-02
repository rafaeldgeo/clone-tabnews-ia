const nomes = ["Amélia", "Aline", "Rafael", "Saulo", "Lu", "Bolinha"];

export default function Page() {
  return (
    <ul>
      {nomes.map((nome) => (
        <li key={nome}>{nome}</li>
      ))}
    </ul>
  );
}

import "./App.css";

export default function App() {
  return (
    <div className="container">
      <h1>🎓 GUIA DO ESTUDANTE UNAMA</h1>
      <p className="subtitle">
        Um pequeno sistema com informações e atividades essenciais para novos alunos.
      </p>

      <div className="grid">

        <div className="card">
          <h2>🏠 PÁGINA INICIAL</h2>
          <p>Boas-vindas e visão geral</p>
        </div>

        <div className="card">
          <h2>📋 LISTA DE SERVIÇOS</h2>
          <p>Atividades e informações importantes</p>
        </div>

        <div className="card">
          <h2>🔗 LINKS ÚTEIS</h2>
          <p>AVA, biblioteca, secretaria</p>
        </div>

        <div className="card">
          <h2>📌 INSTRUÇÕES</h2>
          <p>Orientações básicas para o semestre</p>
        </div>

      </div>
    </div>
  );
}
import { useState } from "react";

function SearchBar({ onSearch, loading }) {
  const [cidade, setCidade] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!cidade.trim() || loading) return;

    onSearch(cidade);
    setCidade("");
  }

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <input
        type="text"
        placeholder="Digite uma cidade..."
        value={cidade}
        onChange={(e) => setCidade(e.target.value)}
        className="search-input"
        aria-label="Buscar cidade"
      />

      <button 
        type="submit" 
        className="search-button"
        disabled={loading}
      >
        {loading ? "Buscando..." : "🔍 Buscar"}
      </button>
    </form>
  );
}

export default SearchBar;
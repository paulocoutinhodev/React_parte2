import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import foto1 from "../../assets/Logo.png";
import foto2 from "../../assets/Profile.png";
import foto3 from "../../assets/Shop.png";
import Header from "../../components/header/header";
import foto4 from "../../assets/Vector.png";
import style from "./generos.module.css";

interface Livro {
  id: string;
  titulo: string;
  autor: string;
  genero: string;
  preco: number;
  sinopse: string;
  capa: string;
}

export default function Generos() {
  const { nome } = useParams();
  const [livros, setLivros] = useState<Livro[]>([]);
  const [loading, setLoading] = useState(true);
  const [busca, setBusca] = useState("");
  const livrosFiltrados = livros.filter((livro) =>
    livro.titulo.toLowerCase().includes(busca.toLowerCase()),
  );
  useEffect(() => {
    async function buscarLivros() {
      try {
        const response = await axios.get("http://localhost:3001/livros");

        const filtrados = response.data.filter(
          (livro: Livro) =>
            livro.genero.toLowerCase().trim() === nome?.toLowerCase(),
        );

        setLivros(filtrados);
      } catch (error) {
        console.error("Erro ao buscar livros:", error);
      } finally {
        setLoading(false);
      }
    }

    buscarLivros();
  }, [nome]);

  return (
    <div className={style.divgeral}>
      <Header foto1={foto1} foto2={foto2} foto3={foto3} />

      <input
        type="text"
        placeholder="Pesquisar por título"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        className={style.estiloinput}
      />

      <h2 className={style.divvermais}>
        <Link to="/" className={style.linkvermais}>
          <img src={foto4} alt="#" /> {nome}
        </Link>
      </h2>

      {loading && <p>Carregando...</p>}

      {!loading && livrosFiltrados.length === 0 && (
        <p>Nenhum livro encontrado.</p>
      )}

      {!loading && livrosFiltrados.length > 0 && (
        <div className={style.divcard}>
          {livrosFiltrados.map((livro) => (
            <Link to={`/detalhes/${livro.id}`} className={style.linkcard}>
              <div
                key={livro.id}
                style={{
                  width: "200px",
                  border: "1px solid #ccc",
                  padding: "10px",
                }}
              >
                <img
                  src={livro.capa}
                  alt={livro.titulo}
                  style={{
                    width: "100%",
                    height: "250px",
                    objectFit: "cover",
                  }}
                />
                <div className={style.divdentrocard}>
                  <div className={style.divdentrocard_esq}>
                    <h4 className={style.divdentrocard_esq_titulo}>{livro.titulo} </h4>
                    <p className={style.divdentrocard_esq_paragrafo}>{livro.autor}</p>
                  </div>
                  <div className={style.divdentrocard_dir}>
                    <p>R$ {livro.preco}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

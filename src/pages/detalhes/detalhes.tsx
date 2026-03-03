import Header from "../../components/header/header";
import foto1 from "../../assets/Logo.png";
import foto2 from "../../assets/Profile.png";
import foto3 from "../../assets/Shop.png";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import style from "./detalhes.module.css"

interface Livro {
  id: string;
  titulo: string;
  autor: string;
  genero: string;
  preco: number;
  sinopse: string;
  capa: string;
}

export default function Detalhe() {
  const { id } = useParams();

  const [livro, setLivro] = useState<Livro | null>(null);

  useEffect(() => {
    if (!id) return;

    axios
      .get(`http://localhost:3001/livros/${id}`)
      .then((response) => setLivro(response.data))
      .catch((error) => console.error("Erro:", error));
  }, [id]);

  if (!livro) return <p>Carregando...</p>;

  return (
    <div className={style.divprincipal}>
      <Header foto1={foto1} foto2={foto2} foto3={foto3} />

      <div className={style.divgeral} >
        <div>
          <img src={livro.capa} alt=""className={style.divfilho} />
        </div>

        <div>
          <h2>{livro.titulo}</h2>
          <h3>{livro.autor}</h3>

          <p> sinopse </p>
          <p>{livro.sinopse}</p>
        </div>
      </div>
    </div>
  );
}

import axios from "axios";
import { useEffect, useState } from "react";
import style from "./home.module.css";
import { Link } from "react-router-dom";
import Header from "../../components/header/header";

import foto1 from "../../assets/Logo.png";
import foto2 from "../../assets/Profile.png";
import foto3 from "../../assets/Shop.png";
import bunner from "../../assets/Banner Area.png";

interface Livro {
  id: string;
  titulo: string;
  autor: string;
  genero: string;
  preco: number;
  sinopse: string;
  capa: string;
}

export default function Home() {
  const [livrosPorGenero, setLivrosPorGenero] = useState<
    Record<string, Livro[]>
  >({});

  useEffect(() => {
    axios
      .get("http://localhost:3001/livros")
      .then((res) => organizarPorGenero(res.data))
      .catch((err) => console.log(err));
  }, []);

  function organizarPorGenero(lista: Livro[]) {
    const agrupados: Record<string, Livro[]> = {};

    lista.forEach((livro) => {
      if (!agrupados[livro.genero]) {
        agrupados[livro.genero] = [];
      }

      if (agrupados[livro.genero].length < 4) {
        agrupados[livro.genero].push(livro);
      }
    });

    setLivrosPorGenero(agrupados);
  }

  return (
    <div className={style.geral}>
      <Header foto1={foto1} foto2={foto2} foto3={foto3} />

      <img src={bunner} alt="" className={style.estiloImagem} />

      <div className={style.divmae}>
        {Object.entries(livrosPorGenero).map(([genero, livros]) => (
          <div key={genero}>
            <div className={style.divsuperior}>
              <h2> <img src="" alt="" /> { genero}</h2>
              <div>

                <Link to={`/genero/${genero}`} className={style.vermais}>Ver mais</Link>
                
              </div>
            </div>

            <div className={style.separar}>
              {livros.map((livro) => (
                <div key={livro.id} className={style.divfilho}>

                 

                 <Link to={`/detalhes/${livro.id}`}>

                  <img src={livro.capa} alt={livro.titulo} width="100" />
                  </Link>


                  <div className={style.divb}>
                    <div className={style.diva}>
                      <p className={style.titulo}> {livro.titulo}</p>
                      <p className={style.autor}> {livro.autor}</p>
                    </div>
                    <p className={style.preco}>R$ {livro.preco}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

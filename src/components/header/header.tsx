import { Link } from "react-router-dom";
import style from "./header.module.css"

interface haderprops{
    foto1:string
    foto2:string
    foto3:string

}

export default function Header(props:haderprops) {
  return ( 

    <div className={style.imagens}>
      <div className={style.divesq}>
        <Link to="/">
          <img src={props.foto1} alt="#" />
        </Link>
      </div>
      <div className={style.divdir}>
        <Link to="/login">
          <img src={props.foto2} alt="#" />
        </Link>
        <Link to="#">
          <img src={props.foto3} alt="#" />
        </Link>
      </div>
    </div>
  );
}

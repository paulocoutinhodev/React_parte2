import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/home/home";
import Generos from "./pages/generos/generos";
import Detalhe from "./pages/detalhes/detalhes";
import Login from "./pages/Login/login";
const router=createBrowserRouter(
    [
        {
            path:"/",
            element:<Home/>
        }
    ,
     {
            path:"/genero/:nome",
            element:<Generos/>
        },
        {
            path:"/detalhes/:id",
            element:<Detalhe/>
        },{
            path:"/login",
            element:<Login/>
        }
    ]
)

export default router;
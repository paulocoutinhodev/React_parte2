import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import z, { promise } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";

interface propsestilo {
  estilo1: string;
  estilo2: string;
  foto: string;
  botoes: string;
  foto2:string
}

const userSchema = z.object({
  password: z
    .string()
    .nonempty("Senha não pode ser vazia")
    .min(6, "A senha deve ter no minimo 6 caracteres."),
  email: z
    .string()
    .nonempty("Senha não pode ser vazia")
    .refine((value) => z.string().email().safeParse(value).success, {
      message: "O email não é valido",
    }),
});
type User = z.infer<typeof userSchema>;
export default function ComponenteLogin(props: propsestilo) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<User>({ resolver: zodResolver(userSchema) });

  const navigate = useNavigate();
  async function createUse(data: User) {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    reset();
    navigate("/");
  }

  return (
    <div className={props.estilo1}>
      <div><img src={props.foto2} alt="" /></div>
      <Link to="/">
        <img src={props.foto} alt="#" />
      </Link>

      <div>
        <p>Bem vindo(a)!</p>
        <p>Entre na sua conta</p>
      </div>
      <form
        action=""
        className={props.estilo2}
        onSubmit={handleSubmit(createUse)}
      >
        <input
          type="email"
          placeholder="Digite aqui o seu email."
          {...register("email")}
        />
        {errors.email && <span>{errors.email.message}</span>}

        <input
          type="password"
          placeholder=" Digite aqui a seua senha"
          {...register("password")}
        />
        {errors.password && <span>{errors.password.message}</span>}

        <div className={props.botoes}>
          <button disabled={isSubmitting}>Entrar</button>
        </div>
      </form>
    </div>
  );
}

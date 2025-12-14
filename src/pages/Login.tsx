import { useForm } from "react-hook-form";
import { useAuth } from "../hooks/useAuth";
import { toast } from "react-toastify";

interface LoginForm {
  email: string;
  password: string;
}

export default function Login() {
  const { register, handleSubmit } = useForm<LoginForm>();
  const { login } = useAuth();

  const onSubmit = async (data: LoginForm) => {
    try {
      await login(data.email, data.password);
      toast.success("Bienvenida");
    } catch {
      toast.error("Credenciales inválidas");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-indigo-50">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-xl shadow-xl w-96 space-y-4"
      >
        <h2 className="text-xl font-bold">Login</h2>

        <input
          {...register("email")}
          placeholder="Email"
          className="input input-bordered w-full p-1.5"
        />

        <input
          type="password"
          {...register("password")}
          placeholder="Password"
          className="input input-bordered w-full p-1.5"
        />

        <button className="btn btn-primary w-full cursor-pointer bg-indigo-600 text-white rounded-2xl p-1.5">
          Continue
        </button>
      </form>
    </div>
  );
}

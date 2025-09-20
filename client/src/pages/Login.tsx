import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { api } from "../lib/api";
import { useDispatch } from "react-redux";
import { setCredentials } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";

const schema = z.object({ email: z.string().email(), password: z.string().min(6) });
type Form = z.infer<typeof schema>;

export default function Login() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Form>({ resolver: zodResolver(schema) });
  const dispatch = useDispatch(); const nav = useNavigate();

  const onSubmit = async (data: Form) => {
    const res = await api.post("/auth/login", data);
    dispatch(setCredentials({ token: res.data.access_token, user: res.data.user }));
    nav("/invoices");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-sm space-y-3 bg-white p-6 rounded-2xl shadow">
        <h1 className="text-xl font-semibold">Login</h1>
        <input className="w-full border p-2 rounded" placeholder="Email" {...register("email")} />
        {errors.email && <p className="text-red-600 text-sm">{errors.email.message}</p>}
        <input className="w-full border p-2 rounded" type="password" placeholder="Password" {...register("password")} />
        {errors.password && <p className="text-red-600 text-sm">{errors.password.message}</p>}
        <button disabled={isSubmitting} className="w-full py-2 rounded bg-black text-white">
          {isSubmitting ? "..." : "Sign in"}
        </button>
        <p className="text-sm text-gray-500">demo: test@example.com / password123</p>
      </form>
    </div>
  );
}

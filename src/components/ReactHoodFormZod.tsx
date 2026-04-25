import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z
    .object({
        email: z.string().email("Invalid email address"),
        password: z
            .string()
            .min(5, "Password must be at least 5 characters")
            .max(10, "Password must be at most 10 characters"),
        confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Password & Confirm Password Must Match",
        path: ["confirmPassword"],
    });

type FormData = z.infer<typeof schema>;

export function ReactHookFormZod() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const onSubmit = async (data: FormData) => {
        await new Promise((r) => setTimeout(r, 1000));
        console.log(data);
        reset();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3 rounded-lg p-6">
            <input
                {...register("email")}
                type="email"
                placeholder="Email"
                className="rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            {errors.email && <p className="text-red-500">{errors.email.message}</p>}

            <input
                {...register("password")}
                type="password"
                placeholder="Password"
                className="rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            {errors.password && <p className="text-red-500">{errors.password.message}</p>}

            <input
                {...register("confirmPassword")}
                type="password"
                placeholder="Confirm Password"
                className="rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            {errors.confirmPassword && (
                <p className="text-red-500">{errors.confirmPassword.message}</p>
            )}

            <button
                type="submit"
                disabled={isSubmitting}
                className="cursor-pointer rounded-md bg-blue-500 py-2 text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:bg-gray-400"
            >
                Submit
            </button>
        </form>
    );
}

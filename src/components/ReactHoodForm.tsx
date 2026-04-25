import { useState } from "react";
import { useForm, type FieldValues } from "react-hook-form";

export function ReactHookForm() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
        getValues,
    } = useForm();

    const onSubmit = async function (data: FieldValues) {
        await new Promise((resolve) => setTimeout(resolve, 1000));

        console.log(data);
        reset();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3 rounded-lg p-6">
            <input
                {...register("email", {
                    required: true,
                })}
                type="email"
                placeholder="Email"
                className="rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            {errors.email && <p className="text-red-500">{`${errors.email.message}`}</p>}

            <input
                {...register("password", {
                    required: true,
                    minLength: { value: 5, message: "Password must be at least 5 characters" },
                    maxLength: { value: 10, message: "Password must be at most 10 characters" },
                })}
                type="password"
                placeholder="Password"
                className="rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />

            {errors.password && <p className="text-red-500">{`${errors.password.message}`}</p>}

            <input
                {...register("confirmPassword", {
                    required: "Confirm Password is required",
                    validate: function (value) {
                        if (value === getValues("password")) return true;
                        else return "Password & Confirm Password Must Match";
                    },
                })}
                type="password"
                placeholder="Confirm Password"
                className="rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />

            {errors.confirmPassword && (
                <p className="text-red-500">{`${errors.confirmPassword?.message}`}</p>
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

import { useState } from "react";

export function TraditionalForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPass, setConfirmPass] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState<string[]>([]);

    const handleSubmit = async function (e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setIsSubmitting(true);

        if (password !== confirmPass) {
            setErrors(["Password and confirm pasword must match"]);
            setIsSubmitting(false);
            return;
        }

        // Submit the form
        await new Promise((resolve) => setTimeout(resolve, 1000));

        setEmail("");
        setPassword("");
        setConfirmPass("");
        setErrors([]);
        setIsSubmitting(false);
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 rounded-lg p-6">
            {errors.length > 0 && (
                <ul>
                    {errors.map(function (error) {
                        return (
                            <li key={error} className="rounded bg-red-100 px-4 py-2 text-red-500">
                                {error}
                            </li>
                        );
                    })}
                </ul>
            )}
            <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                minLength={5}
                maxLength={100}
                type="email"
                placeholder="Email"
                className="rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />

            <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={5}
                maxLength={10}
                type="password"
                placeholder="Password"
                className="rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />

            <input
                value={confirmPass}
                onChange={(e) => setConfirmPass(e.target.value)}
                required
                type="password"
                placeholder="Confirm Password"
                className="rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />

            <button
                type="submit"
                className="cursor-pointer rounded-md bg-blue-500 py-2 text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:bg-gray-400"
            >
                Submit
            </button>
        </form>
    );
}

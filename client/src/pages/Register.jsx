import { useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

const Register = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await api.post("/auth/register", form);
            window.location = "/login";
        } catch (err) {
            setError(
                err.response?.data?.message || "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form
                onSubmit={handleSubmit}
                className="
                    bg-gray-100
                    p-8 rounded-2xl
                    shadow-[0_10px_30px_rgba(0,0,0,0.15)]
                    w-[90%] max-w-sm
                    space-y-5
                "
            >
                <h2 className="text-2xl font-bold text-center text-gray-800">
                    Create Account
                </h2>

                {/* ERROR MESSAGE */}
                {error && (
                    <div className="bg-red-100 text-red-700 text-sm px-4 py-2 rounded-lg">
                        {error}
                    </div>
                )}

                <input
                    required
                    placeholder="Full Name"
                    className="
                        w-full px-4 py-3 rounded-xl
                        bg-white shadow-inner
                        focus:outline-none focus:ring-2 focus:ring-green-500
                    "
                    onChange={e =>
                        setForm({ ...form, name: e.target.value })
                    }
                />

                <input
                    required
                    type="email"
                    placeholder="Email"
                    className="
                        w-full px-4 py-3 rounded-xl
                        bg-white shadow-inner
                        focus:outline-none focus:ring-2 focus:ring-green-500
                    "
                    onChange={e =>
                        setForm({ ...form, email: e.target.value })
                    }
                />

                <input
                    required
                    type="password"
                    placeholder="Password"
                    className="
                        w-full px-4 py-3 rounded-xl
                        bg-white shadow-inner
                        focus:outline-none focus:ring-2 focus:ring-green-500
                    "
                    onChange={e =>
                        setForm({ ...form, password: e.target.value })
                    }
                />

                <button
                    disabled={loading}
                    className="
                        w-full py-3 rounded-xl font-semibold text-white
                        bg-green-600 hover:bg-green-700
                        shadow-lg transition
                        disabled:opacity-60
                    "
                >
                    {loading ? "Creating account..." : "Register"}
                </button>

                <p className="text-center text-sm text-slate-600 dark:text-slate-400">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-green-600 hover:underline font-medium"
                    >
                        Sign in
                    </Link>
                </p>
            </form>
        </div>
    );
};

export default Register;

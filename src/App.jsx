import { useState } from "react";
import { FaRegEyeSlash, FaRegEye } from "react-icons/fa";

export default function SignIn() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Email:", email, "Password:", password);
        setEmail("");
        setPassword("");
    };

    const handleCaptureEmail = (e) => setEmail(e.target.value);
    const handleCapturePassword = (e) => setPassword(e.target.value);
    const handleManage = () => setShowPassword(!showPassword);

    return (
        <div className="flex min-h-screen flex-col justify-center px-6 py-12 lg:px-8 bg-black">
            <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                <img
                    src="https://png.pngtree.com/png-vector/20250813/ourmid/pngtree-black-and-white-logo-with-dripping-water-design-png-image_17103444.webp"
                    alt="Your Company"
                    className="mx-auto h-20 w-auto cursor-pointer"
                />
                <h2 className="mt-10 text-center text-2xl font-bold tracking-tight text-white">
                    Sign in to your account
                </h2>
            </div>

            <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-gray-100"
                        >
                            Email address
                        </label>
                        <div className="mt-2">
                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={email}
                                onChange={handleCaptureEmail}
                                required
                                autoComplete="email"
                                placeholder="Enter your email"
                                className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-white sm:text-sm"
                            />
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center justify-between">
                            <label
                                htmlFor="password"
                                className="block text-sm font-medium text-gray-100"
                            >
                                Password
                            </label>
                            <div className="text-sm">
                                <a
                                    href="#"
                                    className="font-semibold text-white hover:text-gray-400"
                                >
                                    Forgot password?
                                </a>
                            </div>
                        </div>
                        <div className="mt-2 relative">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={password}
                                onChange={handleCapturePassword}
                                required
                                autoComplete="current-password"
                                placeholder="Enter your password"
                                className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-white sm:text-sm"
                            />
                            {showPassword ? (
                                <FaRegEye
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
                                    onClick={handleManage}
                                />
                            ) : (
                                <FaRegEyeSlash
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
                                    onClick={handleManage}
                                />
                            )}
                        </div>
                    </div>
                    <div>
                        <button
                            type="submit"
                            className="flex w-full justify-center rounded-md bg-white px-3 py-1.5 text-sm font-semibold text-black hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
                        >
                            Sign in
                        </button>
                    </div>
                </form>

                <p className="mt-10 text-center text-sm text-gray-400">
                    Not a member?{" "}
                    <a
                        href="#"
                        className="font-semibold text-white hover:text-gray-400"
                    >
                        Sing up now
                    </a>
                </p>
            </div>
        </div>
    );
}

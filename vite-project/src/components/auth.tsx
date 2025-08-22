import React, { useState } from "react";
import supabase from "../supabase";

interface ConfirmationProps {
  isConfirm: boolean;
  message: string;
  error?: boolean;
}

function AuthForm({ setLogin }: { setLogin: (value: boolean) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [confirm, setConfirm] = useState<ConfirmationProps>({
    isConfirm: false,
    message: "",
    error: false
  });
  const [magicLink, setMagicLink] = useState(false);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();


    let { data, error } = !magicLink ? await supabase.auth.signInWithPassword({ email, password }) : await supabase.auth.signInWithOtp({ email });
    
    if (error) {
      setConfirm({ isConfirm: true, message: error.message, error: true });
    } else {
      let msg = null;
      if (!data?.user?.identities?.length) {
        msg = "Check your email for the confirmation link!";
      } else {
        msg = `${data?.user?.identities && data?.user?.identities[0]?.identity_data?.email} is successfully login`;
      }
      setConfirm({ isConfirm: true, message: msg });
      setMagicLink(false);
    }

  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      let { data, error } = await supabase.auth.signUp({ email, password });

      if (data?.user?.identities && data.user.identities.length > 0) {
        setConfirm({ isConfirm: true, message: "Check your email for the confirmation link!" });
      } else {
        setConfirm({ isConfirm: true, message: "User email already exists! Please login." });
      }
      if (error) throw new Error("Error Sign Up");
    } catch (error) {

      console.error('Signup error:', error);

      setConfirm({
        isConfirm: true,
        message: error instanceof Error ? error.message : 'An unknown error occurred'
      });

    }

  };

  return (
    <div className="bg-gray-100 flex items-center justify-center">
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl">
          <div className="p-8">
            {/* Toggle Tabs */}
            <div className="flex justify-center mb-8">
              <button
                onClick={() => setIsLogin(true)}
                className={`px-6 py-2 font-medium hover:cursor-pointer ${isLogin && "bg-gray-500 rounded-md text-white"
                  }`}
              >
                Sign In
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`px-6 py-2 font-medium hover:cursor-pointer ${!isLogin && "bg-gray-500 rounded-md text-white"}`}
              >
                Sign Up
              </button>
            </div>

            {confirm && (
              <div className="text-center">
                <p className={`${confirm.error ? "text-red-600" : "text-green-600"}`}>{confirm.message}</p>
              </div>
            )}

            {/* Login Form */}
            {isLogin && (
              <form className="space-y-6">
                <h2 className="text-2xl font-bold text-center text-gray-800">
                  Welcome Back
                </h2>
                <div>
                  <label className="flex justify-between text-sm font-medium text-gray-700">
                    <span>Email</span>
                    <button
                      onClick={() => setMagicLink(true)}
                      className="underline underline-offset-4 text-sm font-medium text-blue-500 tracking-wide hover:text-blue-700 hover:cursor-pointer">Sign In with magic link via email</button>
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm 
                    focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                {!magicLink && <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Password
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm 
                    focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <input
                        id="remember-me"
                        type="checkbox"
                        className="h-4 w-4 text-blue-500 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <label
                        htmlFor="remember-me"
                        className="ml-2 block text-sm text-gray-700"
                      >
                        Remember me
                      </label>
                    </div>
                    <a
                      href="#"
                      className="text-sm font-medium text-blue-500 hover:text-blue-700"
                    >
                      Forgot password?
                    </a>
                  </div>
                </>
                }
                <button
                  type="submit"
                  onClick={handleSignIn}
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm 
                  text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 focus:outline-none 
                  focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Sign in
                </button>
              </form>
            )}

            {/* Signup Form */}
            {!isLogin && (
              <form className="space-y-6">
                <h2 className="text-2xl font-bold text-center text-gray-800">
                  Create Account
                </h2>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm 
                    focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm 
                    focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <button
                  onClick={handleSignUp}
                  type="submit"
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm 
                  text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 focus:outline-none 
                  focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Create Account
                </button>
              </form>
            )}

            {/* Social Login */}
            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">Or continue with</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;

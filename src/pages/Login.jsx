import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

import {
  HeartPulse,
  Mail,
  Lock,
  Eye,
  EyeOff
} from "lucide-react";

export default function Login({
  setShowRegister,
  setLoggedIn
}) {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [showPassword,setShowPassword] = useState(false);
  const [loading,setLoading] = useState(false);
  const [message,setMessage] = useState("");

  const handleLogin = async () => {

    try {

      setLoading(true);

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      setMessage("✅ Login Successful");

      setTimeout(() => {

        setLoggedIn(true);

      },1000);

    }
    catch(error){

      setMessage(error.message);

    }

    setLoading(false);
  };

  return (

    <div className="min-h-screen flex bg-slate-950">

      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-cyan-500 via-blue-600 to-violet-700 items-center justify-center text-white">

        <div className="max-w-md">

          <HeartPulse size={80} />

          <h1 className="text-6xl font-black mt-6">
            MedAI Pro
          </h1>

          <p className="mt-4 text-xl opacity-90">
            AI Powered Healthcare Platform
          </p>

        </div>

      </div>

      <div className="flex-1 flex items-center justify-center p-8">

        <div className="w-full max-w-md bg-slate-900 rounded-3xl p-10 border border-slate-800">

          <h2 className="text-4xl font-bold text-white">
            Welcome Back
          </h2>

          <p className="text-slate-400 mt-2">
            Login to continue
          </p>

          <div className="mt-8 relative">

            <Mail
              className="absolute left-4 top-4 text-slate-400"
              size={18}
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e)=>
                setEmail(e.target.value)
              }
              className="w-full bg-slate-800 text-white p-4 pl-12 rounded-xl"
            />

          </div>

          <div className="mt-5 relative">

            <Lock
              className="absolute left-4 top-4 text-slate-400"
              size={18}
            />

            <input
              type={
                showPassword
                ? "text"
                : "password"
              }
              placeholder="Password"
              value={password}
              onChange={(e)=>
                setPassword(e.target.value)
              }
              className="w-full bg-slate-800 text-white p-4 pl-12 rounded-xl"
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
              className="absolute right-4 top-4 text-white"
            >
              {
                showPassword
                ? <EyeOff size={18}/>
                : <Eye size={18}/>
              }
            </button>

          </div>

          <button
            onClick={handleLogin}
            className="w-full mt-6 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold"
          >
            {
              loading
              ? "Signing In..."
              : "Login"
            }
          </button>

          {message && (

            <div className="mt-4 text-center text-green-400">
              {message}
            </div>

          )}

          <div className="mt-8 text-center text-slate-400">

            Don't have an account?

            <button
              onClick={() =>
                setShowRegister(true)
              }
              className="ml-2 text-cyan-400 font-semibold"
            >
              Register
            </button>

          </div>

        </div>

      </div>

    </div>

  );
}
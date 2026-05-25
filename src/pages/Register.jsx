import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  updateProfile
} from "firebase/auth";

import { auth } from "../firebase";

import {
  HeartPulse,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff
} from "lucide-react";

export default function Register({
  setShowRegister,
  setLoggedIn
}) {

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [showPassword,setShowPassword] = useState(false);
  const [message,setMessage] = useState("");
  const [loading,setLoading] = useState(false);

  const register = async () => {

    if(!name || !email || !password){
      setMessage("Please fill all fields");
      return;
    }

    try{

      setLoading(true);

      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

      await updateProfile(
        userCredential.user,
        {
          displayName:name
        }
      );

      setMessage(
        "✅ Registration Successful"
      );

      setTimeout(()=>{

        if(setLoggedIn){
          setLoggedIn(true);
        }

      },1000);

    }
    catch(error){

      setMessage(
        error.message
      );

    }

    setLoading(false);
  };

  return(

    <div className="min-h-screen flex bg-slate-950">

      {/* LEFT PANEL */}

      <div className="hidden lg:flex w-1/2 relative overflow-hidden">

        <div className="absolute inset-0 bg-gradient-to-br from-violet-600 via-blue-600 to-cyan-500" />

        <div className="absolute w-[500px] h-[500px] bg-cyan-400 rounded-full blur-[160px] opacity-30 top-0 left-0" />

        <div className="absolute w-[400px] h-[400px] bg-violet-500 rounded-full blur-[160px] opacity-30 bottom-0 right-0" />

        <div className="relative z-10 flex flex-col justify-center px-16 text-white">

          <HeartPulse size={80} />

          <h1 className="text-6xl font-black mt-6">
            MedAI Pro
          </h1>

          <p className="mt-6 text-xl opacity-90">
            Join The Future Of AI Healthcare
          </p>

          <div className="mt-10 space-y-4">

            <div className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl">
              AI Medical Assistant
            </div>

            <div className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl">
              Intelligent Report Analysis
            </div>

            <div className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl">
              Medical Image Diagnostics
            </div>

          </div>

        </div>

      </div>

      {/* RIGHT PANEL */}

      <div className="flex-1 flex justify-center items-center p-8">

        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-10 shadow-2xl">

          <h2 className="text-4xl text-white font-bold">
            Create Account
          </h2>

          <p className="text-slate-400 mt-2">
            Create your MedAI workspace
          </p>

          <div className="mt-8 space-y-5">

            <div className="relative">

              <User
                size={18}
                className="absolute left-4 top-4 text-slate-400"
              />

              <input
                value={name}
                onChange={(e)=>
                  setName(e.target.value)
                }
                placeholder="Full Name"
                className="w-full bg-slate-800 text-white p-4 pl-12 rounded-xl border border-slate-700 outline-none"
              />

            </div>

            <div className="relative">

              <Mail
                size={18}
                className="absolute left-4 top-4 text-slate-400"
              />

              <input
                type="email"
                value={email}
                onChange={(e)=>
                  setEmail(e.target.value)
                }
                placeholder="Email Address"
                className="w-full bg-slate-800 text-white p-4 pl-12 rounded-xl border border-slate-700 outline-none"
              />

            </div>

            <div className="relative">

              <Lock
                size={18}
                className="absolute left-4 top-4 text-slate-400"
              />

              <input
                type={
                  showPassword
                  ? "text"
                  : "password"
                }
                value={password}
                onChange={(e)=>
                  setPassword(e.target.value)
                }
                placeholder="Password"
                className="w-full bg-slate-800 text-white p-4 pl-12 rounded-xl border border-slate-700 outline-none"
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

          </div>

          <button
            onClick={register}
            className="mt-8 w-full py-4 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-bold"
          >
            {
              loading
              ? "Creating Account..."
              : "Create Account"
            }
          </button>

          {message && (

            <div className="mt-4 text-center text-green-400">
              {message}
            </div>

          )}

          <div className="mt-8 text-center text-slate-400">

            Already have an account?

            <button
              onClick={() =>
                setShowRegister(false)
              }
              className="ml-2 text-cyan-400 font-semibold"
            >
              Login
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}
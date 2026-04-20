import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, LogIn, Eye, EyeOff, Globe2, Activity, ShieldCheck } from "lucide-react";
import { useFormik } from "formik";
import * as Yup from "yup";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false); 
  const [errorMsg, setErrorMsg] = useState("");  //store login errors

  const validationSchema = Yup.object({
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  const formik = useFormik({

    initialValues: { email: "", password: "", role: "user" }, 
    validationSchema,
    validateOnBlur: true,
    validateOnChange: true,

    // runs when form is submitted
    onSubmit: (values) => {
      // calling an API
      fetch("https://69e084f529c070e6597b93bb.mockapi.io/users")
        .then((res) => res.json()) //converted res to json data
        .then((users) => {  //get users array
          // loops through array check email and password 
          const foundUser = users.find(
            (u) => u.email === values.email && u.password === values.password
          );
          // if user found store data
          if (foundUser) {
            localStorage.setItem("user", JSON.stringify(foundUser));
            // store role for permission
            localStorage.setItem("role", values.role);
            // store fake token to keep user logged in
            localStorage.setItem("token", "mock-token");
            navigate("/home");
          } else {
            setErrorMsg("Invalid email or password");
          }
        })
        .catch((err) => console.error(err));
    },
  });

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-linear-to-br from-sky-400 via-blue-500 to-indigo-600 font-sans">
      
      {/* Background Icon Animation (Slow Spin) */}
      <div className="absolute -bottom-20 -left-20 text-white/10 hidden lg:block animate-[spin_120s_linear_infinite]">
        <Globe2 size={600} strokeWidth={1} />
      </div>

      <div className="relative z-10 h-full flex items-center justify-center p-4">
        <div className="w-full max-w-6xl grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT: Header with Slide-In Animation */}
          <div className="hidden md:block animate-[fadeInLeft_0.8s_ease-out]">
            <div className="flex items-center gap-2 mb-6 text-sky-200">
               <Activity size={28} className="animate-pulse" />
               <span className="font-bold text-lg tracking-[0.2em]">WORLD CONNECT</span>
            </div>
            <h1 className="text-7xl text-white font-black mb-6 tracking-tight leading-[0.9]">
              Login to <br />
              <span className="text-sky-300 italic">Continue</span>
            </h1>
            <p className="text-blue-50 text-lg font-medium max-w-sm opacity-90">
              Your gateway to global currency markets and real-time world news updates.
            </p>
          </div>

          {/* RIGHT: CARD with Fade-Up Animation */}
          <div className="animate-[fadeInUp_1s_ease-out] bg-sky-100 border border-white/40 rounded-[2.5rem] p-10 lg:p-14 shadow-2xl transition-all">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-blue-900">Log In</h2>
              <p className="text-blue-600/70 font-medium">Access your global dashboard</p>
            </div>

            <form onSubmit={formik.handleSubmit} className="space-y-6">

              {/* ROLE SELECTION */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-blue-900/60 font-bold text-[11px] uppercase tracking-widest ml-1">
                  <ShieldCheck size={14} className="text-blue-500" /> Access Level
                </label>
                <select 
                  name="role"
                  value={formik.values.role}
                  onChange={formik.handleChange}
                  className="w-full bg-blue-100/50 border border-blue-200 rounded-2xl px-5 py-4 text-blue-900 font-bold focus:outline-none focus:border-blue-500 transition-all cursor-pointer appearance-none"
                >
                  <option value="user">Standard User</option>
                  <option value="admin">Administrator</option>
                </select>
              </div>

              {/* EMAIL */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-blue-900/60 font-bold text-[11px] uppercase tracking-widest ml-1">
                  <Mail size={14} className="text-blue-500" /> User Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formik.values.email}
                  onChange={(e) => {
                    formik.handleChange(e);
                    setErrorMsg(""); 
                  }}
                  placeholder="name@world.com"
                   onBlur={formik.handleBlur}
                  className="w-full bg-blue-100/50 border border-blue-200 rounded-2xl px-5 py-4 text-blue-900 placeholder-blue-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-200 transition-all"
                />
                {formik.touched.email && formik.errors.email && (
                  <p className="text-red-500 text-xs mt-1 ml-1 font-semibold">{formik.errors.email}</p>
                )}
              </div>

              {/* PASSWORD */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-blue-900/60 font-bold text-[11px] uppercase tracking-widest ml-1">
                  <Lock size={14} className="text-blue-500" /> Password
                </label>
                <div className="relative group">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formik.values.password}
                    onChange={(e) => {
                      formik.handleChange(e);
                      setErrorMsg("");
                    }}
                    placeholder="••••••••"
                     onBlur={formik.handleBlur} 
                    className="w-full bg-blue-100/50 border border-blue-200 rounded-2xl px-5 py-4 pr-12 text-blue-900 placeholder-blue-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-200 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-400 hover:text-blue-600 transition-transform active:scale-90"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {formik.touched.password && formik.errors.password && (
                  <p className="text-red-500 text-xs mt-1 ml-1 font-semibold">{formik.errors.password}</p>
                )}
              </div>

              {/* ACTION BUTTON */}
              <button 
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl flex justify-center items-center gap-2 shadow-lg shadow-blue-400/30 transition-all active:scale-95 mt-4 cursor-pointer"
              >
                Log In <LogIn size={18} />
              </button>

              {errorMsg && (
                <p className=" text-red-600 text-sm text-center font-bold bg-red-100/50 py-2 rounded-xl border border-red-200">
                  {errorMsg}
                </p>
              )}

              <div className="flex justify-center items-center pt-6 border-t border-blue-200/50">
                <p className="text-blue-900/50 text-sm font-medium">
                  Don't have an account?{" "}   
                  <Link to="/signup" className="text-blue-600 font-bold hover:underline decoration-2 underline-offset-4 ml-1">
                    Sign Up
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeInLeft { from { opacity: 0; transform: translateX(-50px); } to { opacity: 1; transform: translateX(0); } }
      `}</style>
    </div>
  );
};

export default Login;
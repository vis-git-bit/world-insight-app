import React from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, User, MapPin, CheckSquare, Globe2, Activity, ChevronRight } from "lucide-react";
import { useFormik } from "formik";
import * as Yup from "yup";

const Signup = () => {
  const navigate = useNavigate();


  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    city: Yup.string().required("City is required"),
    password: Yup.string()
      .min(6, "Minimum 6 characters")
      .required("Password is required"),
    gender: Yup.string().required("Select gender"),
    interests: Yup.array().min(1, "Select at least one interest"),
    terms: Yup.boolean().oneOf([true], "Accept Terms & Conditions"),  //boolean (true) means must accept a term (only true is valid )
  });

 
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      city: "",
      password: "",
      gender: "",
      interests: [],  //array
      terms: false,   //boolean
      validateOnBlur: true,
      validateOnChange: true,
    },
    validationSchema,
    onSubmit: (values) => {
      const userData = {
        name: values.name,
        email: values.email,
        password: values.password,
        city: values.city,
        gender: values.gender,
        interests: values.interests,
      };
      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("role", "user");
      localStorage.setItem("token", "signup-token");  //fake login token 
      navigate("/home");  
    },
  });

  return (
    <div className="relative min-h-screen w-screen overflow-x-hidden bg-linear-to-br from-sky-400 via-blue-500 to-indigo-600 font-sans">
      
      {/* Background Icon Animation (Slow Spin - Matching Login) */}
      <div className="absolute -bottom-20 -left-20 text-white/10 hidden lg:block animate-[spin_120s_linear_infinite] pointer-events-none">
        <Globe2 size={600} strokeWidth={1} />
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4 lg:p-8">
        <div className="w-full max-w-6xl grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT SIDE: Slide-In Animation */}
          <div className="hidden md:block animate-[fadeInLeft_0.8s_ease-out]">
            <div className="flex items-center gap-2 mb-6 text-sky-200">
               <Activity size={28} className="animate-pulse" />
               <span className="font-bold text-lg tracking-[0.2em]">WORLD CONNECT</span>
            </div>
            <h1 className="text-7xl lg:text-8xl text-white font-black mb-6 tracking-tight leading-[0.9]">
              Join Us <br />
              <span className="text-sky-300 italic font-light">Today</span>
            </h1>
            <p className="text-blue-50 text-lg font-medium max-w-sm opacity-90">
              Create your account to unlock real-time financial tracking and global news insights.
            </p>
          </div>

          {/* RIGHT SIDE FORM: Fade-Up Animation */}
          {/* connect formik with form */}
          <form onSubmit={formik.handleSubmit} 
                className="animate-[fadeInUp_1s_ease-out]">
            <div className="bg-sky-50 border border-white/40 rounded-[2.5rem] p-8 md:p-10 shadow-2xl">
              
              <div className="mb-6">
                <h2 className="text-3xl font-bold text-blue-900">Create Account</h2>
                <p className="text-blue-600/70 font-medium">Start your global journey with us</p>
              </div>

              {/*  GRID FORM (2 columns) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* NAME */}
                <div className="space-y-1">
                  <label className="flex items-center gap-2 text-blue-900/60 font-bold text-[11px] uppercase tracking-widest ml-1">
                    <User size={14} className="text-blue-500" /> Name
                  </label>
                  <input
                    name="name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="w-full bg-blue-100/50 border border-blue-200 rounded-xl px-4 py-2.5 text-blue-900 placeholder-blue-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-200 transition-all hover:bg-blue-100"
                    placeholder="Full Name"
                  />
                  {formik.touched.name && formik.errors.name && (
                    <p className="text-red-500 text-[10px] font-bold uppercase ml-1">{formik.errors.name}</p>
                  )}
                </div>

                {/* EMAIL */}
                <div className="space-y-1">
                  <label className="flex items-center gap-2 text-blue-900/60 font-bold text-[11px] uppercase tracking-widest ml-1">
                    <Mail size={14} className="text-blue-500" /> Email
                  </label>
                  <input
                    name="email"
                   value={formik.values.email}
                   onChange={formik.handleChange}
                   onBlur={formik.handleBlur}
                    className="w-full bg-blue-100/50 border border-blue-200 rounded-xl px-4 py-2.5 text-blue-900 placeholder-blue-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-200 transition-all hover:bg-blue-100"
                    placeholder="Email Address"
                  />
                  {formik.touched.email && formik.errors.email && (
                    <p className="text-red-500 text-[10px] font-bold uppercase ml-1">{formik.errors.email}</p>
                  )}
                </div>

                {/* CITY */}
                <div className="space-y-1">
                  <label className="flex items-center gap-2 text-blue-900/60 font-bold text-[11px] uppercase tracking-widest ml-1">
                    <MapPin size={14} className="text-blue-500" /> City
                  </label>
                  <input
                    name="city"
                     value={formik.values.city}
                     onChange={formik.handleChange}
                     onBlur={formik.handleBlur}
                    className="w-full bg-blue-100/50 border border-blue-200 rounded-xl px-4 py-2.5 text-blue-900 placeholder-blue-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-200 transition-all hover:bg-blue-100"
                    placeholder="Current City"
                  />
                  {formik.touched.city && formik.errors.city && (
                    <p className="text-red-500 text-[10px] font-bold uppercase ml-1">{formik.errors.city}</p>
                  )}
                </div>

                {/* PASSWORD */}
                <div className="space-y-1">
                  <label className="flex items-center gap-2 text-blue-900/60 font-bold text-[11px] uppercase tracking-widest ml-1">
                    <Lock size={14} className="text-blue-500" /> Password
                  </label>
                  <input
                    name="password"
                    type="password"
                     value={formik.values.password}
                     onChange={formik.handleChange}
                     onBlur={formik.handleBlur}
                    className="w-full bg-blue-100/50 border border-blue-200 rounded-xl px-4 py-2.5 text-blue-900 placeholder-blue-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-200 transition-all hover:bg-blue-100"
                    placeholder="••••••••"
                  />
                  {formik.touched.password && formik.errors.password && (
                    <p className="text-red-500 text-[10px] font-bold uppercase ml-1">{formik.errors.password}</p>
                  )}
                </div>
              </div>

              {/*  GENDER */}
              <div className="mt-5">
                <p className="text-blue-900/60 font-bold text-[11px] uppercase tracking-widest mb-2 flex items-center gap-2">
                  <User size={14} className="text-blue-500" /> Select Gender
                </p>
                <div className="flex gap-6">
                  {['male', 'female'].map((g) => (
                    <label key={g} className="flex items-center gap-2 text-blue-900 font-medium capitalize cursor-pointer">
                      <input
                        type="radio"
                        name="gender"
                        value={g}  //sets the value
                        checked={formik.values.gender === g}  //select the button only if selected gender equals the options 
                        onChange={formik.handleChange}
                        className="w-4 h-4 accent-blue-600"
                      /> {g}
                    </label>
                  ))}
                </div>
                {formik.touched.gender && formik.errors.gender && (
                  <p className="text-red-500 text-[10px] font-bold uppercase mt-1">{formik.errors.gender}</p>
                )}
              </div>

              {/* INTERESTS */}
              <div className="mt-5">
                <p className="text-blue-900/60 font-bold text-[11px] uppercase tracking-widest mb-2 flex items-center gap-2">
                  <CheckSquare size={14} className="text-blue-500" /> Topics of Interest
                </p>
                <div className="grid grid-cols-2 gap-y-2">
                  {["News", "Finance", "Technology", "Sports"].map((item) => (
                    <label key={item} className="flex items-center gap-2 text-blue-900 text-sm font-medium cursor-pointer">
                      <input
                        type="checkbox"
                        name="interests"
                        value={item}
                        checked={formik.values.interests.includes(item)} //check box if item exist in selected list 
                        onChange={formik.handleChange}
                        className="w-4 h-4 rounded accent-blue-600"
                      /> {item}
                    </label>
                  ))}
                </div>
                {formik.touched.interests && formik.errors.interests && (
                  <p className="text-red-500 text-[10px] font-bold uppercase mt-1">{formik.errors.interests}</p>
                )}
              </div>

              {/*  TERMS */}
              <div className="mt-6 flex flex-col items-center">
                <label className="flex items-center gap-2 text-sm text-blue-900/70 font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    name="terms"
                    checked={formik.values.terms}  //check box if term is true
                    onChange={formik.handleChange}
                    className="w-4 h-4 accent-blue-600"
                  />
                  I accept Terms & Conditions
                </label>
                {formik.touched.terms && formik.errors.terms && (
                  <p className="text-red-500 text-[10px] font-bold uppercase mt-1">{formik.errors.terms}</p>
                )}
              </div>

              {/*  BUTTONS */}
              <div className="mt-6 space-y-3">
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-2xl flex justify-center items-center gap-2 shadow-lg shadow-blue-400/30 transition-all active:scale-95 cursor-pointer"
                >
                  Continue <ChevronRight size={18} />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    localStorage.setItem("role", "guest");
                    localStorage.setItem("token", "guest-token");
                    navigate("/home");
                  }}
                  className="w-full bg-blue-100 hover:bg-blue-200 text-blue-700 font-bold py-3.5 rounded-2xl transition-all active:scale-95 cursor-pointer"
                >
                  Continue as Guest
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Tailwind Custom Animation Config (Embedded) */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
};

export default Signup;
"use client"

import React from 'react';
import { useForm } from "react-hook-form";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { useRouter } from 'next/navigation';
import LoginWithGoogle from '../components/LoginWithGoogle';

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
const router = useRouter();
  const onSubmit = async (data) => {
    const {email, password} = data;
    const {error} = await supabase.auth.signInWithPassword({
        email,
        password
    })
    if (error) {
        console.error(error)
        return;
    }
    router.push("/dashboard");
  
  };

  const handleRegisterClick = () => {
    router.push("/register");
    console.log('Navigating to register page...');
  };

  const handleForgotPasswordClick = () => {
    router.push("/forgotPassword");
    console.log('Navigating to forgot password page...');
  };

return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12">
    
      <div className="relative w-full max-w-md">
        {/* Main card */}
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 p-8 relative">
         
          <div className="absolute inset-0  rounded-3xl opacity-10"></div>
          
          <div className="relative">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-4">
                <Lock className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold bg-blue-600 bg-clip-text text-transparent mb-2">
                Welcome Back
              </h2>
              <p className="text-gray-600">Sign in to continue building your resume</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Email Field */}
              <div className="space-y-2">
                <label className="block text-gray-700 font-medium">Email Address</label>
                <div className="relative group">
                  
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors duration-300" size={20} />
                  <input
                    type="email"
                    {...register("email", { required: "Email is required" })}
                    placeholder="you@example.com"
                    className="relative w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-200 rounded-xl focus:border-blue-600 focus:outline-none transition-all duration-300 placeholder-gray-400"
                  />
                </div>
                {errors.email && (
                  <p className="text-red-500 text-sm flex items-center mt-1">
                    <span className="w-1 h-1 bg-red-500 rounded-full mr-2"></span>
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label className="block text-gray-700 font-medium">Password</label>
                <div className="relative group">
                  <div className="absolute inset-0 bg-blue-600 rounded-xl opacity-0 group-focus-within:opacity-10 transition-opacity duration-300"></div>
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors duration-300" size={20} />
                  <input
                    type="password"
                    {...register("password", {
                      required: "Password is required",
                      minLength: { value: 6, message: "Minimum 6 characters" },
                    })}
                    placeholder="••••••••"
                    className="relative w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-200 rounded-xl focus:border-blue-600 focus:outline-none transition-all duration-300 placeholder-gray-400"
                  />
                </div>
                {errors.password && (
                  <p className="text-red-500 text-sm flex items-center mt-1">
                    <span className="w-1 h-1 bg-red-500 rounded-full mr-2"></span>
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="group relative w-full bg-blue-600 text-white py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 ease-in-out overflow-hidden"
              >
                
                <span className="relative flex items-center justify-center">
                  Sign In
                  <ArrowRight className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </button>
            </form>

            {/* Footer Links */}
            <div className="mt-8 space-y-4">
              <div className="text-center">
                <p className="text-gray-600">
                  Don't have an account?{" "}
                  <button 
                    onClick={handleRegisterClick}
                    className="text-blue-600 hover:text-blue-700 font-medium hover:underline transition-colors duration-300"
                  >
                    Create Account
                  </button>
                </p>
              </div>
              
              <div className="text-center">
                <button
                  onClick={handleForgotPasswordClick}
                  className="text-gray-500 hover:text-blue-600 font-medium hover:underline transition-colors duration-300"
                >
                  Forgot your password?
                </button>
              </div>
            </div>

            {/* Security Badge */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-center text-sm text-gray-500">
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                Secured with 256-bit encryption
              </div>
            </div>
          </div>
        </div>
          <LoginWithGoogle />

        {/* Bottom decorative element */}
        <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-blue-600 rounded-full opacity-30"></div>
      </div>
    </div>
  );

}
export default Login;
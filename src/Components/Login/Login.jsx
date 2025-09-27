import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import * as z from "zod";
import { TokenContext } from "../Context/TokenContext";

export default function Login() {
  let {token ,setToken}=useContext(TokenContext) ;

  let schema = z.object({
    email: z.string().nonempty("Email is required").email("Email not Valid"),
    password: z
      .string()
      .nonempty("Password is required")
      .regex(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
        "Password must be at least 8 characters, include uppercase, lowercase, number, and special character"
      ),
  });
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) });
  let navigate = useNavigate();
  async function onSubmit(values) {
    try {
      let { data } = await axios.post(
        "https://linked-posts.routemisr.com/users/signin",
        values
      );
            console.log(data);
            
      if (data.message == "success") {
        navigate("/");
        //save token to localstorage
localStorage.setItem("userToken", data.token);



        //save token to context
setToken(data.token);
      }

    } catch (error) {
      console.log(error.response.data.error);
      setError("root", { message: error.response.data.error });
    }
  }
  return (
    <div className="w-[50%] mx-auto shadow-lg p-5">
      <h2 className="text-blue-700 text-2xl font-bold py-8">Login</h2>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
        {/* Email */}
        <input
          {...register("email")}
          type="text"
          placeholder="Email"
          className="input input-neutral w-full"
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}

        {/* Password */}
        <input
          {...register("password")}
          type="password"
          placeholder="Password"
          className="input input-neutral w-full"
        />
        {errors.password && (
          <p className="text-red-500 text-sm">{errors.password.message}</p>
        )}

        {errors.root && (
          <p className="text-red-500 text-sm">{errors.root.message}</p>
        )}

        <button
          className="btn btn-primary cursor-pointer rounded-2xl"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Loading..." : "Login"}
        </button>
      </form>
    </div>
  );
}

import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import * as z from "zod";

export default function Register() {

  let schema=z.object({

    name: z.string().nonempty("Name is Required").min(3,"not less than 3 chars") ,
    email:z.string().nonempty("Email is required").email("Email not Valid"),
    password:z.string().nonempty("Password is required").regex( /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,"password not valid"),
    rePassword:z.string().nonempty("Password is required").regex( /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,"password not valid"),
    dateOfBirth:z.string().nonempty("date is required"),
    gender:z.enum(["male","female"]) ,

  })
  .refine((data)=>data.password==data.rePassword ,{
    message:"Password not match",
    path:["rePassword"]
  })
    const { register, handleSubmit,setError, formState: { errors,isSubmitting } } = useForm({resolver : zodResolver(schema)});
  let navigate=useNavigate();
  
  async function onSubmit(values) {
try {
        let { data } = await axios.post(
        "https://linked-posts.routemisr.com/users/signup",
        values
      );
      if(data.message=="success"){
        navigate("/login")
      }
      console.log(data);
} catch (error) {
  console.log(error.response.data.error);
  setError("root",{message:error.response.data.error}) ;
  
}}
  return (
    <div className="w-[50%] mx-auto shadow-lg p-5">
      <h2 className="text-blue-700 text-2xl font-bold py-8">Register</h2>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>

        {/* Name */}
        <input
          {...register("name" )}
          type="text"
          placeholder="Name"
          className="input input-neutral w-full"
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}

        {/* Email */}
        <input
          {...register("email")}
          type="text"
          placeholder="Email"
          className="input input-neutral w-full"
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}

        {/* Password */}
        <input
          {...register("password")}
          type="password"
          placeholder="Password"
          className="input input-neutral w-full"
        />
        {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}

        {/* Confirm Password */}
        <input
          {...register("rePassword")}
          type="password"
          placeholder="Confirm Password"
          className="input input-neutral w-full"
        />
        {errors.rePassword && <p className="text-red-500 text-sm">{errors.rePassword.message}</p>}

        {/* Date of Birth */}
        <input
          {...register("dateOfBirth")}
          type="date"
          placeholder="Birthdate"
          className="input input-neutral w-full"
        />
        {errors.dateOfBirth && <p className="text-red-500 text-sm">{errors.dateOfBirth.message}</p>}

        {/* Gender */}
        <div className="radiobox">
          <label htmlFor="male" className="pe-3">Male</label>
          <input
            {...register("gender")}
            id="male"
            type="radio"
            value="male"
            className="radio radio-primary"
          />
          <label htmlFor="female" className="px-3">Female</label>
          <input
            {...register("gender")}
            id="female"
            type="radio"
            value="female"
            className="radio radio-primary"
          />
        </div>
        {errors.gender && <p className="text-red-500 text-sm">{errors.gender.message}</p>}
        {errors.root && <p className="text-red-500 text-sm">{errors.root.message}</p>}

        <button className="btn btn-primary cursor-pointer rounded-2xl" type="submit" disabled={isSubmitting}>
     {isSubmitting?"Loading...":"SignUP"}
        </button>
  
      </form>
    </div>
  );
}

import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { setToogle } from "../feature/ToggleSlice";
import { useState } from "react";
const Register = () => {
  const [RegisterUser, setRegisterUser] = useState(
    ()=> JSON.parse(localStorage.getItem(" reg user")) ||[]
  )
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const formSubmit = (data) => {
    console.log(data);
    reset();
    let arr  = [...RegisterUser ,data]
    localStorage.setItem("reg user",  JSON.stringify(arr))
    setRegisterUser(arr)
      dispatch(setToogle(true));
  };
  return (
    <div className="bg-neutral-200 px-10 py-10 rounded-2xl w-90 h-auto">
      <h1 className=" text-center pb-6 text-3xl font-bold">Register</h1>
      <form
        onSubmit={handleSubmit(formSubmit)}
        className=" flex flex-col  gap-3"
      >
        <input
          {...register("Name", { required: true })}
          className="border border-stone-600 p-1 rounded "
          type="text"
          placeholder=" Name"
        />
        {errors.Name && <p className="text-red-400"> name is required.</p>}
        <input
          {...register("Email", { required: true })}
          className="border border-stone-600 p-1 rounded "
          placeholder="Email"
        />
        {errors.Email && <p className="text-red-400">Email is required.</p>}
        <input
          {...register("Password", { required: true })}
          className="border  border-stone-600 p-1 rounded "
          placeholder="Password"
        />
        {errors.Password && <p className="text-red-400">password is required.</p>}
        <button className="bg-black text-white p-2 rounded-lg" type="submit">
          Register
        </button>
      </form>
      <div className="flex flex-col items-center">
        <p className="pt-5">
          Already have an account?{" "}
          <button
            className="text-blue-700 text-lg font-medium"
            onClick={() => dispatch(setToogle(true))}
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
};

export default Register;

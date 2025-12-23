import { useForm } from "react-hook-form";
import { setToogle } from "../feature/ToggleSlice";
import { useDispatch } from "react-redux";
import { SetUser } from "../feature/AuthSlice";

const Login = () => {
  const dispatch = useDispatch();
  let LSD =  JSON.parse(localStorage.getItem("reg user")) || []
  console.log("This ", LSD);
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const formSubmit = (data) => {
    reset();
  
    let user = LSD.find(
      (val) => val.email === data.email && val.password === data.password
    );
  
    if (user) {
      localStorage.setItem("log user", JSON.stringify(user));
      dispatch(SetUser(user));
      alert("Login Successful");
    } else {
      alert("Invalid email or password");
    }
  };
  return (
    <div className='bg-neutral-200 px-10 py-10 rounded-2xl w-90 h-auto'>
      <h1 className=" text-center pb-6 text-3xl font-bold">Login</h1>
      <form
        onSubmit={handleSubmit(formSubmit)}
        className=" flex flex-col  gap-3"
      >
        <input
          {...register("Email", { required: true })}
          className="border border-stone-600 p-1 rounded "
          type="text"
          placeholder="Email"
        />
         {errors.Email && <p className="text-red-400">Email is required.</p>}
        <input
          {...register("Password", { required: true })}
          className="border border-stone-600 p-1 rounded "
          type="text"
          placeholder="Password"
        />
         {errors.Password && <p className="text-red-400">password is required.</p>}
        <button className="bg-black text-white p-2 rounded-lg" type="submit">
          Login
        </button>
      </form>
      <div className="flex flex-col items-center">
        <p className="pt-5">
          Don't have an account?{" "}
          <button
            className="text-green-500 text-lg font-medium"
            onClick={() => dispatch(setToogle(false))}
          >
            Create One
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;

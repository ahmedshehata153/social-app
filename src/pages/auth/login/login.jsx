import { Label, TextInput, Radio } from "flowbite-react";
import OwnButton from "../../../component/button/ownbutton";
import { useForm } from "react-hook-form";
import axios from "axios";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import ValidWarn from "../../../component/validwarn/validwarn";
import { useEffect, useState } from "react";
import { useContext } from "react";
import { LoginContext } from "../../../context/logincontext/logincontext";

export default function Login() {
  useEffect(() => {
    document.title = "kudo | Login";
  }, []);
  const [apiError, setApiError] = useState(null);
  const navigate = useNavigate();
  const { setToken } = useContext(LoginContext);
  async function submit(data) {
    try {
      const { data: res, statusText } = await axios.post(
        "https://linked-posts.routemisr.com/users/signin",
        data
      );
      if (res.message === "success") {
        navigate("/");
        localStorage.setItem("token", res.token);
        setToken(localStorage.getItem("token"));

        setApiError(null);
      } else if (res.error === "user already exists.") {
        throw new Error("there is an error");
      }
    } catch (error) {
      console.log(error.message);
      console.log(error.response.data.error);
      setApiError(error.response.data.error);
    }
  }
  const defaultValues = {
    email: "",
    password: "",
  };
  const schema = z.object({
    email: z.email({ message: "email is required" }),
    password: z
      .string()
      .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, {
        message: "password is required",
      }),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm({
    defaultValues,
    resolver: zodResolver(schema),
  });
  return (
    <>
      <div className="flex justify-center items-center py-9 dark:bg-black min-h-screen px-2 md:px-0">
        <form
          className="w-full md:w-1/2  h-1/4  shadow-gray-800 shadow-2xl p-4 dark:bg-black"
          onSubmit={handleSubmit(submit)}
        >
          {apiError && <p className="bg-red-800">{apiError}</p>}

          <div className="mb-2 mt-4 block">
            <Label htmlFor="email" className="text-black dark:text-white">
              Your email
            </Label>
          </div>
          <TextInput
            id="email"
            type="email"
            placeholder="name@flowbite.com"
            {...register("email")}
          />
          <ValidWarn warn={errors.email?.message} />
          <div className="mb-2 mt-4 block">
            <Label htmlFor="password" className="text-black dark:text-white">
              Your password
            </Label>
          </div>
          <TextInput
            id="password"
            type="password"
            placeholder="********************"
            {...register("password")}
          />
          <ValidWarn warn={errors.password?.message} />

          <OwnButton className="w-full mt-3 " isLoading={isSubmitting}>
            Login
          </OwnButton>
        </form>
      </div>
    </>
  );
}

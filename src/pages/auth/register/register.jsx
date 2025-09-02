import { Label, TextInput, Radio } from "flowbite-react";
import OwnButton from "../../../component/button/ownbutton";
import { useForm } from "react-hook-form";
import axios from "axios";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import ValidWarn from "../../../component/validwarn/validwarn";
import { useEffect, useState } from "react";

export default function Register() {
  useEffect(() => {
    document.title = "kudo | register";
  }, []);
  const [apiError, setApiError] = useState(null);
  const navigate = useNavigate();
  async function submit(data) {
    console.log(data);
    try {
      const { data: res, statusText } = await axios.post(
        "https://linked-posts.routemisr.com/users/signup",
        data
      );
      if (res.message === "success") {
        navigate("/login");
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
    name: "",
    email: "",
    password: "",
    rePassword: "",
    dateOfBirth: "",
    gender: "",
  };
  const schema = z
    .object({
      name: z
        .string({ message: "name is required" })
        .min(2, { message: "2 letters at least" }),
      email: z.email({ message: "email is required" }),
      password: z
        .string()
        .min(1, { message: "repassword is required" })
        .regex(
          /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
          {
            message:
              "Your password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character",
          }
        ),
      rePassword: z
        .string()
        .min(1, { message: "repassword is required" })
        .regex(
          /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
          { message: "shoud be like your password" }
        ),
      dateOfBirth: z
        .string()
        .regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, {
          message: "data is required",
        }),
      gender: z.enum(["male", "female"], { message: "gender is required" }),
    })
    .refine((data) => data.password === data.rePassword, {
      message: "repassword do not match password ",
      path: ["rePassword"],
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
      <div className="flex justify-center items-center py-9 dark:bg-black px-2 md:px-0 min-h-screen">
        <form
          className="w-full md:w-1/2 h-1/4 shadow-gray-800 shadow-2xl p-4 dark:bg-black"
          onSubmit={handleSubmit(submit)}
        >
          {apiError && <p className="bg-red-800">{apiError}</p>}
          <div className="mb-2 mt-4 block">
            <Label htmlFor="userName" className="text-black dark:text-white">
              Your Name
            </Label>
          </div>
          <TextInput
            id="userName"
            type="text"
            placeholder="Ahmed Abdeldayem"
            {...register("name")}
          />
          <ValidWarn warn={errors.name?.message} />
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
          <div className="mb-2 mt-4 block">
            <Label htmlFor="repassword" className="text-black dark:text-white">
              Repassword
            </Label>
          </div>
          <TextInput
            id="repassword"
            type="password"
            placeholder="*******************"
            {...register("rePassword")}
          />
          <ValidWarn warn={errors.rePassword?.message} />
          <div className="mb-2 mt-4 block">
            <Label htmlFor="dateOfBirth" className="text-black dark:text-white">
              Your date
            </Label>
          </div>
          <TextInput
            id="dateOfBirth"
            type="date"
            placeholder="15-3-2001"
            {...register("dateOfBirth")}
          />
          <ValidWarn warn={errors.dateOfBirth?.message} />
          <div className="flex max-w-md flex-col gap-4 mt-3.5 mb-3">
            <div className="flex items-center gap-2">
              <Radio
                id="male"
                value="male"
                defaultChecked
                {...register("gender")}
              />
              <Label htmlFor="male" className="text-black dark:text-white">
                male
              </Label>
            </div>
            <div className="flex items-center gap-2">
              <Radio id="female" value="female" {...register("gender")} />
              <Label htmlFor="female" className="text-black dark:text-white">
                female
              </Label>
            </div>
            <ValidWarn warn={errors.gender?.message} />
          </div>
          <OwnButton className="w-full " isLoading={isSubmitting}>
            Register
          </OwnButton>
        </form>
      </div>
    </>
  );
}

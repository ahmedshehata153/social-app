import { Label, TextInput } from "flowbite-react";
import OwnButton from "../button/ownbutton";
import { useForm } from "react-hook-form";
import axios from "axios";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import ValidWarn from "../validwarn/validwarn";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useEffect } from "react";
import { useContext } from "react";
import { LoginContext } from "../../context/logincontext/logincontext";

export default function ChangePassword() {
  useEffect(() => {
    document.title = "kudo | Settings";
  }, []);
  const navigate = useNavigate();
  const {  setToken } = useContext(LoginContext);
  const { mutate } = useMutation({
    mutationFn: submit,
    onSuccess: () => {
      toast.success("password changed successfully");
      reset();
      localStorage.removeItem("token");
      navigate("/login");
      setToken(null);
    },
    onError: () => {
      toast.error("password was not changed");
    },
  });

  function submit(data) {
    return axios.patch(
      "https://linked-posts.routemisr.com/users/change-password",
      data,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
  }
  const defaultValues = {
    password: "",
    newPassword: "",
  };
  const schema = z.object({
    password: z
      .string()
      .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, {
        message: "password is required",
      }),
    newPassword: z
      .string()
      .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, {
        message: "newpassword is required",
      }),
  });
  const {
    register,
    handleSubmit,

    formState: { errors, isSubmitting, isValid },
    reset,
  } = useForm({
    defaultValues,
    resolver: zodResolver(schema),
  });
  return (
    <>
      <div className="flex justify-center items-center py-9  bg-white dark:bg-black dark:text-white min-h-screen px-2 md:px-0">
        <form
          className="w-full md:w-1/2  h-1/4  shadow-gray-800 shadow-2xl p-4 bg-white dark:bg-black dark:text-white"
          onSubmit={handleSubmit((data) => {
            mutate(data);
          })}
        >
          <div className="mb-2 mt-4 block">
            <Label htmlFor="password" className="text-black">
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
            <Label htmlFor="repassword" className="text-black">
              Newpassword
            </Label>
          </div>
          <TextInput
            id="repassword"
            type="password"
            placeholder="*******************"
            {...register("newPassword")}
          />
          <ValidWarn warn={errors.newPassword?.message} />

          <OwnButton
            type="submit"
            className="w-full mt-7 "
            isLoading={isSubmitting}
          >
            submit
          </OwnButton>
        </form>
      </div>
    </>
  );
}

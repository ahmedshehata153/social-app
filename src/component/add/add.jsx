import { Button, FileInput, Label, Textarea } from "flowbite-react";
import { useRef } from "react";
import { IoIosCloudUpload } from "react-icons/io";
import { useForm } from "react-hook-form";
import * as z from "zod";
import ValidWarn from "../validwarn/validwarn";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useContext } from "react";
import { LoginContext } from "../../context/logincontext/logincontext";
import OwnButton from "../button/ownbutton";

export default function Add() {
  const { userData } = useContext(LoginContext);
  const query = useQueryClient();
  const { mutate,isPending } = useMutation({
    mutationFn: addPost,
    onSuccess: () => {
      reset();
      toast.success("post was created successfully");
      query.invalidateQueries(["home-posts"]);
      query.invalidateQueries(["profile-posts"]);
    },
    onError: () => {
      toast.error(error.response.data.error);
    },
  });
  const imageInput = useRef();
  async function addPost(x) {
    const formData = new FormData();
    formData.append("body", x.body);
    if (imageInput.current.files[0]) {
      formData.append("image", imageInput.current.files[0]);
    }

    return await axios.post(
      "https://linked-posts.routemisr.com/posts",
      formData,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
  }
  const schema = z.object({
    body: z
      .string()
      .min(2, { message: "at least 2 letters" })
      .nonempty({ message: "field is required" }),
  });
  const defaultValues = {
    body: "",
    image: "",
  };
  const {
    register,
    formState: { errors,isValid },
    handleSubmit,
    reset,
  } = useForm({ defaultValues, resolver: zodResolver(schema) });

  return (
    <>
      <section className="max-w-xl mx-auto container flex flex-col gap-7 relative mb-14 ps-4 sm:ps-0">
        <form onSubmit={handleSubmit(mutate)}>
          <div className="max-w-xl mx-auto flex gap-3.5 ">
            <div className="w-3/4">
              <div className="mb-2 block">
                <Label htmlFor="post">Your Post</Label>
              </div>
              <Textarea
                id="post"
                className="bg-gray-50 "
                placeholder="Post ......"
                {...register("body")}
                rows={4}
              />
            </div>
            <ValidWarn warn={errors.body?.message} />
            <div className="flex ">
              <FileInput
                {...register("image")}
                ref={imageInput}
                id="file-upload-helper-text "
                className="hidden"
              />

              <IoIosCloudUpload
                onClick={() => {
                  imageInput.current.click();
                }}
                className="text-4xl sm:text-5xl md:text-6xl self-center"
              />
            </div>
          </div>
          <div className="flex sm:justify-center mt-4">
          <OwnButton isLoading={isPending} disabled={!isValid}>post</OwnButton>
          </div>
        </form>
      </section>
    </>
  );
}

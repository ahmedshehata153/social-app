import { Button, FileInput, Label, Textarea } from "flowbite-react";
import { useRef } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import ValidWarn from "../validwarn/validwarn";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import OwnButton from "../button/ownbutton";

export default function AddComment({ post }) {
  const query = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationFn: addComment,
    onSuccess: () => {
      reset();
      toast.success("comment was created successfully");
      query.invalidateQueries(["home-posts"]);
      query.invalidateQueries(["profile-posts"]);
      query.invalidateQueries(["details-posts", post]);
    },
    onError: () => {
      toast.error(error.response.data.error);
    },
  });
  const imageInput = useRef();
  async function addComment(data) {
    const commentValue = {
      ...data,
      post,
    };
    console.log(commentValue);
    return await axios.post(
      "https://linked-posts.routemisr.com/comments",
      commentValue,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
  }
  const schema = z.object({
    content: z
      .string()
      .min(2, { message: "at least 2 letters" })
      .nonempty({ message: "field is required" })
      .max(27, "maximum is 27"),
  });
  const defaultValues = {
    body: "",
    image: "",
  };
  const {
    register,
    formState: { errors, isValid },
    handleSubmit,
    reset,
  } = useForm({ defaultValues, resolver: zodResolver(schema), mode: onchange });

  return (
    <>
      <section className="max-xl mx-auto container flex flex-col gap-7 relative mb-2 ps-4 sm:ps-0">
        <form onSubmit={handleSubmit(mutate)}>
          <div className="max-w-xl mx-auto flex gap-3.5 ">
            <div className="w-3/4">
              <div className="mb-2 block">
                <Label htmlFor="post">Your comment</Label>
              </div>
              <Textarea
                id="post"
                className="bg-gray-50 "
                placeholder="comment ......"
                {...register("content")}
                rows={4}
              />
            </div>
            <ValidWarn warn={errors.content?.message} />
          </div>
          <div className=" mt-4 ">
            <OwnButton isLoading={isPending} disabled={!isValid}>
              comment
            </OwnButton>
          </div>
        </form>
      </section>
    </>
  );
}

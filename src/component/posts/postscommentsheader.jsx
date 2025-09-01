import {
  Avatar,
  Button,
  Dropdown,
  DropdownItem,
  FileInput,
  ModalBody,
  Textarea,
} from "flowbite-react";
import pic from "../../assets/download.png";
import dateModify from "../../constant";
import { useContext, useRef, useState } from "react";
import { LoginContext } from "../../context/logincontext/logincontext";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { useQueryClient } from "@tanstack/react-query";
import { IoIosCloudUpload } from "react-icons/io";
export default function PostCommentHeader({
  user,
  isComment = false,
  id,
  details,
}) {
  const { photo, name, createdAt, body, _id } = user;
  const { userData } = useContext(LoginContext);
  const navigate = useNavigate();
  const query = useQueryClient();
  const imageInput = useRef();

  const [isEdit, setIsEdit] = useState(false);
  const [data, setData] = useState(body);

  const { mutate } = useMutation({
    mutationFn: deleteOne,
    onSuccess: () => {
      toast.success("it was deleted successfully");
      query.invalidateQueries(["home-posts"]);
      query.invalidateQueries(["profile-posts"]);
      if (details) {
        navigate("/");
      }
    },
    onError: () => {
      toast.error("it was not deleted");
    },
  });
  const { mutate: mutateComment } = useMutation({
    mutationFn: updateComment,
    onSuccess: () => {
      toast.success("comment was uploaded successfully");
      query.invalidateQueries(["home-posts"]);
      query.invalidateQueries(["profile-posts"]);
    },
    onError: () => {
      toast.error("comment was not uploaded");
    },
  });
  const { mutate: mutatePost } = useMutation({
    mutationFn: updatePost,
    onSuccess: () => {
      toast.success("post was uploaded successfully");
      query.invalidateQueries(["home-posts"]);
      query.invalidateQueries(["profile-posts"]);
    },
    onError: () => {
      toast.error("post was not uploaded");
    },
  });
  // delete function
  function deleteOne() {
    return axios.delete(
      isComment
        ? `https://linked-posts.routemisr.com/comments/${id}`
        : `https://linked-posts.routemisr.com/posts/${id}`,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
  }
  // update comment
  async function updateComment() {
    await axios.put(
      `https://linked-posts.routemisr.com/comments/${id}`,

      { content: data },
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    setIsEdit(false);
  }
  // update post
  async function updatePost() {
    const postData = new FormData();
    postData.append("body", data);
    if (imageInput.current.files[0]) {
      postData.append("image", imageInput.current.files[0]);
    }
    await axios.put(
      `https://linked-posts.routemisr.com/posts/${id}`,
      postData,

      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    setIsEdit(false);
  }
  return (
    <>
      {userData?._id === _id && (
        <div className="flex justify-end px-4 pt-4">
          <Dropdown inline label="">
            <DropdownItem
              onClick={() => {
                setIsEdit(true);
              }}
            >
              Edit
            </DropdownItem>

            <DropdownItem
              onClick={() => {
                mutate();
              }}
            >
              Delete
            </DropdownItem>
          </Dropdown>
        </div>
      )}
      <div className="flex gap-4 ">
        <Avatar
          alt="User settings"
          img={photo.includes("undefined") ? pic : photo}
          rounded
        />
        <div>
          <h2>{name}</h2>
          <p>{dateModify(createdAt)}</p>
        </div>
      </div>
      {isEdit ? (
        <form>
          <div className={`${!isComment ? "flex gap-2" : ""}`}>
            <Textarea
              id="comment"
              placeholder={isComment ? "update comment" : "update post"}
              required
              rows={4}
              className="mb-2.5"
              defaultValue={body}
              onChange={(e) => {
                setData(e.target.value);
              }}
            />
            {!isComment && (
              <div className="flex">
                <FileInput
                  id="file-upload-helper-text"
                  className="hidden"
                  ref={imageInput}
                />

                <IoIosCloudUpload
                  className="text-6xl self-center"
                  onClick={() => {
                    imageInput.current.click();
                  }}
                />
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={() => {
                isComment ? mutateComment() : mutatePost();

                console.log(imageInput.current.files[0]);
              }}
            >
              update
            </Button>
            <Button
              type="reset"
              onClick={() => {
                setIsEdit(false);
              }}
            >
              cancel
            </Button>
          </div>
        </form>
      ) : (
        <p
          className={` font-normal text-gray-700 dark:text-gray-400 ${
            isComment ? "lg:ps-16 " : " ps-0"
          }`}
        >
          {body}
        </p>
      )}
    </>
  );
}

import { Modal, ModalBody, ModalHeader } from "flowbite-react";
import { FileInput, Label } from "flowbite-react";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useRef } from "react";
import { toast } from "react-toastify";
import OwnButton from "../button/ownbutton";
import { useContext } from "react";
import { LoginContext } from "../../context/logincontext/logincontext";

export function ProfileModel({ state }) {
  const { openModal, setOpenModal } = state;
  const { getUserInfo } = useContext(LoginContext);
  const { handleSubmit } = useForm();
  const picInput = useRef();
  const { mutate } = useMutation({
    mutationFn: changePhoto,
    onSuccess: () => {
      setOpenModal(false);
      toast.success("photo uploaded successfully");
      getUserInfo(localStorage.getItem("token"));
    },
    onError: () => {
      toast.error("photo was not uploaded ");
    },
  });

  function changePhoto() {
    const pic = new FormData();
    pic.append("photo", picInput.current.files[0]);
    return axios.put(
      "https://linked-posts.routemisr.com/users/upload-photo",
      pic,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
  }
  return (
    <>
      <Modal
        show={openModal}
        size="md"
        onClose={() => setOpenModal(false)}
        popup
      >
        <ModalHeader />
        <ModalBody>
          <form onSubmit={handleSubmit(mutate)}>
            <div className="text-center">
              <div className="flex w-full items-center justify-center">
                <Label
                  htmlFor="dropzone-file"
                  className="flex h-64 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-700 dark:hover:border-gray-500 dark:hover:bg-gray-600"
                >
                  <div className="flex flex-col items-center justify-center pb-6 pt-5">
                    <svg
                      className="mb-4 h-8 w-8 text-gray-500 dark:text-gray-400"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 20 16"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                      />
                    </svg>
                    <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                      <span className="font-semibold">Click to upload</span> or
                      drag and drop
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      SVG, PNG, JPG or GIF (MAX. 800x400px)
                    </p>
                  </div>
                  <FileInput
                    id="dropzone-file"
                    className="hidden"
                    ref={picInput}
                  />
                </Label>
              </div>
            </div>
            <OwnButton type="submit" className="mt-2.5">
              submit
            </OwnButton>
          </form>
        </ModalBody>
      </Modal>
    </>
  );
}

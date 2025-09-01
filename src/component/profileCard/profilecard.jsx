import pic from "../../assets/download.png";
import { Link } from "react-router-dom";
import { Card, Avatar } from "flowbite-react";
import { CiEdit } from "react-icons/ci";
import { ProfileModel } from "./profileModel";
import { useState } from "react";
import { useContext } from "react";
import { LoginContext } from "../../context/logincontext/logincontext";
import ChangePassword from "../changepassword/changepassword";

export default function ProfileCard() {
  const { userData } = useContext(LoginContext);
  const [openModal, setOpenModal] = useState(false);
  return (
    <>
      <section className="max-w-xl mx-auto container">
        <div className=" my-3 min-w-[300px] max-w-[300px] md:min-w-md md:max-w-md lg:min-w-xl lg:max-w-xl overflow-hidden mx-auto">
          <Card className="w-full">
            <div className="flex flex-col items-center pb-10">
              <img
                alt={userData?.name}
                src={userData?.photo}
                className="mb-2 avatar"
              />
              <h5 className="mb-1 text-xl font-medium text-gray-900 dark:text-white">
                {userData?.name}
              </h5>
              <span className="text-4xl text-black">
                <CiEdit
                  onClick={() => {
                    setOpenModal(true);
                  }}
                  className="text-black dark:text-white"
                />
              </span>
              <div className="mt-4 flex space-x-3 lg:mt-6">
                <Link
                  to="/profile/changepassword"
                  className="inline-flex items-center rounded-lg bg-cyan-700 px-4 py-2 text-center text-sm font-medium text-white hover:bg-cyan-800 focus:outline-none focus:ring-4 focus:ring-cyan-300 dark:bg-cyan-600 dark:hover:bg-cyan-700 dark:focus:ring-cyan-800"
                >
                  change Password
                </Link>
              </div>
            </div>
            <ProfileModel state={{ openModal, setOpenModal }} />
          </Card>
        </div>
      </section>
    </>
  );
}

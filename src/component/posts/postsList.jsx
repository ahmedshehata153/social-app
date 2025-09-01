import { useContext, useEffect, useState } from "react";
import Post from "./post";
import Loading from "../loading/loading";
import { LoginContext } from "../../context/logincontext/logincontext";
import useRouting from "../../useRouting";

export default function PostsList({ isProfile = false }) {
  const { userData } = useContext(LoginContext);
  const api = isProfile
    ? `https://linked-posts.routemisr.com/users/${userData?._id}/posts`
    : "https://linked-posts.routemisr.com/posts?limit=50&sort=-createdAt";
  const key = isProfile ? ["profile-posts"] : ["home-posts"];
  const header = {
    headers: {
      token: localStorage.getItem("token"),
    },
  };

  const { isLoading, isError, error, data } = useRouting(key, api, header);
  console.log(data);
  console.log(localStorage.getItem("token"));
  return (
    <>
      <section className="max-W-xl mx-auto container flex flex-col gap-7 ">
        {isError && (
          <div className="fixed start-0 top-0 end-0 bottom-0 bg-blue-600 flex justify-center items-center">
            <p className="text-white text-2xl">there is an error</p>
          </div>
        )}
        {isLoading && <Loading />}
        {data &&
          data.posts.map((post) => {
            return <Post postInfo={post} key={post._id} />;
          })}
      </section>
    </>
  );
}

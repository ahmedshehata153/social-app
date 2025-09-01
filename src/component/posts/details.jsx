import { useParams } from "react-router-dom";
import Post from "./post";
import Loading from "../loading/loading";
import useRouting from "../../useRouting";
import { useEffect } from "react";

export default function Details() {
  useEffect(() => {
    document.title = "kudo | Details";
  }, []);
  const getId = useParams();
  const post = getId.details;
  const header = {
    headers: {
      token: localStorage.getItem("token"),
    },
  };

  const { isLoading, isError, error, data } = useRouting(
    ["details-posts", post],
    `https://linked-posts.routemisr.com/posts/${getId.details}`,
    header
  );

  return (
    <>
      <section className="max-xl mx-auto min-h-screen bg-white dark:bg-black dark:text-white py-9 ">
        <div className="container bg-white dark:bg-black dark:text-white flex flex-col gap-7 ">
          {isLoading && <Loading />}
          {data && <Post postInfo={data.post} isDetails={true} />}
        </div>
      </section>
    </>
  );
}

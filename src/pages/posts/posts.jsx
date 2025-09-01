import PostsList from "../../component/posts/postsList";
import Add from "../../component/add/add";
import { useEffect } from "react";

export default function Posts() {
  useEffect(()=>{
      document.title="kudo | Home"
    },[])
  return (
    <>
      <div className="mx-xl mx-auto bg-white dark:bg-black dark:text-white py-8">
        {/* addPostForm */}
        <Add />
        {/* postsList */}
        <PostsList />
      </div>
    </>
  );
}

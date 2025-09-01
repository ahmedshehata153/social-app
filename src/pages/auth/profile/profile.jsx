import { useEffect } from "react";
import Add from "../../../component/add/add";
import PostsList from "../../../component/posts/postsList";
import ProfileCard from "../../../component/profileCard/profilecard";

export default function Profile() {
  useEffect(() => {
    document.title = "kudo | profile";
  }, []);
  return (
    <>
      <section className="py-6 bg-white dark:bg-black dark:text-white">
        <Add />
        <ProfileCard />
        <PostsList isProfile={true} />
      </section>
    </>
  );
}

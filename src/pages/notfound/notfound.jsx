import { FaStickyNote } from "react-icons/fa";

export default function NotFound() {
  return (
    <>
      <div className="min-h-screen bg-white dark:bg-black dark:text-white flex justify-center items-center flex-col gap-3">
        <FaStickyNote className="text-9xl" />
        <h1 className="text-9xl">NOT FOUND</h1>
      </div>
    </>
  );
}

import loading from "./loading.module.css";
export default function Loading() {
  return (
    <>
      <div className="w-screen min-h-screen fixed start-0 top-0 flex justify-center items-center z-50 bg-blue-600  dark:bg-gray-900 ">
        <div className={loading.loader}></div>
      </div>
    </>
  );
}

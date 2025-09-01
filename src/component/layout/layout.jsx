import AppFooter from "../footer/footer";
import AppNavbar from "../navbar/navbar";
import { Outlet } from "react-router-dom";
import { Offline, Online } from "react-detect-offline";
import { Toast, ToastToggle } from "flowbite-react";
import { HiCheck, HiExclamation } from "react-icons/hi";

export default function Layout() {
  return (
    <>
      <div className="dark:bg-black">
        <AppNavbar />
        <div className="absolute w-full md:w-1/4">
          <Offline>
            <Toast>
              <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-500 dark:bg-orange-700 dark:text-orange-200">
                <HiExclamation className="h-5 w-5" />
              </div>
              <div className="ml-3 text-sm font-normal">you are offline</div>
              <ToastToggle />
            </Toast>
          </Offline>
          <Online>
            <Toast>
              <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-green-100 text-green-500 dark:bg-green-800 dark:text-green-200">
                <HiCheck className="h-5 w-5" />
              </div>
              <div className="ml-3 text-sm font-normal">you are online</div>
              <ToastToggle />
            </Toast>
          </Online>
        </div>
        <div className="min-h-screen bg-white">
          <Outlet />
        </div>
        <AppFooter />
      </div>
    </>
  );
}

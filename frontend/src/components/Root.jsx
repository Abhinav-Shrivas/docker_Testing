import Header from "./Header";
import { Outlet } from "react-router-dom";

export default function Root(){
    return (
        <div className="min-h-screen flex items-center justify-center p-4 ">
              <div className="w-full max-w-2xl mx-auto">
              <Header></Header>
              <main id="app-container" className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
                <Outlet></Outlet>
              </main>
              </div>
            </div>
    )
}
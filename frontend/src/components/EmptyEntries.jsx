import { Plus, HomeIcon } from "lucide-react";
import { useSafeNavigate } from "../hooks/useSafeNavigate";
export default function EmptyEntries() {
  const navigate = useSafeNavigate();
  function homeNavigationHandler() {
    navigate("/",{ replace: true });
  }
  function createNewNavigationHandler(){
    navigate('/create',{ replace: true })
  }
  return (
    <>
      <div className="text-center py-10 px-4 bg-slate-50 rounded-lg ">
        <p className="text-slate-500">You haven't written any entries yet.</p>
        <p className="text-slate-500 mt-1">Why not start today?</p>
      </div>
      <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full justify-center pt-4">
        <button onClick={createNewNavigationHandler} className="flex items-center justify-center w-full sm:w-auto bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg shadow-md transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
          <Plus className="mr-2 h-5 w-5" />
          Write a New Entry
        </button>
        <button onClick={homeNavigationHandler} className="flex items-center justify-center w-full sm:w-auto bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold py-3 px-6 rounded-lg shadow-md transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400">
          <HomeIcon className="mr-2 h-5 w-5" />
          Go to Home
        </button>
      </div>
    </>
  );
}

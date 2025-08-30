import { Plus, BookOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  function createNewNavigationHandler(){
    navigate('create')
  }
  function viewAllNavigationHandler(){
    navigate('view')
  }
  return (
      <div id="home-view">
        <div className="text-center flex flex-col items-center space-y-6 py-10">
          <h2 className="text-2xl font-semibold text-slate-600">Welcome Back!</h2>
          <p className="max-w-md text-slate-500">
            What would you like to do today? Capture a new memory or reflect on
            the past.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full justify-center pt-4">
            <button onClick={createNewNavigationHandler} className="flex items-center justify-center w-full sm:w-auto bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg shadow-md transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              <Plus className="mr-2 h-5 w-5" />
              Write a New Entry
            </button>
            <button onClick={viewAllNavigationHandler} className="flex items-center justify-center w-full sm:w-auto bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold py-3 px-6 rounded-lg shadow-md transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400">
              <BookOpen className="mr-2 h-5 w-5" />
              View My Diary
            </button>
          </div>
        </div>
      </div>
  );
}

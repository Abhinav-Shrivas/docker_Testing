import { Trash2, Edit } from "lucide-react";
import { useEffect, useState } from "react";
import { useSafeNavigate } from "../hooks/useSafeNavigate";
import EmptyEntries from "./EmptyEntries";
import { useNavigate } from "react-router-dom";
export default function DiaryEntries() {
  const [diaryEntries, setDiaryEntries] = useState([]);
  const [loading, setIsLoading] = useState(true);
  const [errors, setErrors] = useState(null);
  const navigate = useNavigate();
  const safeNavigate = useSafeNavigate();
  function homeNavigationHandler() {
    safeNavigate("/", { replace: true });
  }
  function handleEditNavigation(diaryEntry){
    navigate(`/update/${diaryEntry.id}`, { state: { diaryEntry } })
  }
  useEffect(() => {
    setIsLoading(true);
    async function fetchDetails() {
      try {
        const res = await fetch("http://localhost:8080/get");
        if (!res.ok) {
          throw new Error("Failed to fetch data");
        }
        const parsedData = await res.json();
        setDiaryEntries(parsedData.diary);
      } catch (err) {
        setErrors({ message: err.message || "failed to fetch data" });
      }
      setIsLoading(false);
    }
    fetchDetails();
  }, []);

  async function handleDelete(id){
  try {
    const response = await fetch(`http://localhost:8080/delete/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete blog");
    }
    setDiaryEntries((prevEntries) => prevEntries.filter(entry => entry.id !== id));
  } catch (error) {
    console.error("Error deleting blog:", error);
  }
  navigate("/view")
  }

  return (
    <div id="list-view">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-700">My Entries</h2>
        <button
          onClick={homeNavigationHandler}
          className="text-blue-500 hover:text-blue-700 font-semibold"
        >
          &larr; Back to Home
        </button>
      </div>
      <div className="space-y-4">
        {loading && <p>Loading...</p>}
        {!loading && errors !== null && <p>{errors.message}</p>}
        {!loading && !errors && diaryEntries.length === 0 && (
          <EmptyEntries></EmptyEntries>
        )}
        <ul>
          {diaryEntries.length > 0 &&
            diaryEntries.map((item) => {
              return (
                <li key={item.id}>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-bold text-slate-800">
                          {item.title}
                        </h3>
                        <p className="text-sm text-slate-400 mb-2">
                          {item.date}
                        </p>
                        <p className="text-slate-600 whitespace-pre-wrap">
                          {item.description}
                        </p>
                      </div>
                      <div className="flex space-x-2 flex-shrink-0 ml-4">
                        <button onClick={() => handleEditNavigation(item)} className="p-2 text-slate-500 hover:text-blue-500 transition rounded-full hover:bg-blue-100">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button onClick={()=> handleDelete(item.id)} className="p-2 text-slate-500 hover:text-red-500 transition rounded-full hover:bg-red-100">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
        </ul>
      </div>
    </div>
  );
}

import { X, Save, FilePenLine } from "lucide-react";
import { useNavigate, useParams,useLocation } from "react-router-dom";
export default function CreateNew() {
  const { id } = useParams();
  const location = useLocation();
  const entryToEdit = location.state?.diaryEntry;
  const navigate = useNavigate();
  function homeNavigationHandler() {
    navigate("..");
  }
  function handleSubmit(event) {
    event.preventDefault();
    const fd = new FormData(event.target);
    const diary = Object.fromEntries(fd.entries());
    diary.date = new Date().toISOString().split("T")[0];

    async function postData() {
      try {
        const res = await fetch("http://localhost:8080/add", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(diary),
        });
        if (!res.ok) {
          throw new Error("Failed to post data");
        }
      } catch (err) {
        console.log(err);
      }
      event.target.reset();
      navigate("/view");
    }
    postData();
  }

  function handleUpdate(event) {
    event.preventDefault();
    const fd = new FormData(event.target);
    const diary = Object.fromEntries(fd.entries());
    diary.date = new Date().toISOString().split("T")[0];

    async function patchData() {
      try {
        const res = await fetch(`http://localhost:8080/update/${id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(diary),
        });
        if (!res.ok) {
          throw new Error("Failed to post data");
        }
      } catch (err) {
        console.log(err);
      }
      event.target.reset();
      navigate("/view");
    }
    patchData();
  }

  return (
    <div id="form-view">
      <form className="space-y-6" onSubmit={id ? handleUpdate : handleSubmit }>
        <h2 className="text-2xl font-bold text-center text-slate-700">
          New Diary Entry
        </h2>
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-slate-600 mb-1"
          >
            Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            defaultValue={entryToEdit ? entryToEdit.title: ""}
            placeholder="What's on your mind?"
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            required
          />
        </div>
        <div>
          <label
            htmlFor="content"
            className="block text-sm font-medium text-slate-600 mb-1"
          >
            Content
          </label>
          <textarea
            id="content"
            name="description"
            placeholder="Tell me more..."
            rows="8"
            defaultValue={entryToEdit ? entryToEdit.description: ""}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            required
          ></textarea>
        </div>
        <div className="flex justify-end space-x-4">
          <button
            onClick={homeNavigationHandler}
            type="reset"
            className="flex items-center bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold py-2 px-4 rounded-lg transition-transform transform hover:scale-105"
          >
            <X className="mr-2 h-4 w-4" />
            Cancel
          </button>
          {id ? (
            <button
              type="submit"
              className="flex items-center bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg shadow-sm transition-transform transform hover:scale-105"
            >
              <FilePenLine className="mr-2 h-4 w-4" />
              Update Entry
            </button>
          ) :(
            <button
              type="submit"
              className="flex items-center bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg shadow-sm transition-transform transform hover:scale-105"
            >
              <Save className="mr-2 h-4 w-4" />
              Save Entry
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

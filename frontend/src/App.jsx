import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from "./components/Home"
import DiaryEntries from "./components/DiaryEntries"
import Root from "./components/Root"
import ErrorPage from "./components/ErrorPage"
import CreateNew from "./components/CreateNew"
function App() {

  const router = createBrowserRouter(
    [
      {
        path: "/",
      element: <Root></Root>,
      errorElement: <ErrorPage></ErrorPage>,
      children: [
        { index: true, element: <Home></Home> },
        {path : '/create', element : <CreateNew></CreateNew>},
        {path : '/update/:id', element : <CreateNew></CreateNew>},
        {path : '/view', element : <DiaryEntries></DiaryEntries>}
      ]
      }
  ]
)

  return (
    <RouterProvider router={router}></RouterProvider>
  )
}

export default App

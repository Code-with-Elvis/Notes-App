import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import Notes from "./pages/Notes";
import Note from "./pages/Note";
import AddNotes from "./pages/AddNotes";
import EditNotes from "./pages/EditNotes";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/">
      <Route index element={<Notes />} />
      <Route path="note/:id" element={<Note />} />
      <Route path="add-notes" element={<AddNotes />} />
      <Route path="edit-notes/:id" element={<EditNotes />} />
    </Route>
  )
);

const App = () => {
  return <RouterProvider router={router} />;
};
export default App;

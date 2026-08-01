import { AppDispatch } from "../../store/store";
import { fetchTasks } from "../../services/api";
import { saveTasks, loadCachedTasks } from "../../services/cache";
import { setError, setLoading, setTasks } from "./tasksSlice";

export const loadTasks = () => async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true));
    dispatch(setError(null));

    const data = await fetchTasks();

    dispatch(setTasks(data.tasks));
    await saveTasks(data.tasks);

  } catch (err) {
    const cached = await loadCachedTasks();

    if (cached.length > 0) {
      dispatch(setTasks(cached));
    } else {
      dispatch(setError("Failed to load tasks"));
    }
  } finally {
    dispatch(setLoading(false));
  }
};
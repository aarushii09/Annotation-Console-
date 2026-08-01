import { render, screen } from "@testing-library/react";
import TaskList from "../components/TaskList";

describe("TaskList", () => {
  test("renders heading", () => {
    render(<TaskList />);
    expect(screen.getByText(/Annotation Console/i)).toBeInTheDocument();
  });
});
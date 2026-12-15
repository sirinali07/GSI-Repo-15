import { beforeEach, describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App.jsx";

describe("task management", () => {
  beforeEach(() => window.localStorage.clear());

  it("creates tasks and persists them in localStorage", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /new task/i }));
    await user.type(screen.getByLabelText(/task title/i), "Write project brief");
    await user.type(screen.getByLabelText(/description/i), "Outline the first release");
    await user.selectOptions(screen.getByLabelText("Priority"), "High");
    await user.click(screen.getByRole("button", { name: /create task/i }));

    expect(screen.getByRole("heading", { name: "Write project brief" })).toBeInTheDocument();
    const saved = JSON.parse(window.localStorage.getItem("taskflow.tasks"));
    expect(saved).toHaveLength(1);
    expect(saved[0]).toMatchObject({ title: "Write project brief", priority: "High", status: "To Do" });
  });

  it("validates the title, edits and deletes a task", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /new task/i }));
    await user.click(screen.getByRole("button", { name: /create task/i }));
    expect(screen.getByRole("alert")).toHaveTextContent("Enter a task title");

    await user.type(screen.getByLabelText(/task title/i), "Prepare slides");
    await user.click(screen.getByRole("button", { name: /create task/i }));
    const card = screen.getByRole("heading", { name: "Prepare slides" }).closest("article");
    await user.click(within(card).getByRole("button", { name: /edit prepare slides/i }));
    const titleInput = screen.getByLabelText(/task title/i);
    await user.clear(titleInput);
    await user.type(titleInput, "Present slides");
    await user.click(screen.getByRole("button", { name: /save changes/i }));
    expect(screen.getByRole("heading", { name: "Present slides" })).toBeInTheDocument();

    await user.click(within(card).getByRole("button", { name: /edit present slides/i }));
    await user.click(screen.getByRole("button", { name: /delete task/i }));
    expect(screen.queryByRole("heading", { name: "Present slides" })).not.toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem("taskflow.tasks"))).toEqual([]);
  });

  it("filters by title, priority, and status", async () => {
    window.localStorage.setItem("taskflow.tasks", JSON.stringify([
      { id: "1", title: "Design homepage", description: "", priority: "High", status: "In Progress", dueDate: "" },
      { id: "2", title: "Review copy", description: "", priority: "Low", status: "To Do", dueDate: "" },
    ]));
    render(<App />);

    fireEvent.change(screen.getByRole("textbox", { name: /search tasks/i }), { target: { value: "design" } });
    expect(screen.getByRole("heading", { name: "Design homepage" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Review copy" })).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Search tasks"), { target: { value: "" } });
    fireEvent.change(screen.getByLabelText("Filter by priority"), { target: { value: "Low" } });
    expect(screen.getByRole("heading", { name: "Review copy" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Design homepage" })).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Filter by priority"), { target: { value: "All priorities" } });
    fireEvent.change(screen.getByLabelText("Filter by status"), { target: { value: "In Progress" } });
    expect(screen.getByRole("heading", { name: "Design homepage" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Review copy" })).not.toBeInTheDocument();
  });

  it("updates task status and restores persisted tasks after a fresh render", () => {
    window.localStorage.setItem("taskflow.tasks", JSON.stringify([
      { id: "3", title: "Ship update", description: "", priority: "Medium", status: "To Do", dueDate: "" },
    ]));
    const { unmount } = render(<App />);
    fireEvent.change(screen.getByLabelText("Status for Ship update"), { target: { value: "Completed" } });
    expect(JSON.parse(window.localStorage.getItem("taskflow.tasks"))[0].status).toBe("Completed");

    unmount();
    render(<App />);
    expect(screen.getByRole("heading", { name: "Ship update" })).toBeInTheDocument();
    expect(screen.getByLabelText("Status for Ship update")).toHaveValue("Completed");
    expect(screen.getByText("100% done")).toBeInTheDocument();
  });
});


import { useState } from "react";
import { DragDropContext } from "@hello-pangea/dnd";
import Column from "./Column";
import TaskModal from "./TaskModal";
import { loadTasks, saveTasks } from "../utils/storage";

const STATUSES = ["Assigned", "In Progress", "Need Review", "Completed"];

export default function Board() {
  const [tasks, setTasks] = useState(() => loadTasks());

  // null = modal closed
  // {}   = new task
  // task = edit existing task
  const [editingTask, setEditingTask] = useState(null);

  // UI-only state
  const [filter, setFilter] = useState("all");

  const save = (updated) => {
    setTasks(updated);
    saveTasks(updated);
  };

  const addTask = (task) => {
    save([...tasks, task]);
  };

  const updateTask = (task) => {
    save(tasks.map((t) => (t.id === task.id ? task : t)));
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;

    save(
      tasks.map((t) =>
        t.id === result.draggableId
          ? {
              ...t,
              status: result.destination.droppableId,
              updatedAt: new Date().toISOString(),
            }
          : t
      )
    );
  };

  // ✅ FIX: normalize status comparison
  const visibleTasks =
    filter === "all"
      ? tasks
      : tasks.filter(
          (t) =>
            t.status?.toLowerCase() === filter.toLowerCase()
        );

  return (
    <>
      {/* MODAL */}
      {editingTask !== null && (
        <TaskModal
          key={editingTask?.id || "new"}
          task={editingTask}
          onSave={editingTask?.id ? updateTask : addTask}
          onClose={() => setEditingTask(null)}
        />
      )}

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="board-wrapper">
          {/* BOARD HEADER */}
          <div className="board-header">
            <div />

            <div className="board-actions">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">All</option>
                <option value="Assigned">Assigned</option>
                <option value="In Progress">In Progress</option>
                <option value="Need Review">Need Review</option>
                <option value="Completed">Completed</option>
              </select>

              <button
                className="primary"
                onClick={() => setEditingTask({})}
              >
                + New Task
              </button>
            </div>
          </div>

          {/* BOARD COLUMNS */}
          <div className="board-container">
            {STATUSES.map((status) => (
              <Column
                key={status}
                status={status}
                tasks={visibleTasks.filter(
                  (t) =>
                    t.status?.toLowerCase() ===
                    status.toLowerCase()
                )}
                onEdit={setEditingTask}
              />
            ))}
          </div>
        </div>
      </DragDropContext>
    </>
  );
}

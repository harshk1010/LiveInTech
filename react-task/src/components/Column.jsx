import { Droppable } from "@hello-pangea/dnd";
import TaskCard from "./TaskCard";

export default function Column({ status, tasks, onEdit }) {
  return (
    <Droppable droppableId={status}>
      {(p) => (
        <div className="column" ref={p.innerRef} {...p.droppableProps}>
          <div className="column-header">
            <span>{status}</span>
            <span className="count">{tasks.length}</span>
          </div>

          {tasks.length === 0 && <div className="empty">No tasks</div>}

          {tasks.map((t, i) => (
            <TaskCard key={t.id} task={t} index={i} onEdit={onEdit} />
          ))}

          {p.placeholder}
        </div>
      )}
    </Droppable>
  );
}

import { Draggable } from "@hello-pangea/dnd";

export default function TaskCard({ task, index, onEdit }) {
  return (
    <Draggable draggableId={task.id} index={index}>
      {(p) => (
        <div
          className="task-card"
          ref={p.innerRef}
          {...p.draggableProps}
          {...p.dragHandleProps}
          onDoubleClick={() => onEdit(task)}
        >
          <strong>{task.title}</strong>
          <p>{task.description || "—"}</p>
        </div>
      )}
    </Draggable>
  );
}

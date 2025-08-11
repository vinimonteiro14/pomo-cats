import React, { useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useGame } from '../hooks/GameContext.jsx';

const DragItem = ({ task }) => {
  return (
    <div
      className={`p-3 rounded-xl flex items-center transition-all duration-200
        bg-light-primary text-white shadow-lg
        ${task.completed ? 'line-through text-gray-500 opacity-50' : ''}`}
    >
      <span className="text-gray-400 mr-2">☰</span>
      <span className="truncate">{task.text}</span>
    </div>
  );
};

const TaskContent = ({ task, selectTask, removeTask, isCurrentTask, editTask, dragHandleListeners, dragHandleAttributes }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(task.text);

  const handleEditClick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (!task.completed) {
      setIsEditing(true);
    }
  };

  const handleBlur = () => {
    setIsEditing(false);
    if (editedText.trim() !== '') {
      editTask(task.id, editedText.trim());
    } else {
      setEditedText(task.text);
    }
  };
  
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleBlur();
    }
  };

  return (
    <div
      className={`p-3 rounded-xl mb-2 flex justify-between items-center transition-all duration-200
        ${isCurrentTask ? 'bg-light-primary text-white' : 'bg-gray-200 dark:bg-gray-700 text-light-text dark:text-dark-text'}
        ${task.completed ? 'line-through text-gray-500 opacity-50' : ''}`}
      onClick={() => selectTask(task.id)}
    >
      <div className="flex items-center flex-1 min-w-0">
        <span {...dragHandleListeners} {...dragHandleAttributes} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 cursor-grab touch-action-none mr-2 transition-colors duration-200">
            ☰
        </span>
        {isEditing ? (
          <input
            type="text"
            value={editedText}
            onChange={(e) => setEditedText(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            autoFocus
            className="bg-transparent border-b-2 border-light-primary dark:border-dark-secondary focus:outline-none flex-grow"
          />
        ) : (

          <span className="truncate">{task.text}</span>
        )}
      </div>

      <div className="flex gap-2 flex-shrink-0">
        <button
          onClick={handleEditClick}
          className="ml-4 text-blue-500 hover:text-blue-700"
        >
          ✏️
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
            removeTask(task.id);
          }}
          className="text-red-500 hover:text-red-700"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

const SortableItem = ({ id, task, selectTask, removeTask, isCurrentTask, editTask, dragHandleListeners, dragHandleAttributes }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0 : 1,
    touchAction: 'none', 
  };
  
  return (
    <div ref={setNodeRef} style={style}>
      <TaskContent
        id={id}
        task={task}
        selectTask={selectTask}
        removeTask={removeTask}
        isCurrentTask={isCurrentTask}
        editTask={editTask}
        dragHandleListeners={listeners}
        dragHandleAttributes={attributes}
      />
    </div>
  );
};

export default function TaskList() {
  const { tasks, addTask, selectTask, removeTask, currentTaskId, clearCompletedTasks, reorderTasks, editTask } = useGame();
  const [newTaskText, setNewTaskText] = useState('');
  
  const [activeId, setActiveId] = useState(null);
  const activeTask = tasks.find(task => task.id === activeId);

  const sensors = useSensors(
  useSensor(PointerSensor, {
    activationConstraint: {
      distance: 10,
    },
  }),
  useSensor(KeyboardSensor, {
    coordinateGetter: sortableKeyboardCoordinates,
  })
);

  function handleDragStart(event) {
    setActiveId(event.active.id);
  }

  function handleDragEnd(event) {
    const { active, over } = event;
    if (active.id !== over.id) {
      const oldIndex = tasks.findIndex(task => task.id === active.id);
      const newIndex = tasks.findIndex(task => task.id === over.id);
      
      const newTasks = arrayMove(tasks, oldIndex, newIndex);
      reorderTasks(newTasks);
    }
    setActiveId(null);
  }

  function handleDragCancel() {
    setActiveId(null);
  }

  const handleAddTask = (e) => {
    e.preventDefault();
    if (newTaskText.trim()) {
      addTask(newTaskText);
      setNewTaskText('');
    }
  };

  return (
    <div className="mt-8 w-full">
      <h2 className="text-2xl font-bold text-light-text dark:text-dark-text mb-4">Tasks 📝</h2>
      
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <SortableContext
          items={tasks.map(task => task.id)}
          strategy={verticalListSortingStrategy}
        >
            <div className="bg-light-background dark:bg-dark-background p-4 rounded-2xl shadow-soft dark:shadow-soft-dark">
            {tasks.length > 0 ? (
              tasks.map(task => (
                <SortableItem
                  key={task.id}
                  id={task.id}
                  task={task}
                  selectTask={selectTask}
                  removeTask={removeTask}
                  isCurrentTask={currentTaskId === task.id}
                  editTask={editTask}
                />
              ))
            ) : (
              <p className="text-light-text dark:text-dark-text opacity-50">No tasks. Add a new one!</p>
            )}
          </div>
        </SortableContext>
        
        <DragOverlay>
          {activeId && activeTask ? (
            <DragItem task={activeTask} />
          ) : null}
        </DragOverlay>

      </DndContext>

<form onSubmit={handleAddTask} className="mt-4 flex gap-2 w-full">
  <input
    type="text"
    value={newTaskText}
    onChange={(e) => setNewTaskText(e.target.value)}
    placeholder="Add new task..."
    className="flex-grow p-3 rounded-full bg-light-background dark:bg-dark-background text-light-text dark:text-dark-text shadow-soft dark:shadow-soft-dark focus:outline-none focus:shadow-soft-hover dark:focus:shadow-soft-dark-hover min-w-0"
  />
  <button
    type="submit"
    className="bg-light-secondary dark:bg-dark-secondary text-white p-3 rounded-full shadow-soft dark:shadow-soft-dark flex-shrink-0"
  >
    ➕
  </button>
</form>
      <button
        onClick={clearCompletedTasks}
        className="mt-4 w-full bg-gray-300 dark:bg-gray-700 text-light-text dark:text-dark-text py-2 px-4 rounded-full transition-colors duration-200"
      >
        Clear Completed
      </button>
    </div>
  );
}
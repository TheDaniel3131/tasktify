import { useState, useEffect } from "react";
import {
  IonContent,
  IonHeader,
  IonPage,
  IonToolbar,
  IonButton,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonCheckbox,
  IonIcon,
  IonSegment,
  IonSegmentButton,
  IonCard,
  IonCardContent,
  IonBadge,
  IonItemSliding,
  IonItemOptions,
  IonItemOption,
} from "@ionic/react";
import { add, trash, checkmarkCircle, ellipseOutline } from "ionicons/icons";
import "./Home.css";

interface Task {
  id: number;
  text: string;
  completed: boolean;
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  useEffect(() => {
    const savedTasks: Task[] = [];
    setTasks(savedTasks);
  }, []);

  useEffect(() => {
    // Tasks are stored in memory during session
  }, [tasks]);

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
      setNewTask("");
    }
  };

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const activeCount = tasks.filter((t) => !t.completed).length;

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar className="header-toolbar">
          <div className="header-content">
            <h1 className="header-title">Tasktify</h1>
            <div className="active-count-container">
              <IonIcon icon={checkmarkCircle} className="count-icon" />
              <span className="count-label">
                {activeCount} Active Task{activeCount !== 1 ? "s" : ""}
              </span>
            </div>
          </div>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="main-content">
        <div className="content-wrapper">
          {/* Add Task Card */}
          <IonCard className="input-card">
            <IonCardContent className="input-card-content">
              <div className="input-container">
                <IonInput
                  value={newTask}
                  placeholder="Add a new task..."
                  onIonInput={(e) => setNewTask(e.detail.value!)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") addTask();
                  }}
                  className="task-input"
                />
                <IonButton onClick={addTask} className="add-btn">
                  <IonIcon slot="start" icon={add} />
                  Add
                </IonButton>
              </div>
            </IonCardContent>
          </IonCard>

          {/* Filter Segment */}
          <IonSegment
            value={filter}
            onIonChange={(e) =>
              setFilter(e.detail.value as "all" | "active" | "completed")
            }
            className="filter-segment"
            mode="md"
          >
            <IonSegmentButton value="all" className="segment-btn">
              <IonLabel className="segment-label">All</IonLabel>
            </IonSegmentButton>
            <IonSegmentButton value="active" className="segment-btn">
              <IonLabel className="segment-label">Active</IonLabel>
            </IonSegmentButton>
            <IonSegmentButton value="completed" className="segment-btn">
              <IonLabel className="segment-label">Completed</IonLabel>
            </IonSegmentButton>
          </IonSegment>

          {/* Task List */}
          {filteredTasks.length === 0 ? (
            <IonCard className="empty-card">
              <IonCardContent className="empty-content">
                <IonIcon icon={ellipseOutline} className="empty-icon" />
                <p className="empty-text">No tasks to display</p>
              </IonCardContent>
            </IonCard>
          ) : (
            <IonList className="task-list">
              {filteredTasks.map((task) => (
                <IonItemSliding key={task.id}>
                  <IonItem className="task-item" lines="none">
                    <IonCheckbox
                      slot="start"
                      checked={task.completed}
                      onIonChange={() => toggleTask(task.id)}
                      className="task-checkbox"
                    />
                    <IonLabel
                      className={
                        task.completed ? "completed-task" : "task-label"
                      }
                    >
                      {task.text}
                    </IonLabel>
                    {task.completed && (
                      <IonBadge className="done-badge">Done</IonBadge>
                    )}
                  </IonItem>
                  <IonItemOptions side="end">
                    <IonItemOption
                      color="danger"
                      onClick={() => deleteTask(task.id)}
                      className="delete-option"
                    >
                      <IonIcon slot="icon-only" icon={trash} />
                    </IonItemOption>
                  </IonItemOptions>
                </IonItemSliding>
              ))}
            </IonList>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
}

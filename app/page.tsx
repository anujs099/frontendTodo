"use client";

import { useState } from "react";
import { Card, Input, Button, Checkbox, Space, Select } from "antd";
import {
  PlusOutlined,
  DeleteOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";
import styles from "../app/components/TodoList/TodoList.module.scss";
import { useAuth } from "./context/AuthContext";
import { useTodos } from "./hooks/useTodos";
import { useInactivity } from "./hooks/useInactivity";
import { InactivityWarning } from "./components/InactivityWarning/InactivityWarning";
import { withAuth } from "./hoc/withAuth";

function Home() {
  const { user, logout } = useAuth();
  const { todos, isLoading, createTodo, updateTodo, deleteTodo } = useTodos();
  const [newTodo, setNewTodo] = useState("");
  const [inactivityTimeout, setInactivityTimeout] = useState(10);

  const { showWarning, countdown, stayActive } = useInactivity({
    timeout: inactivityTimeout * 60 * 1000,
    warningTime: 60 * 1000,
    onTimeout: logout,
    isActive: true,
  });

  const handleAddTodo = () => {
    if (newTodo.trim()) {
      createTodo({ todo: newTodo });
      setNewTodo("");
    }
  };

  const handleToggleTodo = (todo: any) => {
    updateTodo({
      id: todo._id,
      data: { completed: !todo.completed },
    });
  };

  const handleDeleteTodo = (id: string) => {
    deleteTodo(id);
  };

  return (
    <>
      <InactivityWarning
        visible={showWarning}
        countdown={countdown}
        onStayLoggedIn={stayActive}
        onLogout={logout}
      />

      <div className={styles.todoContainer}>
        <div className={styles.header}>
          <div className={styles.headerTop}>
            <h1>Welcome, {user?.firstName || user?.username}!</h1>
            <Button danger type="primary" onClick={logout}>
              Logout
            </Button>
          </div>
          <p className={styles.subtitle}>Manage your daily tasks efficiently</p>
          <div className={styles.timeoutInfo}>
            <span>Auto-logout in:</span>
            <strong>{inactivityTimeout} minutes</strong>
          </div>
        </div>

        <Card title="Add New Task" className={styles.todoCard}>
          <div className={styles.addTodoForm}>
            <Input
              size="large"
              placeholder="What needs to be done?"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onPressEnter={handleAddTodo}
            />
            <Button
              type="primary"
              size="large"
              icon={<PlusOutlined />}
              onClick={handleAddTodo}
            >
              Add Task
            </Button>
          </div>
        </Card>

        <Card
          title={`Your Tasks (${todos.length})`}
          className={styles.todoCard}
          loading={isLoading}
        >
          {todos.length === 0 ? (
            <div className={styles.emptyState}>
              <CheckCircleOutlined />
              <p>No tasks yet. Add one to get started!</p>
            </div>
          ) : (
            <Space orientation="vertical" style={{ width: "100%" }}>
              {todos.map((todo) => (
                <div
                  key={todo._id}
                  className={`${styles.todoItem} ${
                    todo.completed ? styles.completed : ""
                  }`}
                >
                  <div className={styles.todoContent}>
                    <Checkbox
                      checked={todo.completed}
                      onChange={() => handleToggleTodo(todo)}
                    />
                    <span className={styles.todoText}>{todo.todo}</span>
                    <Button
                      danger
                      type="text"
                      icon={<DeleteOutlined />}
                      onClick={() => handleDeleteTodo(todo._id)}
                    />
                  </div>
                </div>
              ))}
            </Space>
          )}
        </Card>

        <Card title="Settings" className={styles.settingsCard}>
          <div className={styles.settingsContent}>
            <label>Inactivity Timeout:</label>
            <Select
              value={inactivityTimeout}
              onChange={setInactivityTimeout}
              options={[
                { value: 1, label: "1 minute (testing)" },
                { value: 5, label: "5 minutes" },
                { value: 10, label: "10 minutes" },
                { value: 15, label: "15 minutes" },
                { value: 30, label: "30 minutes" },
              ]}
            />
          </div>
        </Card>
      </div>
    </>
  );
}

export default withAuth(Home);

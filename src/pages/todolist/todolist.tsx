import { useState } from "react";
import {
  Button,
  Input,
  List,
  Checkbox,
  Space,
  Card,
} from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  SaveOutlined,
  CloseOutlined,
} from "@ant-design/icons";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

const TodoList = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [value, setValue] = useState("");

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingValue, setEditingValue] = useState("");

  const addTodo = () => {
    if (!value.trim()) return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        title: value,
        completed: false,
      },
    ]);
    setValue("");
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const removeTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // 👉 Bắt đầu sửa
  const startEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setEditingValue(todo.title);
  };

  // 👉 Lưu sửa
  const saveEdit = (id: number) => {
    if (!editingValue.trim()) return;

    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, title: editingValue }
          : todo
      )
    );
    setEditingId(null);
    setEditingValue("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingValue("");
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh"}}>
        <Card title="📝 Todo List" style={{ maxWidth: 400 }}>
      <Space style={{ width: "100%" }} direction="vertical">
        <Input
          placeholder="Nhập công việc..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onPressEnter={addTodo}
        />

        <Button type="primary" onClick={addTodo}>
          Thêm
        </Button>

        <List
          bordered
          dataSource={todos}
          renderItem={(item) => {
            const isEditing = editingId === item.id;

            return (
              <List.Item
                actions={
                  isEditing
                    ? [
                        <SaveOutlined
                          key="save"
                          onClick={() => saveEdit(item.id)}
                          style={{ color: "green", cursor: "pointer" }}
                        />,
                        <CloseOutlined
                          key="cancel"
                          onClick={cancelEdit}
                          style={{ color: "gray", cursor: "pointer" }}
                        />,
                      ]
                    : [
                        <EditOutlined
                          key="edit"
                          onClick={() => startEdit(item)}
                          style={{ cursor: "pointer" }}
                        />,
                        <DeleteOutlined
                          key="delete"
                          onClick={() => removeTodo(item.id)}
                          style={{ color: "red", cursor: "pointer" }}
                        />,
                      ]
                }
              >
                {isEditing ? (
                  <Input
                    value={editingValue}
                    onChange={(e) => setEditingValue(e.target.value)}
                    onPressEnter={() => saveEdit(item.id)}
                    autoFocus
                  />
                ) : (
                  <Checkbox
                    checked={item.completed}
                    onChange={() => toggleTodo(item.id)}
                  >
                    <span
                      style={{
                        textDecoration: item.completed
                          ? "line-through"
                          : "none",
                      }}
                    >
                      {item.title}
                    </span>
                  </Checkbox>
                )}
              </List.Item>
            );
          }}
        />
      </Space>
    </Card>
    </div>
  );
};

export default TodoList;

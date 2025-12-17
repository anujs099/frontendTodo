import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { todoAPI } from "../services/api";
import { message } from "antd";
import { Todo } from "../types";

export const useTodos = () => {
  const queryClient = useQueryClient();

  const { data: todos = [], isLoading } = useQuery<Todo[]>({
    queryKey: ["todos"],
    queryFn: async () => {
      const response = await todoAPI.getTodos();
      return response.data.todos || [];
    },
  });

  const createMutation = useMutation({
    mutationFn: todoAPI.createTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      message.success("Todo created successfully");
    },
    onError: (error: any) => {
      message.error(error.response?.data?.message || "Failed to create todo");
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: { todo?: string; completed?: boolean };
    }) => todoAPI.updateTodo(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      message.success("Todo updated successfully");
    },
    onError: (error: any) => {
      message.error(error.response?.data?.message || "Failed to update todo");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: todoAPI.deleteTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      message.success("Todo deleted successfully");
    },
    onError: (error: any) => {
      message.error(error.response?.data?.message || "Failed to delete todo");
    },
  });

  return {
    todos,
    isLoading,
    createTodo: createMutation.mutate,
    updateTodo: updateMutation.mutate,
    deleteTodo: deleteMutation.mutate,
  };
};

import { gql } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";

const getTodoList = gql`
  query Query {
    todoItems {
      id
      content
    }
  }
`;

const createTodoItem = gql`
  mutation Mutation($todoItem: CreateTodoItemInput!) {
    createTodoItem(todoItem: $todoItem) {
      id
      content
    }
  }
`;

type TodoItem = {
  id: number;
  content: string;
};

type TodoList = {
  todoItems: Array<TodoItem>;
};

export default function App() {
  const { loading, error, data } = useQuery<TodoList>(getTodoList);

  const [createTodo] = useMutation(createTodoItem, {
    refetchQueries: [getTodoList],
  });

  async function onClick() {
    await createTodo({
      variables: {
        todoItem: {
          content: Math.random().toString().slice(2, 10),
        },
      },
    });
  }

  if (loading) return "Loading...";
  if (error) return `Error! ${error.message}`;

  return (
    <>
      <ul>
        {data?.todoItems?.map((item) => {
          return <li key={item.id}>{item.content}</li>;
        })}
      </ul>
      <button onClick={onClick}>Add Todo</button>
    </>
  );
}

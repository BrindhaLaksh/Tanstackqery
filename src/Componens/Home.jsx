import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { fetchUsers, addUser, deleteUser, updateUser } from "../api";

function Home() {
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({
    name: "",
    age: "",
  });

  const [editId, setEditId] = useState(null);

  // GET
  const { data, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  // POST
  const addMutation = useMutation({
    mutationFn: addUser,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },
  });

  // DELETE
  const deleteMutation = useMutation({
    mutationFn: deleteUser,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },
  });

  // UPDATE
  const updateMutation = useMutation({
    mutationFn: updateUser,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });

      setEditId(null);

      setFormData({
        name: "",
        age: "",
      });
    },
  });

  const handleSubmit = () => {
    if (editId) {
      updateMutation.mutate({
        id: editId,
        ...formData,
      });
    } else {
      addMutation.mutate(formData);

      setFormData({
        name: "",
        age: "",
      });
    }
  };

  const handleEdit = (user) => {
    setEditId(user.id);

    setFormData({
      name: user.name,
      age: user.age,
    });
  };

  if (isLoading) return <h2>Loading...</h2>;

  return (
    <div>
      <h2>React Query CRUD</h2>

      <input
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={(e) =>
          setFormData({
            ...formData,
            name: e.target.value,
          })
        }
      />

      <br />
      <br />

      <input
        name="age"
        placeholder="Age"
        value={formData.age}
        onChange={(e) =>
          setFormData({
            ...formData,
            age: e.target.value,
          })
        }
      />

      <br />
      <br />

      <button onClick={handleSubmit}>{editId ? "Update" : "Add"}</button>

      <hr />

      {data?.data.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>

          <p>{user.age}</p>

          <button onClick={() => handleEdit(user)}>Edit</button>

          <button onClick={() => deleteMutation.mutate(user.id)}>Delete</button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default Home;

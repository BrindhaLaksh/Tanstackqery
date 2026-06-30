import React, { useState } from "react";

const EditFunctionlaity = () => {
  // User List
  const [users, setUsers] = useState([
    { id: 1, name: "John", age: 25 },
    { id: 2, name: "Alice", age: 30 },
    { id: 3, name: "Bob", age: 28 },
  ]);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    age: "",
  });

  // Store editing user's id
  const [editId, setEditId] = useState(null);

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Edit Button
  const handleEdit = (user) => {
    setFormData({
      name: user.name,
      age: user.age,
    });

    setEditId(user.id);
  };

  // Add / Update
  const handleSubmit = () => {
    if (editId !== null) {
      // UPDATE
      const updatedUsers = users.map((user) =>
        user.id === editId
          ? {
              ...user,
              ...formData,
            }
          : user,
      );

      setUsers(updatedUsers);
      setEditId(null);
    } else {
      // ADD
      const newUser = {
        id: Date.now(),
        ...formData,
      };

      setUsers([...users, newUser]);
    }

    // Clear Form
    setFormData({
      name: "",
      age: "",
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>React Add & Edit Example</h2>

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={formData.name}
        onChange={handleChange}
      />

      <br />
      <br />

      <input
        type="number"
        name="age"
        placeholder="Enter Age"
        value={formData.age}
        onChange={handleChange}
      />

      <br />
      <br />

      <button onClick={handleSubmit}>
        {editId !== null ? "Update User" : "Add User"}
      </button>

      <hr />

      {users.map((user) => (
        <div
          key={user.id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{user.name}</h3>
          <p>Age: {user.age}</p>

          <button onClick={() => handleEdit(user)}>Edit</button>
        </div>
      ))}
    </div>
  );
};

export default EditFunctionlaity;

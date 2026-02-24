import { useEffect, useState } from "react";
import {
  getAllUsers,
  updateUser,
  deleteUser,
  createUser,
} from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [editingUserId, setEditingUserId] = useState(null);
  const [editedData, setEditedData] = useState({
    name: "",
    email: "",
    age: "",
  });
  const [newUser, setNewUser] = useState({ name: "", email: "", age: "" });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      const data = await getAllUsers();
      if (data) setUsers(data);
    };
    fetchUsers();
  }, []);

  const startEdit = (user) => {
    setEditingUserId(user._id);
    setEditedData({ name: user.name, email: user.email, age: user.age });
  };

  const handleUpdate = async (id) => {
    await updateUser(id, editedData);
    setUsers(users.map((u) => (u._id === id ? { ...u, ...editedData } : u)));
    setEditingUserId(null);
  };

  const handleDelete = async (id) => {
    await deleteUser(id);
    setUsers(users.filter((u) => u._id !== id));
  };

  const handleCreate = async () => {
    const created = await createUser(newUser);
    setUsers([...users, created]);
    setNewUser({ name: "", email: "", age: "" });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-10 px-4">
      <h1 className="text-7xl font-serif italic">User Management System</h1>

      {/* User List */}
      <div className="flex flex-col w-full max-w-4xl gap-4">
        {users.map((user) => (
          <div
            key={user._id}
            className="flex items-center justify-between p-4 border rounded-lg bg-gray-800"
          >
            <div className="flex items-center gap-4 flex-1">
              {editingUserId === user._id ? (
                <>
                  <input
                    type="text"
                    value={editedData.name}
                    onChange={(e) =>
                      setEditedData({ ...editedData, name: e.target.value })
                    }
                    className="px-2 py-1 rounded text-white"
                  />
                  <input
                    type="email"
                    value={editedData.email}
                    onChange={(e) =>
                      setEditedData({ ...editedData, email: e.target.value })
                    }
                    className="px-2 py-1 rounded text-white"
                  />
                  <input
                    type="number"
                    value={editedData.age}
                    onChange={(e) =>
                      setEditedData({ ...editedData, age: e.target.value })
                    }
                    className="px-2 py-1 rounded text-white"
                  />
                </>
              ) : (
                <>
                  <p
                    onClick={() => navigate(`/details/${user._id}`)}
                    className="w-full hover:cursor-pointer hover:underline"
                  >
                    {user.name}
                  </p>
                  <p className="w-full">{user.email}</p>
                  <p className="w-full">{user.age}</p>
                </>
              )}
            </div>
            <div className="flex items-center gap-4">
              {editingUserId === user._id ? (
                <>
                  <button
                    onClick={() => handleUpdate(user._id)}
                    className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 cursor-pointer"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingUserId(null)}
                    className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 cursor-pointer"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => startEdit(user)}
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(user._id)}
                    className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 cursor-pointer"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add New User */}
      <div className="w-full max-w-4xl flex flex-col gap-4 border p-4 rounded-lg bg-gray-700">
        <h2 className="text-xl font-semibold mb-2">Add New User</h2>
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Name"
            value={newUser.name}
            onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            className="px-2 py-1 rounded text-white flex-1"
          />
          <input
            type="email"
            placeholder="Email"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            className="px-2 py-1 rounded text-white flex-1"
          />
          <input
            type="number"
            placeholder="Age"
            value={newUser.age}
            onChange={(e) => setNewUser({ ...newUser, age: e.target.value })}
            className="px-2 py-1 rounded text-white w-24"
          />
          <button
            onClick={handleCreate}
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 cursor-pointer"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

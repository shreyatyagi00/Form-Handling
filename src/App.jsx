import { useState, useEffect } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [email, setEmail] = useState("");

  const [allUsers, setAllUsers] = useState(() => {
    const savedUsers = localStorage.getItem("users");
    return savedUsers ? JSON.parse(savedUsers) : [];
  });

  const submitHandler = (e) => {
    e.preventDefault();
    setAllUsers([...allUsers, { title, email }]);
    setTitle("");
    setEmail("");
  };

  // 🔁 Sync with localStorage
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(allUsers));
  }, [allUsers]);

  // 🗑 DELETE FUNCTION
  const deleteHandler = (index) => {
    const updatedUsers = allUsers.filter((_, idx) => idx !== index);
    setAllUsers(updatedUsers);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center mb-4">
          User Form
        </h2>

        {/* Form */}
        <form onSubmit={submitHandler} className="space-y-4">
          <input
            type="text"
            placeholder="Enter name"
            value={title}
            required
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="email"
            placeholder="Enter email"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition">
            Submit
          </button>
        </form>

        {/* User List */}
        <div className="mt-6 space-y-3">
          {allUsers.map((elem, idx) => (
            <div
              key={idx}
              className="flex justify-between items-center border p-3 rounded-md bg-gray-50"
            >
              <div>
                <h4 className="font-semibold">{elem.title}</h4>
                <p className="text-sm text-gray-600">{elem.email}</p>
              </div>

              <button
                onClick={() => deleteHandler(idx)}
                className="text-red-500 hover:text-red-700 font-medium"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;

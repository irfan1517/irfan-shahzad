import axios from "axios";
import { useEffect, useState } from "react";

const DOWNLOADS = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/api/booksDownload")
      .then(res => setUsers(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="p-8 bg-[#030712] min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-6">Books Download</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => (
          <div key={user._id} className="bg-[#111827] p-4 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-2">{user.fileName}</h2>
            <a href={user.filePath} download={user.fileName} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-blue-400 hover:text-blue-300">
              Download
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DOWNLOADS;
import React, { useState } from "react";
import axios from "axios";

const AddPost = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  // Replace with your backend URL
const POST_URL = "https://jsonplaceholder.typicode.com/posts";


  const handleSubmit = async (e) => {
    e.preventDefault();

    const newPost = { title, body };

    try {
      const response = await axios.post(POST_URL, newPost);
      console.log("Post added successfully:", response.data);
      alert("Post added successfully!");
      setTitle("");
      setBody("");
    } catch (error) {
      console.error("Error adding post:", error);
      alert("Failed to add post. Please try again.");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-xl shadow-lg bg-white">
      <h2 className="text-2xl font-semibold mb-4 text-center">Add New Post</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block font-medium mb-2">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border p-2 rounded-md"
            placeholder="Enter post title"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block font-medium mb-2">Body</label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full border p-2 rounded-md"
            placeholder="Enter post content"
            rows="4"
            required
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-200"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default AddPost;

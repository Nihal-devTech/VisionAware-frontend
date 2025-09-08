import React, { useState } from "react";
import { FaUserCircle, FaImage, FaPaperPlane } from "react-icons/fa";

export default function Community() {
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handlePost = () => {
    if (!text.trim() && !image) {
      alert("Please add some text or an image");
      return;
    }

    const newPost = {
      id: Date.now(),
      user: "Anonymous User",
      text,
      image: preview,
      createdAt: new Date().toLocaleString(),
    };

    setPosts([newPost, ...posts]);
    setText("");
    setImage(null);
    setPreview(null);
  };

  return (
    <div className="min-h-screen bg-neutral-900 text-white p-6">
      <h1 className="text-4xl font-bold text-center mb-10">Community</h1>

      {/* Post Input Box */}
      <div className="bg-neutral-800 p-6 rounded-2xl shadow-lg mb-8">
        <textarea
          rows="3"
          className="w-full p-3 rounded-lg bg-neutral-700 text-white"
          placeholder="Share something with the community..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        {preview && (
          <div className="mt-3">
            <img
              src={preview}
              alt="Preview"
              className="rounded-lg max-h-60 object-contain"
            />
          </div>
        )}
        <div className="flex items-center justify-between mt-3">
          <label className="cursor-pointer flex items-center gap-2">
            <FaImage className="text-purple-400" />
            <span className="text-gray-300">Upload Image</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageUpload}
            />
          </label>
          <button
            onClick={handlePost}
            className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <FaPaperPlane /> Post
          </button>
        </div>
      </div>

      {/* Posts Feed */}
      <div className="space-y-6">
        {posts.length === 0 && (
          <p className="text-gray-400 text-center">No posts yet. Be the first!</p>
        )}
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-neutral-800 p-6 rounded-2xl shadow-lg"
          >
            <div className="flex items-center gap-3 mb-3">
              <FaUserCircle className="text-3xl text-gray-400" />
              <div>
                <p className="font-semibold">{post.user}</p>
                <p className="text-sm text-gray-400">{post.createdAt}</p>
              </div>
            </div>
            <p className="mb-3">{post.text}</p>
            {post.image && (
              <img
                src={post.image}
                alt="Post"
                className="rounded-lg max-h-80 object-contain"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

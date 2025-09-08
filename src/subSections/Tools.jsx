import React, { useState, useRef } from "react";
import {
  FaCamera,
  FaQuestion,
  FaSearch,
  FaTrash,
} from "react-icons/fa";
import {
  imageToText,
  detectObjects,
  vqa,
  productByBarcode,
} from "../api";

export default function Tools() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [caption, setCaption] = useState("");
  const [objects, setObjects] = useState("");
  const [loading, setLoading] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [product, setProduct] = useState("");

  // Upload handler
  const handleFileUpload = (e) => {
    const uploaded = e.target.files[0];
    if (!uploaded) return;
    setFile(uploaded);
    setPreview(URL.createObjectURL(uploaded));
    setCaption("");
    setObjects("");
    setProduct("");
  };

  const clearImage = () => {
    setFile(null);
    setPreview(null);
    setCaption("");
    setObjects("");
    setProduct("");
  };

  // Image to Text
  const handleImageToText = async () => {
    if (!file) return;
    setLoading(true);
    const result = await imageToText(file);
    setCaption(result.caption || "No caption found");
    setLoading(false);
  };

  // Object Detection
  const handleObjectDetection = async () => {
    if (!file) return;
    setLoading(true);
    const result = await detectObjects(file);
    setObjects(result.spoken_text || "No objects found");
    setLoading(false);
  };

  // VQA
  const handleVqa = async () => {
    if (!file) return;
    setLoading(true);
    const result = await vqa(file, question);
    setAnswer(result.answer || "No answer found");
    setLoading(false);
  };

  // Product identification (sample API)
  const handleProduct = async () => {
    if (!file) return;
    setLoading(true);
    const result = await productByBarcode(file);
    if (result.error) {
      setProduct(result.error);
    } else {
      setProduct(`${result.name} - ${result.price}`);
    }
    setLoading(false);
  };


  return (
    <div className="p-4 flex flex-col items-center min-h-screen bg-neutral-900 text-white">
      {/* Camera Upload */}
      <label className="flex flex-col items-center justify-center w-24 h-24 rounded-full bg-purple-600 hover:bg-purple-700 cursor-pointer mb-4">
        <FaCamera className="text-3xl" />
        <input
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFileUpload}
          className="hidden"
        />
      </label>

      {preview && (
        <div className="relative mb-4">
          <img
            src={preview}
            alt="Preview"
            className="rounded-xl max-h-60 object-contain"
          />
          <button
            onClick={clearImage}
            className="absolute top-2 right-2 bg-red-500 p-2 rounded-full"
          >
            <FaTrash />
          </button>
        </div>
      )}

      {loading && <p className="text-gray-400 mb-2">Processing...</p>}

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-md">

        {/* Image to Text */}
        <div
          className="bg-neutral-800 rounded-2xl p-6 shadow-lg cursor-pointer hover:bg-neutral-700"
          onClick={handleImageToText}
        >
          <h2 className="text-lg mb-2">🖼️ Image to Text</h2>
          <p className="text-gray-300 text-sm">
            {caption ? caption : "Generate caption for the image"}
          </p>
        </div>

        {/* Object Detection */}
        <div className="bg-neutral-800 rounded-2xl p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <FaSearch className="text-red-400 text-2xl" />
            <h2 className="text-lg mb-2">Object Detection</h2>
          </div>
          <button
            className="mt-3 bg-pink-500 hover:bg-pink-600 px-4 py-2 rounded-lg"
            onClick={handleObjectDetection}
          >
            Detect Objects
          </button>
          {objects && (
            <p className="mt-3 text-green-400">
              <span>Summary: </span>
              {objects}
            </p>
          )}
        </div>

        {/* Visual Question Answering */}
        <div className="bg-neutral-800 rounded-2xl p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <FaQuestion className="text-yellow-400 text-2xl" />
            <h2 className="text-lg mb-2">Ask</h2>
          </div>
          <input
            type="text"
            placeholder="Type your question..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="w-full p-2 mb-3 rounded-lg text-black"
          />
          <button
            className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-lg"
            onClick={handleVqa}
          >
            Ask
          </button>
          {answer && (
            <p className="mt-3 text-yellow-400">
              <span>Answer: </span> {answer}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

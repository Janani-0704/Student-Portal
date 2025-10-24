import { useState, useEffect } from "react";
import axios from "axios";

export default function Forum() {
  const [posts, setPosts] = useState([]);
  const [newAnswer, setNewAnswer] = useState({});

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const res = await axios.get("http://localhost:5001/forum");
    setPosts(res.data);
  };

  const handleAnswerSubmit = async (postId) => {
  if (!newAnswer[postId]) return;

  try {
    await axios.post("http://localhost:5001/forum/answer", {
      post_id: postId,                 // ✅ must match backend
      regno: "25GC001",                // use logged-in student’s regno
      answer_text: newAnswer[postId],  // ✅ must match backend
    });

    setNewAnswer((prev) => ({ ...prev, [postId]: "" }));
    fetchPosts(); // refresh answers
  } catch (err) {
    console.error("Error submitting answer:", err.response?.data || err);
  }
};


  return (
    <div className='overall m-1 p-4 md:p-10 bg-green-400/30'>
  <h2 className="text-2xl font-bold text-center">📌 Student Forum</h2>

  {posts.map((post) => (
    <div key={post.id} className="bg-white p-4 rounded-xl shadow m-8">
      {/* Question Section */}
      <h3 className="font-semibold text-lg">{post.title}</h3>
      <p className="text-gray-700">{post.content}</p>
      {/* <p className="text-sm text-gray-400">Posted by: {post.regno}</p> */}

      {/* Answers Section */}
      <div className="mt-3 pl-3 border-l-2 border-gray-200 space-y-2">
        {post.answers && post.answers.length > 0 ? (
          post.answers.map((ans) => (
            <div key={ans.id} className="bg-gray-50 p-2 rounded">
              <p className="font-medium text-gray-800">Answer:</p>
              <p className="ml-2">{ans.answer}</p>
              <p className="text-xs text-gray-400 mt-1">
                {ans.created_at
                  ? new Date(ans.created_at).toLocaleString()
                  : ""}
              </p>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-400">No answers yet</p>
        )}
      </div>

      {/* Answer Input */}
      <div className="mt-3 flex gap-2">
        <input
          type="text"
          placeholder="Write an answer..."
          className="flex-1 border rounded p-2"
          value={newAnswer[post.id] || ""}
          onChange={(e) =>
            setNewAnswer((prev) => ({ ...prev, [post.id]: e.target.value }))
          }
        />
        <button
          className="bg-green-500 text-white px-4 py-2 rounded"
          onClick={() => handleAnswerSubmit(post.id)}
        >
          Answer
        </button>
      </div>
    </div>
  ))}
</div>
  )}

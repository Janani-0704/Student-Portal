import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
// import Forum from "./Forum";

function Welcome() {
  const locationdata = useLocation();
  const [username, setusername] = useState();
  const [activeTab, setActiveTab] = useState(null);   // main tab
  const [showExams, setShowExams] = useState(false);  // toggle child buttons
  const [subjects, setSubjects] = useState([]);
  const [showAttendance, setShowAttendance] = useState(false);
  const [attendanceData, setAttendanceData] = useState([]);
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState({ title: "", content: "" });

  const [coursecode, setCourseCode] = useState();
  const [coursename, setcoursename] = useState();
  const [exam1, setexam1] = useState();
  const [exam2, setexam2] = useState();
  const [exam3, setexam3] = useState();
  const [regno, setRegno] = useState();
  

  const [paidAmount, setPaidAmount] = useState(0);
  const [totalFees, setTotalFees] = useState(0);
  const [balance, setBalance] = useState(0);
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);
  

  useEffect(() => {
    setusername(locationdata.state.username);
    setCourseCode(locationdata.state.coursecode);
    setcoursename(locationdata.state.coursename);
    setexam1(locationdata.state.exam1);
    setexam2(locationdata.state.exam2);
    setexam3(locationdata.state.exam3);
    setRegno(locationdata.state.regno);
  }, [locationdata.state]);

  useEffect(() => {
    if (activeTab === "forum") {
      fetchPosts();
    }
  }, [activeTab]);

  const fetchPosts = async () => {
    try {
      const res = await axios.get("http://localhost:5001/forum/posts");
      setPosts(res.data);
    } catch (err) {
      console.error("Error fetching posts:", err);
    }
  };

  const handleAddPost = async () => {
  console.log("🚀 Sending post:", newPost); // Debug log

  // Stop if fields are empty
  if (!newPost.title.trim() || !newPost.content.trim()) return;

  try {
    const res = await axios.post("http://localhost:5001/forum/addPost", {
      regno: "25GC001", // 🔑 replace with logged-in student's regno (dynamic later)
      title: newPost.title,
      content: newPost.content,
    });

    console.log("✅ Response from backend:", res.data); // Debug log

    // Reset input fields
    setNewPost({ title: "", content: "" });

    // Refresh posts after adding
    fetchPosts();
  } catch (err) {
    console.error("❌ Error adding post:", err);
  }
};


  useEffect(() => {
    axios
      .post("http://localhost:5001/getStudentSubjects", {
        coursecode: locationdata.state.coursecode,
        coursename: locationdata.state.coursename,
      })
      .then((res) => {
        setSubjects(res.data.subjects || []);
      })
      .catch((err) => console.error(err));
  }, [locationdata.state]);

  const getDayName = (dateString) => {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return days[new Date(dateString).getDay()];
  };                  

  useEffect(() => {
    axios
      .post("http://localhost:5001/attendance/calendar", { regno, month, year })
      .then((res) => setAttendanceData(res.data))
      .catch((err) => console.error(err));
  }, [month, year, regno]);

  const daysInMonth = new Date(year, month, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  // student clicks Payment tab
  useEffect(() => {
    if (activeTab === "payment") {
      axios.post("http://localhost:5001/getPaidFees", { regno })
        .then(res => {
          setPaidAmount(res.data.paid_amount || 0);
          setTotalFees(res.data.total_fees || 0);
          setBalance(res.data.balance || 0);
        })
        .catch(err => console.error(err));
    }
  }, [activeTab, regno]);

 

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center p-4 bg-white shadow-md">
        <p className="text-lg md:text-2xl font-semibold">
          Welcome, 😊 {username}...,
        </p>
        <Link to="/">
          <button className="bg-blue-500 text-white px-3 md:px-4 py-2 rounded-lg hover:bg-blue-600 text-sm md:text-base">
            Logout
          </button>
        </Link>
      </div>

      {/* Dashboard Layout */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <div className="w-32 md:w-1/4 bg-gray-200 p-2 md:p-4 flex flex-col space-y-2 md:space-y-3">
          <button
            className={`p-2 rounded-lg text-left font-semibold ${
              activeTab === "courses" ? "bg-blue-500 text-white" : "bg-white"
            }`}
            onClick={() => setActiveTab("courses")}
          >
            🎓 MyCourses
          </button>

        <button
            className={`p-2 rounded-lg text-left font-semibold w-full ${
              activeTab === "attendance" ? "bg-blue-500 text-white" : "bg-white"
            }`}
            onClick={() => setActiveTab("attendance")}
          >
            📅 Attendance
          </button>

          <button
            className={`p-2 rounded-lg text-left font-semibold ${
              activeTab === "syllabus" ? "bg-blue-500 text-white" : "bg-white"
            }`}
            onClick={() => setActiveTab("syllabus")}
          >
            📘 Syllabus
          </button>

          <button
            className={`p-2 rounded-lg text-left font-semibold ${
              activeTab === "notes" ? "bg-blue-500 text-white" : "bg-white"
            }`}
            onClick={() => setActiveTab("notes")}
          >
            📒 Notes
          </button>

          {/* Assessments */}
          <button
            className={`p-2 rounded-lg text-left font-semibold ${
              activeTab?.startsWith("exam") || activeTab === "assessments"
                ? "bg-blue-500 text-white"
                : "bg-white"
            }`}
            onClick={() => setShowExams(!showExams)}
          >
            📝 Assessments
          </button>

          {showExams && (
            <div className="ml-4 flex flex-col space-y-2">
              <button
                className={`p-2 rounded-lg text-left text-sm ${
                  activeTab === "exam1" ? "bg-blue-400 text-white" : "bg-gray-100"
                }`}
                onClick={() => setActiveTab("exam1")}
              >
                ▸ Exam 1
              </button>
              <button
                className={`p-2 rounded-lg text-left text-sm ${
                  activeTab === "exam2" ? "bg-blue-400 text-white" : "bg-gray-100"
                }`}
                onClick={() => setActiveTab("exam2")}
              >
                ▸ Exam 2
              </button>
              <button
                className={`p-2 rounded-lg text-left text-sm ${
                  activeTab === "exam3" ? "bg-blue-400 text-white" : "bg-gray-100"
                }`}
                onClick={() => setActiveTab("exam3")}
              >
                ▸ Exam 3
              </button>
            </div>
          )}

          <button
            className={`p-2 rounded-lg text-left font-semibold ${
              activeTab === "payment" ? "bg-blue-500 text-white" : "bg-white"
            }`}
            onClick={() => setActiveTab("payment")}
          >
            💳 Online Payment
          </button>

          <button
            className={`p-2 rounded-lg text-left font-semibold ${
              activeTab === "forum" ? "bg-blue-500 text-white" : "bg-white"
            }`}
            onClick={() => setActiveTab("forum")}
          >
            💬 Forum
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 min-h-[300px] p-4 md:p-6 bg-white shadow-inner">
          
          {/* Forum */}
         {activeTab === "forum" && (
          <div className="p-4 md:p-6 max-w-5xl mx-auto">
            <h2 className="text-xl md:text-3xl font-bold mb-6 text-center md:text-left">
              💬 Student Forum
            </h2>

            {/* Add Post Form */}
            <div className="mb-6 bg-white p-4 rounded-2xl shadow-md border">
              <input
                type="text"
                placeholder="Post title..."
                value={newPost.title}
                onChange={(e) =>
                  setNewPost({ ...newPost, title: e.target.value })
                }
                className="border p-2 w-full mb-3 rounded focus:ring-2 focus:ring-blue-500"
              />
              <textarea
                placeholder="Write your content..."
                value={newPost.content}
                onChange={(e) =>
                  setNewPost({ ...newPost, content: e.target.value })
                }
                rows={3}
                className="border p-2 w-full mb-3 rounded focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleAddPost}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg w-full md:w-auto"
              >
                ➕ Add Post
              </button>
            </div>

            {/* Posts */}
            <div className="space-y-4">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="border p-4 rounded-xl shadow-sm bg-gray-50 hover:bg-gray-100 transition"
                >
                  <h3 className="text-lg md:text-xl font-semibold mb-1">
                    {post.title}
                  </h3>
                  <p className="text-gray-700 text-sm md:text-base">
                    {post.content}
                  </p>
                  <div className="mt-2 text-xs md:text-sm text-gray-500 flex justify-between">
                    {/* <span>👤 {post.regno}</span> */}
                    <span>
                      🕒 {new Date(post.created_at).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}


        {!activeTab && (
            <p className="text-gray-500 text-center">
              ⬅️ Select an option from the dashboard
            </p>
          )}

          {/* Courses */}
          {activeTab === "courses" && (
            <div>
              <h2 className="text-lg font-bold"> Your Courses</h2>
              <p>{coursename}</p>
            </div>
          )}

          {/* Attendance Calendar */}
        {activeTab === "attendance" && (
        <div className="mt-4 p-4 border rounded-lg shadow bg-white">
        <h2 className="text-lg font-semibold mb-2">Attendance Calendar</h2>

        {/* Month-Year Selectors */}
        <div className="flex gap-2 mb-4">
          <select value={month} onChange={(e) => setMonth(Number(e.target.value))}>
            {[...Array(12)].map((_, i) => (
              <option key={i + 1} value={i + 1}>
                {new Date(0, i).toLocaleString("default", { month: "long" })}
              </option>
            ))}
          </select>

          <select value={year} onChange={(e) => setYear(Number(e.target.value))}>
            {[2023, 2024, 2025].map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>

          <div className="grid grid-cols-7 gap-2">
          {/* Weekday headers */}
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="font-semibold text-center text-gray-600">
              {day}
            </div>
          ))}

          {(() => {
            const daysInMonth = new Date(year, month, 0).getDate();
            const firstDay = new Date(year, month - 1, 1).getDay();
            const blanks = Array(firstDay).fill(null);
            const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

            return [...blanks, ...days].map((day, index) => {
              if (!day) {
                return <div key={index} className="p-3"></div>; // empty cell
              }

              const record = attendanceData.find(
                (a) => new Date(a.attendance_date).getDate() === day
              );

              // Default style
              let bg = "bg-white text-gray-800 border";
              if (record?.status === "Present") bg = "bg-green-100 text-green-800 border-green-400";
              if (record?.status === "Absent") bg = "bg-red-100 text-red-800 border-red-400";
              if (record?.status === "Holiday") bg = "bg-gray-100 text-gray-800 border-gray-400";
              if (record?.status === "Excused") bg = "bg-purple-100 text-purple-800 border-purple-400";

              return (
                <div
                  key={index}
                  className={`rounded-xl p-3 text-center font-semibold shadow-sm ${bg} hover:scale-105 transition-transform`}
                >
                  {day}
                </div>
              );
            });
          })()}
        </div>

        {/* Legend */}
        <div className="flex gap-4 mt-4 text-sm">
          <div className="flex items-center gap-1">
            <span className="w-4 h-4 bg-green-100 border border-green-400 rounded"></span> Present
          </div>
          <div className="flex items-center gap-1">
            <span className="w-4 h-4 bg-red-100 border border-red-400 rounded"></span> Absent
          </div>
          <div className="flex items-center gap-1">
            <span className="w-4 h-4 bg-gray-100 border border-gray-400 rounded"></span> Holiday
          </div>
          <div className="flex items-center gap-1">
            <span className="w-4 h-4 bg-purple-100 border border-purple-400 rounded"></span> Excused
          </div>
        </div>


      </div>
      )}



          {/* Syllabus */}
          {activeTab === "syllabus" && (
            <div>
              <h2 className="text-lg font-bold mb-2">📘 Syllabus</h2>
              {subjects.length === 0 && <p>No syllabus found for your course.</p>}
              {subjects.map((subj, index) => (
                <div key={index} className="mb-4">
                  <h3 className="font-semibold">{subj.subject_name}</h3>
                  {subj.syllabus ? (
                    <a
                      href={subj.syllabus}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline"
                    >
                      Open Syllabus
                    </a>
                  ) : (
                    <p className="text-gray-500">No syllabus uploaded</p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Notes */}
          {activeTab === "notes" && (
            <div>
              <h2 className="text-lg font-bold mb-2">📒 Notes</h2>
              {subjects.length === 0 && <p>No notes found for your course.</p>}
              {subjects.map((subj, index) => (
                <div key={index} className="mb-4">
                  <h3 className="font-semibold">{subj.subject_name}</h3>
                  {subj.subject_notes ? (
                    <a
                      href={subj.subject_notes}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline"
                    >
                      Open Notes
                    </a>
                  ) : (
                    <p className="text-gray-500">No notes uploaded</p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Exam 1 */}
         {activeTab === "exam1" && (
            <div>
              <h2 className="text-lg font-bold mb-2">📄 Exam 1</h2>
              {/* {subjects.length === 0 && <p>Exam 1 not available.</p>} */}
              {subjects.map((subj, index) => (
                <div key={index} className="mb-4">
                  <h3 className="font-semibold">{subj.subject_name}</h3>
                  {subj.exam_set1 ? (
                    <a
                      href={subj.exam_set1}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline"
                    >
                      Start Exam 1
                    </a>
                  ) : (
                    <p className="text-gray-500">Exam 1 not available</p>
                  )}
                </div>
              ))}
            </div>
          )}


          {/* Exam 2 */}
          {activeTab === "exam2" && (
            <div>
              <h2 className="text-lg font-bold">📄 Exam 2</h2>
              <p>Modules 1–6</p>
              {exam2 ? (
                <a href={exam2} target="_blank" rel="noopener noreferrer">
                  <button className="mt-3 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                    Start Exam 2
                  </button>
                </a>
              ) : (
                <p className="text-gray-500">Exam 2 not available</p>
              )}
            </div>
          )}

          {/* Exam 3 */}
          {activeTab === "exam3" && (
            <div>
              <h2 className="text-lg font-bold">📄 Exam 3</h2>
              <p>Modules 1–10</p>
              {exam3 ? (
                <a href={exam3} target="_blank" rel="noopener noreferrer">
                  <button className="mt-3 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                    Start Exam 3
                  </button>
                </a>
              ) : (
                <p className="text-gray-500">Exam 3 not available</p>
              )}
            </div>
          )}

          {/* Payment */}
          {activeTab === "payment" && (
          <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-lg mx-auto">
            <h2 className="text-xl font-bold mb-3 text-center">💳 Online Payment</h2>

            {/* Fees Info */}
            <div className="text-center mb-4">
              <p className="text-gray-700">
                Total Fees: <span className="font-semibold">₹{totalFees}</span>
              </p>
              <p className="text-gray-700">
                Already Paid: <span className="font-semibold text-green-600">₹{paidAmount}</span>
              </p>
              <p className="text-gray-700">
                Balance: <span className="font-semibold text-red-600">₹{balance}</span>
              </p>
            </div>

            <p className="text-gray-600 text-center mb-4">
              Securely pay your course fees here
            </p>

            {!showPaymentOptions ? (
              <button
                onClick={() => setShowPaymentOptions(true)}
                className="w-full bg-green-500 text-white py-2 rounded-xl hover:bg-green-600 transition"
              >
                Pay Now
              </button>
            ) : (
              <div className="space-y-3 mt-4">
                <button className="w-full py-2 rounded-xl border hover:bg-gray-100">
                  Pay via UPI
                </button>
                <button className="w-full py-2 rounded-xl border hover:bg-gray-100">
                  Pay via Card
                </button>
                <button className="w-full py-2 rounded-xl border hover:bg-gray-100">
                  Pay via Net Banking
                </button>
              </div>
            )}
          </div>
        )}

        </div>
      </div>
    </div>
  );
}

export default Welcome;

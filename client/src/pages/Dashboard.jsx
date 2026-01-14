import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import EmojiPicker from "emoji-picker-react";

const statuses = ["todo", "in-progress", "done"];

const statusConfig = {
    todo: {
        title: "Todo",
        color: "border-blue-500",
        badge: "bg-blue-100 text-blue-700",
        emoji: "📝"
    },
    "in-progress": {
        title: "In Progress",
        color: "border-yellow-500",
        badge: "bg-yellow-100 text-yellow-700",
        emoji: "⚡"
    },
    done: {
        title: "Done",
        color: "border-green-500",
        badge: "bg-green-100 text-green-700",
        emoji: "✅"
    }
};

const Dashboard = () => {
    const { user, logout } = useAuth();

    const [tasks, setTasks] = useState([]);
    const [dragTaskId, setDragTaskId] = useState(null); // ✅ FIX

    const [showModal, setShowModal] = useState(false);
    const [showEmoji, setShowEmoji] = useState(false);
    const [search, setSearch] = useState("");

    const [form, setForm] = useState({
        title: "",
        description: "",
        emoji: "📌"
    });

    const [editTask, setEditTask] = useState(null);

    const fetchTasks = async () => {
        try {
            const res = await api.get("/tasks");
            setTasks(res.data);
        } catch (err) {
            console.error("Failed to fetch tasks");
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const saveTask = async () => {
        if (!form.title.trim()) return;

        try {
            if (editTask) {
                await api.put(`/tasks/${editTask._id}`, form);
            } else {
                await api.post("/tasks", { ...form, status: "todo" });
            }
            closeModal();
            fetchTasks();
        } catch (err) {
            console.error("Save failed");
        }
    };

    const deleteTask = async () => {
        try {
            await api.delete(`/tasks/${editTask._id}`);
            closeModal();
            fetchTasks();
        } catch (err) {
            console.error("Delete failed");
        }
    };

    const closeModal = () => {
        setShowModal(false);
        setEditTask(null);
        setShowEmoji(false);
        setForm({ title: "", description: "", emoji: "📌" });
    };

    const onDrop = async (status) => {
        if (!dragTaskId) return;

        try {
            await api.put(`/tasks/${dragTaskId}`, { status });
            setDragTaskId(null);
            fetchTasks();
        } catch (err) {
            console.error("Drag update failed");
        }
    };

    return (
        <div className="min-h-screen bg-linear-to-br from-slate-100 to-green-100 p-4 md:p-6">

            {/* HEADER */}
            <div className="flex flex-col gap-4 mb-6">
                <h1 className="text-2xl md:text-3xl font-bold">
                    Hi, <span className="text-indigo-600">{user?.name}</span> 👋
                </h1>

                <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                    <input
                        type="text"
                        placeholder="Search tasks..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full sm:max-w-xs px-4 py-2 bg-gray-50 border border-green-300 outline-none rounded-xl"
                    />

                    <div className="flex gap-3">
                        <button
                            onClick={() => setShowModal(true)}
                            className="bg-indigo-600 text-white px-4 py-2 rounded-xl"
                        >
                            + New Task
                        </button>

                        <button
                            onClick={logout}
                            className="bg-red-500 text-white px-4 py-2 rounded-xl"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>

            {/* KANBAN */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {statuses.map((status) => {
                    const filtered = tasks.filter(
                        t =>
                            t.status === status &&
                            (t.title.toLowerCase().includes(search.toLowerCase()) ||
                                t.description?.toLowerCase().includes(search.toLowerCase()))
                    );

                    return (
                        <div
                            key={status}
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={() => onDrop(status)}
                            className="bg-white/70 rounded-2xl p-5 min-h-100"
                        >
                            <div className="flex justify-between mb-4">
                                <h2 className="font-semibold">
                                    {statusConfig[status].emoji} {statusConfig[status].title}
                                </h2>
                                <span className={`px-3 py-1 rounded-full ${statusConfig[status].badge}`}>
                                    {filtered.length}
                                </span>
                            </div>

                            <div className="space-y-3">
                                {filtered.map(task => (
                                    <div
                                        key={task._id}
                                        draggable
                                        onDragStart={() => setDragTaskId(task._id)}
                                        className={`bg-white p-4 rounded-xl shadow border-l-4 
                                            ${statusConfig[status].color}`}
                                    >
                                        <div className="flex justify-between">
                                            <div className="flex gap-2 items-center">
                                                <span>{task.emoji}</span>
                                                <h3>{task.title}</h3>
                                            </div>

                                            <button
                                                onClick={() => {
                                                    setEditTask(task);
                                                    setForm(task);
                                                    setShowModal(true);
                                                }}
                                            >
                                                ⋮
                                            </button>
                                        </div>

                                        {task.description && (
                                            <p className="text-sm text-gray-600 mt-2">
                                                {task.description}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* MODAL */}
            {showModal && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div
                        className="
                bg-gray-100
                p-8 rounded-2xl
                shadow-[0_10px_30px_rgba(0,0,0,0.15)]
                w-[90%] max-w-md
                space-y-5
            "
                    >
                        <h2 className="text-2xl font-bold text-center text-gray-800">
                            {editTask ? "Edit Task" : "New Task"}
                        </h2>

                        {/* TITLE */}
                        <input
                            required
                            placeholder="Task title"
                            value={form.title}
                            onChange={(e) =>
                                setForm({ ...form, title: e.target.value })
                            }
                            className="
                    w-full px-4 py-3 rounded-xl
                    bg-white shadow-inner
                    focus:outline-none focus:ring-2 focus:ring-green-500
                "
                        />

                        {/* DESCRIPTION */}
                        <textarea
                            rows={3}
                            placeholder="Task description"
                            value={form.description}
                            onChange={(e) =>
                                setForm({ ...form, description: e.target.value })
                            }
                            className="
                    w-full px-4 py-3 rounded-xl
                    bg-white shadow-inner
                    resize-none
                    focus:outline-none focus:ring-2 focus:ring-green-500
                "
                        />

                        {/* EMOJI PICKER BUTTON */}
                        <button
                            type="button"
                            onClick={() => setShowEmoji(!showEmoji)}
                            className="
                    w-full flex items-center justify-between
                    px-4 py-3 rounded-xl
                    bg-white shadow-inner
                    focus:outline-none focus:ring-2 focus:ring-green-500
                "
                        >
                            <span className="text-gray-600">Emoji</span>
                            <span className="text-xl">{form.emoji}</span>
                        </button>

                        {showEmoji && (
                            <div className="flex justify-center">
                                <EmojiPicker
                                    onEmojiClick={(e) => {
                                        setForm({ ...form, emoji: e.emoji });
                                        setShowEmoji(false);
                                    }}
                                />
                            </div>
                        )}

                        {/* ACTION BUTTONS */}
                        <div className="flex items-center justify-between pt-2">
                            {editTask && (
                                <button
                                    onClick={deleteTask}
                                    className="
                            px-4 py-2 rounded-xl
                            text-white bg-red-500 hover:bg-red-600
                            shadow-lg transition
                        "
                                >
                                    Delete
                                </button>
                            )}

                            <div className="ml-auto flex gap-3">
                                <button
                                    onClick={closeModal}
                                    className="
                            px-4 py-2 rounded-xl
                            bg-gray-300 hover:bg-gray-400
                            transition
                        "
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={saveTask}
                                    className="
                            px-6 py-2 rounded-xl font-semibold text-white
                            bg-green-600 hover:bg-green-700
                            shadow-lg transition
                        "
                                >
                                    Save
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default Dashboard;

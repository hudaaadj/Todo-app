import { useState, useEffect } from "react";

const CATEGORIES = [
  { label: "Tout", emoji: "✨", color: "#f9a8d4" },
  { label: "Perso", emoji: "🌸", color: "#fbcfe8" },
  { label: "Beauté", emoji: "💄", color: "#f0abfc" },
  { label: "Shopping", emoji: "🛍️", color: "#c4b5fd" },
  { label: "Objectifs", emoji: "🌟", color: "#fde68a" },
];

const MOODS = ["🌸", "💖", "✨", "🦋", "🌙", "💫", "🌺", "🍓"];

function getRandomMood() {
  return MOODS[Math.floor(Math.random() * MOODS.length)];
}

export default function TodoApp() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Faire un masque visage 🧖‍♀️", completed: false, category: "Beauté", mood: "🌸", priority: false },
    { id: 2, text: "Commander les nouvelles bougies", completed: true, category: "Shopping", mood: "✨", priority: false },
    { id: 3, text: "Appeler maman 💕", completed: false, category: "Perso", mood: "💖", priority: true },
  ]);
  const [input, setInput] = useState("");
  const [activeCategory, setActiveCategory] = useState("Tout");
  const [selectedCategory, setSelectedCategory] = useState("Perso");
  const [priority, setPriority] = useState(false);
  const [sparkles, setSparkles] = useState([]);
  const [shake, setShake] = useState(false);

  const addTodo = () => {
    if (!input.trim()) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }
    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
      category: selectedCategory,
      mood: getRandomMood(),
      priority,
    };
    setTodos([newTodo, ...todos]);
    setInput("");
    setPriority(false);
    triggerSparkles();
  };

  const triggerSparkles = () => {
    const newSparkles = Array.from({ length: 8 }, (_, i) => ({
      id: Date.now() + i,
      x: 30 + Math.random() * 40,
      y: Math.random() * 60,
    }));
    setSparkles(newSparkles);
    setTimeout(() => setSparkles([]), 1000);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const togglePriority = (id) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, priority: !t.priority } : t)));
  };

  const filtered =
    activeCategory === "Tout" ? todos : todos.filter((t) => t.category === activeCategory);

  const done = todos.filter((t) => t.completed).length;
  const progress = todos.length > 0 ? (done / todos.length) * 100 : 0;

  return (
    <div style={styles.root}>
      {/* Decorative blobs */}
      <div style={styles.blob1} />
      <div style={styles.blob2} />
      <div style={styles.blob3} />

      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.headerDecor}>𝒎𝒐𝒏 𝒍𝒊𝒔𝒕𝒆</div>
          <h1 style={styles.title}>
            <span style={styles.titleEmoji}>🌸</span>
            Todo Girly
            <span style={styles.titleEmoji}>🌸</span>
          </h1>
          <p style={styles.subtitle}>
            {done} / {todos.length} tâches accomplies ✨
          </p>

          {/* Progress bar */}
          <div style={styles.progressBar}>
            <div style={{ ...styles.progressFill, width: `${progress}%` }} />
            <div style={{ ...styles.progressGlow, width: `${progress}%` }} />
          </div>
        </div>

        {/* Input area */}
        <div style={{ ...styles.inputArea, ...(shake ? styles.shake : {}) }}>
          <div style={styles.inputRow}>
            <span style={styles.moodBadge}>{getRandomMood()}</span>
            <input
              type="text"
              placeholder="Ajouter une nouvelle tâche..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTodo()}
              style={styles.input}
            />
          </div>

          <div style={styles.inputControls}>
            <div style={styles.categoryPicker}>
              {CATEGORIES.slice(1).map((cat) => (
                <button
                  key={cat.label}
                  onClick={() => setSelectedCategory(cat.label)}
                  style={{
                    ...styles.catChip,
                    background: selectedCategory === cat.label ? cat.color : "transparent",
                    border: `1.5px solid ${cat.color}`,
                    fontWeight: selectedCategory === cat.label ? "700" : "500",
                  }}
                >
                  {cat.emoji} {cat.label}
                </button>
              ))}
            </div>

            <div style={styles.inputActions}>
              <button
                onClick={() => setPriority(!priority)}
                style={{
                  ...styles.priorityBtn,
                  background: priority ? "linear-gradient(135deg, #fbbf24, #f59e0b)" : "transparent",
                  color: priority ? "#fff" : "#d97706",
                }}
                title="Marquer comme prioritaire"
              >
                ⭐
              </button>
              <button onClick={addTodo} style={styles.addBtn}>
                <span style={styles.addBtnPlus}>+</span> Ajouter
                {sparkles.map((s) => (
                  <span
                    key={s.id}
                    style={{ ...styles.sparkle, left: `${s.x}%`, top: `${s.y}%` }}
                  >
                    ✨
                  </span>
                ))}
              </button>
            </div>
          </div>
        </div>

        {/* Category filters */}
        <div style={styles.filters}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.label}
              onClick={() => setActiveCategory(cat.label)}
              style={{
                ...styles.filterBtn,
                background: activeCategory === cat.label
                  ? `linear-gradient(135deg, ${cat.color}, #f9a8d4)`
                  : "rgba(255,255,255,0.5)",
                boxShadow: activeCategory === cat.label
                  ? `0 4px 15px ${cat.color}80`
                  : "none",
                fontWeight: activeCategory === cat.label ? "700" : "500",
              }}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>

        {/* Todo list */}
        <ul style={styles.list}>
          {filtered.length === 0 && (
            <div style={styles.empty}>
              <div style={styles.emptyEmoji}>🌸</div>
              <p>Aucune tâche ici... profites-en !</p>
            </div>
          )}

          {filtered
            .sort((a, b) => (b.priority ? 1 : 0) - (a.priority ? 1 : 0))
            .map((todo) => {
              const catColor =
                CATEGORIES.find((c) => c.label === todo.category)?.color || "#f9a8d4";
              return (
                <li
                  key={todo.id}
                  style={{
                    ...styles.todoItem,
                    opacity: todo.completed ? 0.65 : 1,
                    borderLeft: `4px solid ${todo.priority ? "#fbbf24" : catColor}`,
                  }}
                >
                  <button
                    onClick={() => toggleTodo(todo.id)}
                    style={{
                      ...styles.checkbox,
                      background: todo.completed
                        ? "linear-gradient(135deg, #f472b6, #ec4899)"
                        : "transparent",
                      border: `2px solid ${todo.completed ? "#ec4899" : "#f9a8d4"}`,
                    }}
                  >
                    {todo.completed && <span style={styles.checkmark}>✓</span>}
                  </button>

                  <span style={styles.todoMood}>{todo.mood}</span>

                  <div style={styles.todoContent}>
                    <span
                      style={{
                        ...styles.todoText,
                        textDecoration: todo.completed ? "line-through" : "none",
                        color: todo.completed ? "#d1a5b8" : "#5c2d4a",
                      }}
                    >
                      {todo.priority && <span style={styles.priorityStar}>⭐ </span>}
                      {todo.text}
                    </span>
                    <span
                      style={{
                        ...styles.catTag,
                        background: `${catColor}60`,
                        color: "#9d174d",
                      }}
                    >
                      {CATEGORIES.find((c) => c.label === todo.category)?.emoji}{" "}
                      {todo.category}
                    </span>
                  </div>

                  <div style={styles.todoActions}>
                    <button
                      onClick={() => togglePriority(todo.id)}
                      style={{
                        ...styles.actionBtn,
                        color: todo.priority ? "#f59e0b" : "#d1a5b8",
                      }}
                      title="Priorité"
                    >
                      ★
                    </button>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      style={{ ...styles.actionBtn, color: "#f9a8d4" }}
                      title="Supprimer"
                    >
                      ✕
                    </button>
                  </div>
                </li>
              );
            })}
        </ul>

        {/* Footer */}
        {todos.filter((t) => t.completed).length > 0 && (
          <button
            onClick={() => setTodos(todos.filter((t) => !t.completed))}
            style={styles.clearBtn}
          >
            🌸 Effacer les tâches complétées
          </button>
        )}

        <div style={styles.footer}>made with 💖 pour toi</div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Nunito:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Nunito', sans-serif; }
        button:hover { transform: scale(1.05); }
        button { transition: all 0.2s ease; cursor: pointer; }
        input:focus { outline: none; border-color: #f472b6 !important; box-shadow: 0 0 0 3px #fce7f340; }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes fadeSlideIn { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
        @keyframes sparkleAnim { 0%{opacity:1;transform:scale(1) translateY(0)} 100%{opacity:0;transform:scale(0.5) translateY(-30px)} }
        @keyframes shake { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-8px)} 40%,80%{transform:translateX(8px)} }
        li { animation: fadeSlideIn 0.3s ease; }
        .blob { animation: float 6s ease-in-out infinite; }
      `}</style>
    </div>
  );
}

const styles = {
  root: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #fdf2f8 0%, #fce7f3 40%, #ede9fe 100%)",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    padding: "40px 16px 60px",
    fontFamily: "'Nunito', sans-serif",
    position: "relative",
    overflow: "hidden",
  },
  blob1: {
    position: "fixed", top: "-100px", right: "-80px",
    width: "350px", height: "350px",
    borderRadius: "50%",
    background: "radial-gradient(circle, #fbcfe880, #f9a8d440)",
    filter: "blur(40px)",
    animation: "float 7s ease-in-out infinite",
  },
  blob2: {
    position: "fixed", bottom: "-60px", left: "-80px",
    width: "300px", height: "300px",
    borderRadius: "50%",
    background: "radial-gradient(circle, #ddd6fe70, #c4b5fd40)",
    filter: "blur(35px)",
    animation: "float 9s ease-in-out infinite reverse",
  },
  blob3: {
    position: "fixed", top: "50%", left: "50%",
    width: "200px", height: "200px",
    borderRadius: "50%",
    background: "radial-gradient(circle, #fde68a40, transparent)",
    filter: "blur(30px)",
    transform: "translate(-50%, -50%)",
  },
  card: {
    background: "rgba(255,255,255,0.75)",
    backdropFilter: "blur(20px)",
    borderRadius: "28px",
    boxShadow: "0 20px 60px rgba(244,114,182,0.18), 0 4px 20px rgba(196,181,253,0.2)",
    width: "100%",
    maxWidth: "520px",
    padding: "36px 32px",
    border: "1px solid rgba(249,168,212,0.3)",
    position: "relative",
    zIndex: 1,
  },
  header: {
    textAlign: "center",
    marginBottom: "28px",
  },
  headerDecor: {
    fontSize: "11px",
    letterSpacing: "6px",
    color: "#f472b6",
    textTransform: "uppercase",
    marginBottom: "6px",
    fontFamily: "'Playfair Display', serif",
  },
  title: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "34px",
    fontWeight: "700",
    color: "#9d174d",
    letterSpacing: "-0.5px",
    marginBottom: "6px",
  },
  titleEmoji: {
    fontSize: "28px",
    margin: "0 8px",
  },
  subtitle: {
    color: "#db2777",
    fontSize: "14px",
    marginBottom: "14px",
    opacity: 0.8,
  },
  progressBar: {
    height: "8px",
    background: "#fce7f3",
    borderRadius: "99px",
    overflow: "hidden",
    position: "relative",
  },
  progressFill: {
    height: "100%",
    background: "linear-gradient(90deg, #f9a8d4, #ec4899, #c084fc)",
    borderRadius: "99px",
    transition: "width 0.5s ease",
    position: "relative",
    zIndex: 1,
  },
  progressGlow: {
    height: "100%",
    background: "linear-gradient(90deg, #f9a8d480, #ec489980)",
    borderRadius: "99px",
    position: "absolute",
    top: 0,
    filter: "blur(4px)",
    transition: "width 0.5s ease",
  },
  inputArea: {
    background: "rgba(253,242,248,0.8)",
    borderRadius: "18px",
    padding: "16px",
    marginBottom: "20px",
    border: "1.5px solid #fce7f3",
  },
  shake: {
    animation: "shake 0.4s ease",
  },
  inputRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "12px",
  },
  moodBadge: {
    fontSize: "22px",
    flexShrink: 0,
  },
  input: {
    flex: 1,
    border: "1.5px solid #fce7f3",
    borderRadius: "12px",
    padding: "10px 14px",
    fontSize: "14px",
    fontFamily: "'Nunito', sans-serif",
    color: "#5c2d4a",
    background: "white",
    transition: "border-color 0.2s",
  },
  inputControls: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "8px",
  },
  categoryPicker: {
    display: "flex",
    gap: "6px",
    flexWrap: "wrap",
  },
  catChip: {
    padding: "4px 10px",
    borderRadius: "99px",
    fontSize: "12px",
    cursor: "pointer",
    fontFamily: "'Nunito', sans-serif",
    transition: "all 0.2s",
  },
  inputActions: {
    display: "flex",
    gap: "8px",
    alignItems: "center",
  },
  priorityBtn: {
    border: "1.5px solid #fbbf24",
    borderRadius: "10px",
    padding: "8px 10px",
    fontSize: "16px",
    transition: "all 0.2s",
    cursor: "pointer",
  },
  addBtn: {
    background: "linear-gradient(135deg, #f472b6, #ec4899)",
    color: "white",
    border: "none",
    borderRadius: "12px",
    padding: "10px 18px",
    fontSize: "14px",
    fontWeight: "700",
    fontFamily: "'Nunito', sans-serif",
    cursor: "pointer",
    position: "relative",
    overflow: "hidden",
    boxShadow: "0 4px 15px rgba(236,72,153,0.35)",
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  addBtnPlus: {
    fontSize: "18px",
    fontWeight: "300",
  },
  sparkle: {
    position: "absolute",
    fontSize: "14px",
    animation: "sparkleAnim 0.8s ease forwards",
    pointerEvents: "none",
  },
  filters: {
    display: "flex",
    gap: "8px",
    marginBottom: "20px",
    flexWrap: "wrap",
  },
  filterBtn: {
    padding: "7px 14px",
    borderRadius: "99px",
    border: "none",
    fontSize: "13px",
    cursor: "pointer",
    fontFamily: "'Nunito', sans-serif",
    transition: "all 0.2s",
    color: "#9d174d",
  },
  list: {
    listStyle: "none",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "16px",
  },
  empty: {
    textAlign: "center",
    padding: "40px 20px",
    color: "#db2777",
    opacity: 0.6,
  },
  emptyEmoji: {
    fontSize: "40px",
    marginBottom: "10px",
  },
  todoItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    background: "rgba(255,255,255,0.9)",
    borderRadius: "16px",
    padding: "12px 14px",
    boxShadow: "0 2px 12px rgba(244,114,182,0.1)",
    transition: "all 0.2s ease",
    border: "1px solid rgba(249,168,212,0.2)",
  },
  checkbox: {
    width: "24px",
    height: "24px",
    borderRadius: "8px",
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  checkmark: {
    color: "white",
    fontSize: "13px",
    fontWeight: "700",
  },
  todoMood: {
    fontSize: "18px",
    flexShrink: 0,
  },
  todoContent: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    minWidth: 0,
  },
  todoText: {
    fontSize: "14px",
    fontWeight: "600",
    lineHeight: "1.4",
    wordBreak: "break-word",
  },
  priorityStar: {
    fontSize: "12px",
  },
  catTag: {
    fontSize: "11px",
    padding: "2px 8px",
    borderRadius: "99px",
    width: "fit-content",
    fontWeight: "600",
  },
  todoActions: {
    display: "flex",
    gap: "4px",
    flexShrink: 0,
  },
  actionBtn: {
    background: "transparent",
    border: "none",
    fontSize: "16px",
    cursor: "pointer",
    padding: "4px 6px",
    borderRadius: "8px",
    transition: "all 0.2s",
    lineHeight: 1,
  },
  clearBtn: {
    width: "100%",
    background: "transparent",
    border: "1.5px dashed #f9a8d4",
    borderRadius: "12px",
    padding: "10px",
    color: "#ec4899",
    fontSize: "13px",
    fontFamily: "'Nunito', sans-serif",
    fontWeight: "600",
    cursor: "pointer",
    marginBottom: "16px",
    transition: "all 0.2s",
  },
  footer: {
    textAlign: "center",
    fontSize: "12px",
    color: "#f472b6",
    opacity: 0.6,
    fontStyle: "italic",
  },
};

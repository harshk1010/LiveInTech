
export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="sidebar">
      {/* Tabs row */}
      <div className="sidebar-tabs">
        <button
          className={activeTab === "my" ? "active" : ""}
          onClick={() => setActiveTab("my")}
        >
          My Tasks
        </button>

        <button
          className={activeTab === "team" ? "active" : ""}
          onClick={() => setActiveTab("team")}
        >
          Team Tasks
        </button>
      </div>

      <h4>{activeTab === "my" ? "My Task" : "Team Task"}</h4>

      <div className="side-task">
        <strong>Title</strong>
        <div className="badges">
          <span className="badge purple">Medium</span>
          <span className="badge yellow">Assigned</span>
        </div>
        <small>20-Dec-2025</small>
      </div>
    </aside>
  );
}


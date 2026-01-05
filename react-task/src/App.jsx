
// import Board from "./components/Board";
// import "./styles/board.css";

// export default function App() {
//   return (
//     <div className="dashboard">
//       <header className="topbar">
//         <h2>Todo’s</h2>

//         <div className="toolbar">
//           <button className="active">My Tasks</button>
//           <button>Team Tasks</button>
//         </div>
//       </header>

//       <div className="content">
//         <aside className="sidebar">
//           <h4>My Task</h4>

//           <div className="side-task">
//             <strong>Title</strong>
//             <div className="badges">
//               <span className="badge purple">Medium</span>
//               <span className="badge yellow">Assigned</span>
//             </div>
//             <small>20-Dec-2025</small>
//           </div>
//         </aside>

//         <Board />
//       </div>
//     </div>
//   );
// }



// import { useState } from "react";
// import Sidebar from "./components/Sidebar";
// import Board from "./components/Board";
// import "./styles/board.css";

// export default function App() {
//   // Shared state between Sidebar and Board
//   const [activeTab, setActiveTab] = useState("my"); // my | team

//   return (
//     <div className="dashboard">
//       <div className="content">
//         {/* SIDEBAR */}
//         <Sidebar
//           activeTab={activeTab}
//           setActiveTab={setActiveTab}
//         />

//         {/* BOARD */}
//         <Board activeTab={activeTab} />
//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Board from "./components/Board";
import Header from "./components/Header";
import "./styles/board.css";

export default function App() {
  // Shared state between Header, Sidebar and Board
  const [activeTab, setActiveTab] = useState("my"); // my | team

  return (
    <div className="dashboard">
      {/* HEADER */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className="content">
        {/* SIDEBAR */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {/* BOARD */}
        <Board activeTab={activeTab} />
      </div>
    </div>
  );
}

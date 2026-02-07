// import { useState, useEffect } from "react";
// import ChatDashboard from "./components/ChatDashboard";
// import ChatWindow from "./components/ChatWindow";

// function App() {
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const checkScreen = () => {
//       setIsMobile(window.innerWidth <= 768);
//     };

//     checkScreen();
//     window.addEventListener("resize", checkScreen);
//     return () => window.removeEventListener("resize", checkScreen);
//   }, []);

//   return (
//     <div className="app-layout">
//       {isMobile ? (
//         selectedUser ? (
//           <ChatWindow
//             user={selectedUser}
//             isMobile={true}
//             onBack={() => setSelectedUser(null)}
//           />
//         ) : (
//           <ChatDashboard onSelectChat={setSelectedUser} />
//         )
//       ) : (
//         <>
//           <ChatDashboard onSelectChat={setSelectedUser} />
//           <ChatWindow user={selectedUser} />
//         </>
//       )}
//     </div>
//   );
// }

// export default App;


import { useState, useEffect } from "react";
import Auth from "./pages/Auth";
import ChatDashboard from "./components/ChatDashboard";
import ChatWindow from "./components/ChatWindow";

function App() {
  const [isAuth, setIsAuth] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* 🔐 AUTH */
  if (!isAuth) {
    return <Auth onSuccess={() => setIsAuth(true)} />;
  }

  /* 💬 CHAT */
  const handleLogout = () => {
    setIsAuth(false);
    setSelectedUser(null);
  };

  return (
    <div className="app-layout">
      {isMobile ? (
        selectedUser ? (
          <ChatWindow
            user={selectedUser}
            isMobile={true}
            onBack={() => setSelectedUser(null)}
            onLogout={handleLogout}
          />
        ) : (
          <ChatDashboard onSelectChat={setSelectedUser} />
        )
      ) : (
        <>
          <ChatDashboard onSelectChat={setSelectedUser} />
          <ChatWindow
            user={selectedUser}
            onLogout={handleLogout}
          />
        </>
      )}
    </div>
  );
}

export default App;

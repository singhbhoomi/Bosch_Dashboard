import "./App.css";

import Gender from "./components/Gender";
import Categories from "./components/Categories";
import Department from "./components/Department";
import Experience from "./components/Experience";

function App() {
  return (
    <div className="container">

      {/* Navbar */}
      <header className="navbar">
        <h2 className="logo">Employee Analytics Dashboard</h2>
      </header>

      {/* Main Content */}
      <main className="content">
        <div className="grid-layout">

          <div className="card">
            <h3 className="card-title">Gender</h3>
            <Gender />
          </div>

          <div className="card">
            <h3 className="card-title">Categories</h3>
            <Categories />
          </div>

          <div className="card">
            <h3 className="card-title">Department</h3>
            <Department />
          </div>

          <div className="card">
            <h3 className="card-title">Experience</h3>
            <Experience />
          </div>

        </div>
      </main>
 
    </div>
  );
}

export default App;
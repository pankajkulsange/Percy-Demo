import "./App.css";

function App() {
  const currentTime = new Date().toLocaleTimeString();

  return (
    <div className="container">
      <h1>Percy Visual Testing Demo</h1>

      <div className="card">
        <h2>Static Section</h2>
        <p>This section should always match.</p>
      </div>

      <div className="card dynamic-section">
        <h2>Dynamic Section</h2>

        {/* Percy should ignore this */}
        <div data-percy-ignore>
          <p>Current Time: {currentTime}</p>
        </div>

        <p>This section changes every refresh but Percy will ignore it.</p>
      </div>

      <button className="btn">Login</button>
    </div>
  );
}

export default App;


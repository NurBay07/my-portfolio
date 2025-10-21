import React from "react";

function App() {
  return (
    <div style={{ fontFamily: "Arial", padding: "40px", textAlign: "center" }}>
      <h1>NurBay07 Portfolio 🚀</h1>
      <p>Full-Stack Developer · React · Node.js</p>

      <section style={{ marginTop: "40px" }}>
        <h2>About Me</h2>
        <p>
          Мен веб-жобаларды заманауи технологиялармен жасаймын. React, Node.js,
          MongoDB және API интеграция бағытында тәжірибем бар.
        </p>
      </section>

      <section style={{ marginTop: "40px" }}>
        <h2>Projects</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li>
            <strong>SmartFin Dashboard</strong> — қаржы аналитика жүйесі
          </li>
          <li>
            <strong>WeGo Travel</strong> — туризм сайты
          </li>
          <li>
            <strong>Health Rising</strong> — e-commerce дүкені
          </li>
        </ul>
      </section>

      <section style={{ marginTop: "40px" }}>
        <h2>Contact</h2>
        <p>📧 yourmail@example.com</p>
        <p>📞 +7 700 000 00 00</p>
        <p>
          🌐 <a href="https://github.com/NurBay07">github.com/NurBay07</a>
        </p>
      </section>
    </div>
  );
}

export default App;

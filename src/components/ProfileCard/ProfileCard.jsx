export default function ProfileCard() {
    return (
      <section className="pixel-panel" style={{ maxWidth: 450, margin: "40px auto 0", textAlign: "center" }}>
        <div style={{ marginBottom: 12, fontSize: 72 }}>🕹️</div>
        <h1 style={{ fontSize: 20, margin: 0 }}>YOUR NAME</h1>
        <p style={{ fontSize: 12, marginTop: 6, color: "#555" }}>Frontend Developer | Pixel Creative</p>
        <div style={{ marginTop: 20, display: "flex", justifyContent: "center", gap: 12 }}>
          <button className="pixel-btn" onClick={() => window.open("https://github.com/yourgithub", "_blank")}>GitHub</button>
          <button className="pixel-btn" onClick={() => window.open("https://linkedin.com/in/yourlinkedin", "_blank")}>LinkedIn</button>
        </div>
      </section>
    );
  }
  
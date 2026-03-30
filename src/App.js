import React, { useState } from "react";

export default function App() {
  const [tab, setTab] = useState("home");

  const tournaments = [
    { name: "IBJJF Worlds", location: "Las Vegas", date: "June 2026", tag: "World Stage" },
    { name: "ADCC Trials", location: "New Jersey", date: "May 2026", tag: "Elite Qualifier" },
    { name: "NY Open", location: "New York", date: "April 2026", tag: "Open Class" }
  ];

  const athletes = [
    { name: "John Doe", rank: "Black Belt", points: 1200, team: "Alliance" },
    { name: "Mike Silva", rank: "Brown Belt", points: 980, team: "Checkmat" },
    { name: "Carlos Lima", rank: "Black Belt", points: 1100, team: "Gracie Barra" }
  ];

  const academies = [
    { name: "Alliance", city: "NYC", score: 3200, tier: "S Tier" },
    { name: "Gracie Barra", city: "NJ", score: 3000, tier: "A Tier" },
    { name: "Checkmat", city: "LA", score: 2800, tier: "A Tier" }
  ];

  const page = {
    minHeight: "100vh",
    background: "linear-gradient(180deg, #05070c, #0b1220)",
    color: "white",
    fontFamily: "system-ui",
    padding: 16,
    paddingBottom: 90
  };

  const header = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14
  };

  const logo = {
    fontSize: 24,
    fontWeight: 900,
    letterSpacing: 1
  };

  const subtitle = {
    fontSize: 12,
    color: "#9ca3af",
    marginTop: -6
  };

  const hero = {
    padding: 18,
    borderRadius: 18,
    background: "linear-gradient(135deg, #ff3b30, #ff9500)",
    marginBottom: 16,
    boxShadow: "0 20px 40px rgba(0,0,0,0.35)"
  };

  const sectionTitle = {
    fontSize: 12,
    letterSpacing: 1,
    color: "#9ca3af",
    margin: "14px 0 8px"
  };

  const card = {
    padding: 14,
    borderRadius: 16,
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.08)",
    marginBottom: 10,
    backdropFilter: "blur(10px)",
    boxShadow: "0 10px 25px rgba(0,0,0,0.25)"
  };

  const badge = {
    fontSize: 10,
    padding: "3px 8px",
    borderRadius: 999,
    background: "rgba(255,255,255,0.12)",
    display: "inline-block",
    marginBottom: 6
  };

  const bottomNav = {
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
    background: "rgba(10,12,18,0.9)",
    backdropFilter: "blur(12px)",
    borderTop: "1px solid rgba(255,255,255,0.08)",
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center"
  };

  const navItem = (active) => ({
    fontSize: 12,
    color: active ? "#ff3b30" : "#9ca3af",
    textAlign: "center",
    cursor: "pointer"
  });

  const avatar = (name) => ({
    width: 34,
    height: 34,
    borderRadius: "50%",
    background: "linear-gradient(135deg,#ff3b30,#ff9500)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 800,
    fontSize: 12,
    marginRight: 10
  });

  return (
    <div style={page}>

      <div style={header}>
        <div>
          <div style={logo}>🥋 BJJ HUB</div>
          <div style={subtitle}>Live rankings & tournaments</div>
        </div>
      </div>

      {tab === "home" && (
        <>
          <div style={hero}>
            <h2 style={{ margin: 0 }}>The BJJ Ecosystem</h2>
            <p style={{ margin: "6px 0 0", opacity: 0.9 }}>
              Track fighters, teams, and elite competition
            </p>
          </div>

          <div style={sectionTitle}>FEATURED EVENT</div>
          <div style={card}>
            <div style={badge}>🔥 HIGHLIGHT</div>
            <h3 style={{ margin: "6px 0" }}>{tournaments[0].name}</h3>
            <p style={{ margin: 0, color: "#9ca3af" }}>{tournaments[0].location}</p>
          </div>

          <div style={sectionTitle}>TOP ATHLETES</div>
          {athletes.map((a, i) => (
            <div key={i} style={card}>
              <div style={{ display: "flex", alignItems: "center" }}>
                <div style={avatar(a.name)}>{a.name.split(" ")[0][0]}</div>
                <div>
                  <b>{a.name}</b>
                  <div style={{ fontSize: 12, color: "#9ca3af" }}>
                    {a.rank} • {a.team}
                  </div>
                </div>
              </div>
              <div style={{ marginTop: 8, fontSize: 12, color: "#ffb800" }}>
                {a.points} pts
              </div>
            </div>
          ))}
        </>
      )}

      {tab === "tournaments" && (
        <>
          <div style={sectionTitle}>UPCOMING EVENTS</div>
          {tournaments.map((t, i) => (
            <div key={i} style={card}>
              <div style={badge}>{t.tag}</div>
              <h3 style={{ margin: "6px 0" }}>{t.name}</h3>
              <p style={{ margin: 0, color: "#9ca3af" }}>{t.location}</p>
              <p style={{ margin: 0, fontSize: 12 }}>{t.date}</p>
            </div>
          ))}
        </>
      )}

      {tab === "athletes" && (
        <>
          <div style={sectionTitle}>RANKINGS</div>
          {athletes.map((a, i) => (
            <div key={i} style={card}>
              <b>{a.name}</b>
              <p style={{ margin: 0, color: "#9ca3af" }}>{a.rank}</p>
              <p style={{ margin: 0, fontSize: 12, color: "#ffb800" }}>
                {a.points} pts
              </p>
            </div>
          ))}
        </>
      )}

      {tab === "academies" && (
        <>
          <div style={sectionTitle}>TEAM RANKINGS</div>
          {academies.map((a, i) => (
            <div key={i} style={card}>
              <div style={badge}>{a.tier}</div>
              <h3 style={{ margin: "6px 0" }}>{a.name}</h3>
              <p style={{ margin: 0, color: "#9ca3af" }}>{a.city}</p>
              <p style={{ margin: 0, fontSize: 12, color: "#ffb800" }}>
                {a.score} pts
              </p>
            </div>
          ))}
        </>
      )}

      <div style={bottomNav}>
        <div style={navItem(tab === "home")} onClick={() => setTab("home")}>🏠<br/>Home</div>
        <div style={navItem(tab === "tournaments")} onClick={() => setTab("tournaments")}>🏆<br/>Events</div>
        <div style={navItem(tab === "athletes")} onClick={() => setTab("athletes")}>🥋<br/>Athletes</div>
        <div style={navItem(tab === "academies")} onClick={() => setTab("academies")}>🏫<br/>Teams</div>
      </div>

    </div>
  );
}

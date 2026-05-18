"use client";

import { useEffect, useState } from "react";

export default function Page() {
  const [agents, setAgents] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [zone, setZone] = useState("");

  async function loadAgents() {
    // FAKE DATA POUR LA DÉMO
    setAgents([
      { id: 1, name: "Ali", zone: "Centre", shift: "08:00 - 11:00" },
      { id: 2, name: "Sara", zone: "Nord", shift: "09:00 - 12:00" },
    ]);
  }

  async function addAgent() {
    if (!name || !zone) return;

    const newAgent = {
      id: Date.now(),
      name,
      zone,
      shift: generateShift(),
    };

    setAgents((prev) => [...prev, newAgent]);

    setName("");
    setZone("");
  }

  function generateShift() {
    const hours = ["08:00 - 11:00", "09:00 - 12:00", "13:00 - 16:00"];
    return hours[Math.floor(Math.random() * hours.length)];
  }

  useEffect(() => {
    loadAgents();
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h1>♻️ Smart Waste Planner AI</h1>

      {/* FORM */}
      <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nom"
        />
        <input
          value={zone}
          onChange={(e) => setZone(e.target.value)}
          placeholder="Zone"
        />
        <button onClick={addAgent}>Ajouter</button>
      </div>

      {/* LIST */}
      <div style={{ marginTop: 30 }}>
        <h2>👷 Agents</h2>

        {agents.map((a) => (
          <div
            key={a.id}
            style={{ marginTop: 10, padding: 10, border: "1px solid #ddd" }}
          >
            <strong>{a.name}</strong> — {a.zone} — {a.shift}
          </div>
        ))}
      </div>
    </div>
  );
}
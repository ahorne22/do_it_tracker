// Placeholder: swap this card for real workouts, following the pattern in MeditationTab.jsx.
const w = {
  sectionLabel: { fontSize: 13, color: "#aaa", marginBottom: 16 },
  card: { background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: "1rem 1.25rem", marginBottom: 12 },
  name: { fontSize: 15, fontWeight: 600, margin: "0 0 3px" },
  desc: { fontSize: 13, color: "#555", margin: 0 },
};

export default function WorkoutTab() {
  return (
    <div>
      <p style={w.sectionLabel}>Track your weekly workouts</p>
      <div style={w.card}>
        <p style={w.name}>Workouts coming soon</p>
        <p style={w.desc}>This section is a placeholder for now.</p>
      </div>
    </div>
  );
}

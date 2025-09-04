import { useState } from "react";

export default function MultiCheckBox() {
  const programs = ["C", "Java", "Python", "JavaScript"];
  const [prgs, setPrgs] = useState([]);

  const handleChange = (e) => {
    const value = e.target.value;
    if (e.target.checked) {
      setPrgs([...prgs, value]);
    } else {
      setPrgs(prgs.filter(p => p !== value));
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Programs that you can choose:</h2>
      <div style={styles.checkboxGroup}>
        {programs.map((p) => (
          <label key={p} style={styles.label}>
            <input
              type="checkbox"
              value={p}
              checked={prgs.includes(p)}
              onChange={handleChange}
              style={styles.checkbox}
            />
            {p}
          </label>
        ))}
      </div>

      <hr style={styles.divider} />

      <h3 style={styles.resultTitle}>
        You choose:
        {prgs.length > 0 ? (
          prgs.map((p, i) => (
            <span key={i} style={styles.choice}>
              {p}
            </span>
          ))
        ) : (
          <span style={styles.choice}> None</span>
        )}
      </h3>
    </div>
  );
}

// 🎨 Inline styles (หรือจะแยกเป็นไฟล์ CSS ก็ได้)
const styles = {
  container: {
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    maxWidth: '500px',
    margin: '0 auto',
    border: '1px solid #ddd',
    borderRadius: '10px',
    backgroundColor: '#f9f9f9',
  },
  heading: {
    marginBottom: '15px',
    color: '#333',
  },
  checkboxGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  label: {
    fontSize: '16px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  checkbox: {
    transform: 'scale(1.2)',
  },
  divider: {
    margin: '20px 0',
  },
  resultTitle: {
    color: '#444',
  },
  choice: {
    marginLeft: '10px',
    fontWeight: 'bold',
    color: '#007bff',
  },
};
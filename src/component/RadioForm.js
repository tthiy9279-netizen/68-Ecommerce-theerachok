import { useState } from "react";

const RadioForm = () => {
  const [dept, setDept] = useState('');

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>What is your department?</h2>

      <div style={styles.radioGroup}>
        <label style={styles.radioLabel}>
          <input
            type="radio"
            name="rdDept"
            value="DBT"
            checked={dept === "DBT"}
            onChange={(e) => setDept(e.target.value)}
          />
          DBT
        </label>

        <label style={styles.radioLabel}>
          <input
            type="radio"
            name="rdDept"
            value="IT"
            checked={dept === "IT"}
            onChange={(e) => setDept(e.target.value)}
          />
          IT
        </label>

        <label style={styles.radioLabel}>
          <input
            type="radio"
            name="rdDept"
            value="Food"
            checked={dept === "Food"}
            onChange={(e) => setDept(e.target.value)}
          />
          Food
        </label>

        <label style={styles.radioLabel}>
          <input
            type="radio"
            name="rdDept"
            value="Marketing"
            checked={dept === "Marketing"}
            onChange={(e) => setDept(e.target.value)}
          />
          Marketing
        </label>
      </div>

      <hr style={styles.divider} />
      <h3 style={styles.result}>Your department: {dept || "Not selected"}</h3>
    </div>
  );
};

// 🎨 Inline CSS styles (สามารถเปลี่ยนเป็น CSS แยกไฟล์ได้)
const styles = {
  container: {
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    maxWidth: '400px',
    margin: '0 auto',
    border: '1px solid #ccc',
    borderRadius: '10px',
    backgroundColor: '#f9f9f9',
  },
  heading: {
    color: '#333',
    marginBottom: '15px',
  },
  radioGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginBottom: '20px',
  },
  radioLabel: {
    fontSize: '16px',
    cursor: 'pointer',
  },
  divider: {
    margin: '20px 0',
  },
  result: {
    color: '#444',
  },
};

export default RadioForm;
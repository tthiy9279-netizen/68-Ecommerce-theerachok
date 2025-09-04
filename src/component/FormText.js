import { useState } from "react";

const FormText = () => {
  const [name, setName] = useState('');

  const formHandler = (event) => {
    event.preventDefault();
    alert('Name: ' + name);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Enter Your Name</h2>
      <form onSubmit={formHandler} style={styles.form}>
        <label style={styles.label}>
          Name:
          <input
            type="text"
            value={name}
            placeholder="Type your name here..."
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
          />
        </label>
        <input
          type="submit"
          value="Submit"
          style={styles.submitButton}
        />
      </form>
    </div>
  );
};

const styles = {
  container: {
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    maxWidth: '400px',
    margin: '50px auto',
    border: '1px solid #ccc',
    borderRadius: '10px',
    backgroundColor: '#f4f4f4',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  },
  heading: {
    marginBottom: '20px',
    color: '#333',
    textAlign: 'center',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  label: {
    fontSize: '16px',
    color: '#555',
  },
  input: {
    padding: '8px',
    marginTop: '5px',
    fontSize: '16px',
    width: '100%',
    borderRadius: '5px',
    border: '1px solid #aaa',
  },
  submitButton: {
    padding: '10px',
    fontSize: '16px',
    borderRadius: '5px',
    border: 'none',
    backgroundColor: '#007bff',
    color: '#fff',
    cursor: 'pointer',
  },
};

export default FormText;
import { useState } from "react";

const ReactState = () => {
  const [name, setName] = useState('John');
  const [age, setAge] = useState(30);

  const updateInfo = () => {
    setName('Thee');
    setAge(19);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.text}>Name: {name}</h1>
      <h1 style={styles.text}>Age: {age}</h1>
      <button onClick={updateInfo} style={styles.button}>
        Update Info
      </button>
    </div>
  );
};

const styles = {
  container: {
    padding: '30px',
    fontFamily: 'Arial, sans-serif',
    textAlign: 'center',
    backgroundColor: '#f4f4f4',
    borderRadius: '10px',
    maxWidth: '400px',
    margin: '50px auto',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
  },
  text: {
    color: '#333',
    margin: '10px 0',
  },
  button: {
    padding: '10px 20px',
    fontSize: '16px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    marginTop: '20px',
  },
};

export default ReactState;
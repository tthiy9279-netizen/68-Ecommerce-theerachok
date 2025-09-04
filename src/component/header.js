function Header() {
  return (
    <header style={styles.header}>
      <h1 style={styles.title}>Digital Business Technology</h1>
    </header>
  );
}

const styles = {
  header: {
    backgroundColor: '#007bff',
    padding: '20px 0',
    textAlign: 'center',
    color: 'white',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  },
  title: {
    margin: 0,
    fontSize: '28px',
    fontWeight: 'bold',
  },
};

export default Header;
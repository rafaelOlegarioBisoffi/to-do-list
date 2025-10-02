export default function ToDoItem({ elem, removeTask }) {
  return (
    <li style={styles.item}>
      {elem.date} ----- {elem.time} ----- {elem.text}
      <button style={styles.button} onClick={() => removeTask(elem.id)}>Deletar</button>
    </li>
  );
}

const styles = {
  item: {
    padding: '10px',
    border: '1px solid #ccc',
    background: 'red',
    borderRadius: '15px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    margin: '5px 0'
  },
  button: {
    background: 'red',
    color: 'white',
    border: 'none',
    padding: '5px',
    cursor: 'pointer',
    borderRadius: '5px',
  },
}

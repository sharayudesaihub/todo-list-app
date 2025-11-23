<ul className="todo-list">
  {todos.map((item, index) => (
    <li className="todo-card" key={index}>
      {item}
      <button className="delete-btn" onClick={() => deleteTodo(index)}>
  ✖
</button>
    </li>
  ))}
</ul>

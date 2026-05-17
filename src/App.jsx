import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);
  const [showMenu, setShowMenu] = useState(null);

  function addTask() {
    if (task.trim() === "") return;

    setList([
      ...list,
      {
        text: task,
        done: false
      }
    ]);

    setTask("");
  }

  function completeTask(index) {
    const newList = [...list];

    newList[index].done =
      !newList[index].done;

    setList(newList);
  }

  function deleteTask(index) {
    const newList = list.filter(
      (item, i) => i !== index
    );

    setList(newList);
    setShowMenu(null);
  }

  function updateTask(index) {
    let newTask = prompt(
      "Update task",
      list[index].text
    );

    if (
      newTask !== null &&
      newTask.trim() !== ""
    ) {
      const updatedList = [...list];

      updatedList[index].text =
        newTask;

      setList(updatedList);
    }

    setShowMenu(null);
  }

  return (
    <div className="container">

      <h1 className="title">
        To-Do Tasks
      </h1>

      <div className="inputBox">

        <input
          type="text"
          placeholder="Enter your task"
          value={task}
          onChange={(e) =>
            setTask(e.target.value)
          }
        />

        <button onClick={addTask}>
          Add
        </button>

      </div>

      <ul>

        {list.map((item, index) => (

          <li
            key={index}
            className="taskBox"
            onDoubleClick={() =>
              completeTask(index)
            }
          >

            <div className="taskText">

              <span className="bullet">
                •
              </span>

              <span className="taskName">
                {item.text}
              </span>

            </div>

            <div className="rightSide">

              {item.done && (
                <span className="doneText">
                  Completed ✓
                </span>
              )}

              <button
                className="dotButton"
                onClick={() =>
                  setShowMenu(
                    showMenu === index
                    ? null
                    : index
                  )
                }
              >
                ⋮
              </button>

              {showMenu === index && (
                <div className="menuBox">

                  <p
                    onClick={() =>
                      updateTask(index)
                    }
                  >
                    Update
                  </p>

                  <p
                    onClick={() =>
                      deleteTask(index)
                    }
                  >
                    Delete
                  </p>

                </div>
              )}

            </div>

          </li>

        ))}

      </ul>

    </div>
  );
}

export default App;
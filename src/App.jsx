import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";

function App() {
  const [text, setText] = useState("");
  const [detail, setDetail] = useState("");
  const [task, setTask] = useState([]);
  const handleSubmit = (e) => {
    e.preventDefault();
    const copyTask = [...task];
    copyTask.push({ text, detail });
    setTask(copyTask);
    console.log(copyTask);
    setText("");
    setDetail("");
  };
  const handleDelete = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  };
  return (
    <>
      <div className="h-screen bg-black text-white p-10 lg:flex gap-10">
        <form
          className="flex item-start gap-4 flex-col lg:w-1/2"
          onSubmit={(e) => {
            handleSubmit(e);
          }}
        >
          <h1 className="font-bold text-3xl">Add Notes</h1>
          <input
            type="text"
            placeholder="Enter heading"
            className="p-5 border-2 rounded-2xl w-full outline-none font-medium"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
            }}
          />
          <textarea
            type="text"
            placeholder='Write detail"s'
            className="px-5 h-32 border-2 rounded-2xl w-full outline-none font-medium"
            value={detail}
            onChange={(e) => {
              setDetail(e.target.value);
            }}
          />
          <button className="bg-white px-5 py-5 text-black rounded-2xl w-full font-medium active:mix-blend-color-burn">
            Add Note
          </button>
        </form>

        <div className="lg:w-1/2 lg:border-l-2 p-10">
          <h1 className="text-3xl font-bold">Recent Notes..</h1>
          <div className="flex flex-wrap item-start justify-start gap-4 mt-5 h-full overflow-auto">
            {task.map((elem, idx) => {
              return (
                <div
                  className="flex justify-between flex-col items-start relative h-52 w-40 rounded-2xl bg-white text-black p-5 overflow-auto"
                  key={idx}
                >
                  <h2 className="leading-tight font-bold text-xl">
                    {elem.text}
                  </h2>
                  <p className="mt-2 leading-tight text-xs font-semibold text-gray-500">
                    {elem.detail}
                  </p>
                  <button
                    className="bg-red-500 text-white w-full text-xs font-bold cursor-pointer active:scale-95 py-1 rounded"
                    onClick={() => {
                      handleDelete(idx);
                    }}
                  >
                    Delete
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

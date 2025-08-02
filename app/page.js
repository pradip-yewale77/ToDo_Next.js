"use client";
import React, { useState } from "react";

export default function Page() {
  const [title, settitle] = useState("");
  const [desc, setdesc] = useState("");
  const [mainTask, setmainTask] = useState([]);

  const deleteHandler = (i) => {
    let copytask = [...mainTask];
    copytask.splice(i, 1);
    setmainTask(copytask);
  };

  const submitHandler = (e) => {
    e.preventDefault();
    if (!title.trim() || !desc.trim()) return;
    setmainTask([...mainTask, { title, desc }]);
    settitle("");
    setdesc("");
  };

  let renderTask = (
    <h2 className="text-center text-2xl text-gray-500 mt-8 font-medium">
      No Tasks Available
    </h2>
  );

  if (mainTask.length > 0) {
    renderTask = mainTask.map((t, i) => {
      return (
        <li
          key={i}
          className="flex items-center justify-between bg-white shadow-md rounded-xl p-6 mb-6 hover:shadow-lg transition-all duration-300"
        >
          <div className="w-2/3">
            <h5 className="text-2xl font-semibold text-indigo-700">
              {t.title}
            </h5>
            <p className="text-lg text-gray-700 mt-1">{t.desc}</p>
          </div>
          <button
            onClick={() => deleteHandler(i)}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg text-lg font-semibold transition-all duration-300"
          >
            Delete
          </button>
        </li>
      );
    });
  }

  return (
    <>
      <h1 className="bg-gradient-to-r from-indigo-700 to-purple-700 text-white p-6 text-4xl font-bold text-center shadow-md rounded-b-2xl">
        Pradip's Todo List
      </h1>

      <form
        onSubmit={submitHandler}
        className="bg-white shadow-lg rounded-xl p-8 max-w-4xl mx-auto mt-10 flex flex-col md:flex-row items-center gap-6"
      >
        <input
          type="text"
          placeholder="Enter title here"
          className="flex-1 text-xl border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          value={title}
          onChange={(e) => settitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter description here"
          className="flex-1 text-xl border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-400"
          value={desc}
          onChange={(e) => setdesc(e.target.value)}
        />
        <button
          type="submit"
          className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3 rounded-lg text-xl font-bold hover:scale-105 transition-transform duration-200"
        >
          Add Task
        </button>
      </form>

      <div className="p-8 bg-slate-100 min-h-[50vh] mt-10 max-w-4xl mx-auto rounded-xl shadow-inner">
        <ul>{renderTask}</ul>
      </div>
    </>
  );
}

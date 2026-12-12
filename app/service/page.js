"use client";
import { useEffect, useState } from "react";
import MyDiv from "../components/MyDiv";
import Image from "next/image";

export default function service() {
  console.log("Render");
  const [a, setA] = useState(9);
  const [show, setShow] = useState(false);
  const [todos, setTodos] = useState([]);
  useEffect(() => {
    setShow(false);
    fetch("http://localhost:3000/api/patients")
      .then((response) => {
        console.log("response aya");
        return response.json();
      })
      .then((data) => {
        console.log("Converted to data");
        setTodos(data);
        setShow(true);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  return (
    <>
      <p>{a}</p>

      <button
        className="bg-green-400 px-4 py-2"
        onClick={() => {
          setA(a + 1);
        }}
      >
        Click me
      </button>

      <h1>This is Testing</h1>

      {!show && (
        <Image src="/loading.gif" width="200" height="200" alt="loading" />
      )}

      {show && (
        <table className="border">
          <thead>
            <tr>
              <th>User Id</th>
              <th>Id</th>
              <th>Title</th>
              <th>Completed</th>
            </tr>
          </thead>
          <tbody>
            {todos.map((r, i) => {
              return (
                <tr
                  key={i}
                  className={r.completed ? "bg-green-200" : "bg-orange-200"}
                >
                  <td className="border p2">{r.userId}</td>
                  <td className="border p2">{r.id}</td>
                  <td className="border p2">{r.title}</td>
                  <td className="border p2">
                    {r.completed ? "Done" : "Pending"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </>
  );
}

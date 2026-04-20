 "use client"; 
import { useEffect, useState } from "react";

export default function Home() {
  let [students, setStudents] = useState([]);

  useEffect(() => {
    fetch("/api/students")
      .then((res) => res.json())
      .then((data) => {
        setStudents(data); 
      });
  }, []);



  function handleDelete(id){
    fetch("/api/students", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });
    alert("Students deleted");
  }

  return (
    <div className="min-h-screen bg-grey-100 p-6 ">
     <div className="grid grid-cols-3 gap-10 max-w-7xl mx-auto space-y-4">
       {students.map((student) => ( 
        <div className="bg-white p-5 rounded-2xl shadow-md hover:shadow-lg transition"  key={student.id}>
          <h1 className="text-xl font-bold text-grey-800 ">{student.name}</h1>
          <p className="text-grey-600">{student.age}</p>
          <p className="text-grey-600">{student.address}</p>
          <p className="text-grey-600">{student.email}</p>
          <button  onClick={() => handleDelete(student.id)}>Delete</button>
         </div>
      ))}
      </div>
    </div>
  );
}






//request- bu frontendda backendga kevotgan zaproslar yani GET, POST, PUT AND DELETE.
//response- bu javob qaytib kerlish responce boladi.
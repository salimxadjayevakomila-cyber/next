 "use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

const Create = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();

   
      const res = await fetch("/api/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, age, address, email }),
      })

     {
        alert("Student created! ✅");
        router.push("/"); 
        router.refresh(); 
      } 
    }
  
  

  return (
    <div className="flex justify-center items-center min-h-[80vh]">
      <div className="w-full max-w-md p-8 bg-white border border-gray-200 rounded-[2rem] shadow-xl shadow-gray-200/50">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-extrabold text-gray-800">New Student</h2>
          
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1">
            <input
              className="p-3 bg-gray-50 border border-gray-300 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              type="text"
              placeholder="Enter name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <input
              className="p-3 bg-gray-50 border border-gray-300 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              type="number"
              placeholder="Age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <input
              className="p-3 bg-gray-50 border border-gray-300 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              type="text"
              placeholder="Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <input
              className="p-3 bg-gray-50 border border-gray-300 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 transform active:scale-95 transition-all"
          >
            Create Student
          </button>
        </form>
      </div>
    </div>
  );
};

export default Create;
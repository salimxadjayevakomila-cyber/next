

let students = [
    {
        id: 1,
       name:"Umar",
       age: 11,
      address: "Shayxontohur tumani Ibn Sino 2",
      email: "abdulhaqovumar@gmail.com"
      


    },

    {
        id:2, 
        name:"Amir",
        age: 19,
        address:"Uchtepa tumani ",
        email:"salimxadjayevamir@gmail.com"
       
    }, 

    {
        id:3,
        name:"Omina",
        age: 16,
        address: "Olmazor tumani 24 kocha",
        email: "to'lqinovqomina@gmail.com"
    }, 

    {
        id: 4,
        name: "Iroda",
        age: 20,
        address: "Ibn Sino 2 2 dom",
        email: "abdulhaqovairoda@gmail.com"


      
    }



];

export async function GET() {
    return Response.json(students);

}

export async function POST(req) {
    let data = await req.json();
    let newStudents = {id: Date.now(), ...data}
    students.push(newStudents)
    return Response.json(newStudents, {status: 201})

}

export async function DELETE(req) {
    let {id} = await req.json();

    students = students.filter((students) => students.id != id)
    return Response.json({message: "Delete"}, {status: 200})


}
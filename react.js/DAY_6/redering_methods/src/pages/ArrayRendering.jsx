
const ArrayRendering = () => {

    const  students = ["Suvalakshmi","Thanuja","Rennita","Rithika"]
 
  return (
  <>
 <div>
       <h1>Task-5</h1>
      <h1>Student Names</h1>

<ol>
    {students.map((e,i)=>(
      <li key={i}>{i+1+"."}{e}</li>
    ))}
</ol>

     
 </div>

  </>
  )
}

export default ArrayRendering
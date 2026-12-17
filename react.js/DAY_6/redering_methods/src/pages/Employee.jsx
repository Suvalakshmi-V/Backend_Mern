

const Employee = () => {

    const Employees = {ID : 101, Name : "Suvalakshmi", 
        Designation : "Mern Developer" , Salary : 30000 , Company : "Google"

    }
  return (
     <>
     <div>
      <h1>Employee Detail-TASK(2)</h1>
      <br />
      
      <h1>ID :{Employees.ID}</h1>
      <h1>Name : {Employees.Name}</h1>
      <h1>Designation : {Employees.Designation}</h1>
      <h1>Salary : {Employees.Salary}</h1>
      <h2>Company : {Employees.Company}</h2>
     </div>
     </>
  )
}

export default Employee
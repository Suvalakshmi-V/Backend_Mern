
const StrudentProfile = () => {

    const StudentInfo = {
        Name:"SuvalakshmiVaradharajan", Age : 21,
        Course : "Full-stack", City :"Cuddalore"
    }

  return (
    <>
    <div className="bg-gray-300 flex justify-center
     ">
        
        <h1>Student Profile</h1>
         <br />
        <h2><b>Name :</b> {StudentInfo.Name}</h2>
        <h3><b>Age :</b> {StudentInfo.Age}</h3>
        <h4><b>Course : </b>{StudentInfo.Course}</h4>
        <p><b>City : </b>{StudentInfo.City}</p>
    </div>
    </>
  )
}

export default StrudentProfile
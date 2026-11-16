
const Courses = () => {
   const course = "Full-Stack"
   const trainer = "Balamugundhan"
   const duration = "6 Months"
   const fees = 40000

  return (
    <>
    <div className="bg-green-200">
      <div className="bg-white  ">
      <h1><b>Course Details</b></h1>
      <h1>Course :{course} </h1> 
      <h1>Trainer :{trainer}</h1>
      <h1>Duration :{duration}</h1>
      <h1>Fees :{fees}</h1> 
      my course {course}
      </div>
    </div>
    </>
  )
}

export default Courses
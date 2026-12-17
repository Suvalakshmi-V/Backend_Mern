const About = () => {
 
  let name = "Suvalakshmi"

  let age = 21

  return (
    <>
  
    <div className = "bg-amber-800 flex justify-center items-center p-10 my-15 h-100">
   <div className="flex justify-center items-center flex-col gap-10">


 <h3 className="font-bold text-white text-4xl">React Full Process With React Router DOM</h3>
  <p className="text-center text-white text-2xl">The full process of implementing client-side routing in a React application 
    using react-router-dom involves installation, configuring the router, defining paths, creating layout structures, and utilizing 
    navigational hooks.</p>
 <button className="bg-red-400 shadow p-2 text-white font-bold rounded-3xl w-50 text-center">Load More</button>

</div>

   <div className="bg-red-300 p-10 flex justify-center items-center h-100">{name}
 b
   <div>
         {age}
    </div>

    </div>




    </div>

  



    </>
  )
}

export default About
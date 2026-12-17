const arr = []

export const add = (req,res)=>{

    console.log(req)
    

}



export const getStudentData = (req,res)=>{

   if(arr.length==0){

    res.status(404).json({msg:"Not Found"})
    return

   }

   res.status(201).json({arr})

} 


export const getById = (req,res)=>{

    console.log(req)

    // const {userid} = req.params

    
}


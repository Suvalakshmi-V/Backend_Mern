import express from 'express'

import {add, getStudentData} from '../controllers/studentController.js'

// http://localhost:5000/api/users/register
// http://localhost:5000/api/users/getdata

const routes = express.Router()

routes.post("/register",add)
routes.get("/getdata",getStudentData)

 
export default routes
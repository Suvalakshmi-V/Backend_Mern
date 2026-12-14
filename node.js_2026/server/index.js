import http from 'http'
import { add, greet, multiply, numType, sub } from './control/task.js'

const port = 3000
const app = http.createServer()

console.log(add(34,78))
console.log(sub(78,65))
console.log(multiply(78,76))
console.log(numType(8122000))

console.log(greet("Suvalakshmi"))

app.listen(port,()=>{
    console.log("Welcome to the Node.js!")

    console.log(`Server run on http://localhost:${port}`)
})
 

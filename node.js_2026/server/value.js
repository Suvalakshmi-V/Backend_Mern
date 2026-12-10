
import http from 'http'
import { add, checkEvenOdd, greet, multi, sub } from './control/task.js';


const port=3000
const app=http.createServer()

console.log(greet("Arun"));


console.log(add(10,5));


console.log(multi(8,3));
console.log(sub(8,3));
console.log(checkEvenOdd(7))

app.listen(port,()=>{
    console.log(`Welcome to Node.js!`);
    
    console.log(`Server run on http://local:${port}`);
    
})

export const add=(a,b)=>{
    return a+b
}
export const greet=(name)=>{
    return `Hello, ${name}`
}

export const sub=(a,b)=>{
    return a-b
}



export const multi=(a,b)=>{
    return a*b
}



export const checkEvenOdd=(number)=>{
  if(number%2===0){
    return "Even"
  }else{
    return "Odd"
  }

}


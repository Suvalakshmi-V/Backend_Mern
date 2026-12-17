// Greeting

export const greet = (name)=>{
    return `Hiiii...${name}`

}

// Addition 
 
export const add = (a,b)=>{
    return a+b

}

// Subtraction

export const sub = (a,b)=>{
    return a-b

}

// Multiply 

export const multiply = (a,b)=>{

    return a*b

}

// CheckEven or Odd Number

export const numType = (num)=>{

if(num%2==0){
    return `The ${num} is  Even Number`
}else {
    return  `the ${num} is Odd Number`
}

}
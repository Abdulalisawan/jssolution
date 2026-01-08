//  quastion 1 : reversing 
function reversestring(str){
    let reversed="";
    for(let i = str.length -1; i>=0; i--){

         reversed= reversed + str[i]
    }
     return reversed;
}

console.log(reversestring("hello"))

// quastion 02
function vowelcount(str){
    let count=0;
    for( let i = 0; i<str.length;i++){
        if(str[i] === 'a'){
          count++
        }
        if(str[i] === 'e'){
          count++
        }
        if(str[i] === 'i'){
          count++
        }
        if(str[i] === 'o'){
          count++
        }
        if(str[i] === 'u'){
          count++
        }
        
    }
    return count;


 }

 console.log(vowelcount('sawan'))

 // quastion 03
function plaindrom(str){
    let reversed="";
    for(let i = str.length -1; i>=0; i-- ){
        reversed = reversed + str[i]
 }
  if(str === reversed){
    return true
  }else{
    return false
  }

}
console.log(plaindrom('sawan'))

// quastion 04

 function biggernumber(str){
     let maxnumber=str[0]
     for( let i = 0; i<str.length;i++){
        if(maxnumber<str[i]){
            maxnumber=str[i]
        }
     }
     return maxnumber

 }
 console.log(biggernumber([1,2,7,4,5]))

 // quastion05

function duplicate(str){
    let finalarray=[];
    for(let i=0; i<str.length; i++){
        if(!finalarray.includes(str[i])){
            finalarray.push(str[i])
        }
    }
    return finalarray
}
console.log(duplicate([1,2,3,3,4,5,5,7,7,8,9,9]))


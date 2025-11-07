// const reversednum= 23456

const { result } = require("lodash")



// const reversenumber=reversednumber(reversednum)
// console.log(reversenumber)

// function reversednumber(num){
//     let str=num.toString()
//     let reversed=""
// for(i= str.length-1;i>=0;i--){
//     reversed +=str[i]

// }
// return reversed


// }

// function ispalidrome(str){

//     function reverstring(s){
//         let reversed=""

//         for(let i=str.length-1;i>=0;i--){
//             reversed +=str[i]
//         }
//         return reversed

//     }
//     const cleanStr=str.toLowerCase()
//      return cleanStr ===reverstring(cleanStr)


// }
// console.log(ispalidrome("level"))


// function countCharoccerences(str){ // function name kulla nama str kudkkuradhuku arg str pas panrom
//    const count={}   // count object la than store agapodhu 

//    for(char of str){  // for of loop la char str ena string
//       if(count[char]){  // inga oru condition count [char la edha na count irukku]
//         count[char] ++  //char la same irundha adha count increment pannu
//       }
//       else{
//         count [char]=1 // else la updated pannu chr oru time than
//       }
//    }
//    return count  // count return panrom


// }
// const inputString="hi sathish" // ipo str kudukkurom  str 
// const charactercount=countCharoccerences(inputString) //  function la pass panrom  input la 
// console.log(charactercount)// print panrom 


// find the largest word

// function findlongestword(sentence){
//     let words=sentence.split(" ")

//     let longestword=""

//     for( const word of words){
//         if(word.length>longestword.length){
//             longestword=word
//         }

//     }
//     return longestword
// }
// const sentence="hello everyone ass for the money"
// console.log(findlongestword(sentence))


// function getvowels(sentence){
//     let veowels= "aeiou"
// //     let count =0
// //    for(let chr of sentence.toLowerCase() ){
// //     if(veowels.includes(chr)){
// //         count++

// //     }
    

// //    }
// //    return count
// // }
// // const sentence=" hello rahul bro how are you"
// // console.log(getvowels(sentence))


// // function removeDublcate(arr){


// //     return arr.reduce((unique,item)=>{
// //        return unique.includes(item) ?unique:[...unique,item]
// //     },[])


// // }
// // const array=[3,4,3,2,4,5.5,6,7,3,5,7,8,9]
// // console.log(removeDublcate(array.sort()))


// // function removeDublcate(arr){

// //      return arr.filter((item, index)=> 
// //      arr.indexOf(item) === index)

// //     }


// // const array=[5,5,5,3,4,,8,3,9,10]
// // console.log(removeDublcate(array))



// function isBranthises(str){

//    const stack=[]
   
//    for( const char of str ){
//     if(char== '('){
//         stack.push(char)

//     }
//     else if(char ==')'){
//         if(stack.length==0){
//             return false
//         }
//         stack.pop()

//     }
//    }

//       return stack.length==0
//     }
// console.log(isBranthises("()"))



// function  firstnonrepeating (str){

// const frequesncymap={}    // non repeatin la non repiting letter find 

// for(const chr of str){      // str la irundhu chr edukkuom for off la 
//     if(frequesncymap[chr]){   //edukkuradhuku if () condila la kudhuthu letter erkanvey irundha +1 kuduthu increa panro
//         frequesncymap[chr]+=1
// }

//     else{
//         frequesncymap[chr]=1 // apdi ila nah adhi [chr]=1 new varum
//     }

//     }

//     for(const chr of str){
//         if(frequesncymap[chr] ==1){// map la marupudium str la char eduthu frmap la chr ==1 adha return panrom 
//             return chr
//         }
        

//     }               
//     return null// edhuvom ila nah adha null prin return panrom
// }
// console.log(firstnonrepeating("sathish"))


// angrems


// mis number array

// function misednumberCheck(arr){
//     const n =arr.length+1

//     // sum
//     const totalsum=n*(n+1)/2

//     const arraysum=arr.reduce((value,num)=> value+num ,0)

//     return totalsum-arraysum
// }
// console.log(misednumberCheck([1,2,3,5,6,7,8]))

// function getlastelement(nums){
//     if(nums.length ===0){   // array hs no element so its condition true so return -1 
//         return -1
//     }else{
//         return nums[nums.length-1]
//     }

// }


// console.log(getlastelement([]))
// console.log(getlastelement([30,40]))



// function createcounter(sum){
//     return function (){
//         return sum++
//     }

// }

// let a=createcounter(10)
// console.log(a())
// console.log(a());
// console.log(a());

// function expect(value){
//     return function(othervalue){
//         return {value: value === othervalue}
//     }
// }
// console.log(expect(5)(5))



// var expect = function(val) {
//     return {
//         toBe: function(otherVal) {
//             if (val === otherVal) return true;
//             else throw new Error("Not Equal");
//         },
//         notToBe: function(otherVal) {
//             if (val !== otherVal) return true;
//             else throw new Error("Equal");
//         }
//     };
// };
// console.log(expect(5).toBe(5))
// console.log(expect(5).toBe(4))
// console.log(expect(5).notToBe(7))


// function filter(arr,fn){

//     let  result =[]

//      for(i=0;i<arr.length;i++){
//         if(fn(arr[i],i)){
//             result.push(arr[i])
//         }                                   
//      }
//      return result;

// }

// function firstIn(n,i){

//     return i ===0

// }
// console.log(filter([1,2,3],firstIn))



// function createCounter(init){
//     let current=init /// current =5
//    return {
//        increment: function(){
//            return ++current   // ++ 5=6
//        },
//        decrement:function(){
//         return --current    //   -- 5 =4

//        },
//        reset:function(){
//         current=init       //5 == 5 return ==5
//         return current

//        }
//    }

// }

// let count=createCounter(5)
// console.log(count.increment())
// console.log(count.reset())    
// console.log(count.decrement())




//nput: init = 0, calls = ["increment","increment","decrement","reset","reset"]
//Output: [1,2,1,0,0]


function createcounter(init){
  let current=init

  return{
      increment:function(){
        return ++current
      },
      decrment:function(){
        return --current
      },
      reset:function(){
        current = init
        return current
      }
  }
}


let count=createcounter(0)
console.log(count.increment())
console.log(count.increment())
console.log(count.decrment())
console.log(count.reset())
console.log(count.reset())


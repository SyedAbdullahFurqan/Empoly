import Ul from "../component/Ul";

export default function Home() {
// leet coode problem 2
// let fake=(p) =>{
//   let d=0;

//   return {
//     increment: function(s) {
//       d=p+1
//     return d;
//     },
    
//     decrment :function(s) {
//   d=p-1
//   return d;

// },
//    reset :function(s) {
//   d=0
//   return d;

// }
// }





// const res=fake(5)
// console.log(res.increment())
// console.log(res.decrment())
// console.log(res.reset())

// leet coode problem 2
// var expect = function(val) {
//     let d=val

// return {
//   toBe :function(p){
// if(d===p){

// return true
// }else{
//     throw("Not Equal")
// }

// },
// not :function(p){

// if(d!==p){
// return true

// }
// else{
//     throw("Equal")
// }
// }


// };}
// const s=expect(5).toBe(2)
// console.log(s,"to be")
// const s1=expect(5).not(6)
// console.log(s1,"not to be")




const datse= new Date()
console.log(datse.getDate() + "date")
console.log(datse.toLocaleDateString('en-us',{ year:"numeric", month:"long",hour:"2-digit",minute:"2-digit",hour12:true}) + "date")
const time = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
console.log(time);
  return (


    <>



     
    </>
  );
}

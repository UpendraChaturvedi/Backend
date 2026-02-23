function sum(a,b){
    return a+b;
}
const sum1=(a,b)=>{
    return a+b;
}
// app.get('/',(req,res)=>{

// })

// Map filter :-given an array give new array where every value is multiplied by 2

const input=[1,2,3,4];
// const newarray=[];
// for(let i=0;i<input.length;i++){
//     newarray.push(input[i]*2);
// }
// console.log(newarray)

// other sol:imp

function transform(i){
    return i*2
}
// const ans=input.map(transform)

// passing function
const ans=input.map(function transform(i){
    return i*2
});
console.log(ans)

// filter
// given an input array give all even values from it:- Ques
const filterarr=[];
const arr=[1,2,3,4,5];
for(let i=0;i<arr.length;i++){
    if(arr[i]%2==0){
        filterarr.push(arr[i]);
    }
}
function filteringlogic(n){
    if(n%2==0) return true;
    else return false;
}
const ans1=arr.filter(filteringlogic);
console.log(ans1);
//Filter-> In Javascript Array.prototype.filter() is a inbuild JS feature which calls a given callback function
//on every element of the array and return a new array with elements that pass the test implemented by the provided function.


//Filter
const num=[2,3,4,5,6,7,8];
const res=num.filter(n=>n%2===0);
console.log(res);

//Filter Syntax
//Array.filter((element,index,array)=>{});

//Polyfill for Filter
Array.prototype.myFilter = function(callback){
const temp=[];
for( let i=0;i<this.length;i++){
    if(callback(this[i],i,this))
        //if Callback satisfy the condition
        {
        temp.push(this[i]);
    }
}
return temp;
}

const number2=[2,3,4,5,6,7,8];
const result2=number2.myFilter((n)=>n%2===0);
console.log(result2);



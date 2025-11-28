//Map->In Javascript Array.prototype.map() is a inbuild JS feature which calls a given callback function
//on every element of the array and return a new array.

//Map
const numbers = [2, 3, 4, 5];
const results = numbers.map(n => n * 2);
console.log(results);

//Map Syntax
//Array.map((element,index,array)=>{});

//Polyfill for Map
 Array.prototype.myMap = function(callback){
    const temp=[];
    //this-> refers to the array on which myMap is called
    for(let i=0;i<this.length;i++)
    {
        temp.push(callback(this[i],i,this));
        //callback function is applied on each
        //  element of the array

    }
    return temp;
 }

 const number1=[2,3,1,2];
 const result1=number1.myMap((n)=>n*3);
 console.log(result1);
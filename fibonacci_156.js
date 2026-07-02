function fibonacci(input){
  const n=Number(input);
  let result;
  
  if(n<=1){
    result=n;
  }
  else{
    let a=0,b=1;
    for(let i=2;i<=n;i++){
      [a,b]=[b,a+b];
    }
    result=b;
  }
  
  return result;
}

const input=require('fs').readFileSync(/dev/stdin','utf8').trim();
const result=fibonacci(input);
console.log(result);

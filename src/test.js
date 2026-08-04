function test(){
function multiply(a,b){
    console.log("function executed");
    return(a*b);
}
// const result=multiply(10,20)
const result=useMemo( ()=>{
    return multiply(10,20);
},[]);
 return (
    <div>
    <h2>Result: {result}</h2>
    <h2>Count: {count}</h2>
    <button onClick={() => setCount(count + 1)}>
    Increase Count 
    </button>
    </div>
 );
}
    export default test;
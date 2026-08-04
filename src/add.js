import { usestate } from 'react';
function app(){
  const[a,seta]=usestate(10);
  const[b,setb]=usestate(20);
  const[c,setc]=usestate(0);

  function showdata(){
    setc(a+b);1
  }

  return(
    <div>
     <h1> sum is{c}</h1>
      <button onclick={showdata}>show result</button>
  <button onclick={()=>showdata()}>show result1</button>
  </div>
  );
}
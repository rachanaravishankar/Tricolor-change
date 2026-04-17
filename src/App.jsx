import React from 'react'
import './App.css'
function App() {
  function ChangeToOrange()
  {
    const ele=document.getElementById("parent");
    ele.style.backgroundColor="rgb(255, 151, 39)";
  }
  function ChangeToWhite()
  {
    const ele=document.getElementById("parent");
    ele.style.backgroundColor="white";
  }
  function ChangeToGreen()
  {
    const ele=document.getElementById("parent");
    ele.style.backgroundColor="green";
  }
  function DefaultFunction()
  {
    const ele=document.getElementById("parent");
    ele.style.backgroundColor="cornflowerblue";
  }
  return (
    <div id='parent'>
      <div id='orange' onMouseEnter={ChangeToOrange} onMouseLeave={DefaultFunction}>Orange</div>
      <div id='white' onMouseEnter={ChangeToWhite} onMouseLeave={DefaultFunction}>White</div>
      <div id='green'onMouseEnter={ChangeToGreen} onMouseLeave={DefaultFunction}>Green</div>
    </div>
  )
}
export default App

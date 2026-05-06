
import React from "react";
import './../styles/App.css';

const App = () => {
  return (
    <div>
      <Tooltip text={'This  is Tooltip'} >
        <span> hover over me</span>
      </Tooltip>
      <Tooltip text={'This  is another Tooltip '} >
        <span> hover over me to see another tooltip</span>
      </Tooltip>
    </div>
  )
}

export default App

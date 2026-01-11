//React-forwardRef

import {fowardRef,useRef} from "react"


// //子组件
// function Son(){
//   return <input type="text"/>
// }

const Son = forwardRef((props,ref)=>{
 return <input type ="text" ref={ref}/>
})


//父组件
function App(){
const sonRef =useRef(null)
  return(
    <>
    <Son/>
    <button onClick={showRef}>focus</button>
    console.log(sonRef)
    sonRef.current.focus()
    </>
  )
}

export default App
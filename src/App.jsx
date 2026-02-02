import { useState } from "react"
import ValentineApp from "./ValentineApp"
import ResultApp from "./ResultApp"



const App = () => {
  const [showResult, setShowResult] = useState(false)
 
  return (
   <div>
   {!showResult &&  <ValentineApp onYes={() => setShowResult(true)}/>}
    {showResult && <ResultApp/>}
   </div>
  )
}

export default App

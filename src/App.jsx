import {} from "react-router-dom"
import ListCar from "./ListCar"
function App(){
  return(
    <>
    {ListCar.map((item)=>(
      <img src={"Frame 427320662 (2).png"} alt={""} />
    ))}
    </>
  )
}
export default App
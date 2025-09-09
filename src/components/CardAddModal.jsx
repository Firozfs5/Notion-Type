import {createPortal} from 'react-dom'
// currently not needed
let CardAddModal=({cancel})=>{
    return createPortal(
      <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <button onClick={()=>cancel()}>cancel</button>
      </div>
      ,document.querySelector(".modalDiv")
    )
}
export default CardAddModal;





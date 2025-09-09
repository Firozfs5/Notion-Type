import { useSelector } from "react-redux";
import CardBody from "./cardBody";

let HomeCards=()=>{
 
    const cardData=useSelector(state=>state.todoCard.todoCardData)
 
    return (
        <div className="bg-[#FFFCFB] rounded h-[92%] mt-3 p-3 flex justify-between 
        items-center flex-wrap overflow-auto px-12">
            {/* {console.log(cardData)} */}
            {
                cardData.map((item,idx) => <CardBody key={idx} data={item}/>)
            }
        </div>
    )
}

export default HomeCards;
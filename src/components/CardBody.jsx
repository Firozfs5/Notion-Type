import { IndicationChips } from "../../utils/IndicationChips";
import { SlOptions } from "react-icons/sl";
const CardBody=({data})=>{
    // console.log(data)
    return (
        <div className="bg-amber-100 w-82 h-52 mb-8 rounded-xl p-6 flex flex-col justify-between">
            <div>
                <h4 className="font-semibold text-2xl mb-3">{data.title}</h4>
                <p className="font-semibold text-sm">{(data.description.length>90)?data.description.slice(0,105)+"...":data.description}</p>                
            </div>

            <div className=" bg-white p-2 flex justify-between rounded-xl">
                <div>
                  <span className={IndicationChips[`${data.priority}`]}>{data.priority}</span>
                  <span className={IndicationChips[`${data.status.replace(/\s+/g, "")}`]}>{data.status}</span>                    
                </div>

                <button className="text-xl hover:bg-[#DBDBDB] px-2 rounded-xl"><SlOptions /></button>

            </div>


        </div>
    )
}

export default CardBody;
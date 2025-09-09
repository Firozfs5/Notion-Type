import HomeCards from "./HomeCards";
import HomeSorting from "./HomeSorting";

let DisplayAllCard=()=>{
    return (
        <div className="bg-[#F4F6FF]  p-4">
            <HomeSorting />
            <HomeCards />
        </div>
    )
}

export default DisplayAllCard;
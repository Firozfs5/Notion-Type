
let HomeSorting=()=>{
    return (
        <div className="bg-[#D9EAFD] h-10 p-2 rounded-sm">
            {/* completion status */}
            <label htmlFor="status">Status: </label>
             <select id="status" className=" bg-white mr-2">
               <option>High</option>
               <option>Medium</option>
               <option>Low</option>
             </select>
                
            {/*priority  */}
            <label htmlFor="priority">Priority: </label>
            <select id="priority" className="bg-white">
                <option value="">Started</option>
                <option value="">On Going</option>
                <option value="">Completed</option>
            </select>

        </div>
    )
}

export default HomeSorting;
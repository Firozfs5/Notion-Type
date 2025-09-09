import { useParams } from "react-router";
import Tiptap from "./TipTap";



const EditingPage=()=>{
    const {pageId}=useParams();
    console.log(pageId)
    return (
        <div className="w-full">
              <h1>Hi</h1>
              <Tiptap />
        </div>
      
    )
}

export default EditingPage;
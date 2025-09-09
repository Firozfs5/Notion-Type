import { createBrowserRouter } from "react-router";
import App from "../src/App";
import Error from "../src/components/Error";
import Home from "../src/components/Home";
import EditingPage from "../src/components/editorCompenets/EdintingPage";


let AppRouter=createBrowserRouter([
    {
        path:"/",
        element:<App/>,
        children:[
            {
                path:"/",
                element:<Home/>

            },
            {
                path:"/page/:pageId",
                element:<EditingPage/>
            }
        ],
        errorElement:<Error/>

    },
    
])

export default AppRouter;
import { Outlet } from "react-router"
import SidePanel from "./components/SidePanel"
import { Provider } from "react-redux"
import appStore from "../utils/appStore";
function App() {

  return (
    <Provider store={appStore}>
     <div className="flex h-12/12 ">
        <SidePanel />
        <Outlet />
    </div>     
    </Provider>

  )
}

export default App

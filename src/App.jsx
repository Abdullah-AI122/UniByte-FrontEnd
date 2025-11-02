import { BrowserRouter, Route, Routes} from "react-router-dom"
import Home from "./Pages/Home"
import AdminSection from "./Pages/AdminSection"
export default function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/api/admin" element={<AdminSection/>} />
        </Routes>
      </BrowserRouter>
       
    </>
  )
}

import {BrowserRouter,Routes,Route} from 'react-router-dom'
import './App.css'
import Countrylist from './pages/Countrylist'
import Countrydetails from './pages/Countrydetails'

function App() {


  return (
    <>
     <BrowserRouter>
     <Routes>
      <Route path="/" exact element={<Countrylist />}/>
      <Route path="/country/:name" element={<Countrydetails />}/>

     </Routes>
     </BrowserRouter>
    </>
  )
}

export default App

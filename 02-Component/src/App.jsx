import Card from './components/Card.jsx'
import Navbar from './components/Navbar.jsx'

const App = () => {
  return (
    <>
    <div className="card">
      <h1>Shivam</h1>
      <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quae, quo!</p>

    </div>
    <div>{Card()}</div> 
    {/* or we can use in another way */}
    <div><Card/></div>
    <div><Navbar /></div>
    <Navbar/>
    </>
  )
}

export default App
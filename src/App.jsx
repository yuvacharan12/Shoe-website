import React,{useState} from 'react'
import './App.css'
import shoe1 from '/assets/shoe1.png'
import shoe2 from '/assets/shoe2.png'
import shoe3 from '/assets/shoe3.png'
const App = () => {
  const [mainShoe, setMainShoe] = useState(shoe2);
  const[animate,setAnimate]=useState(false);
  const handleShoeChange = (img) =>{
    setAnimate(true);
    setMainShoe(img);
    setTimeout(()=>{
      setAnimate(false);
    },600);
  }
  return (
    <div className='hero'>
      <nav className='navbar'>
        <div className='nav-left'>
          <img className='logo' src="assets\logo.svg" alt="logo" />
          <h2 className='brand'>Shoe
            <span>
              Verse
            </span>
            </h2>
        </div>
        <ul className='nav-links'>
          <li>Home</li>
          <li>About</li>
          <li>Collection</li>
          <li>Contact</li>
        </ul>
        <button className='signin-btn'>Sign In</button>
      </nav>
      <div className='hero-div'>
        <div className='hero-text'>
          <h1>Step Into <span>Style</span></h1>
            <p>Discover the latest trends  in footwear with our exclusive collection of stylish and comfortable shoes. Step up your game with ShoeVerse!</p>
            <div className='hero-buttons'>
              <button className='btn primary'>Shop Now </button>
              <button className='btn outline'>Explore</button>
            </div>
        </div>
          <div className='main-shoe-container'>
            <img className={`main-shoe ${animate ? "scale-in" : ""}`} src={mainShoe} alt="main shoe" />
          </div>
      </div>
      <div className='shoe-div'>
        <div className='shoe-gallery'>
          {[shoe1, shoe2, shoe3].map((img, index) => (
            <img src={img} key={index} onClick={() => handleShoeChange(img)} className={`thumb ${mainShoe === img ? "active" : ""}`}/>

          ))}
        </div>


      </div>
      <footer className='footer'>
        &copy 2025 ShoeVerse. All rights reserved.
      </footer>
    </div>
  )
}

export default App
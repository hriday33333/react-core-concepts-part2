
import './App.css'
import AutoCounter from './AutoCounter'
import Counter from './counter'
import Gallery from './Gallery'
import ImageSlider from './img-counter'
import LikeButton from './LikeButton'
import ThemeToggle from './ThemeToggle'
function App() {
   
     
  return (
    <>
      {/* <h3>Vite + React</h3> */}
      <ThemeToggle></ThemeToggle>
      <Counter></Counter>
      <AutoCounter></AutoCounter>
      <ImageSlider></ImageSlider>
      <Gallery></Gallery>
      <LikeButton></LikeButton>
      {/* <button onClick={handelClick}>click me</button>
      <button onClick={clickMe2}>click 2</button>
      <button onClick={()=>alert('i am aboy')}>call me</button> */}
     
      
    </>
  )
}

export default App

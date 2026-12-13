import { useState, useEffect } from 'react'

import './App.css';
import axios from "axios";

function App() {
  const [count, setCount] = useState(0)
  const [array, setArray] = useState([]);

const fetchAPI = async () => {
  const response = await axios.get("http://localhost:8080/api");
  setArray(response.data.fruits);
  console.log(response.data.fruits)
};

useEffect(() => {
  fetchAPI();
}, []);

const formRef = useRef(null);

const handleSubmit = (e) => (
  e.preventDefault()

)

const formData = new formData(formRef.value);
const formStates = Objects.fromEntries(formData.entries());
formStates.subjects = data.getAll('subject');

console.log("form data", formStates);
alert('form submitted');



  return (
    <div className='form-container'>
      
      <form className='cat-form' ref = {(formRef)} />
      <h1>Cat Sign-Up</h1>
      
        <label htmlFor='Cat-dev-name'>Cat Dev Name*</label>
        <input type="text" placeholder="Enter kitty Developer Name" name="catname" />

        <label htmlFor='Project-title'>Title of Project*</label>
        <input type="text" placeholder="Title of project" name="catname" />

        <label htmlFor='description'>Description</label>
        <textarea name="description" id="description" cols={30} rows={10} placeholder="Description of project?"></textarea>

        <label htmlFor='Category'>Category</label>
        <input type="checkbox" name="category" />

        <label htmlFor='Github-url'>Github URL</label>
        <input type="text" placeholder="Link to GitHub Profile" name="catname" />

        <label htmlFor='Status'>Staus</label>
        <input type="range" onInput={handleSliderInput} value={inputValue} className="slider" min={min} max={max} ref={sliderRef} step={step} />

        <button type="reset" onClick={resetForm}>Reset</button>
        <button type="submit" onClick={handleSubmit}>Submit</button>
        
      </div>

    
  )
}
export default App;

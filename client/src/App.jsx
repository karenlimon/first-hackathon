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

 function multiple() {
  const [formData, setFormData] = useState({name: "",email: "",message: ""});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    alert(`Name: ${formData.name}, Email: ${formData.email}, Message: ${formData.message}`
    );
};



  return (
    <div className='form-container'>
      
      <form className='cat-form' onSubmit={handleSubmit} />
      <h1>Cat Sign-Up</h1>
      
        <label htmlFor='Cat-dev-name'>Cat Dev Name:</label>
        <input type="text" placeholder="Enter kitty Developer Name" name="catname" value={formData.name} onChange={handleChange} />

        <label htmlFor='Project-title'>Title of Project*</label>
        <input type="text" placeholder="Title of project" name="project-title"  value={formData.project-title} onChange={handleChange}/>

        <label htmlFor='description'>Description</label>
        <textarea name="description" id="description" cols={30} rows={10} placeholder="Description of project?"> value={formData.description} onChange={handleChange}</textarea>

        <label htmlFor='Category'>Category</label>
        <input type="checkbox" name="category"  value={formData.category} onChange={handleChange}/>

        <label htmlFor='Github-url'>Github URL</label>
        <input type="text" placeholder="Link to GitHub Profile" name="github-url"  value={formData.github-url} onChange={handleChange}/>

        <label htmlFor='Status'>Staus</label>
        <input type="range" onInput={handleSliderInput} value={formData.slider} className="slider" min={min} max={max} ref={sliderRef} step={step} onChange={handleChange}/>

        <button type="reset">Reset</button>
        <button type="submit">Submit</button>
        
      </div>

    
  );

}
}

export default App
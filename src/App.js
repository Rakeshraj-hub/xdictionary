import logo from './logo.svg';
import './App.css';
import {useState} from 'react';

function App() {
  
       
  
  const data = 
  [

    { word: "React", meaning: "A JavaScript library for building user interfaces." },

    { word: "Component", meaning: "A reusable building block in React." },

    { word: "State", meaning: "An object that stores data for a component." }

  ]


   const [value, setValue] = useState('');
   const [definition, setDefinition] = useState('');
   
    const handleChange = (e) =>{
      setValue(e.target.value)
    }

     const findDictionary = () =>{
       const res = data.find((item)=>{
       return item.word.toLowerCase() === value.toLowerCase();
       })

       if(res){
         setDefinition(res.meaning) ;
       }
       else{
        setDefinition("Word not found in the dictionary.");
       }
     }
  return (
    <div className="App">
       <h1>Dictionary App</h1>
       <div>
        <input placeholder='Serach for a word...' type='text' value={value} onChange={handleChange} required/>
        <button onClick={findDictionary}>Search</button>
       </div>
       <h3>Definition:</h3> {definition &&<p>{definition}</p>} 
    </div>
  );
}

export default App;

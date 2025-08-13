import { TextField } from '@mui/material';
import Stack from '@mui/material/Stack';
import { Button } from '@mui/material';
import './App.css';
import { useState } from 'react';

function App() {

  const [interest,setInterest] = useState(0)
  const [principle , setPrinciple] = useState(0)
  const [rate,setRate]=useState(0)
  const [year,setYear]=useState(0)
  const [isPrinsiple,setIsPrinciple] = useState(true)

  const[isRate,setIsRate] = useState(true)

  const [isYear,SetIsYear] = useState(true)

  const getvalidate=(e)=>{
    const{name,value} =e.target
    // console.log(name,value);
    if(!!value.match(/^[0-9]+$/)){
      if(name==='principle')
      {setPrinciple(value)
      setIsPrinciple(true)}
      else if(name==='rate'){
        setRate(value)
        setIsRate(true)
      }
      else{
        setYear(value)
        SetIsYear(true)
      }
    }
    else{
      if(name==='principle')
      {setPrinciple(value)
      setIsPrinciple(false)}
      else if(name==='rate'){
        setRate(value)
        setIsRate(false)
      }
      else{
        setYear(value)
        SetIsYear(false)
      }
    }
    // setPrinciple(value)
    
  }
  
   const handleCalculate= (e)=>{
    e.preventDefault()
    if(!principle || !rate || !year){
      alert("please fill the form")
    }
    else{
      setInterest(principle*rate*year/100)
    }
   }

   const handlereset =(e) =>{
    setInterest(0)
    setPrinciple(0)
    setRate(0)
    setYear(0)
    setIsPrinciple(true)
    setIsRate(true)
    SetIsYear(true)

   }

  return (
    <div style={{height:'100vh'}} className='d-flex justify-content-center align-items-center w-100 bg-dark'>
     <div className='bg-secondary p-5 rounded' style={{width:"500px"}}>
       <h1 >Simple Interest App</h1>
       <p>calculate simple interest easily</p>
       <div className='bg-warning d-flex justify-content-center align-item-center w-100 p-4 rounded flex-column'>
        <h1>₹ { ' '}{interest}</h1>
        <p>Total Simple Interest</p>

       </div>
       <form className='mt-5' onSubmit={handleCalculate}>
        <div className='mb-3'>
        <TextField name='principle' value={principle || ""} onChange={(e)=>getvalidate(e)} className='w-100' id="outlined-basic" label="₹ principle amount" variant="outlined"/>
        </div>

        {
          !isPrinsiple &&
          <div>
            <p className='text-danger'>invalid input</p>
          </div>
        }
        <div className='mb-3'>

        <TextField name='rate' value={rate || ""} onChange={(e)=>getvalidate(e)}  className='w-100' id="outlined-basic" label="rate of interest (p.a)%" variant="outlined" />

        </div>

        {
          !isRate &&
          <div>
            <p className='text-danger'>invalid input</p>
          </div>
        }


        <div className='mb-3'>
        <TextField name='year' value={year || ""}  onChange={(e)=>getvalidate(e)} className='w-100' id="outlined-basic" label="year (yr)=" variant="outlined" />

        </div> 

        {
          !isYear &&
          <div>
            <p className='text-danger'>invalid input</p>
          </div>
        }

        <Stack className='mt-5' direction="row" spacing={2}>
        <Button disabled={isPrinsiple && isRate && isYear?false:true} type='submit' className='bg-success' style={{width:"200px",height:"50px"}} variant="contained">Calculate</Button>
        <Button onClick={handlereset} style={{width:"200px",height:"50px"}} variant="contained">reset</Button>
         
        </Stack>
        

       </form>
       </div>
     
    </div>
  );
}

export default App;

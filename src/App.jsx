import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  const batchData = [
    {
      name: "Saim",
      batch: 22,
      isActive: true,
      id: 234567
    },
    {
      name: "Umer",
      batch: 22,
      isActive: true,
      id: 230987
    },
    {
      name: "Ibrar",
      batch: 22,
      isActive: false,
      id: 267867
    }
  ]

  
  return (
    
    <table style={{ border: "2px solid #000" }}>

      <thead>
        <tr>
          <th style={{ border: "1px solid #000", padding: "3px" }}>Name</th>
          <th style={{ border: "1px solid #000", padding: "3px" }}>Batch</th>
          <th style={{ border: "1px solid #000", padding: "3px" }}>Status</th>
        </tr>
      </thead>

      <tbody>
        {batchData.map((students) => {
          const backgroundColors = students.isActive ? "green" : "red";
          return (
            <tr key={students.id} style={{background: backgroundColors}}>
              <td style={{ border: "1px solid #000", padding: "3px" }}>{students.name}</td>
              <td style={{ border: "1px solid #000", padding: "3px" }}>{students.batch}</td>
              <td style={{ border: "1px solid #000", padding: "3px" }}>
                <select name="" id="" defaultValue={students.isActive ? "active" : "deactive"}>
                  <option value="active">Active</option>
                  <option value="deactive">Deactive</option>
                </select>
              </td>
            </tr>
          )
          
        })
        
        
        
      }
      </tbody>
    </table >
      

      
      
    );


}

export default App

import React from 'react'

function FetchApiData() {

    const getApi =()=>{
        fetch('https://jsonplaceholder.typicode.com/comments')
        .then((res)=>{return res.json()})
        .then((data)=>{
      
          let header = " --- API DATA --- ";
          data.map((v)=>{
            // console.log(v.id)
            header = header + `<li>${v.name}</li>`      
          })
          document.getElementById('d1').innerHTML = header
        })
       }
  return (
    <div>
          <li id='d1'></li>
          <button onClick={getApi}>Get API Data</button>
    </div>
  )
}

export default FetchApiData

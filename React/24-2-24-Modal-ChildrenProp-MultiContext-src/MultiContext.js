import React, { useState } from 'react'

function MultiContext() {
   const [theme,setTheme] =  useState("Light")
  return (
    <div>
        <Panel>
            <LoginForm/>
        </Panel>

        <input type='checkbox'
        
        onChange={(e)=>{setTheme((e.target.checked)? "Dark " : "Light")}}
        ></input>
        {theme} Mode
     
    </div>
  )
}


function Panel({children})
{
    return(
        <>
            <section style={{background:"lightblue"}}>
            {children}
            </section>
        </>
    )
}


function LoginForm()
{
    const [fname,setFanme] = useState('');
    const [lname,setLname] = useState("");

   const canLogin = fname.length !=0 && lname.length !=0;

   console.log(canLogin)
    return(
        <>
            <div>
                <label>FirstName: </label>
                <input
                value={fname}
                onChange={(e)=>{setFanme(e.target.value)}}
                ></input>
            </div>

            <div>
                <label>LastName: </label>
                <input
                   value={lname}
                   onChange={(e)=>{setLname(e.target.value)}}></input>
            </div>

            <Button disabled={!canLogin}>
                Login
            </Button>        

        </>
    )
}

function Button({children,disabled})
{
    console.log(disabled)
    return(
        <>
            <button disabled={disabled}>
                {children}
            </button>
        </>
    )
}

export default MultiContext

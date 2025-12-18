import React, { useEffect, useRef } from 'react'

function ModalDialog({children,x}) {


    const dialogRef = useRef();
  
    useEffect(()=>{
        const dialog = dialogRef.current; 
        // console.log(dialog)

        if(!x)
        {
            return ;
        }

         dialog.showModal();

         return ()=>{
           dialog.close();
         }
    },[x])


  return (
   

    <dialog ref={dialogRef}>{children}</dialog>        
      
   
  )
}

export default ModalDialog



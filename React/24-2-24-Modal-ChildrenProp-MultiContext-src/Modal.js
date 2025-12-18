import React from 'react'
import ChildrenProp from "./ChildrenProp";
import { useState } from "react";
import ModalDialog from "./ModalDialog";

function Modal() {

    const [isOpen,setIsOpen] = useState(false)
  return (
    <div>
    {/* <ChildrenProp>
      38746387
    </ChildrenProp> */}


    <button onClick={()=>{setIsOpen(true)}}>
          Open Modal
    </button>

    <ModalDialog x={isOpen}>
      <h3>Heading</h3>
      <p>Title 1</p>
      <button onClick={()=>{setIsOpen(false)}}> X </button>
    </ModalDialog>

    
    </div>
  )
}

export default Modal

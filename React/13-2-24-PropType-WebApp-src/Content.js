import React from 'react'
import ravi from './ravi.jpg';

function Content() {
  return (
    <div>
      <section>
        <div className='cards'>
            <div className='card'>
                <img src="https://media.architecturaldigest.com/photos/63079fc7b4858efb76814bd2/16:9/w_4000,h_2250,c_limit/9.%20DeLorean-Alpha-5%20%5BDeLorean%5D.jpg" alt="" height={100} width="100px"/>
            </div>
            <div className='card'>card 1</div>
            <div className='card'>
                <img src='images/jaydeep.jpg' height={100} width={100}></img>
            </div>
            <div className='card'>card 1</div>

            <div className='card'>
                <img src={ravi} height={100} width={100}></img>
            </div>
            <div className='card'>card 1</div>
            <div className='card'>card 1</div>
            <div className='card'>card 1</div>
        </div>
      </section>
    </div>
  )
}

export default Content

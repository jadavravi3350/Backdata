import React from 'react'

function Parent({property}) {
  return (
    <div>
      <h1>This is Parent and having this {property}</h1>
      <Child/>
    </div>
  )
}


function Child() {
    return (
      <div>
          <h1>This is Child</h1>

          {/* <Parent property={12000}/> */}
      </div>
    )
  }

export default Parent;
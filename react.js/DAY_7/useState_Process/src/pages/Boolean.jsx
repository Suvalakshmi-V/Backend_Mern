import React from 'react'

const Boolean = () => {
    const (isActive,SetIsActive)=useState(true)

  return (
    <>
    <div>
        <div>
            <p>{isActive?"this is":"no"}</p>
            <button></button>
        </div>
    </div>
    </>
  )
}

export default Boolean
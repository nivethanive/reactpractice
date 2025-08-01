import React from 'react'

const header = () => {
  return (
    <header
    className='h-96 bg-cover bg-center flex items-center justify-center text-white'
    style={
      {
        backgroundImage:"url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWkpyiQqQTSK9-b4L0NHZZpB_NqFvNnrMvoA&s) "
      }
    }
    >
      <h1 className='text-4xl font-bold bg-black/50 rounded-lg backdrop-blur-sm p-4'>🚀Welcome to My Website</h1>
    </header>
  )
}

export default header
import React from 'react'
import { GridLoader } from 'react-spinners'

export default function Loader() {
  return (
    <div className='h-screen flex justify-center items-center'>
      <GridLoader
  color="#2f65ea"
  size={40}
/>

    </div>
  )
}

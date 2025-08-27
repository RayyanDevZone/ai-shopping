import React from 'react'
import TopMenu from '../components/TopMenu'
import ResultCard from '../components/ResultCard'
const Home = () => {
  return (
    <div className='h-screen w-full bg-white flex flex-col p-2 px-16 justify-center items-center '>
      <TopMenu />
      <ResultCard />
    </div>
  )
}

export default Home
import './App.css'
import Home from './components/Home'

function App() {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-red-900'>
      <div className='bg-gray-200 w-[90%] h-[90%] p-5 rounded-2xl flex flex-col items-center justify-center' >
      <div className='text-center mb-8  text-red-900'>
        <h1 className='text-4xl font-bold'>AI Image Enhancer {" "}</h1>
        <p> Upload Your Image and let AI enhance it for you!</p>
      </div>
   <Home/>
   <div className='text-md  pt-5 text-gray-500'>
    powered by @iamkanishk
   </div>
   </div>
    </div>
  )
}

export default App

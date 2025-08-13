import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  const handleClick = () => {

    const nextIsPlaying = !isPlaying;

    setIsPlaying(nextIsPlaying);

    // console.log(videoRef); log is {current:video}

    if (nextIsPlaying) {

      videoRef.current.play();

    } else {

      videoRef.current.pause();

    }


  }


  return (
    <>
      <div className='flex items-center justify-center h-screen'>
        <div className='space-y-2'>
          

          <video width='250' ref={videoRef}>
            <source
              src='https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'
              type='video/mp4'
            />
          </video>
          <button className='border border-gray-300 font-bold px-4 py-1 bg-gray-100 rounded' onClick={handleClick}>{isPlaying ? 'Pause' : 'Play'}</button>
        </div>
      </div>
    </>
  )
}

export default App

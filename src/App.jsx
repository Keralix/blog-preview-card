import './App.css'

function App() {


  return (
    <div className='w-full h-dvh bg-yellow-0 flex justify-center items-center'>
      <div className='bg-neutral-0 p-5 rounded-2xl border border-gray-950 shadow-3xl space-y-5 flex-col w-95'>
        <img src='assets/images/illustration-article.svg' alt='Article ilustration' className='rounded-xl'/>
        <div className='space-y-3'>
          <div className='bg-yellow-0 text-gray-950 font-[800] rounded-sm p-0.5 px-3 w-min '>Learning</div>
          <div>Published 21 Dec 2023</div>
        </div>
        <div className='text-gray-950 font-bold text-2xl hover:text-yellow-0 hover:cursor-pointer'>HTML & CSS foundations</div>
        <div className='text-gray-500'>These languages are the backbone of every website, defining structure, content, and presentation.</div>
        <div className='flex items-center space-x-2 '><img src='assets/images/image-avatar.webp' className='h-10'/><div className='font-[800]'>Greg Hooper</div></div>
      </div>
    </div>
  )
}

export default App

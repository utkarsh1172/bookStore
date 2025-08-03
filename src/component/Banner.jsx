import React from "react"
import banner from '../assets/image/Banner.jpg'
function Banner() {
    return (
        <div>
            <div className='max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-10'>
                <div className='w-full order-2 md:order1 md:w-1/2 mt-12 md:mt-32'>
                    <div className=' space-y-6'>
                        <h1 className="text-4xl font-bold ">
                            Hello, welcome here to learn something
                            <span className="text-pink-500">new everyday!!!</span>
                        </h1>
                        <p className="text-xl">Lorem ipsum dolor sit amet consectetur adipisicing elit.
                         Perspiciatis architecto ea repudiandae, maxime minus voluptatibus?
                          Ratione rem tenetur debitis amet!
                          </p>
                          <label className="px-3 py-2 border rounded-md flex items-center gap-2">
              <input type="search" required placeholder="Search" className='grow outline-none' />
              <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path d="m21 21-4.3-4.3"></path>
              </svg>
            </label>
                          </div>
                            <button className='btn btn-secondary mt-6'>Secondary</button>
                </div>
               
                <div className='w-full md:w-1/2 order-2'>
                <img src={banner} className="w-90 h-92" alt="" />  
                </div>
            </div>
        </div>
    )
}

export default Banner
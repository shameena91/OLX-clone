import React, { useState } from 'react'
import {Modal,ModalBody} from 'flowbite-react'
import mobile from '../../assets/mobile.svg'
import guitar from "../../assets/guita.png"
import love from'../../assets/love.png'
import avatar from '../../assets/avatar.png'
import close from '../../assets/close.svg'
import google from '../../assets/google.png'
import { signInWithPopup } from 'firebase/auth'
import { auth, provider } from '../Firebase/Firebase'

function Login({toggleModal,status}) {
  const [activeSlide, setActiveSlide] = useState(0)

  const slides = [
    {
      id: 1,
      img: guitar,
      text: 'Help us become one of the safest place to buy and sell.'
    },
    {
      id: 2,
      img: love,
      text: 'Close deals from the comfort of your home.'
    },
    {
      id: 3,
      img: avatar,
      text: 'Keep all your favorites in one place.'
    }
  ]

  const handleClick = async () => {
    try {
      const result = await signInWithPopup(auth, provider)
      toggleModal()
      console.log("user", result.user)
    } catch (error) {
      console.error(error)
    }
  }

  const prevSlide = () => {
    setActiveSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }

  const nextSlide = () => {
    setActiveSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      toggleModal()
    }
  }
  
  return (
    <div>
      <Modal 
        theme={{
          "content": {
              "base": "relative w-full p-4 md:h-auto",
              "inner": "relative flex max-h-[90dvh] flex-col rounded-lg bg-white shadow dark:bg-gray-700"
          },
        }}
        onClick={handleBackdropClick}
        className="rounded-none" 
        position={'center'} 
        show={status} 
        size="md" 
        popup={true}
        onClose={toggleModal}
      >
        <div onClick={(event)=> event.stopPropagation()} className="relative p-6 pl-2 pr-2 bg-white">
          <img 
            src={close} 
            onClick={toggleModal}
            className="w-6 absolute z-10 top-4 right-4 cursor-pointer hover:opacity-70" 
            alt="Close"
          />
          
          {/* Custom Carousel */}
          <div className="relative w-full h-64 sm:h-72 md:h-80 flex items-center justify-center">
            {/* Slides */}
            <div className="w-full h-full flex items-center justify-center overflow-hidden">
              {slides.map((slide, index) => (
                <div
                  key={slide.id}
                  className={`absolute w-full h-full flex flex-col items-center justify-center p-4 transition-opacity duration-500 ${
                    index === activeSlide ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <img src={slide.img} alt={`Slide ${slide.id}`} className="w-24 sm:w-28 md:w-32 pb-4" />
                  <p className="w-60 sm:w-72 text-center font-semibold text-[#002f34]">
                    {slide.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Left Arrow */}
            <button
              onClick={prevSlide}
              className="absolute left-2 z-20 bg-white/80 hover:bg-white p-2 rounded-full shadow transition"
              aria-label="Previous slide"
            >
              <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Right Arrow */}
            <button
              onClick={nextSlide}
              className="absolute right-2 z-20 bg-white/80 hover:bg-white p-2 rounded-full shadow transition"
              aria-label="Next slide"
            >
              <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Indicators */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-3 z-20">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveSlide(index)}
                  className={`h-2 w-2 rounded-full transition ${
                    index === activeSlide ? 'bg-teal-300' : 'bg-gray-300'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        <ModalBody 
          className="bg-white h-96 p-0 rounded-none" 
          onClick={(event)=> event.stopPropagation()}
        >
          <div className="p-6 pt-0">
            <div className="flex items-center justify-start rounded-md border-2 border-solid border-black p-5 pl-4 relative h-8 mb-4 hover:bg-gray-50 cursor-pointer">
              <img className="w-6 mr-2" src={mobile} alt="" />
              <p className="text-sm font-bold">Continue with phone</p>
            </div>

            <div className="flex items-center justify-center rounded-md border-2 border-solid border-gray-300 p-5 relative h-8 cursor-pointer hover:bg-gray-50 active:bg-teal-100" onClick={handleClick}>
              <img className="w-7 absolute left-2" src={google} alt="" />
              <p className="text-sm text-gray-500">Continue with Google</p>
            </div>

            <div className="pt-5 flex flex-col items-center justify-center">
              <p className="font-semibold text-sm">OR</p>
              <p className="font-bold text-sm pt-3 underline underline-offset-4 cursor-pointer hover:text-teal-600">Login with Email</p>
            </div>

            <div className="pt-10 sm:pt-20 flex flex-col items-center justify-center">
              <p className="text-xs">All your personal details are safe with us.</p>
              <p className="text-xs pt-5 text-center">If you continue, you are accepting <span className="text-blue-600 cursor-pointer hover:underline">OLX Terms and Conditions and Privacy Policy</span></p>
            </div>
          </div>
        </ModalBody>
      </Modal>
    </div>
  )
}

export default Login
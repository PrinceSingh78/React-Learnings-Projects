import React, { useState } from 'react'

function ShowData({ mydata }) {
  const [isShow, setIsShow] = useState(false)

  const handleShowData = () => {
    setIsShow(!isShow)
  }

  return (
    <div className="border rounded-xl shadow-md p-4 bg-white hover:shadow-lg transition">
      <div className="flex justify-between items-center cursor-pointer" onClick={handleShowData}>
        <h2 className="text-lg font-semibold">{mydata.question}</h2>
        <button className="text-xl transform transition-transform duration-300">
          {isShow ? "🔼" : "🔽"}
        </button>
      </div>
      {isShow && (
        <p className="mt-3 text-gray-600 animate-fadeIn">{mydata.answer}</p>
      )}
    </div>
  )
}

export default ShowData

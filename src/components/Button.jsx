import React from 'react'

const Button = ({ btn, className }) => {
  return (
    <button className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${className}`}>
      {btn}
    </button>
  )
}

export default Button
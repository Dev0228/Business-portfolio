import React from 'react'

const Button = ({ styles, text = 'Get Started', href }) => {
  const className = `py-4 px-6 bg-blue-gradient font-poppins font-medium text-[18px] text-primary outline-none ${styles} rounded-[10px]`

  if (href) {
    return (
      <a href={href} className={className}>
        {text}
      </a>
    )
  }

  return (
    <button type='button' className={className}>
      {text}
    </button>
  )
}

export default Button

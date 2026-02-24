import React from 'react'

const Button = ({title, margin, padding, backgroundColor, border, alertMe}) => {
    return (
        <>
        <button className={`btn ${backgroundColor} ${padding} ${border} ${margin} text-white`} onClick={alertMe}>{title}</button>
        </>
    )
}

export default Button;
import React from 'react'

const Card = ({imageLink, title, price, originalPrice, itemsLeft}) => {
    return (
        <>
            <div className="card border-0" style={{ width: "200px", height: "300px" }}>
                <div className='bg-dark' style={{ height: '70%' }}>
                    <img src={imageLink} alt={title} style={{width: '100%', height: '100%'}} />
                </div>
                <div className='mt-2'>
                    <p className='fw-normal text-secondary mb-0'>{title}</p>
                    <p className='fw-bold mb-0'>₦ {price.toLocaleString()}</p>
                    <p className='text-secondary text-decoration-line-through mb-0' style={{fontSize: '12px'}}>₦ {originalPrice.toLocaleString()}</p>
                    <p className='text-secondary text-2 mb-2' style={{fontSize: '12px'}}>{itemsLeft} items left</p>
                    <div className="progress" style={{height: '7px'}} role="progressbar" aria-label="Basic example" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100">
                        <div className="progress-bar bg-warning" style={{width: itemsLeft}}></div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Card;

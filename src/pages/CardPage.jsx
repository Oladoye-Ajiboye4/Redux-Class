import React from "react";
import Card from "../components/Card";

const CardPage = () => {
    const cardData = [
        {
            imageLink: "https://ng.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/85/9023401/1.jpg?5255",
            title: "NIVEA DoShakara Pack",
            price: 10200,
            originalPrice: 15000,
            itemsLeft: 48
        },
        {
            imageLink: "https://ng.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/87/8785814/1.jpg?6115",
            title: "Maxi 20 Litres Manual",
            price: 59300,
            originalPrice: 282920,
            itemsLeft: 20
        },
        {
            imageLink: "https://ng.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/61/4398814/1.jpg?5177",
            title: "Hikres 32\" inch frameless",
            price: 116000,
            originalPrice: 120000,
            itemsLeft: 70
        },
        {
            imageLink: "https://ng.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/60/996666/1.jpg?0597",
            title: "Nexus 4 Burner (4 + 0)",
            price: 149000,
            originalPrice: 190020,
            itemsLeft: 50
        },
        {
            imageLink: "https://ng.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/64/1987814/1.jpg?7826",
            title: "Xiaomi",
            price: 200390,
            originalPrice: 210000,
            itemsLeft: 48
        },
    ]
    return (
        <>
            <div className="container d-flex justify-content-center align-items-center gap-4" style={{height: "100vh"}}>
                {cardData.map((card,index)=>(
                                        <Card key={"item"+index}
                        imageLink={card.imageLink}
                        title={card.title}
                        price={card.price}
                        originalPrice={card.originalPrice}
                        itemsLeft={card.itemsLeft}
                    />
                ))}
                {/* <Card 
                    imageLink="https://ng.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/85/9023401/1.jpg?5255"
                    title="NIVEA DoShakara Pack"
                    price={10200}
                    originalPrice={15000}
                    itemsLeft={48}
                /> */}
                

            </div>
        </>
    )
}

export default CardPage;
    
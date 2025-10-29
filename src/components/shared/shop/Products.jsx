import React, { useEffect, useState } from 'react';

const Products = () => {
    const [ourProducts, setOurProducts] = useState([])
    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then((res) => res.json())
            .then((data) => {
                setOurProducts(data);

            })
    }, [])


    return (
        <div className='container mx-auto my-10'>
            <h1 className='text-3xl font-bold mb-10 text-center'> Our All Products</h1>
            <div className='grid grid-cols-4 gap-4 '>

                {
                    ourProducts.map((Product) => (

                        <div key={Product.id} className="card bg-base-100 shadow-sm">
                            <figure>
                                <img className='h-[200px]'
                                    src={Product.image}
                                    alt="Shoes" />
                            </figure>
                            <div className="card-body">
                                <h2 className="card-title">{Product.title}</h2>
                                <p>{Product.description.slice(0, 100)}...</p>
                                <div className="card-actions justify-end">
                                    <button className="btn btn-primary">Buy Now</button>
                                </div>
                            </div>
                        </div>
                    ))
                }



            </div>
        </div>
    );
};

export default Products;
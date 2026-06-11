import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../Context/ShopContext'
import Title from './Title';
import Productitem from './Productitem';

const LatestCollecion =()=> {

    const {products} = useContext(ShopContext);
    
    const [latestProducts, setLatestProducts] = useState([]);

    useEffect(()=>{
        setLatestProducts(products.slice(0,10));
    },[])
    
  return (
    <div className='my-10'>
    <div className='text-center py-8 text-3xl'>

      <Title text1={'LATEST'} text2={'COLLECTION'}/>

      <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
      Looking for the latest trends and must-have products? Our store just dropped its newest selection, 
      and it’s packed with exciting finds for every shopper. From chic fashion pieces to cutting-edge electronics, there’s 
      something for everyone. The collection features stylish apparel that keeps up with current trends and adds a fresh touch to your wardrobe.
      </p>

      </div>

      {/*rendering product */}

      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
        {
           latestProducts.map((item,index)=>(
            <Productitem key={index} id={item._id} image={item.image} name={item.name} price={item.price} />
           ))
        }
      </div>

    </div>
  )
}

export default LatestCollecion

import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../Context/ShopContext';
import { assets } from '../assets/frontend_assets/assets';
import Title from '../Component/Title';
import Productitem from '../Component/Productitem';

const Collection = () => {
  const { products ,search, showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false); 
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subcategory, setSubCategory] = useState([]);
  const [SortType, setSortType] = useState(['relavent'])

  // Toggle category selection
  const toogleCategory = (e) => {
    const value = e.target.value;
    if(category.includes(value)){
        setCategory(prev => prev.filter(item => item !== value));
    } else {
        setCategory(prev => [...prev, value]);
    }
  }

  // Toggle subcategory selection
  const toogleSubCategory = (e) => {
    const value = e.target.value;
    if(subcategory.includes(value)){
        setSubCategory(prev => prev.filter(item => item !== value));
    } else {
        setSubCategory(prev => [...prev, value]);
    }
  }

  // Apply filters
  const applyFilter = () => {
    let productCopy = products.slice();

    if(showSearch && search){
        productCopy = productCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))

    }

    if(category.length > 0) {
      productCopy = productCopy.filter(item => category.includes(item.category));
    }

    if(subcategory.length > 0) {
      productCopy = productCopy.filter(item => subcategory.includes(item.subCategory)); // correct key
    }

    setFilterProducts(productCopy);
  } 

  //sorting

  const sortProduct = () => {
    let fpCopy = filterProducts.slice();   // make a copy

    switch (SortType) {
        case 'low-high':
            setFilterProducts(fpCopy.sort((a, b) => a.price - b.price));
            break;

        case 'high-low':
            setFilterProducts(fpCopy.sort((a, b) => b.price - a.price));
            break;

        default:
            applyFilter();
            break;
    }
}

  // Set initial products
  useEffect(() => {
    setFilterProducts(products);
  }, [products]);

  // Apply filter whenever category or subcategory changes
  useEffect(() => {
    applyFilter();
  }, [category, subcategory,search,showSearch]);

  useEffect(()=>{
    sortProduct();
  },[SortType])

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
      {/* Filters Panel */}
      <div className='min-w-60'>
        <p 
          onClick={() => setShowFilter(!showFilter)}
          className='my-2 text-xl flex items-center cursor-pointer gap-2'
        >
          FILTERS
          <img 
            src={assets.dropdown_icon} 
            className={`h-4 sm:hidden ${showFilter ? 'rotate-90' : ''}`} 
            alt="" 
          />
        </p>

        {/* Category panel */}
        <div className={`border border-gray-500 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium'>CATEGORIES</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-800'>
            <p className='flex gap-2'>
              <input type="checkbox" value={'Men'} onChange={toogleCategory} />MEN
            </p>
            <p className='flex gap-2'>
              <input type="checkbox" value={'Women'} onChange={toogleCategory} />WOMEN
            </p>
            <p className='flex gap-2'>
              <input type="checkbox" value={'Kids'} onChange={toogleCategory} />KIDS
            </p>
          </div>
        </div>

        {/* Subcategory panel */}
        <div className={`border border-gray-500 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium'>TYPE</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-800'>
            <p className='flex gap-2'>
              <input type="checkbox" value={'Topwear'} onChange={toogleSubCategory} />TOPWEAR
            </p>
            <p className='flex gap-2'>
              <input type="checkbox" value={'Bottomwear'} onChange={toogleSubCategory} />BOTTOMWEAR
            </p>
            <p className='flex gap-2'>
              <input type="checkbox" value={'Winterwear'} onChange={toogleSubCategory} />WINTERWEAR
            </p>
          </div>
        </div>
      </div>

      {/* Main products area */}
      <div className='flex-1'>
        <div className='flex justify-between text-base sm:text-2xl mb-4'>
          <Title text1={'ALL'} text2={'COLLECTIONS'} />
          <select onChange={(e)=>setSortType(e.target.value)} className='border-2 border-gray-400 text-sm px-2'>
            <option value="relavent">Sort By : Relavent</option>
            <option value="low-high">Sort By : Low TO High</option>
            <option value="high-low">Sort By : High To Low</option>
          </select>
        </div>

        {/* Products Grid */}
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 gap-y-6'>
          {
            filterProducts.map((item, index) => (
              <Productitem 
                key={index} 
                id={item._id} 
                name={item.name} 
                image={item.image} 
                price={item.price} 
              />
            ))
          }
        </div>
      </div>
    </div>
  );
};

export default Collection;

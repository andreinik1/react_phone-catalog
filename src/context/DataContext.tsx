import React, { createContext, useContext, useEffect, useState } from 'react';
import { fetchData } from '../api';
import { Accessories, Phones, Product, Tablets } from '../types/Product';

type CountObject = {
  name: string;
  price: number;
  count: number;
};

type DataContextType = {
  products: Product[];
  phones: Phones[];
  tablets: Tablets[];
  accessories: Accessories[];
  isLoading: boolean;
  error: string | null;
  productsInFavs: Product[];
  productsInCart: Product[];
  setProductsInFavs: (productsInCart: Product[]) => void;
  setProductsInCart: (productsInCart: Product[]) => void;
  countMassive: CountObject[];
  setCountMassive: (countMassive: CountObject[]) => void;
};

const DataContext = createContext<DataContextType>({
  products: [],
  phones: [],
  tablets: [],
  accessories: [],
  isLoading: false,
  error: null,
  productsInFavs: [],
  productsInCart: [],
  setProductsInFavs: () => {},
  setProductsInCart: () => {},
  countMassive: [],
  setCountMassive: () => {},
});

// eslint-disable-next-line
export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [phones, setPhones] = useState<Phones[]>([]);
  const [tablets, setTablets] = useState<Tablets[]>([]);
  const [accessories, setAccessories] = useState<Accessories[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [productsInCart, setProductsInCart] = useState<Product[]>([]);
  const [productsInFavs, setProductsInFavs] = useState<Product[]>([]);
  const [countMassive, setCountMassive] = useState<CountObject[]>([]);

  useEffect(() => {
    //eslint-disable-next-line
    fetchData(setProducts, setPhones, setTablets, setAccessories, setError, setIsLoading);
  }, []);

  useEffect(() => {
    const storedFavs = localStorage.getItem('favs');

    if (storedFavs) {
      setProductsInFavs(JSON.parse(storedFavs));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('favs', JSON.stringify(productsInFavs));
  }, [productsInFavs]);

  useEffect(() => {
    const storedCarts = localStorage.getItem('carts');

    if (storedCarts) {
      setProductsInCart(JSON.parse(storedCarts));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('carts', JSON.stringify(productsInCart));
  }, [productsInCart]);

  useEffect(() => {
    const storedCount = localStorage.getItem('carts_count');

    if (storedCount) {
      setCountMassive(JSON.parse(storedCount));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('carts_count', JSON.stringify(countMassive));
  }, [countMassive]);

  return (
    // eslint-disable-next-line
    <DataContext.Provider
      value={{
        products,
        phones,
        tablets,
        accessories,
        isLoading,
        error,
        productsInFavs,
        setProductsInFavs,
        productsInCart,
        setProductsInCart,
        countMassive,
        setCountMassive,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);

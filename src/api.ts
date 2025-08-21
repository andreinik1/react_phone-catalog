import { Accessories, Phones, Product, Tablets } from './types/Product';

export const fetchData = async (
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>,
  setPhones: React.Dispatch<React.SetStateAction<Phones[]>>,
  setTablets: React.Dispatch<React.SetStateAction<Tablets[]>>,
  setAccessories: React.Dispatch<React.SetStateAction<Accessories[]>>,
  setError: React.Dispatch<React.SetStateAction<string | null>>,
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>,
) => {
  try {
    //eslint-disable-next-line
    const [productsRes, phonesRes, tabletsRes, accessoriesRes] = await Promise.all([
      fetch('./api/products.json'),
      fetch('./api/phones.json'),
      fetch('./api/tablets.json'),
      fetch('./api/accessories.json'),
    ]);

    if (!phonesRes.ok || !tabletsRes.ok || !accessoriesRes.ok) {
      throw new Error('Ошибка загрузки данных');
    }
    //eslint-disable-next-line
    const [productsData, phonesData, tabletsData, accessoriesData] = await Promise.all([
      productsRes.json(),
      phonesRes.json(),
      tabletsRes.json(),
      accessoriesRes.json(),
    ]);

    setProducts(productsData);
    setPhones(phonesData);
    setTablets(tabletsData);
    setAccessories(accessoriesData);
    //eslint-disable-next-line
  } catch (err: any) {
    setError(err.message || 'Неизвестная ошибка');
  } finally {
    setIsLoading(false);
  }
};

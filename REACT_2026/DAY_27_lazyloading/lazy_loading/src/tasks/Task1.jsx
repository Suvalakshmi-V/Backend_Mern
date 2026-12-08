
import { useState, useEffect, useMemo } from "react";

const Task1 = () => {

    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchProducts = async () => {

            try {

                const response = await fetch(
                    "https://dummyjson.com/products?limit=100"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }

                const data = await response.json();

                setProducts(data.products);

            } catch (error) {

                console.log(error);

            } finally {

                setLoading(false);

            }

        };

        fetchProducts();

    }, []);

    const categories = [
        ...new Set(products.map((product) => product.category))
    ];

    const filteredProducts = useMemo(() => {

        return products.filter((product) => {

            const matchSearch = product.title
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchCategory =
                category === "" || product.category === category;

            return matchSearch && matchCategory;

        });

    }, [products, search, category]);

    return (

        <div>

            <h1 className="text-2xl font-bold mb-5">
                Product Search and Filter
            </h1>

            <div className="flex gap-4 mb-6 flex-wrap">

                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border p-2 rounded w-64"
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="border p-2 rounded"
                >

                    <option value="">All Categories</option>

                    {categories.map((item) => (

                        <option key={item} value={item}>
                            {item}
                        </option>

                    ))}

                </select>

            </div>
            
            {loading ? (<p>Loading products...</p> ) : filteredProducts.length === 0 ? (<p>No products found</p>) :

             ( <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">

                    {filteredProducts.map((product) => (

                        <div key={product.id} className="border rounded-lg p-4">
                                             
                            <img src={product.thumbnail}alt={product.title} className="w-full h-40 object-contain"/>

                            <h2 className="font-semibold mt-3"> {product.title}</h2>
                            
                            <p className="text-gray-600"> {product.category} </p>
                           
                            <p className="font-bold mt-2"> ${product.price}  </p>
                          
                        </div>

                    ))}

                </div>

            )}

        </div>

    );

};

export default Task1;

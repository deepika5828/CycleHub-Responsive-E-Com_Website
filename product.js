const products = [
  { id: 1,  name: "Hero Sprint 26T",   category: "Cycles",      price: 8499,  stock: 12 },
  { id: 2,  name: "Btwin Rockrider",   category: "Cycles",      price: 18999, stock: 3 },
  { id: 3,  name: "Firefox Road",      category: "Cycles",      price: 24500, stock: 7 },
  { id: 4,  name: "EMotorad E-bike",   category: "Cycles",      price: 34999, stock: 2 },
  { id: 5,  name: "Kids Champ 16",     category: "Kids",        price: 5299,  stock: 9 },
  { id: 6,  name: "Cycling Helmet",    category: "Accessories", price: 1199,  stock: 20 },
  { id: 7,  name: "Cable Lock",        category: "Accessories", price: 449,   stock: 4 },
  { id: 8,  name: "LED Light Set",     category: "Accessories", price: 699,   stock: 15 },
  { id: 9,  name: "Water Bottle",      category: "Accessories", price: 299,   stock: 1 },
  { id: 10, name: "Kids Balance Bike", category: "Kids",        price: 3999,  stock: 6 }
];

// 1.get total stock value
const getTotalStockValue = () =>
products.reduce((total, product) => total + product.price * product.stock, 0);

console.log("1. Total stock value:", getTotalStockValue());

// 2. get products by category

const getByCategory = (category) => {
    return products.filter((product) => {
        return product.category === category;
    });
};

console.log("Cycles:", getByCategory("Cycles"));
console.log("Kids:", getByCategory("Kids"));


// 3. sort by price

const sortByPrice = (order) => {

    return [...products].sort((a, b) => {

        if (order === "low") {
            return a.price - b.price;
        }
        else {
            return b.price - a.price;
        }

    });

};

console.log("Low to High:", sortByPrice("low"));
console.log("High to Low:", sortByPrice("high"));


// 4. get low stock products

const getLowStock = () => {

    return products.filter((product) => {
        return product.stock < 5;
    });

};

console.log("Low Stock Products:", getLowStock());

//5. applyDiscount(category, percent)


const applyDiscount = (category, percent) => {

    return products.map((product) => {

        if (product.category === category) {

            return {
                ...product,
                price: product.price - (product.price * percent / 100)
            };

        }

        return product;

    });

};

console.log("Cycles with 10% Discount:", applyDiscount("Cycles", 10));
 

//6. printProducts(list)


const printProducts = (list) => {

    list.forEach(({ name, price }) => {

        console.log(`${name} - Rs. ${price}`);

    });

};

printProducts(products);



const createCart = () => {

    let cart = [];

    // Add product
    const addToCart = (id, qty) => {
        const product = products.find(p => p.id === id);

        if (product) {
            cart.push({ ...product, qty: qty });
            console.log("Product added");
        }
    };

    // Remove product
    const removeFromCart = (id) => {
        cart = cart.filter(p => p.id !== id);
    };

    // Calculate total
    const getTotal = () => {
        return cart.reduce((total, p) => total + p.price * p.qty, 0);
    };

    return { addToCart, removeFromCart, getTotal };

};


// Testing
const myCart = createCart();

myCart.addToCart(1, 2);
myCart.addToCart(6, 1);

console.log("Cart Total:", myCart.getTotal());

myCart.removeFromCart(1);

console.log("Final Total:", myCart.getTotal());


    



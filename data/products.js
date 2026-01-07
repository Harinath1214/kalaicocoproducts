export const products = [
  {
    id: 1,
    name: "Coco peth",
    image: "/images/Coco peth.jpg",
    price: 37,
    stock: 1000,
    unit: "per kg",
    category: "Coco peth",
    description: " Coco peat is a natural fiber extracted from coconut husks"
  },
  {
    id: 2,
    name: "Coco coir",
    image: "/images/Coco coir.jpg",
    price: 29,
    stock: 3000,
    unit: "per kg",
    category: "Coco coir",
    description: "Our high-quality coco coir is a durable natural fiber extracted from coconut husks"
  },
  {
    id: 3,
    name: "Coconut",
    image: "/images/Coconut.jpg",
    price: 30,
    stock: 4000,
    unit: "per kg",
    category: "Coconut",
    description: "We offer high-quality coconuts weighing 500g to 600g,"
  },
];

export const getProductById = (id) => {
  return products.find(product => product.id === parseInt(id));
};

export const getProductsByCategory = (category) => {
  return products.filter(product => product.category === category);
};


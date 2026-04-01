const router = require("express").Router();
const Product = require("../models/Product");

// Seed products if empty
router.get("/seed", async (req, res) => {
  const count = await Product.countDocuments();
  if (count > 0) return res.json({ message: "Already seeded" });

  await Product.insertMany([
    { name: "Smartphone", price: 15000, category: "Electronics", image: "https://www.honor.com/content/dam/honor/uk/blog/2024/5-things-a-smartphone-can-do/imgs-01.jpg", rating: 5 },
    { name: "Laptop", price: 50000, category: "Electronics", image: "https://m.media-amazon.com/images/I/61zWFTCfWeL._AC_UF1000,1000_QL80_.jpg", rating: 4 },
    { name: "Shoes", price: 3000, category: "Fashion", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPBg9BlVPaxEYlDZtgxA6rKK1DxEm_R87C5Q&s", rating: 4 },
    { name: "T-Shirt", price: 800, category: "Fashion", image: "https://gogirgit.com/cdn/shop/products/awsome-attitude-new-generation-cool-black-round-neck-half-sleeve-gogirgit-com-men-s-raphic-t-shirt_1800x.jpg?v=1664879151", rating: 3 },
    { name: "Watch", price: 4000, category: "Accessories", image: "https://www.sonatawatches.in/dw/image/v2/BKDD_PRD/on/demandware.static/-/Sites-titan-master-catalog/default/dwa50f8711/images/Sonata/Catalog/77149SM02_1.jpg?sw=600&sh=600", rating: 5 },
    { name: "Headphones", price: 2000, category: "Electronics", image: "https://www.leafstudios.in/cdn/shop/files/1_1099cd20-7237-4bdf-a180-b7126de5ef3d_800x.png?v=1722230645", rating: 4 },
  ]);
  res.json({ message: "Products seeded!" });
});

router.get("/", async (req, res) => {
  try {
    const { search, category } = req.query;
    let query = {};
    if (search) query.name = { $regex: search, $options: "i" };
    if (category) query.category = category;
    const products = await Product.find(query);
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;

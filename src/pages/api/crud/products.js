
let products = [
  { id: 1, title: "Laptop Pro", price: 1200, brand: "Dell" },
  { id: 2, title: "Wireless Mouse", price: 25, brand: "Logitech" },
  { id: 3, title: "Smart Watch", price: 250, brand: "Samsung" },
  { id: 4, title: "Gaming Keyboard", price: 80, brand: "Razer" },
];

export default function handler(req, res) {
  const { method } = req;
  const { id } = req.query;

  switch (method) {
    case "GET":
      if (id) {
        const product = products.find((p) => p.id === parseInt(id));
        return product ? res.status(200).json(product) : res.status(404).json({ message: "Not Found" });
      }
      return res.status(200).json(products);

    case "POST": 
      const newProduct = { id: Date.now(), ...req.body };
      products.push(newProduct);
      return res.status(201).json(newProduct);

    case "PUT": 
      const updateId = parseInt(req.body.id);
      products = products.map((p) => (p.id === updateId ? { ...p, ...req.body } : p));
      return res.status(200).json({ message: "Updated successfully" });

    case "DELETE": 
      const deleteId = parseInt(req.body.id);
      products = products.filter((p) => p.id !== deleteId);
      return res.status(200).json({ message: "Deleted successfully" });

    default:
      res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
      return res.status(405).end(`Method ${method} Not Allowed`);
  }
}
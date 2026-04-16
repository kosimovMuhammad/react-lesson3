import React, { useState } from 'react';
import { FaPlus, FaTimes } from 'react-icons/fa';
import ProjectItems1 from './projectitem';
import img1 from '../assets/ccb4cfa09b1eddecfc35aad30a53c084b51325cd.png';
import img2 from '../assets/Frame 295.png';
import img3 from '../assets/Frame 296.png';
import img4 from '../assets/69efe1510c692763ae2e411fe1c9608723d4b0b1.png';
import img5 from '../assets/440f4f831ed9ca0d112a86f5316f755a88ec0ef3.png';
import img6 from '../assets/9e7e66bdd1575db81464f4c9c52602aaf6fb761b.png';
import img7 from '../assets/aa28d52e51d5d8b52d95ddd1aa36c2c452718ed9.png';
import img8 from '../assets/9eaea3d90402437eed0e23da7df18f2cbb0c9760.png';
import img9 from '../assets/850d2c7a92fbd581ffced83fbdba20c534bc7993.png';
import img10 from '../assets/b2776c044f455653713a590883ef545452ff7ba9.png';
import img11 from '../assets/f4a11ed8331e6cc4db167b927c10a90af74f93ca.png';
import img12 from '../assets/e78f1ed2495b403c3ef27d9a207b97ea2fa7eb09.png';


const ProductList1 = () => {
  const [products, setProducts] = useState([
    { id: 1, title: "High-Back Bench", price: "9,99", image: img1 },
    { id: 2, title: "Albany Table", price: "79,99", image: img2 },
    { id: 3, title: "Accent Chair", price: "25,99", image: img3 },
    { id: 4, title: "High-Back Bench", price: "9,99", image: img4 },
    { id: 5, title: "Albany Table", price: "79,99", image: img5 },
    { id: 6, title: "Accent Chair", price: "25,99", image: img6 },
    { id: 7, title: "High-Back Bench", price: "9,99", image: img7 },
    { id: 8, title: "Albany Table", price: "79,99", image: img8 },
    { id: 9, title: "Accent Chair", price: "25,99", image: img9 },
    { id: 10, title: "High-Back Bench", price: "9,99", image: img10 },
    { id: 11, title: "Albany Table", price: "79,99", image: img11 },
    { id: 12, title: "Accent Chair", price: "25,99", image: img12 },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    price: ''
  });

  const openAddModal = () => {
    setIsEditing(false);
    setFormData({ title: '', price: '', image: '' });
    setShowModal(true);
  };

  const openEditModal = (item) => {
    setIsEditing(true);
    setCurrentId(item.id);
    setFormData({
      image: item.image,
      title: item.title,
      price: item.price
    });
    setShowModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (isEditing) {
      setProducts(products.map(p =>
        p.id === currentId ? { ...p,image: formData.image,title: formData.title, price: formData.price } : p
      ));
    } else {
      const newProd = {
        id: Date.now(),
        title: formData.title,
        price: formData.price,
        image: formData.image
      };
      setProducts([...products, newProd]);
    }

    setShowModal(false);
  };

  const deleteProduct = (id) => setProducts(products.filter(p => p.id !== id));

  return (
    <section className="max-w-8xl mx-auto px-4 py-20 bg-[#f3e9e5] min-h-screen">
      <div className="flex max-w-7xl mx-auto justify-between items-center mb-16">
        <h1 className="text-2xl font-light text-gray-400">Frame 339</h1>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 bg-white text-gray-800 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-sm hover:bg-gray-50 transition"
        >
          <FaPlus size={10} /> Add Item
        </button>
      </div>

      <div className="grid max-w-6xl mx-auto gap-2 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
        {products.map((item) => (
          <ProjectItems1
            key={item.id}
            item={item}
            onDelete={deleteProduct}
            onEdit={openEditModal} 
            onAddToCart={(p) => alert(`Added ${p.title} to cart!`)}
          />
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white p-8 rounded-2xl w-full max-w-md shadow-xl relative">
            <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 text-gray-400">
              <FaTimes />
            </button>

            <h2 className="text-xl font-bold mb-6">
              {isEditing ? 'Edit Product' : 'Add New Product'}
            </h2>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Img</label>
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full border-b border-gray-200 py-2 outline-none focus:border-black transition"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Name</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full border-b border-gray-200 py-2 outline-none focus:border-black transition"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Price ($)</label>
                <input
                  type="text"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full border-b border-gray-200 py-2 outline-none focus:border-black transition"
                  required
                />
              </div>

              <button type="submit" className="w-full bg-black text-white py-3 rounded-full text-xs font-bold uppercase tracking-widest mt-4">
                {isEditing ? 'Update' : 'Save'}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProductList1;
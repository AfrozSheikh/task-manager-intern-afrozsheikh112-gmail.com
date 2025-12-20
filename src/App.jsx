import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ItemList from './components/ItemList';
import ItemForm from './components/ItemForm';
import { initialItems } from './data';

function App() {
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    // Load initial data
    setItems(initialItems);
  }, []);

  const handleAddItem = () => {
    setEditingItem(null);
    setShowForm(true);
  };

  const handleEditItem = (item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleDeleteItem = (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const handleFormSubmit = (formData) => {
    if (editingItem) {
      // Update existing item
      setItems(items.map(item =>
        item.id === editingItem.id
          ? { ...item, ...formData }
          : item
      ));
    } else {
      // Add new item
      const newItem = {
        id: Date.now(), // Simple ID generation
        ...formData,
        createdDate: new Date().toISOString()
      };
      setItems([...items, newItem]);
    }
    setShowForm(false);
    setEditingItem(null);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingItem(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto p-4 md:p-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Manage Your Items
            </h2>
            <p className="text-gray-600">Total items: {items.length}</p>
          </div>
          
          <button
            onClick={handleAddItem}
            className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-md hover:from-blue-600 hover:to-purple-600 flex items-center space-x-2"
          >
            <span>+</span>
            <span>Add New Item</span>
          </button>
        </div>

        <ItemList
          items={items}
          onEdit={handleEditItem}
          onDelete={handleDeleteItem}
        />

        {/* Stats Footer */}
        <div className="mt-12 p-6 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
            
            </div>
            <div>
            <div className="text-3xl font-bold mb-2">{items.length}</div>
            <div className="text-gray-300">Total Items</div>
            </div>
          
          </div>
          <div className="text-center mt-6 pt-6 border-t border-gray-700">
            <p className="text-gray-400">
             Developed with 💕 By Afroz Sheikh
            </p>
          </div>
        </div>
      </main>

      {showForm && (
        <ItemForm
          item={editingItem}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
        />
      )}
    </div>
  );
}

export default App;
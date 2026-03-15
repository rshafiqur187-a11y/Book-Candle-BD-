import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, Image as ImageIcon, X, Upload } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useStore, Book } from '../../context/StoreContext';

export function AdminBooks() {
  const { books, addBook, updateBook, deleteBook } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    description: '',
    price: '',
    previousPrice: '',
    discountPercentage: '',
    category: 'Fiction',
    stock: '',
    coverImage: ''
  });

  const filteredBooks = books.filter(book => 
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (book?: Book) => {
    if (book) {
      setEditingBook(book);
      setFormData({
        title: book.title,
        author: book.author,
        description: book.description,
        price: book.price.toString(),
        previousPrice: book.previousPrice?.toString() || '',
        discountPercentage: book.discountPercentage?.toString() || '',
        category: book.category,
        stock: book.stock.toString(),
        coverImage: book.coverImage
      });
    } else {
      setEditingBook(null);
      setFormData({
        title: '',
        author: '',
        description: '',
        price: '',
        previousPrice: '',
        discountPercentage: '',
        category: 'Fiction',
        stock: '',
        coverImage: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingBook(null);
  };

  const calculateDiscount = (price: string, prevPrice: string) => {
    const p = parseFloat(price);
    const pp = parseFloat(prevPrice);
    if (p && pp && pp > p) {
      return Math.round(((pp - p) / pp) * 100).toString();
    }
    return '';
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPrice = e.target.value;
    setFormData(prev => ({
      ...prev,
      price: newPrice,
      discountPercentage: calculateDiscount(newPrice, prev.previousPrice)
    }));
  };

  const handlePrevPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPrevPrice = e.target.value;
    setFormData(prev => ({
      ...prev,
      previousPrice: newPrevPrice,
      discountPercentage: calculateDiscount(prev.price, newPrevPrice)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const bookData = {
      title: formData.title,
      author: formData.author,
      description: formData.description,
      price: parseFloat(formData.price),
      previousPrice: formData.previousPrice ? parseFloat(formData.previousPrice) : undefined,
      discountPercentage: formData.discountPercentage ? parseFloat(formData.discountPercentage) : undefined,
      category: formData.category,
      stock: parseInt(formData.stock),
      coverImage: formData.coverImage || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800'
    };

    if (editingBook) {
      updateBook(editingBook.id, bookData);
    } else {
      addBook(bookData);
    }
    handleCloseModal();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Book Management</h1>
          <p className="text-gray-500 dark:text-gray-400">Manage your inventory, add new books, and update pricing.</p>
        </div>
        <Button onClick={() => handleOpenModal()} className="shrink-0 gap-2">
          <Plus className="h-4 w-4" /> Add New Book
        </Button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-border shadow-sm overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Search books by title, author, or ISBN..." 
              className="pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-500 uppercase bg-gray-50 dark:bg-gray-900/50 border-b border-border">
              <tr>
                <th className="px-6 py-4 font-medium">Book Details</th>
                <th className="px-6 py-4 font-medium">Category</th>
                <th className="px-6 py-4 font-medium">Price</th>
                <th className="px-6 py-4 font-medium">Stock</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBooks.map((book) => (
                <tr key={book.id} className="border-b border-border hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-8 bg-gray-200 dark:bg-gray-700 rounded flex items-center justify-center shrink-0 overflow-hidden">
                        {book.coverImage ? (
                          <img src={book.coverImage} alt={book.title} className="h-full w-full object-cover" />
                        ) : (
                          <ImageIcon className="h-4 w-4 text-gray-400" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{book.title}</p>
                        <p className="text-gray-500 text-xs">{book.author}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                      {book.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium">
                    ৳{book.price}
                    {book.previousPrice && (
                      <span className="text-xs text-gray-400 line-through ml-2">৳{book.previousPrice}</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`font-medium ${book.stock < 20 ? 'text-red-500' : 'text-green-600 dark:text-green-400'}`}>
                      {book.stock} in stock
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleOpenModal(book)}
                        className="p-2 text-gray-500 hover:text-brand-orange hover:bg-brand-orange/10 rounded-lg transition-colors"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => deleteBook(book.id)}
                        className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredBooks.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                    No books found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Book Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-border p-4 flex items-center justify-between z-10">
              <h2 className="text-xl font-bold">{editingBook ? 'Edit Book' : 'Add New Book'}</h2>
              <button onClick={handleCloseModal} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="flex flex-col sm:flex-row gap-6">
                {/* Image Upload Area */}
                <div className="w-full sm:w-1/3 space-y-2">
                  <label className="text-sm font-medium">Book Photo</label>
                  <div className="aspect-[2/3] w-full rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 flex flex-col items-center justify-center text-gray-500 relative overflow-hidden group">
                    {formData.coverImage ? (
                      <>
                        <img src={formData.coverImage} alt="Cover preview" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <span className="text-white text-sm font-medium">Change Image</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <Upload className="h-8 w-8 mb-2 text-gray-400" />
                        <span className="text-xs font-medium text-center px-4">Click to upload<br/>or drag and drop</span>
                      </>
                    )}
                    <input 
                      type="url" 
                      placeholder="Image URL (for demo)"
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      title="Enter image URL"
                      onChange={(e) => {
                        const url = prompt("Enter image URL:", formData.coverImage);
                        if (url) setFormData({...formData, coverImage: url});
                      }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 text-center">Click to enter image URL</p>
                </div>

                {/* Form Fields */}
                <div className="w-full sm:w-2/3 space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Book Name</label>
                    <Input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="Enter book title" />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Author</label>
                    <Input required value={formData.author} onChange={e => setFormData({...formData, author: e.target.value})} placeholder="Author name" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Category</label>
                      <select 
                        required
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        value={formData.category}
                        onChange={e => setFormData({...formData, category: e.target.value})}
                      >
                        <option value="Fiction">Fiction</option>
                        <option value="Non-Fiction">Non-Fiction</option>
                        <option value="Thriller">Thriller</option>
                        <option value="Self-Help">Self-Help</option>
                        <option value="Academic">Academic</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Stock Quantity</label>
                      <Input required type="number" min="0" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} placeholder="0" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Book Description</label>
                <textarea 
                  required
                  rows={4}
                  className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 resize-none"
                  placeholder="Enter a detailed description of the book..."
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-border">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Current Price (৳)</label>
                  <Input required type="number" min="0" value={formData.price} onChange={handlePriceChange} placeholder="0.00" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Previous Price (৳)</label>
                  <Input type="number" min="0" value={formData.previousPrice} onChange={handlePrevPriceChange} placeholder="0.00" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Discount (%)</label>
                  <Input 
                    type="number" 
                    min="0" 
                    max="100" 
                    value={formData.discountPercentage} 
                    onChange={e => setFormData({...formData, discountPercentage: e.target.value})} 
                    placeholder="0" 
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <Button type="button" variant="outline" onClick={handleCloseModal}>Cancel</Button>
                <Button type="submit">{editingBook ? 'Save Changes' : 'Add Book'}</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}


import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

const ManageProducts = () => {
    const [products, setProducts] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    const { token } = useAuth();

    const [showForm, setShowForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);

    const [formData, setFormData] = useState({
        name: '',
        price: '',
        category: '',
        stock: ''
    });

    const [formError, setFormError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    // Retrieve products from the API
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch(
                    'http://localhost:3000/api/products'
                );

                if (!response.ok) {
                    throw new Error('Unable to retrieve products');
                }

                const data = await response.json();
                setProducts(data);

            } catch (error) {
                console.error('Error fetching products:', error);
                setError('Unable to load products. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // Load an existing product into the form
    const handleEdit = (product) => {
        setEditingProduct(product);

        setFormData({
            name: product.name,
            price: product.price,
            category: product.category,
            stock: product.stock
        });

        setShowForm(true);
        setFormError('');
        setSuccessMessage('');
    };


    // delete
    const handleDelete = async (productId) => {
        // ask for confirmation before deleting
        const confirmed = window.confirm(
            'Are you sure you want to delete this product?'
        );
        if (!confirmed) {
            return;
        }
        setFormError('');
        setSuccessMessage('');

        try {
            const response = await fetch(
                `http://localhost:3000/api/products/${productId}`,
                {
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error || 'Unable to delete product'
                );
            }
            // remove from displayed list
            setProducts((prevProducts) =>
                prevProducts.filter(
                    (product) => product.id !== productId
                )
            );
            setSuccessMessage('Product deleted successfully!');
        } catch (error) {
            console.error('Error deleting product:', error);
            setFormError(error.message);
        }
    };

    // Add a new product or update an existing product
    const handleSubmit = async (e) => {
        e.preventDefault();

        setFormError('');
        setSuccessMessage('');

        const isEditing = editingProduct !== null;

        try {
            const response = await fetch(
                isEditing
                    ? `http://localhost:3000/api/products/${editingProduct.id}`
                    : 'http://localhost:3000/api/products',
                {
                    method: isEditing ? 'PUT' : 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        name: formData.name,
                        price: Number(formData.price),
                        category: formData.category,
                        stock: Number(formData.stock)
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error || 'Unable to save product'
                );
            }

            if (isEditing) {
                // Update the existing product in the list
                setProducts((prevProducts) =>
                    prevProducts.map((product) =>
                        product.id === editingProduct.id
                            ? { ...product, ...data.product }
                            : product
                    )
                );

                setSuccessMessage('Product updated successfully!');

            } else {
                // Add the new product to the list
                setProducts((prevProducts) => [
                    ...prevProducts,
                    {
                        id: data.id,
                        ...data.product
                    }
                ]);

                setSuccessMessage('Product added successfully!');
            }

            // Reset the form
            setFormData({
                name: '',
                price: '',
                category: '',
                stock: ''
            });

            setEditingProduct(null);
            setShowForm(false);

        } catch (error) {
            console.error('Error saving product:', error);
            setFormError(error.message);
        }
    };

    // Cancel form and reset its values
    const handleCancel = () => {
        setShowForm(false);
        setEditingProduct(null);
        setFormError('');

        setFormData({
            name: '',
            price: '',
            category: '',
            stock: ''
        });
    };

    return (
        <main className="manage-products">
            <h1>Manage Products</h1>
            <p>View and manage Timbertop United shop products.</p>

            <button onClick={showForm ? handleCancel : () => setShowForm(true)}>
                {showForm ? 'Cancel' : 'Add Product'}
            </button>

            {/* Form messages */}
            {formError && <p>{formError}</p>}
            {successMessage && <p>{successMessage}</p>}

            {/* Add or edit product form */}
            {showForm && (
                <form
                    className="product-form"
                    onSubmit={handleSubmit}
                >
                    <h2>
                        {editingProduct ? 'Edit Product' : 'Add New Product'}
                    </h2>

                    <label htmlFor="name">Product Name</label>
                    <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                name: e.target.value
                            })
                        }
                        required
                        minLength="2"
                    />

                    <label htmlFor="price">Price</label>
                    <input
                        type="number"
                        id="price"
                        min="0.01"
                        step="0.01"
                        value={formData.price}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                price: e.target.value
                            })
                        }
                        required
                    />

                    <label htmlFor="category">Category</label>
                    <input
                        type="text"
                        id="category"
                        value={formData.category}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                category: e.target.value
                            })
                        }
                        required
                    />

                    <label htmlFor="stock">Stock</label>
                    <input
                        type="number"
                        id="stock"
                        min="0"
                        step="1"
                        value={formData.stock}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                stock: e.target.value
                            })
                        }
                        required
                    />

                    <button type="submit">
                        {editingProduct ? 'Save Changes' : 'Save Product'}
                    </button>
                </form>
            )}

            {/* Product table */}
            {loading && <p>Loading products...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && (
                <table>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {products.map((product) => (
                            <tr key={product.id}>
                                <td>{product.name}</td>
                                <td>
                                    ${Number(product.price).toFixed(2)}
                                </td>
                                <td>{product.stock}</td>
                                <td>
                                    <button
                                        onClick={() => handleEdit(product)}
                                    >
                                        Edit
                                    </button>

                                    <button onClick={() => handleDelete(product.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </main>
    );
};

export default ManageProducts;

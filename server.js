const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const { Server } = require('net');

const app = express();
const PORT = process.env.PORT || 5001;
const JWT_SECRET = 'farmconnect_secret_key_2024';

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/farmconnect';

mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// MongoDB Schemas
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    role: { type: String, enum: ['farmer', 'buyer'], required: true },
    createdAt: { type: Date, default: Date.now }
});

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, enum: ['vegetables', 'fruits', 'grains', 'dairy'], required: true },
    quantity: { type: Number, required: true },
    organic: { type: Boolean, default: false },
    farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    images: [{
        url: String,
        filename: String
    }],
    createdAt: { type: Date, default: Date.now }
});

const orderSchema = new mongoose.Schema({
    items: [{
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        name: String,
        price: Number,
        quantity: Number
    }],
    total: { type: Number, required: true },
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    shippingAddress: { type: String, required: true },
    status: { type: String, enum: ['pending', 'completed', 'cancelled'], default: 'pending' },
    createdAt: { type: Date, default: Date.now }
});

// MongoDB Models
const User = mongoose.model('User', userSchema);
const Product = mongoose.model('Product', productSchema);
const Order = mongoose.model('Order', orderSchema);

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Helper functions
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ success: false, message: 'Access token required' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ success: false, message: 'Invalid token' });
        }
        req.user = user;
        next();
    });
};

// Routes
app.get('/', (req, res) => {
    res.json({ 
        message: 'FarmConnect API Server is running!',
        version: '1.0.0',
        database: 'MongoDB',
        endpoints: {
            auth: ['POST /api/register', 'POST /api/login'],
            products: ['GET /api/products', 'POST /api/products'],
            orders: ['GET /api/orders', 'POST /api/orders']
        }
    });
});

// Auth Routes
app.post('/api/register', async (req, res) => {
    try {
        const { name, email, password, phone, address, role } = req.body;

        // Validation
        if (!name || !email || !password || !phone || !address || !role) {
            return res.status(400).json({ success: false, message: 'All fields are required' });
        }

        if (password.length < 6) {
            return res.status(400).json({ success: false, message: 'Password must be at least 6 characters long' });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, message: 'User already exists with this email' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = new User({
            name,
            email,
            password: hashedPassword,
            phone,
            address,
            role
        });

        await user.save();

        // Generate token
        const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, { expiresIn: '24h' });

        // Return user (without password) and token
        const userWithoutPassword = user.toObject();
        delete userWithoutPassword.password;

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            user: userWithoutPassword,
            token
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ success: false, message: 'Server error during registration' });
    }
});

app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validation
        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Email and password are required' });
        }

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ success: false, message: 'Invalid email or password' });
        }

        // Check password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ success: false, message: 'Invalid email or password' });
        }

        // Generate token
        const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, { expiresIn: '24h' });

        // Return user (without password) and token
        const userWithoutPassword = user.toObject();
        delete userWithoutPassword.password;

        res.json({
            success: true,
            message: 'Login successful',
            user: userWithoutPassword,
            token
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ success: false, message: 'Server error during login' });
    }
});

// Product Routes
app.get('/api/products', async (req, res) => {
    try {
        const products = await Product.find()
            .populate('farmerId', 'name email')
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            products
        });
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ success: false, message: 'Error fetching products' });
    }
});

app.post('/api/products', authenticateToken, async (req, res) => {
    try {
        const { name, description, price, category, quantity, organic, images } = req.body;
        const farmerId = req.user.id;

        // Validation
        if (!name || !description || !price || !category || !quantity) {
            return res.status(400).json({ success: false, message: 'All fields are required' });
        }

        // Create product
        const product = new Product({
            name,
            description,
            price: parseFloat(price),
            category,
            quantity: parseInt(quantity),
            organic: organic || false,
            farmerId,
            images: images || []
        });

        await product.save();

        // Populate farmer details
        await product.populate('farmerId', 'name email');

        res.status(201).json({
            success: true,
            message: 'Product created successfully',
            product
        });
    } catch (error) {
        console.error('Product creation error:', error);
        res.status(500).json({ success: false, message: 'Server error during product creation' });
    }
});

// Order Routes
app.post('/api/orders', authenticateToken, async (req, res) => {
    try {
        const { items, total, shippingAddress } = req.body;
        const customerId = req.user.id;

        // Validation
        if (!items || !items.length || !total) {
            return res.status(400).json({ success: false, message: 'Items and total are required' });
        }

        // Create order
        const order = new Order({
            items,
            total: parseFloat(total),
            customerId,
            shippingAddress: shippingAddress || req.user.address
        });

        await order.save();

        res.status(201).json({
            success: true,
            message: 'Order created successfully',
            order
        });
    } catch (error) {
        console.error('Order creation error:', error);
        res.status(500).json({ success: false, message: 'Server error during order creation' });
    }
});

app.get('/api/orders', authenticateToken, async (req, res) => {
    try {
        const userOrders = await Order.find({ customerId: req.user.id })
            .populate('items.productId')
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            orders: userOrders
        });
    } catch (error) {
        console.error('Error fetching orders:', error);
        res.status(500).json({ success: false, message: 'Error fetching orders' });
    }
});

// Health check endpoint
app.get('/api/health', async (req, res) => {
    try {
        const userCount = await User.countDocuments();
        const productCount = await Product.countDocuments();
        const orderCount = await Order.countDocuments();

        res.json({
            success: true,
            message: 'Server is healthy',
            timestamp: new Date().toISOString(),
            database: 'Connected to MongoDB',
            stats: {
                users: userCount,
                products: productCount,
                orders: orderCount
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Database connection error',
            error: error.message
        });
    }
});

// Function to check if port is available
const checkPort = (port) => {
    return new Promise((resolve, reject) => {
        const server = new Server();
        server.once('error', (err) => {
            if (err.code === 'EADDRINUSE') {
                resolve(false);
            } else {
                reject(err);
            }
        });
        server.once('listening', () => {
            server.close();
            resolve(true);
        });
        server.listen(port);
    });
};

// Function to find available port
const findAvailablePort = async (startPort, maxAttempts = 10) => {
    for (let i = 0; i < maxAttempts; i++) {
        const port = startPort + i;
        const isAvailable = await checkPort(port);
        if (isAvailable) {
            return port;
        }
        console.log(`Port ${port} is busy, trying next port...`);
    }
    throw new Error(`No available ports found between ${startPort} and ${startPort + maxAttempts - 1}`);
};

// Start server with port discovery
const startServer = async () => {
    try {
        const availablePort = await findAvailablePort(PORT, 10);
        
        app.listen(availablePort, () => {
            console.log(`🚀 FarmConnect server running on port ${availablePort}`);
            console.log(`📊 API available at: http://localhost:${availablePort}/api`);
            console.log(`🔍 Health check: http://localhost:${availablePort}/api/health`);
            console.log(`🏠 Home: http://localhost:${availablePort}/`);
            console.log(`🗄️  Database: MongoDB`);
            console.log('\n📋 Available endpoints:');
            console.log('  POST /api/register - User registration');
            console.log('  POST /api/login - User login');
            console.log('  GET  /api/products - Get all products');
            console.log('  POST /api/products - Create product (auth required)');
            console.log('  GET  /api/orders - Get user orders (auth required)');
            console.log('  POST /api/orders - Create order (auth required)');
        });
        
        return availablePort;
    } catch (error) {
        console.error('❌ Failed to start server:', error.message);
        process.exit(1);
    }
};

// Start the server
startServer();
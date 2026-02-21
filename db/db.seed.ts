import { db } from './db';
import { productsTable, salesTable } from './schema';

export async function seed() {
    console.log("🌱 Seeding database...");

    // Insert products
    await db.insert(productsTable).values([
        { name: "Laptop", category: "Electronics", price: 999.99, stock: 50 },
        { name: "Mouse", category: "Electronics", price: 25.99, stock: 200 },
        { name: "Keyboard", category: "Electronics", price: 75.00, stock: 150 },
        { name: "Monitor", category: "Electronics", price: 299.99, stock: 75 },
        { name: "Desk Chair", category: "Furniture", price: 199.99, stock: 40 },
        { name: "Desk", category: "Furniture", price: 399.99, stock: 30 },
        { name: "Notebook", category: "Stationery", price: 5.99, stock: 500 },
        { name: "Pen Set", category: "Stationery", price: 12.99, stock: 300 }
    ]);

    // Insert Sales
    await db.insert(salesTable).values([
        {
            product_id: 1, quantity: 2, total_amount: 1999.98, customer_name: "John Doe", region: "North",
        },
        {
            product_id: 2, quantity: 5, total_amount: 129.95, customer_name: "Amit Sharma", region: "West",
        },
        {
            product_id: 3, quantity: 3, total_amount: 225.00, customer_name: "Priya Singh", region: "East",
        },
        {
            product_id: 4, quantity: 1, total_amount: 299.99, customer_name: "Rahul Verma", region: "South",
        },
        {
            product_id: 5, quantity: 2, total_amount: 399.98, customer_name: "Sneha Gupta", region: "North",
        },
        {
            product_id: 6, quantity: 1, total_amount: 399.99, customer_name: "Vikas Yadav", region: "West",
        },
        {
            product_id: 7, quantity: 10, total_amount: 59.90, customer_name: "Neha Kapoor", region: "East",
        },
        {
            product_id: 8, quantity: 4, total_amount: 51.96, customer_name: "Arjun Mehta", region: "South",
        },
        {
            product_id: 1, quantity: 1, total_amount: 999.99, customer_name: "Karan Malhotra", region: "North",
        },
        {
            product_id: 2, quantity: 2, total_amount: 51.98, customer_name: "Pooja Bansal", region: "West",
        },
        {
            product_id: 3, quantity: 6, total_amount: 450.00, customer_name: "Rohit Agarwal", region: "East",
        },
        {
            product_id: 4, quantity: 2, total_amount: 599.98, customer_name: "Simran Kaur", region: "South",
        },
        {
            product_id: 5, quantity: 1, total_amount: 199.99, customer_name: "Manish Tiwari", region: "North",
        },
        {
            product_id: 6, quantity: 2, total_amount: 799.98, customer_name: "Deepak Chauhan", region: "West",
        },
        {
            product_id: 7, quantity: 20, total_amount: 119.80, customer_name: "Anjali Mishra", region: "East",
        },
        {
            product_id: 8, quantity: 6, total_amount: 77.94, customer_name: "Saurabh Jain", region: "South",
        },
        {
            product_id: 1, quantity: 3, total_amount: 2999.97, customer_name: "Harsh Vardhan", region: "North",
        },
        {
            product_id: 3, quantity: 2, total_amount: 150.00, customer_name: "Divya Nair", region: "West",
        },
        {
            product_id: 2, quantity: 7, total_amount: 181.93, customer_name: "Nitin Saxena", region: "East",
        },
        {
            product_id: 4, quantity: 1, total_amount: 299.99, customer_name: "Meera Iyer", region: "South",
        }
    ]);

    console.log('Database seeded successfully!');
}

seed();
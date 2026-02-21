import { Company } from "../models/company.model";

export const storeData: Company = {
    name: "Tech Solutions",
    ruc: "1234567890",
    address: "123 Main Street, City village",
    branch: [
        {
            name: "Branch 1",
            products: [
                { name: "Laptop", category: "Electronics", price: 999.99 },
                { name: "Smartphone", category: "Electronics", price: 499.99 }
            ]
        },
        {
            name: "Branch 2",
            products: [
                { name: "Headphones", category: "Electronics", price: 199.99 },
                { name: "Smartwatch", category: "Electronics", price: 299.99 }
            ]
        }
    ]
}
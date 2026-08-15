const menuItems = [
    // ================= BURGERS =================
    {
        name: "Classic Veg Burger",
        category: "Burger",
        price: 149,
        description: "Crispy vegetable patty with lettuce, tomato and special sauce."
    },
    {
        name: "Cheese Burger",
        category: "Burger",
        price: 179,
        description: "Classic burger loaded with melted cheese and fresh vegetables."
    },
    {
        name: "Paneer Burger",
        category: "Burger",
        price: 199,
        description: "Spicy paneer patty with cheese, lettuce and creamy sauce."
    },
    {
        name: "Spicy Mexican Burger",
        category: "Burger",
        price: 219,
        description: "Mexican style burger with jalapenos, salsa and spicy sauce."
    },
    {
        name: "Double Cheese Burger",
        category: "Burger",
        price: 249,
        description: "Double patty burger with double cheese and special sauce."
    },
    {
        name: "Crispy Chicken Burger",
        category: "Burger",
        price: 229,
        description: "Crispy chicken patty with lettuce and creamy mayonnaise."
    },
    {
        name: "BBQ Chicken Burger",
        category: "Burger",
        price: 249,
        description: "Juicy chicken patty with smoky BBQ sauce."
    },
    {
        name: "Peri Peri Burger",
        category: "Burger",
        price: 229,
        description: "Spicy peri peri burger with crispy patty."
    },
    {
        name: "Maharaja Burger",
        category: "Burger",
        price: 279,
        description: "Loaded burger with multiple layers of cheese and vegetables."
    },
    {
        name: "Tandoori Paneer Burger",
        category: "Burger",
        price: 239,
        description: "Tandoori paneer patty with mint mayo and onions."
    },

    // ================= PIZZA =================
    {
        name: "Margherita Pizza",
        category: "Pizza",
        price: 299,
        description: "Classic pizza topped with tomato, mozzarella and basil."
    },
    {
        name: "Farmhouse Pizza",
        category: "Pizza",
        price: 349,
        description: "Loaded with onion, capsicum, mushroom and tomato."
    },
    {
        name: "Paneer Tikka Pizza",
        category: "Pizza",
        price: 379,
        description: "Pizza topped with spicy paneer tikka and vegetables."
    },
    {
        name: "Corn Cheese Pizza",
        category: "Pizza",
        price: 329,
        description: "Sweet corn and cheese loaded pizza."
    },
    {
        name: "Mexican Green Wave",
        category: "Pizza",
        price: 369,
        description: "Mexican inspired pizza with jalapeno and capsicum."
    },
    {
        name: "Veggie Supreme Pizza",
        category: "Pizza",
        price: 399,
        description: "Supreme pizza loaded with fresh vegetables."
    },
    {
        name: "Cheese Burst Pizza",
        category: "Pizza",
        price: 429,
        description: "Pizza with an extra cheesy burst crust."
    },
    {
        name: "Spicy Paneer Pizza",
        category: "Pizza",
        price: 389,
        description: "Spicy paneer with onions, capsicum and cheese."
    },
    {
        name: "Chicken Tikka Pizza",
        category: "Pizza",
        price: 449,
        description: "Chicken tikka with mozzarella and herbs."
    },
    {
        name: "BBQ Chicken Pizza",
        category: "Pizza",
        price: 459,
        description: "Smoky BBQ chicken pizza with cheese."
    },

    // ================= PASTA =================
    {
        name: "White Sauce Pasta",
        category: "Pasta",
        price: 249,
        description: "Creamy white sauce pasta with vegetables."
    },
    {
        name: "Red Sauce Pasta",
        category: "Pasta",
        price: 229,
        description: "Italian pasta cooked in rich tomato sauce."
    },
    {
        name: "Arrabbiata Pasta",
        category: "Pasta",
        price: 259,
        description: "Spicy tomato pasta with garlic and herbs."
    },
    {
        name: "Alfredo Pasta",
        category: "Pasta",
        price: 289,
        description: "Creamy Alfredo pasta with parmesan and herbs."
    },
    {
        name: "Pesto Pasta",
        category: "Pasta",
        price: 299,
        description: "Fresh basil pesto pasta with parmesan."
    },
    {
        name: "Cheesy Macaroni",
        category: "Pasta",
        price: 239,
        description: "Creamy macaroni with melted cheese."
    },
    {
        name: "Paneer Pasta",
        category: "Pasta",
        price: 279,
        description: "Creamy pasta with spicy paneer cubes."
    },
    {
        name: "Mushroom Pasta",
        category: "Pasta",
        price: 269,
        description: "Creamy mushroom pasta with herbs."
    },
    {
        name: "Chicken Alfredo",
        category: "Pasta",
        price: 329,
        description: "Creamy Alfredo pasta with grilled chicken."
    },
    {
        name: "Chicken Arrabbiata",
        category: "Pasta",
        price: 319,
        description: "Spicy tomato pasta with chicken."
    },

    // ================= STARTERS =================
    {
        name: "French Fries",
        category: "Starter",
        price: 119,
        description: "Crispy golden french fries."
    },
    {
        name: "Peri Peri Fries",
        category: "Starter",
        price: 149,
        description: "Crispy fries tossed in spicy peri peri seasoning."
    },
    {
        name: "Cheese Fries",
        category: "Starter",
        price: 169,
        description: "French fries topped with creamy cheese sauce."
    },
    {
        name: "Veg Nuggets",
        category: "Starter",
        price: 159,
        description: "Crispy vegetable nuggets."
    },
    {
        name: "Cheese Garlic Bread",
        category: "Starter",
        price: 179,
        description: "Garlic bread topped with melted cheese."
    },
    {
        name: "Garlic Bread",
        category: "Starter",
        price: 139,
        description: "Freshly baked garlic bread."
    },
    {
        name: "Bruschetta",
        category: "Starter",
        price: 199,
        description: "Toasted bread topped with tomato, basil and herbs."
    },
    {
        name: "Paneer Chilli",
        category: "Starter",
        price: 249,
        description: "Crispy paneer tossed in spicy chilli sauce."
    },
    {
        name: "Veg Spring Rolls",
        category: "Starter",
        price: 179,
        description: "Crispy rolls filled with fresh vegetables."
    },
    {
        name: "Crispy Corn",
        category: "Starter",
        price: 189,
        description: "Crispy corn tossed with spices."
    },

    // ================= SANDWICH =================
    {
        name: "Veg Grilled Sandwich",
        category: "Sandwich",
        price: 149,
        description: "Grilled sandwich with fresh vegetables and cheese."
    },
    {
        name: "Cheese Sandwich",
        category: "Sandwich",
        price: 159,
        description: "Classic grilled cheese sandwich."
    },
    {
        name: "Paneer Sandwich",
        category: "Sandwich",
        price: 189,
        description: "Grilled sandwich stuffed with spicy paneer."
    },
    {
        name: "Club Sandwich",
        category: "Sandwich",
        price: 229,
        description: "Triple layered sandwich with fresh vegetables."
    },
    {
        name: "Corn Cheese Sandwich",
        category: "Sandwich",
        price: 179,
        description: "Sweet corn and cheese grilled sandwich."
    },
    {
        name: "Tandoori Paneer Sandwich",
        category: "Sandwich",
        price: 209,
        description: "Tandoori paneer sandwich with mint sauce."
    },
    {
        name: "Chicken Sandwich",
        category: "Sandwich",
        price: 219,
        description: "Grilled chicken sandwich with vegetables."
    },
    {
        name: "Chicken Club Sandwich",
        category: "Sandwich",
        price: 259,
        description: "Loaded club sandwich with grilled chicken."
    },
    {
        name: "BBQ Chicken Sandwich",
        category: "Sandwich",
        price: 249,
        description: "Chicken sandwich with smoky BBQ sauce."
    },
    {
        name: "Spicy Chicken Sandwich",
        category: "Sandwich",
        price: 239,
        description: "Spicy grilled chicken sandwich."
    },

    // ================= INDIAN =================
    {
        name: "Paneer Butter Masala",
        category: "Main Course",
        price: 279,
        description: "Paneer cooked in rich creamy tomato gravy."
    },
    {
        name: "Kadai Paneer",
        category: "Main Course",
        price: 269,
        description: "Paneer cooked with capsicum and kadai spices."
    },
    {
        name: "Paneer Tikka Masala",
        category: "Main Course",
        price: 289,
        description: "Tandoori paneer cooked in spicy gravy."
    },
    {
        name: "Dal Tadka",
        category: "Main Course",
        price: 199,
        description: "Yellow dal tempered with Indian spices."
    },
    {
        name: "Dal Makhani",
        category: "Main Course",
        price: 229,
        description: "Creamy black lentils cooked overnight."
    },
    {
        name: "Veg Kolhapuri",
        category: "Main Course",
        price: 249,
        description: "Mixed vegetables cooked in spicy Kolhapuri gravy."
    },
    {
        name: "Mix Veg Curry",
        category: "Main Course",
        price: 239,
        description: "Fresh vegetables cooked in Indian spices."
    },
    {
        name: "Chole Masala",
        category: "Main Course",
        price: 199,
        description: "Spicy chickpea curry."
    },
    {
        name: "Butter Chicken",
        category: "Main Course",
        price: 349,
        description: "Tender chicken cooked in creamy tomato gravy."
    },
    {
        name: "Chicken Tikka Masala",
        category: "Main Course",
        price: 359,
        description: "Grilled chicken tikka in rich spicy gravy."
    },

    // ================= RICE =================
    {
        name: "Veg Fried Rice",
        category: "Rice",
        price: 199,
        description: "Chinese style fried rice with fresh vegetables."
    },
    {
        name: "Paneer Fried Rice",
        category: "Rice",
        price: 229,
        description: "Fried rice loaded with paneer."
    },
    {
        name: "Schezwan Fried Rice",
        category: "Rice",
        price: 219,
        description: "Spicy Schezwan fried rice."
    },
    {
        name: "Veg Biryani",
        category: "Rice",
        price: 249,
        description: "Aromatic basmati rice with vegetables and spices."
    },
    {
        name: "Paneer Biryani",
        category: "Rice",
        price: 279,
        description: "Aromatic biryani with spicy paneer."
    },
    {
        name: "Chicken Biryani",
        category: "Rice",
        price: 329,
        description: "Traditional chicken biryani with aromatic spices."
    },
    {
        name: "Chicken Fried Rice",
        category: "Rice",
        price: 269,
        description: "Fried rice with juicy chicken pieces."
    },
    {
        name: "Chicken Schezwan Rice",
        category: "Rice",
        price: 289,
        description: "Spicy Schezwan rice with chicken."
    },
    {
        name: "Jeera Rice",
        category: "Rice",
        price: 159,
        description: "Basmati rice flavored with cumin."
    },
    {
        name: "Steam Rice",
        category: "Rice",
        price: 129,
        description: "Fresh steamed basmati rice."
    },

    // ================= DESSERTS =================
    {
        name: "Chocolate Brownie",
        category: "Dessert",
        price: 149,
        description: "Warm chocolate brownie."
    },
    {
        name: "Brownie with Ice Cream",
        category: "Dessert",
        price: 199,
        description: "Warm brownie served with vanilla ice cream."
    },
    {
        name: "Chocolate Cake",
        category: "Dessert",
        price: 169,
        description: "Rich chocolate cake."
    },
    {
        name: "Red Velvet Cake",
        category: "Dessert",
        price: 189,
        description: "Soft red velvet cake with cream cheese frosting."
    },
    {
        name: "Cheesecake",
        category: "Dessert",
        price: 229,
        description: "Creamy classic cheesecake."
    },
    {
        name: "Gulab Jamun",
        category: "Dessert",
        price: 119,
        description: "Soft gulab jamun served warm."
    },
    {
        name: "Rasmalai",
        category: "Dessert",
        price: 149,
        description: "Soft rasmalai in creamy milk."
    },
    {
        name: "Ice Cream Sundae",
        category: "Dessert",
        price: 179,
        description: "Vanilla ice cream with chocolate sauce."
    },
    {
        name: "Brownie Sundae",
        category: "Dessert",
        price: 219,
        description: "Brownie topped with ice cream and chocolate sauce."
    },
    {
        name: "Fruit Cream",
        category: "Dessert",
        price: 159,
        description: "Fresh fruits mixed with creamy dessert."
    },

    // ================= DRINKS =================
    {
        name: "Cold Coffee",
        category: "Beverage",
        price: 120,
        description: "Chilled creamy cold coffee."
    },
    {
        name: "Cold Coffee with Ice Cream",
        category: "Beverage",
        price: 169,
        description: "Cold coffee topped with vanilla ice cream."
    },
    {
        name: "Chocolate Shake",
        category: "Beverage",
        price: 179,
        description: "Rich chocolate milkshake."
    },
    {
        name: "Strawberry Shake",
        category: "Beverage",
        price: 169,
        description: "Fresh strawberry milkshake."
    },
    {
        name: "Mango Shake",
        category: "Beverage",
        price: 159,
        description: "Fresh mango milkshake."
    },
    {
        name: "Oreo Shake",
        category: "Beverage",
        price: 189,
        description: "Creamy Oreo milkshake."
    },
    {
        name: "Vanilla Shake",
        category: "Beverage",
        price: 149,
        description: "Classic vanilla milkshake."
    },
    {
        name: "Fresh Lime Soda",
        category: "Beverage",
        price: 99,
        description: "Refreshing lime soda."
    },
    {
        name: "Mint Mojito",
        category: "Beverage",
        price: 149,
        description: "Refreshing mint and lime mojito."
    },
    {
        name: "Blue Lagoon",
        category: "Beverage",
        price: 169,
        description: "Refreshing blue citrus mocktail."
    },

    // ================= MOCKTAILS =================
    {
        name: "Virgin Mojito",
        category: "Mocktail",
        price: 159,
        description: "Mint, lime and soda refreshing mocktail."
    },
    {
        name: "Virgin Pina Colada",
        category: "Mocktail",
        price: 189,
        description: "Creamy pineapple and coconut mocktail."
    },
    {
        name: "Strawberry Mojito",
        category: "Mocktail",
        price: 179,
        description: "Strawberry infused refreshing mojito."
    },
    {
        name: "Watermelon Cooler",
        category: "Mocktail",
        price: 159,
        description: "Fresh watermelon based cooler."
    },
    {
        name: "Passion Fruit Cooler",
        category: "Mocktail",
        price: 179,
        description: "Sweet and tangy passion fruit cooler."
    },
    {
        name: "Green Apple Mojito",
        category: "Mocktail",
        price: 179,
        description: "Refreshing green apple mojito."
    },
    {
        name: "Blueberry Mojito",
        category: "Mocktail",
        price: 189,
        description: "Blueberry and lime refreshing drink."
    },
    {
        name: "Peach Iced Tea",
        category: "Mocktail",
        price: 149,
        description: "Chilled peach flavored iced tea."
    },
    {
        name: "Lemon Iced Tea",
        category: "Mocktail",
        price: 129,
        description: "Classic chilled lemon iced tea."
    },
    {
        name: "Berry Blast",
        category: "Mocktail",
        price: 199,
        description: "Mixed berry refreshing mocktail."
    }
];


async function seedMenus() {

    console.log("🍽️ Adding 100 menu items...");

    let success = 0;
    let failed = 0;

    for (const item of menuItems) {

        try {

            const response = await fetch(
                "http://localhost:5000/api/menu",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        ...item,
                        isAvailable: true
                    })
                }
            );

            const data =
                await response.json();

            if (response.ok && data.success) {

                success++;

                console.log(
                    `✅ ${success}. ${item.name}`
                );

            } else {

                failed++;

                console.log(
                    `❌ Failed: ${item.name}`,
                    data.message || ""
                );

            }

        } catch (error) {

            failed++;

            console.log(
                `❌ ${item.name}:`,
                error.message
            );

        }
    }

    console.log("\n==============================");
    console.log("MENU SEEDING COMPLETE");
    console.log("==============================");
    console.log(`✅ Added: ${success}`);
    console.log(`❌ Failed: ${failed}`);
    console.log("==============================");
}


seedMenus();
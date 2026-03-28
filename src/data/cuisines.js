

const cuisines = [
    {
        name: "Indian",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950",
        subCuisines: [
            {
                name: "Odia",
                image: "https://images.travelandleisureasia.com/wp-content/uploads/sites/2/2025/05/26130151/odia-food-1600x900.jpg",
                kitchens: [
                    {
                        name: "Odisha Rasoi",
                        location: "Bhubaneswar",
                        price: "₹1999",
                        days: "7 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        
                    },

                    {
                        name: "Taste of Odisha",
                        location: "Cuttack",
                        price: "₹2499",
                        days: "10 Days",
                        image: "/kitchen_names/2.png",
                        menuImage: "/kitchen_menu/2.jpg",
                        menu: ["Machha Besara", "Chuda Mix"]
                    },
                    {
                        name: "Pakhala House",
                        location: "Puri",
                        price: "₹1899",
                        days: "7 Days",
                        image: "/kitchen_names/3.png",
                        menuImage: "/kitchen_menu/3.jpg",
                        menu: ["Pakhala Bhata", "Badi Chura", "Aloo Bharta"]
                    },
                    {
                        name: "Utkal Bhojan",
                        location: "Rourkela",
                        price: "₹2099",
                        days: "7 Days",
                        image: "/kitchen_names/4.png",
                        menuImage: "/kitchen_menu/4.jpg",
                        menu: ["Santula", "Dalma", "Rice"]
                    },
                    {
                        name: "Nandighosha Kitchen",
                        location: "Berhampur",
                        price: "₹2299",
                        days: "10 Days",
                        image: "/kitchen_names/5.png",
                        menuImage: "/kitchen_menu/5.jpg",
                        menu: ["Chingudi Malai", "Jeera Rice"]
                    },
                    {
                        name: "Kalinga Flavours",
                        location: "Sambalpur",
                        price: "₹2199",
                        days: "7 Days",
                        image: "/kitchen_names/6.png",
                        menuImage: "/kitchen_menu/6.jpg",
                        menu: ["Mutton Kassa", "Mandia Roti"]
                    },
                    {
                        name: "Jagannath Bhog",
                        location: "Puri",
                        price: "₹2599",
                        days: "10 Days",
                        image: "/kitchen_names/7.png",
                        menuImage: "/kitchen_menu/7.jpg",
                        menu: ["Abadha Mahaprasad", "Kheeri"]
                    }

                ]
            },
            {
                name: "North Indian",
                image: "https://assets.vogue.com/photos/6352ccb841ea2bd565be085f/1:1/w_3349,h_3350,c_limit/GettyImages-1223580360.jpg",
                kitchens: [
                    {
                        name: "Punjabi Tadka",
                        location: "Delhi",
                        price: "₹2999",
                        days: "7 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Butter Chicken", "Naan", "Dal Makhani"]
                    },
                    {
                        name: "Amritsar Kitchen",
                        location: "Amritsar",
                        price: "₹2799",
                        days: "10 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Chole Bhature", "Lassi"]
                    },
                    {
                        name: "Royal Rajasthani",
                        location: "Jaipur",
                        price: "₹2599",
                        days: "7 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Dal Baati Churma", "Gatte ki Sabzi"]
                    },
                    {
                        name: "Awadhi Zaika",
                        location: "Lucknow",
                        price: "₹3199",
                        days: "10 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Galouti Kebab", "Biryani"]
                    },
                    {
                        name: "Banaras Bhoj",
                        location: "Varanasi",
                        price: "₹2199",
                        days: "7 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Kachori Sabzi", "Rabri"]
                    },
                    {
                        name: "Haryana Rasoi",
                        location: "Rohtak",
                        price: "₹1999",
                        days: "7 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Bajra Roti", "Kadhi"]
                    }

                ]
            },
            {
                name: "Bengali",
                image: "https://www.awesomecuisine.com/wp-content/uploads/2024/02/Bengali-Cuisine.jpg",
                kitchens: [
                    {
                        name: "Bengal Bhoj",
                        location: "Kolkata",
                        price: "₹2199",
                        days: "7 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Shorshe Ilish", "Steamed Rice"]
                    },
                    {
                        name: "Macher Jhol",
                        location: "Howrah",
                        price: "₹1999",
                        days: "7 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Rohu Curry", "Aloo Posto"]
                    },
                    {
                        name: "Shubho Ranna",
                        location: "Kolkata",
                        price: "₹2399",
                        days: "10 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Kosha Mangsho", "Luchi"]
                    },
                    {
                        name: "Banglar Swad",
                        location: "Durgapur",
                        price: "₹1899",
                        days: "7 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Begun Bhaja", "Dal"]
                    },
                    {
                        name: "Mishti Ghor",
                        location: "Kolkata",
                        price: "₹2099",
                        days: "10 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Mishti Doi", "Rosogolla"]
                    },
                    {
                        name: "Nadia Rasoi",
                        location: "Krishnanagar",
                        price: "₹1999",
                        days: "7 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Cholar Dal", "Kachuri"]
                    }

                ]
            },
            {
                name: "South Indian",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSv3X8ScTywHfDu-Bk6UBWV3HufkhItqoPE7w&s",
                kitchens: [
                    {
                        name: "Dakshin Delights",
                        location: "Chennai",
                        price: "₹1899",
                        days: "7 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Masala Dosa", "Sambar", "Coconut Chutney"]
                    },
                    {
                        name: "Udupi Treat",
                        location: "Bangalore",
                        price: "₹1999",
                        days: "10 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Idli", "Vada", "Sambar"]
                    },
                    {
                        name: "Andhra Spice House",
                        location: "Vijayawada",
                        price: "₹2299",
                        days: "7 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Gongura Chicken", "Pappu", "Rice"]
                    },
                    {
                        name: "Kerala Sadya",
                        location: "Kochi",
                        price: "₹2499",
                        days: "10 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Sadya", "Avial", "Payasam"]
                    },
                    {
                        name: "Madurai Mess",
                        location: "Madurai",
                        price: "₹1799",
                        days: "7 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Kari Dosa", "Chicken Gravy"]
                    },
                    {
                        name: "Tamil Thali",
                        location: "Coimbatore",
                        price: "₹2099",
                        days: "10 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Veg Thali", "Rasam", "Poriyal"]
                    }

                ]
            },
            {
                name: "Gujarati",
                image: "https://clubmahindra.gumlet.io/blog/media/section_images/traditiona-795df276e0f7f60.jpg?w=376&dpr=2.6",
                kitchens: [
                    {
                        name: "Gujarati Thali House",
                        location: "Ahmedabad",
                        price: "₹1999",
                        days: "7 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Gujarati Thali", "Thepla", "Dhokla"]
                    },
                    {
                        name: "Kathiyawadi Rasoi",
                        location: "Rajkot",
                        price: "₹2199",
                        days: "10 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Sev Tameta", "Bajra Roti"]
                    },
                    {
                        name: "Surti Kitchen",
                        location: "Surat",
                        price: "₹1899",
                        days: "7 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Locho", "Undhiyu"]
                    },
                    {
                        name: "Saurashtra Bhojan",
                        location: "Junagadh",
                        price: "₹2099",
                        days: "10 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Khichdi", "Kadhi"]
                    },
                    {
                        name: "Desi Gujarat",
                        location: "Vadodara",
                        price: "₹2299",
                        days: "7 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Handvo", "Dal Dhokli"]
                    },
                    {
                        name: "Anand Rasoi",
                        location: "Anand",
                        price: "₹1999",
                        days: "7 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Farsan", "Shrikhand"]
                    }

                ]
            },
            {
                name: "North East",
                image: "https://i0.wp.com/eastmojo.com/wp-content/uploads/2020/11/1.jpg?fit=770%2C515&ssl=1",
                kitchens: [
                    {
                        name: "Assam Kitchen",
                        location: "Guwahati",
                        price: "₹2299",
                        days: "7 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Khar", "Masor Tenga"]
                    },
                    {
                        name: "Naga Fire",
                        location: "Kohima",
                        price: "₹2599",
                        days: "10 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Smoked Pork", "Axone"]
                    },
                    {
                        name: "Manipuri Delight",
                        location: "Imphal",
                        price: "₹2199",
                        days: "7 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Eromba", "Chamthong"]
                    },
                    {
                        name: "Mizo Flavours",
                        location: "Aizawl",
                        price: "₹2099",
                        days: "7 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Bai", "Sticky Rice"]
                    },
                    {
                        name: "Shillong Bites",
                        location: "Shillong",
                        price: "₹2399",
                        days: "10 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Jadoh", "Tungrymbai"]
                    },
                    {
                        name: "Tripura Taste",
                        location: "Agartala",
                        price: "₹1999",
                        days: "7 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Mui Borok", "Fish Curry"]
                    }

                ]
            },
        ]
    },

    {
        name: "Italian",
        image: "https://images.unsplash.com/photo-1525755662778-989d0524087e",
        subCuisines: [
            {
                kitchens: [
                    {
                        name: "Pizza Paradise",
                        location: "Mumbai",
                        price: "₹2499",
                        days: "7 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Margherita Pizza", "Garlic Bread"]
                    },
                    {
                        name: "Roma Kitchen",
                        location: "Delhi",
                        price: "₹2799",
                        days: "10 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Pasta Alfredo", "Bruschetta"]
                    },
                    {
                        name: "Little Italy",
                        location: "Bangalore",
                        price: "₹2699",
                        days: "7 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Lasagna", "Caesar Salad"]
                    },
                    {
                        name: "Napoli Treat",
                        location: "Pune",
                        price: "₹2399",
                        days: "7 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Neapolitan Pizza", "Tiramisu"]
                    },
                    {
                        name: "Milano Meals",
                        location: "Hyderabad",
                        price: "₹2599",
                        days: "10 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Risotto", "Focaccia"]
                    },
                    {
                        name: "Venice Bistro",
                        location: "Chennai",
                        price: "₹2899",
                        days: "7 Days",
                        image: "/kitchen_names/1.png",
                        menuImage: "/kitchen_menu/1.jpg",
                        menu: ["Spaghetti Aglio e Olio", "Panna Cotta"]
                    }

                ]
            }
        ]
    },

    {
        name: "Thai",
        image: "https://www.thespruceeats.com/thmb/D9hctWPH31A5oiQ34J4Hknc6x0Y=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-1042998066-518ca1d7f2804eb09039e9e42e91667c.jpg",
        subCuisines: []
    },

    {
        name: "Japanese",
        image: "https://images.unsplash.com/photo-1553621042-f6e147245754",
        subCuisines: []
    }
];

export default cuisines;

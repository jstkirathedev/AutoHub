// Car Data with Real Images
const carsData = [
  {
    id: 1,
    name: "Toyota Camry",
    brand: "Toyota",
    year: 2023,
    price: 15000000,
    condition: "New",
    transmission: "Automatic",
    fuelType: "Petrol",
    mileage: 0,
    color: "Pearl White",
    engine: "2.5L 4-Cylinder",
    horsepower: "203 HP",
    seats: 5,
    doors: 4,
    vin: "TOY2023CAM001",
    images: [
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1619682817481-e994891cd1f5?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800&h=600&fit=crop"
    ],
    description: "The 2023 Toyota Camry combines reliability with modern technology. Features include a spacious interior, advanced safety systems, and excellent fuel efficiency. Perfect for families and professionals alike.",
    featured: true
  },
  {
    id: 2,
    name: "Honda Accord",
    brand: "Honda",
    year: 2023,
    price: 16500000,
    condition: "New",
    transmission: "Automatic",
    fuelType: "Petrol",
    mileage: 0,
    color: "Midnight Blue",
    engine: "1.5L Turbo",
    horsepower: "192 HP",
    seats: 5,
    doors: 4,
    vin: "HON2023ACC002",
    images: [
      "https://images.unsplash.com/photo-1606611013016-969c19ba27bb?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&h=600&fit=crop"
    ],
    description: "The Honda Accord delivers a perfect blend of performance and comfort. With its turbocharged engine and premium interior, it's designed for those who demand excellence.",
    featured: true
  },
  {
    id: 3,
    name: "BMW 3 Series",
    brand: "BMW",
    year: 2022,
    price: 28000000,
    condition: "Used",
    transmission: "Automatic",
    fuelType: "Petrol",
    mileage: 15000,
    color: "Alpine White",
    engine: "2.0L TwinPower Turbo",
    horsepower: "255 HP",
    seats: 5,
    doors: 4,
    vin: "BMW2022330003",
    images: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=800&h=600&fit=crop"
    ],
    description: "Experience the ultimate driving machine. This BMW 3 Series offers exceptional handling, luxurious interior, and cutting-edge technology.",
    featured: true
  },
  {
    id: 4,
    name: "Mercedes-Benz C-Class",
    brand: "Mercedes-Benz",
    year: 2023,
    price: 32000000,
    condition: "New",
    transmission: "Automatic",
    fuelType: "Petrol",
    mileage: 0,
    color: "Obsidian Black",
    engine: "2.0L Turbo",
    horsepower: "255 HP",
    seats: 5,
    doors: 4,
    vin: "MER2023CLA004",
    images: [
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=800&h=600&fit=crop"
    ],
    description: "The Mercedes-Benz C-Class represents the pinnacle of German engineering. Luxurious, powerful, and technologically advanced.",
    featured: true
  },
  {
    id: 5,
    name: "Ford Mustang",
    brand: "Ford",
    year: 2022,
    price: 22000000,
    condition: "Used",
    transmission: "Manual",
    fuelType: "Petrol",
    mileage: 8000,
    color: "Race Red",
    engine: "5.0L V8",
    horsepower: "450 HP",
    seats: 4,
    doors: 2,
    vin: "FOR2022MUS005",
    images: [
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1581650107963-3e8c1f48241b?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1612544448445-b8232cff3b6c?w=800&h=600&fit=crop"
    ],
    description: "An American icon. The Ford Mustang GT delivers raw power and head-turning style. Perfect for enthusiasts who crave performance.",
    featured: true
  },
  {
    id: 6,
    name: "Nissan Altima",
    brand: "Nissan",
    year: 2023,
    price: 12000000,
    condition: "New",
    transmission: "Automatic",
    fuelType: "Petrol",
    mileage: 0,
    color: "Gun Metallic",
    engine: "2.5L 4-Cylinder",
    horsepower: "188 HP",
    seats: 5,
    doors: 4,
    vin: "NIS2023ALT006",
    images: [
      "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop"
    ],
    description: "The Nissan Altima offers exceptional value with its comfortable ride, fuel efficiency, and modern features.",
    featured: true
  },
  {
    id: 7,
    name: "Hyundai Sonata",
    brand: "Hyundai",
    year: 2023,
    price: 11500000,
    condition: "New",
    transmission: "Automatic",
    fuelType: "Hybrid",
    mileage: 0,
    color: "Shimmering Silver",
    engine: "2.0L Hybrid",
    horsepower: "192 HP",
    seats: 5,
    doors: 4,
    vin: "HYU2023SON007",
    images: [
      "https://images.unsplash.com/photo-1629897048514-3dd7414fe72a?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop"
    ],
    description: "The Hyundai Sonata Hybrid combines eco-friendly performance with stunning design and advanced technology.",
    featured: false
  },
  {
    id: 8,
    name: "Kia Sportage",
    brand: "Kia",
    year: 2023,
    price: 14000000,
    condition: "New",
    transmission: "Automatic",
    fuelType: "Petrol",
    mileage: 0,
    color: "Snow White Pearl",
    engine: "2.5L 4-Cylinder",
    horsepower: "187 HP",
    seats: 5,
    doors: 4,
    vin: "KIA2023SPO008",
    images: [
      "https://images.unsplash.com/photo-1619682817481-e994891cd1f5?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&h=600&fit=crop"
    ],
    description: "The Kia Sportage is a versatile SUV with bold styling, spacious interior, and impressive technology features.",
    featured: false
  },
  {
    id: 9,
    name: "Lexus ES 350",
    brand: "Lexus",
    year: 2022,
    price: 25000000,
    condition: "Used",
    transmission: "Automatic",
    fuelType: "Petrol",
    mileage: 12000,
    color: "Caviar Black",
    engine: "3.5L V6",
    horsepower: "302 HP",
    seats: 5,
    doors: 4,
    vin: "LEX2022ES3009",
    images: [
      "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&h=600&fit=crop"
    ],
    description: "The Lexus ES 350 delivers refined luxury with whisper-quiet comfort and exceptional build quality.",
    featured: false
  },
  {
    id: 10,
    name: "Audi A4",
    brand: "Audi",
    year: 2023,
    price: 27000000,
    condition: "New",
    transmission: "Automatic",
    fuelType: "Petrol",
    mileage: 0,
    color: "Glacier White",
    engine: "2.0L TFSI",
    horsepower: "201 HP",
    seats: 5,
    doors: 4,
    vin: "AUD2023A40010",
    images: [
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&h=600&fit=crop"
    ],
    description: "The Audi A4 combines sophisticated design with quattro all-wheel drive and cutting-edge technology.",
    featured: false
  },
  {
    id: 11,
    name: "Toyota Corolla",
    brand: "Toyota",
    year: 2023,
    price: 9500000,
    condition: "New",
    transmission: "Automatic",
    fuelType: "Petrol",
    mileage: 0,
    color: "Celestite Gray",
    engine: "1.8L 4-Cylinder",
    horsepower: "139 HP",
    seats: 5,
    doors: 4,
    vin: "TOY2023COR011",
    images: [
      "https://images.unsplash.com/photo-1623869675781-80aa31012a5a?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800&h=600&fit=crop"
    ],
    description: "The world's best-selling car. The Toyota Corolla offers unmatched reliability and excellent fuel economy.",
    featured: false
  },
  {
    id: 12,
    name: "Honda CR-V",
    brand: "Honda",
    year: 2022,
    price: 18000000,
    condition: "Used",
    transmission: "Automatic",
    fuelType: "Petrol",
    mileage: 20000,
    color: "Modern Steel",
    engine: "1.5L Turbo",
    horsepower: "190 HP",
    seats: 5,
    doors: 4,
    vin: "HON2022CRV012",
    images: [
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&h=600&fit=crop"
    ],
    description: "The Honda CR-V is a practical and versatile SUV with excellent cargo space and Honda's legendary reliability.",
    featured: false
  },
  {
    id: 13,
    name: "BMW X5",
    brand: "BMW",
    year: 2023,
    price: 45000000,
    condition: "New",
    transmission: "Automatic",
    fuelType: "Diesel",
    mileage: 0,
    color: "Carbon Black",
    engine: "3.0L TwinPower Turbo",
    horsepower: "335 HP",
    seats: 7,
    doors: 4,
    vin: "BMW2023X50013",
    images: [
      "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&h=600&fit=crop"
    ],
    description: "The BMW X5 is a luxury SUV that combines powerful performance with spacious comfort and advanced technology.",
    featured: false
  },
  {
    id: 14,
    name: "Mercedes-Benz GLE",
    brand: "Mercedes-Benz",
    year: 2022,
    price: 48000000,
    condition: "Used",
    transmission: "Automatic",
    fuelType: "Diesel",
    mileage: 18000,
    color: "Selenite Grey",
    engine: "3.0L Inline-6 Turbo",
    horsepower: "362 HP",
    seats: 5,
    doors: 4,
    vin: "MER2022GLE014",
    images: [
      "https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&h=600&fit=crop"
    ],
    description: "The Mercedes-Benz GLE sets the standard for luxury SUVs with its refined interior and powerful performance.",
    featured: false
  },
  {
    id: 15,
    name: "Ford Explorer",
    brand: "Ford",
    year: 2023,
    price: 20000000,
    condition: "New",
    transmission: "Automatic",
    fuelType: "Petrol",
    mileage: 0,
    color: "Iconic Silver",
    engine: "2.3L EcoBoost",
    horsepower: "300 HP",
    seats: 7,
    doors: 4,
    vin: "FOR2023EXP015",
    images: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&h=600&fit=crop"
    ],
    description: "The Ford Explorer is a capable family SUV with three rows of seating and impressive towing capacity.",
    featured: false
  },
  {
    id: 16,
    name: "Nissan Pathfinder",
    brand: "Nissan",
    year: 2023,
    price: 17500000,
    condition: "New",
    transmission: "Automatic",
    fuelType: "Petrol",
    mileage: 0,
    color: "Pearl White",
    engine: "3.5L V6",
    horsepower: "284 HP",
    seats: 7,
    doors: 4,
    vin: "NIS2023PAT016",
    images: [
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop"
    ],
    description: "The Nissan Pathfinder offers rugged capability with family-friendly features and modern technology.",
    featured: false
  },
  {
    id: 17,
    name: "Hyundai Tucson",
    brand: "Hyundai",
    year: 2022,
    price: 13000000,
    condition: "Used",
    transmission: "Automatic",
    fuelType: "Hybrid",
    mileage: 10000,
    color: "Amazon Gray",
    engine: "1.6L Turbo Hybrid",
    horsepower: "227 HP",
    seats: 5,
    doors: 4,
    vin: "HYU2022TUC017",
    images: [
      "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1629897048514-3dd7414fe72a?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop"
    ],
    description: "The Hyundai Tucson Hybrid combines striking design with eco-friendly performance and advanced safety features.",
    featured: false
  },
  {
    id: 18,
    name: "Kia Telluride",
    brand: "Kia",
    year: 2023,
    price: 19000000,
    condition: "New",
    transmission: "Automatic",
    fuelType: "Petrol",
    mileage: 0,
    color: "Everlasting Silver",
    engine: "3.8L V6",
    horsepower: "291 HP",
    seats: 8,
    doors: 4,
    vin: "KIA2023TEL018",
    images: [
      "https://images.unsplash.com/photo-1619682817481-e994891cd1f5?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&h=600&fit=crop"
    ],
    description: "The award-winning Kia Telluride offers premium features, spacious seating for 8, and bold SUV styling.",
    featured: false
  },
  {
    id: 19,
    name: "Lexus RX 350",
    brand: "Lexus",
    year: 2023,
    price: 35000000,
    condition: "New",
    transmission: "Automatic",
    fuelType: "Petrol",
    mileage: 0,
    color: "Matador Red",
    engine: "2.4L Turbo",
    horsepower: "275 HP",
    seats: 5,
    doors: 4,
    vin: "LEX2023RX3019",
    images: [
      "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop"
    ],
    description: "The Lexus RX 350 delivers refined luxury with a smooth ride and exceptional build quality.",
    featured: false
  },
  {
    id: 20,
    name: "Audi Q5",
    brand: "Audi",
    year: 2022,
    price: 30000000,
    condition: "Used",
    transmission: "Automatic",
    fuelType: "Petrol",
    mileage: 22000,
    color: "Navarra Blue",
    engine: "2.0L TFSI",
    horsepower: "261 HP",
    seats: 5,
    doors: 4,
    vin: "AUD2022Q50020",
    images: [
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&h=600&fit=crop"
    ],
    description: "The Audi Q5 combines sporty handling with luxury amenities and quattro all-wheel drive capability.",
    featured: false
  },
  {
    id: 21,
    name: "Toyota RAV4",
    brand: "Toyota",
    year: 2023,
    price: 16000000,
    condition: "New",
    transmission: "Automatic",
    fuelType: "Hybrid",
    mileage: 0,
    color: "Blueprint",
    engine: "2.5L Hybrid",
    horsepower: "219 HP",
    seats: 5,
    doors: 4,
    vin: "TOY2023RAV021",
    images: [
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1619682817481-e994891cd1f5?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800&h=600&fit=crop"
    ],
    description: "The Toyota RAV4 Hybrid offers excellent fuel economy with rugged capability and Toyota reliability.",
    featured: false
  },
  {
    id: 22,
    name: "Honda Civic",
    brand: "Honda",
    year: 2023,
    price: 8500000,
    condition: "New",
    transmission: "Manual",
    fuelType: "Petrol",
    mileage: 0,
    color: "Rallye Red",
    engine: "2.0L 4-Cylinder",
    horsepower: "158 HP",
    seats: 5,
    doors: 4,
    vin: "HON2023CIV022",
    images: [
      "https://images.unsplash.com/photo-1606611013016-969c19ba27bb?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&h=600&fit=crop"
    ],
    description: "The Honda Civic continues to set the standard for compact cars with its sporty design and efficient performance.",
    featured: false
  },
  {
    id: 23,
    name: "Ford F-150",
    brand: "Ford",
    year: 2022,
    price: 25000000,
    condition: "Used",
    transmission: "Automatic",
    fuelType: "Petrol",
    mileage: 30000,
    color: "Agate Black",
    engine: "3.5L EcoBoost V6",
    horsepower: "400 HP",
    seats: 5,
    doors: 4,
    vin: "FOR2022F15023",
    images: [
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1547744152-14d985cb937f?w=800&h=600&fit=crop"
    ],
    description: "America's best-selling truck. The Ford F-150 offers unmatched capability, power, and versatility.",
    featured: false
  },
  {
    id: 24,
    name: "Tesla Model 3",
    brand: "Tesla",
    year: 2023,
    price: 28000000,
    condition: "New",
    transmission: "Automatic",
    fuelType: "Electric",
    mileage: 0,
    color: "Pearl White",
    engine: "Dual Motor AWD",
    horsepower: "346 HP",
    seats: 5,
    doors: 4,
    vin: "TES2023MOD024",
    images: [
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1536700503339-1e4b06520771?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1571127236794-81c0bbfe1ce3?w=800&h=600&fit=crop"
    ],
    description: "The Tesla Model 3 delivers instant acceleration, zero emissions, and cutting-edge autonomous driving features.",
    featured: false
  }
];


// Testimonials Data with Real Images
const testimonialsData = [
  {
    id: 1,
    name: "Adebayo Johnson",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face",
    rating: 5,
    text: "AutoHub made buying my first car so easy! The team was professional and helped me find the perfect Toyota Camry within my budget."
  },
  {
    id: 2,
    name: "Chioma Okonkwo",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop&crop=face",
    rating: 5,
    text: "Excellent service! I was able to compare different cars and make an informed decision. Highly recommend AutoHub to everyone."
  },
  {
    id: 3,
    name: "Emmanuel Nwachukwu",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop&crop=face",
    rating: 4,
    text: "Great selection of cars and transparent pricing. The WhatsApp support was very responsive and helpful throughout the process."
  },
  {
    id: 4,
    name: "Fatima Abdullahi",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&crop=face",
    rating: 5,
    text: "I found my dream BMW through AutoHub. The entire experience from browsing to purchase was seamless. Thank you!"
  },
  {
    id: 5,
    name: "Oluwaseun Adeleke",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face",
    rating: 5,
    text: "Best car dealership in Lagos! Fair prices, quality vehicles, and exceptional customer service. Will definitely buy again."
  }
];

// Helper function to format price
function formatPrice(price) {
  return '₦' + price.toLocaleString('en-NG');
}

// Helper function to get car by ID
function getCarById(id) {
  return carsData.find(car => car.id === parseInt(id));
}

// Helper function to get featured cars
function getFeaturedCars() {
  return carsData.filter(car => car.featured);
}

// Helper function to get related cars
function getRelatedCars(currentCarId, brand, limit = 4) {
  return carsData
    .filter(car => car.id !== parseInt(currentCarId) && car.brand === brand)
    .slice(0, limit);
}

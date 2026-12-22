/*
 * CAR STOCK — this is the only file you need to edit to manage your cars.
 *
 * To add a car:  copy one object below, give it a unique "id" (lowercase,
 *                hyphens only), and fill in the fields.
 * To edit a car: change any value in its object.
 * To mark sold:  set "sold: true" (the car stays in the list with a SOLD
 *                badge and its WhatsApp button is hidden).
 * To feature:    set "featured: true" on up to 6 available cars.
 *
 * "photos" holds Unsplash photo IDs. To use your own photos instead, put
 * local file paths such as "images/hilux-1.jpg" in the array.
 * All prices are whole US dollars.
 */
const CARS = [
  {
    id: "toyota-hilux-24-gd6",
    make: "Toyota",
    model: "Hilux 2.4 GD-6 Raised Body",
    price: 21500,
    year: 2019,
    mileage: 78000,
    engine: "2.4L Turbo Diesel",
    fuel: "Diesel",
    transmission: "Manual",
    bodyType: "Pickup",
    condition: "Excellent",
    featured: true,
    sold: false,
    description: "Well-kept Raised Body Hilux with full service history, canopy and new tyres. Ready for work or weekend trips.",
    photos: [
      "photo-1631377875413-b1e3e660bfa2",
      "photo-1768467485572-ea7e8ebe921e",
      "photo-1759131384820-c710de76997c",
      "photo-1758393605683-e28bb39d8917"
    ]
  },
  {
    id: "ford-ranger-22-tdci",
    make: "Ford",
    model: "Ranger 2.2 TDCi XLS",
    price: 17900,
    year: 2018,
    mileage: 92000,
    engine: "2.2L Turbo Diesel",
    fuel: "Diesel",
    transmission: "Manual",
    bodyType: "Pickup",
    condition: "Good",
    featured: true,
    sold: false,
    description: "Reliable double-cab Ranger, regularly serviced, with air conditioning, reversing sensors and a clean load bin.",
    photos: [
      "photo-1792071712134-ceca5428b582",
      "photo-1776910797261-ea27ae57d5ea",
      "photo-1682428603932-94780ca0f94f"
    ]
  },
  {
    id: "toyota-corolla-18-quest",
    make: "Toyota",
    model: "Corolla 1.8 Quest",
    price: 15400,
    year: 2020,
    mileage: 54000,
    engine: "1.8L Petrol",
    fuel: "Petrol",
    transmission: "Automatic",
    bodyType: "Sedan",
    condition: "Excellent",
    featured: true,
    sold: false,
    description: "Low-mileage Quest with CVT automatic, cruise control, Bluetooth and a full service record. Very economical to run.",
    photos: [
      "photo-1623869675781-80aa31012a5a",
      "photo-1631930998583-72cddce04c69",
      "photo-1711978477980-a0f1a05039a0"
    ]
  },
  {
    id: "bmw-320i-m-sport",
    make: "BMW",
    model: "320i M Sport",
    price: 18900,
    year: 2018,
    mileage: 71000,
    engine: "2.0L Turbo Petrol",
    fuel: "Petrol",
    transmission: "Automatic",
    bodyType: "Sedan",
    condition: "Excellent",
    featured: true,
    sold: false,
    description: "M Sport trim with leather interior, sunroof and paddleshift gearbox. Neat, immaculate and a pleasure to drive.",
    photos: [
      "photo-1759428185105-71e3aeb55aca",
      "photo-1588568913041-b72063097be7",
      "photo-1647966008754-814349917adf"
    ]
  },
  {
    id: "mazda-cx5-20",
    make: "Mazda",
    model: "CX-5 2.0",
    price: 16800,
    year: 2019,
    mileage: 62000,
    engine: "2.0L Petrol",
    fuel: "Petrol",
    transmission: "Automatic",
    bodyType: "SUV",
    condition: "Excellent",
    featured: true,
    sold: false,
    description: "Compact SUV with reverse camera, blind-spot monitoring and leather seats. One owner and serviced on schedule.",
    photos: [
      "photo-1643142311296-304953706775",
      "photo-1687292625104-66d0c45f19e3",
      "photo-1643142314755-672bd62b0fe6"
    ]
  },
  {
    id: "toyota-prado-30-d4d",
    make: "Toyota",
    model: "Land Cruiser Prado 3.0 D4D",
    price: 29800,
    year: 2015,
    mileage: 135000,
    engine: "3.0L Turbo Diesel",
    fuel: "Diesel",
    transmission: "Automatic",
    bodyType: "SUV",
    condition: "Good",
    featured: true,
    sold: false,
    description: "7-seater 4x4 built for long distances and rough roads, with differential lock, roof rails and a tow bar.",
    photos: [
      "photo-1610064094665-57e727e29f8b",
      "photo-1670736297573-fde2cbcf1de7",
      "photo-1603094539103-af7ea353eda4"
    ]
  },
  {
    id: "isuzu-kb-250-dmax",
    make: "Isuzu",
    model: "KB 250 D-Max",
    price: 14800,
    year: 2017,
    mileage: 104000,
    engine: "2.5L Turbo Diesel",
    fuel: "Diesel",
    transmission: "Manual",
    bodyType: "Pickup",
    condition: "Good",
    featured: false,
    sold: false,
    description: "Tough, economical workhorse with a clean canopy, bull bar and recent major service. Ideal for business use.",
    photos: [
      "photo-1794577668081-a950dc171814",
      "photo-1719891653140-e4074709463a",
      "photo-1768392999593-2b79ceacf7bf"
    ]
  },
  {
    id: "mercedes-benz-c200",
    make: "Mercedes-Benz",
    model: "C200 AMG Line",
    price: 19500,
    year: 2017,
    mileage: 84000,
    engine: "2.0L Turbo Petrol",
    fuel: "Petrol",
    transmission: "Automatic",
    bodyType: "Sedan",
    condition: "Good",
    featured: false,
    sold: false,
    description: "AMG Line with sport seats, dual-zone climate control and COMASS navigation. Service history available.",
    photos: [
      "photo-1551836989-b4622a17a792",
      "photo-1594495220397-d9fdb9aed9f4",
      "photo-1614152204567-04903fff36b0"
    ]
  },
  {
    id: "honda-ballade-15",
    make: "Honda",
    model: "Ballade 1.5 Elegance",
    price: 10900,
    year: 2018,
    mileage: 73000,
    engine: "1.5L Petrol",
    fuel: "Petrol",
    transmission: "Automatic",
    bodyType: "Sedan",
    condition: "Good",
    featured: false,
    sold: false,
    description: "Spacious, fuel-efficient sedan with air conditioning, electric windows and a neat interior. Great first car.",
    photos: [
      "photo-1609676671207-d021525a635d",
      "photo-1586201047938-f117c409e2d7",
      "photo-1594070319944-7c0cbebb6f58"
    ]
  },
  {
    id: "hyundai-tucson-20",
    make: "Hyundai",
    model: "Tucson 2.0",
    price: 13900,
    year: 2018,
    mileage: 79000,
    engine: "2.0L Petrol",
    fuel: "Petrol",
    transmission: "Automatic",
    bodyType: "SUV",
    condition: "Good",
    featured: false,
    sold: false,
    description: "Practical family SUV with reverse camera, panoramic sunroof and generous boot space. Recently serviced.",
    photos: [
      "photo-1575090536203-2a6193126514",
      "photo-1706082072635-d19df8f0f3fb",
      "photo-1704940225548-1420f7fed72f"
    ]
  },
  {
    id: "vw-polo-10-tsi",
    make: "Volkswagen",
    model: "Polo 1.0 TSI Comfortline",
    price: 9800,
    year: 2019,
    mileage: 66000,
    engine: "1.0L Turbo Petrol",
    fuel: "Petrol",
    transmission: "Manual",
    bodyType: "Hatchback",
    condition: "Excellent",
    featured: false,
    sold: false,
    description: "Compact hatchback with Apple CarPlay, cruise control and very low fuel consumption. Ideal for town driving.",
    photos: [
      "photo-1541899481282-d53bffe3c35d",
      "photo-1671918206273-90126206dad1",
      "photo-1742021923146-039f25019c0a"
    ]
  },
  {
    id: "nissan-np200-16",
    make: "Nissan",
    model: "NP200 1.6 A/C",
    price: 6900,
    year: 2015,
    mileage: 112000,
    engine: "1.6L Petrol",
    fuel: "Petrol",
    transmission: "Manual",
    bodyType: "Pickup",
    condition: "Good",
    featured: false,
    sold: true, // Example of a sold car: still shown with a SOLD badge
    description: "Half-tonne single cab with air conditioning and a strong 1.6L engine. Recently sold.",
    photos: [
      "photo-1610521979321-e3ce061ed336",
      "photo-1780321427212-cf6ce57e247e",
      "photo-1752904672237-bda55b1a9126"
    ]
  }
];

/* Car name is built from make + model so it never falls out of sync. */
function carName(car) {
  return car.make + " " + car.model;
}

/* Find one car by its id (used by the Car details page). */
function findCar(id) {
  return CARS.find(function (car) {
    return car.id === id;
  });
}

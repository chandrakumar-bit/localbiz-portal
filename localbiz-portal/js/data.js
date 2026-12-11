// SAMPLE DATA — these shops are made up for the prototype.
// Replace them with real vendors (only with their permission) after your field visits.
const CATEGORIES = ["Grocery", "Food stall", "Tailoring", "Home bakery", "Handicrafts", "Flowers", "Textiles", "Stationery"];
const LOCALITIES = ["VV Puram", "Chickpete", "Gandhi Bazaar", "SP Road"];
const CAT_COLOURS = {"Grocery":"#2e7d32","Food stall":"#e65100","Tailoring":"#6a1b9a","Home bakery":"#ad1457","Handicrafts":"#00838f","Flowers":"#c2185b","Textiles":"#4527a0","Stationery":"#37474f"};

const SAMPLE_BUSINESSES = [
  {
    id: "b1", name: "Sri Lakshmi Provisions", owner: "Sample owner", category: "Grocery", locality: "Gandhi Bazaar",
    address: "Gandhi Bazaar Main Rd, Basavanagudi, Bengaluru", phone: "90000 00001", hours: "7:00 am – 9:30 pm", since: 1998,
    lat: 12.9449, lng: 77.5712, status: "verified", verifiedOn: "2026-11-20", licence: "Udyam reg. on file",
    checks: {licence: true, location: true, visit: true, prices: true},
    about: "Family-run provision store stocking rice, pulses, spices and daily essentials for the Basavanagudi neighbourhood.",
    products: [{name:"Sona Masoori rice (1 kg)",price:68},{name:"Toor dal (1 kg)",price:165},{name:"Groundnut oil (1 L)",price:190},{name:"Filter coffee powder (250 g)",price:140}],
    offers: [{title:"5% off on monthly grocery orders above ₹2,000", until:"2027-01-31"}]
  },
  {
    id: "b2", name: "VV Puram Dosa Corner", owner: "Sample owner", category: "Food stall", locality: "VV Puram",
    address: "Food Street, VV Puram, Bengaluru", phone: "90000 00002", hours: "5:30 pm – 11:00 pm", since: 2009,
    lat: 12.9497, lng: 77.5738, status: "verified", verifiedOn: "2026-11-22", licence: "FSSAI reg. on file",
    checks: {licence: true, location: true, visit: true, prices: true},
    about: "Evening food stall known for butter masala dosa and fresh chutneys on the VV Puram food street.",
    products: [{name:"Butter masala dosa",price:90},{name:"Thatte idli",price:50},{name:"Akki rotti",price:70},{name:"Filter coffee",price:25}],
    offers: [{title:"Free coffee with any 2 dosas on weekdays", until:"2026-12-31"}]
  },
  {
    id: "b3", name: "Fine Stitch Tailors", owner: "Sample owner", category: "Tailoring", locality: "Chickpete",
    address: "OTC Road, Chickpete, Bengaluru", phone: "90000 00003", hours: "10:00 am – 8:30 pm", since: 2012,
    lat: 12.9701, lng: 77.5779, status: "verified", verifiedOn: "2026-11-25", licence: "Udyam reg. on file",
    checks: {licence: true, location: true, visit: true, prices: true},
    about: "Blouse stitching, alterations and school uniform tailoring with 3-day delivery.",
    products: [{name:"Blouse stitching",price:450},{name:"Shirt alteration",price:120},{name:"Kurta stitching",price:650},{name:"Uniform set",price:900}],
    offers: []
  },
  {
    id: "b4", name: "Amma's Home Bakes", owner: "Sample owner", category: "Home bakery", locality: "Gandhi Bazaar",
    address: "DVG Road (home kitchen), Basavanagudi, Bengaluru", phone: "90000 00004", hours: "Orders 9:00 am – 7:00 pm", since: 2021,
    lat: 12.9431, lng: 77.5735, status: "pending", verifiedOn: "", licence: "FSSAI registration submitted",
    checks: {licence: true, location: true, visit: false, prices: false},
    about: "Eggless cakes, cookies and festival sweets baked to order from a home kitchen.",
    products: [{name:"Eggless chocolate cake (500 g)",price:450},{name:"Ragi cookies (250 g)",price:180},{name:"Coconut burfi (250 g)",price:220}],
    offers: [{title:"10% off on first order", until:"2027-02-28"}]
  },
  {
    id: "b5", name: "Kala Handicrafts", owner: "Sample owner", category: "Handicrafts", locality: "Chickpete",
    address: "Avenue Road Cross, Chickpete, Bengaluru", phone: "90000 00005", hours: "10:30 am – 8:00 pm", since: 2004,
    lat: 12.9684, lng: 77.5762, status: "verified", verifiedOn: "2026-11-28", licence: "Udyam reg. on file",
    checks: {licence: true, location: true, visit: true, prices: true},
    about: "Channapatna toys, brass lamps and hand-painted décor made by local artisans.",
    products: [{name:"Channapatna toy set",price:550},{name:"Brass diya (pair)",price:380},{name:"Painted wall plate",price:300}],
    offers: [{title:"Festival combo: toy set + diya pair for ₹850", until:"2027-01-15"}]
  },
  {
    id: "b6", name: "Mallige Flower Stall", owner: "Sample owner", category: "Flowers", locality: "Gandhi Bazaar",
    address: "Gandhi Bazaar flower market, Bengaluru", phone: "90000 00006", hours: "6:00 am – 9:00 pm", since: 1990,
    lat: 12.9456, lng: 77.5703, status: "verified", verifiedOn: "2026-11-21", licence: "Trade licence on file",
    checks: {licence: true, location: true, visit: true, prices: true},
    about: "Fresh jasmine, marigold and rose garlands; bulk orders for weddings and pujas.",
    products: [{name:"Jasmine string (1 maaru)",price:60},{name:"Marigold garland",price:120},{name:"Rose bunch (10)",price:150}],
    offers: []
  },
  {
    id: "b7", name: "Navarang Silks", owner: "Sample owner", category: "Textiles", locality: "Chickpete",
    address: "Mamulpet, Chickpete, Bengaluru", phone: "90000 00007", hours: "10:00 am – 9:00 pm", since: 1985,
    lat: 12.9712, lng: 77.5752, status: "pending", verifiedOn: "", licence: "GST no. submitted",
    checks: {licence: false, location: true, visit: false, prices: false},
    about: "Silk and cotton sarees, dress materials and wholesale fabric for small boutiques.",
    products: [{name:"Cotton saree",price:850},{name:"Silk saree",price:4500},{name:"Dress material (2.5 m)",price:600}],
    offers: [{title:"Wholesale rates for orders of 10+ pieces", until:"2027-03-31"}]
  },
  {
    id: "b8", name: "Vidya Stationers", owner: "Sample owner", category: "Stationery", locality: "SP Road",
    address: "SP Road, Bengaluru", phone: "90000 00008", hours: "9:30 am – 8:30 pm", since: 2001,
    lat: 12.9662, lng: 77.5818, status: "verified", verifiedOn: "2026-11-29", licence: "Udyam reg. on file",
    checks: {licence: true, location: true, visit: true, prices: true},
    about: "Notebooks, art supplies, printing and lamination for students near SP Road.",
    products: [{name:"Long notebook (6 pack)",price:240},{name:"Colour printout (per page)",price:10},{name:"Lamination (A4)",price:30}],
    offers: [{title:"Student discount 10% with college ID", until:"2027-05-31"}]
  }
];

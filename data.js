/* EDIT THIS FILE: your contact details and property listings */
const SITE = {
  phone: "+254142127744",            // WhatsApp number, digits only, with country code
  phoneShow: "0142127744", // shown on the site
  email: "murayaprimeproperties@gmail.com",        // email address
  address: "Nairobi, Kenya"
};

// Add a property by copying one block.
// image  = the cover photo shown on the card (e.g. images/plot1.jpg)
// images = (optional) all photos for the gallery, in order. If left out, the gallery shows just `image`.
//   e.g. images: ["images/house1-front.jpg", "images/house1-living.jpg", "images/house1-kitchen.jpg"]
// Optional pop-up details (all can be left out):
// details  = quick facts shown as boxes, e.g. { "Bedrooms": "5", "Plot size": "1/4 acre" }
// about    = longer description, one string per paragraph (if left out, `description` is used)
// features = bullet list shown vertically, one string per line
const PROPERTIES = [
 /*1*/ { name: "5-BEDROOM ALL-ENSUITE MAISONETTE", location: "KERARAPON DRIVE, ", area: "Kerarapon Drive", type: "House", status: "For sale", price: "KES 55,000,000", description: "A beautiful and spacious 5-bedroom maisonette, all bedrooms ensuite, set on a quarter-acre plot in a serene and well-developed neighbourhood along Kerarapon Drive.", image: "/images/image1.png", images: ["/images/image1.png", "/images/image2.png", "/images/image3.png","/images/image4.png","/images2/image55.webp","/images2/image56.webp","/images2/image57.webp","/images2/image58.webp","/images2/image59.webp","/images2/image60.webp","/images2/image61.webp","/images2/image62.webp","/images2/image63.webp","/images2/image64.webp","/images2/image65.webp","/images2/image66.webp","/images2/image67.webp","/images2/image68.webp","/images2/image69.webp","/images2/image70.webp"],
    /*details: { "Bedrooms": "5", "Bathrooms": "5 (all ensuite)", "Plot size": "1/4 acre", "Type": "Double storey" },*/
    about: ["", "Located in a peaceful, secure and well-organised neighbourhood Ideal for a family home or investment"],
    features: ["All 5 bedrooms ensuite", "Separate DSQ", "Spacious and well -designed living area", "Beautifully landscaped garden", "Sliding Main Gate", "Ample Parking Space","Tarmacked road all the way to the house"] },


/*2*/ { name: "4 BEDROOM ALL ENSUITE", location: "KERARAPON DRIVE", area: "Kerarapon Drive", type: "House", status: "For sale", price: "KES 45,000,000", description: "Modern 4-bedroom maisonette with all bedrooms ensuite plus DSQ sitting on a quarter-acre plot in kerarapon", image: "/images2/image99.webp", images: ["/images2/image99.webp", "/images/image6.png","/images2/image103.webp","/images2/image101.webp","/images2/image100.webp"],
features: ["Wonderful entrance walkway with both staircase and ramp", "Lounge area", "Dining Room", "Kitchen with an island, extractor hood", "Spacious pantry", "2 Master Bedrooms","Large balcony off the family dsq","Laundry Room with 2 sinks and storage cupboards","2*10,000  litres underground water tank","2*10,000 litres external water tank","5000 litres roof tank"] },


   /*3*/ { name: "Prime quarter-acre plot", location: "KERARAPON DRIVE", area: "Kerarapon Drive", type: "Land", status: "For sale", price: "KES 17,000,000", description: "Located in the presitigious Kerarapon Drive,this prime quarter-acre plot is surrounded by beautiful modern homes in a serene and secure environment.", image: "/images2/image12.webp",images: ["/images2/image12.webp", "/images2/image10.webp","/images2/image11.webp","/images2/image13.webp","/images2/image14.webp"],
  features: ["Cabro road access upto the plot", "Water and electricity available on site", "Ideal for residential development", "Beautiful,well developed environment","Ready for immediate development"] },
  
  
  /*4*/ { name: "9-BEDROOM HOME WITH DSQ", location: "KERARAPON DRIVE", area: "Kerarapon Drive", type: "House", status: "For sale", price: "KES 65,000,000", description: "Set on a quarter-acre plot in a secure area, this beautifully designed home offers spacious,private living.Ideal for families looking for elegance,space and versatility in the heart of Kerarapon drive", image: "/images2/image104.webp", images: ["/images2/image109.webp", "/images2/image107.webp","/images2/image110.webp","/images2/image108.webp","/images2/image105.webp","/images2/image111.webp"],
    features: ["8 en suite bedrooms", "Separate dining area", "Laundry Room", "Beautifully landscaped garden", "Perimeter wall", "Study Room","Walk in Closet","Guest Room","Beautiful Gazebo for relaxing","Landscaped main garden","Wooden Floor"] },


 /*5*/ { name: "3-BEDROOM BUNGALOW", location: "KERARAPON DRIVE", area: "Kerarapon Drive", type: "Apartment", status: "To let", price: "KES 120,000/ month", description: "Discover comfortable and secure living in this beautiful 3- bedroom bungalow,located in a highly secure  and well-maintained gated community along the kerarapon Drive", image: "/images2/image117.webp",images: ["/images2/image117.webp", "/images2/image116.webp","/images2/image114.webp","/images2/image113.webp","/images2/image114.webp","/images2/image115.webp"],
  features: ["Spacious 3-bedroom bungalow", "Master bedroom en-suite", "Separate one-bedroom DSQ with its own kitchen", "Dedicated office space,ideal for working from home", "Dog House", "Situated on a slightly larger than an eighth-acre plot"] },



 /*6*/ { name: "5-BEDROOM ALL-ENSUITE MAISONETTE", location: "KERARAPON DRIVE", area: "Kerarapon Drive", type: "House", status: "For sale", price: "KES 42,000,000", description: "A beautiful 5-bedroom all-ensuite maisonette located in a secure and well organized gated community along Kerarapon Drive", image: "/images2/image98.webp", images: ["/images2/image92.webp", "/images2/image84.webp","/images2/image87.webp","/images2/image90.webp","/images2/image89.webp","/images2/image77.webp","/images2/image91.webp","/images2/image88.webp","/images2/image93.webp"],
  features: ["5 en suite bedrooms", "Separate dining area", "Laundry Room", "Beautifully landscaped garden", "Perimeter wall", "Study Room","Walk in Closet","Guest Room","Beautiful Gazebo for relaxing","Landscaped main garden","Wooden Floor"] },
 
 
 /*7*/ { name: "AN EIGTH-ACRE PRIME PLOT", location: "KERARAPON DRIVE", area: "Kerarapon Drive", type: "Land", status: "For sale", price: "KES 11,500,000", description: "A rare opportunity to own a prine piece eighth-acre plot in one of Kerarapon Drive's desirable and well organised gated communities", image: "/images2/image15.webp", images: ["/images2/image17.webp", "/images2/image16.webp","/images2/image18.webp","/images2/image19.webp",],
features: ["Tarmac road right upto the plot", "Located in a secure,serene and well-organised gated community", "Surrounded by beautiful modern maisonnettes", "Ready to build plot","Ready title deed available","Excellent red soil","Peaceful and attractive residential neighbourhood","Great accessibility and a prestigious address","Ideal for building a modern family home or as a long-term investment"] },


/*8*/ { name: "KERARAPON DRIVE LAND ", location: "KERARAPON DRIVE", area: "Kerarapon Drive", type: "Land", status: "For sale", price: "KES 27,000,000", description: "A perfect location to build your dream home or invest in one of Nairobi's most desirable locations", image: "/images2/image1.webp", images: ["/images2/image1.webp", "/images2/image2.webp","/images2/image3.webp","/images2/image4.webp","/images2/image5.webp","/images2/image6.webp","/images2/image7.webp","/images2/image8.webp"],
features: ["Tarmac road right upto the plot", "Located in a secure,serene and well-organised gated community", "Surrounded by beautiful modern maisonnettes", "Ready to build plot","Ready title deed available","Excellent red soil","Peaceful and attractive residential neighbourhood","Great accessibility and a prestigious address","Ideal for building a modern family home or as a long-term investment"] },



 /*9*/{ name: "PRIME 4-ACRE LAND ", location: "KERARAPON DRIVE", area: "Kerarapon Drive", type: "Land", status: "For sale", price: "KES 55,000,000", description: "An excellent Investment Opportunity,Ideal for a private residence,a gated residential development,or other suitable investment projects", image: "/images2/image40.webp", images: ["/images2/image40.webp", "/images2/image39.webp","/images2/image41.webp","/images2/image42.webp","/images2/image43.webp","/images2/image44.webp"],
features: ["Tarmac road right upto the plot", "Located in a secure,serene and well-organised gated community", "Surrounded by beautiful modern maisonnettes", "Ready to build plot","Ready title deed available","Excellent red soil","Peaceful and attractive residential neighbourhood","Great accessibility and a prestigious address","Ideal for building a modern family home or as a long-term investment"] },



 /*10*/{ name: "PRIME EIGHTH-ACRE LAND ", location: "KERARAPON DRIVE", area: "Kerarapon Drive", type: "Land", status: "For sale", price: "KES 12,000,000", description: "Are you looking for a prime plot to build your dream home or make a real estate investment? This eighth-acre plot in Kerarapon Drive offers an excellent opportunity to secure land in a developing residential neighbourhood.", image: "/images2/image45.webp", images: ["/images2/image45.webp", "/images2/image46.webp","/images2/image47.webp","/images2/image48.webp","/images2/image49.webp","/images2/image50.webp","/images2/image51.webp","/images2/image52.webp","/images2/image53.webp"],
features: ["Prime location:situated within an upcoming gated community", "Convenient Access", "Essential Utilities:Water and electricity available on site", "Existing Structure:includes a mabati site house","Ready documents available","Investment Potential:Located in a developing area","Peaceful and attractive residential neighbourhood"] },



 /*11*/{ name: "A QUARTER-ACRE PRIME PLOT", location: "KERARAPON DRIVE", area:"Kerarapon Drive", type: "Land", status: "For sale", price: "KES 18,500,000", description: "An excellent opportunity to own a prime piece of quarter-acre plot situated in a secure,well-organised and highly sought after gated community in one of Kerarapon Drive", image: "/images2/image35.webp", images: ["/images2/image35.webp", "/images2/image34.webp","/images2/image36.webp","/images2/image37.webp","/images2/image38.webp","/images2/image39.webp",],
features: ["Tarmac road right upto the plot", "Located in a secure,serene and well-organised gated community", "Surrounded by beautiful modern maisonnettes", "Ready to build plot","Ready title deed available","Excellent red soil","Peaceful and attractive residential neighbourhood","Great accessibility and a prestigious address","Ideal for building a modern family home or as a long-term investment"] },  


 
/*12*/{ name: "PRIME RESIDENTIAL PLOT", location: "KERARAPON DRIVE", area: "Kerarapon Drive", type: "Land", status: "For sale", price: "KES 16,000,000(negotiable)", description: "An excellent opportunity to own a beautiful quarter-acre plot in the prestigious Kerarapon Drive neighbourhood", image: "/images2/image22.webp", images: ["/images2/image22.webp", "/images2/image20.webp","/images2/image21.webp","/images2/image23.webp","/images2/image24.webp","/images2/image25.webp","/images2/image26.webp","/images2/image27.webp","/images2/image28.webp","/images2/image29.webp","/images2/image30.webp"],
features: ["Tarmac road right upto the plot", "Located in a secure,serene and well-organised gated community", "Surrounded by beautiful modern maisonnettes", "Ready to build plot","Ready title deed available","Excellent red soil","Peaceful and attractive residential neighbourhood","Great accessibility and a prestigious address","Ideal for building a modern family home or as a long-term investment"] },


/*13*/ { name: "PRIME QUARTER-ACRE PLOT", location: "KERARAPON DRIVE", area: "Kerarapon Drive", type: "Land", status: "For sale", price: "KES 18,000,000", description: "A prime quarter-acre plot is available for sale in a peaceful,secure and well-developed neighbourhood", image: "/images2/image125.webp", images: ["/images2/image125.webp", "/images2/image124.webp","/images2/image126.webp","/images2/image127.webp","/images2/image128.webp","/images2/image129.webp",],
features: ["Flat,easily developed terrain", "Approximately 800 metres from the tarmac road", "Two convinient access routes-from Nairobi/Karen side and the Kerarapon side", "Ready and available documentation","Easy accessibility and connectivity","Surrounded by established and modern developments","Ideal for a private residence or investment"] },



/*14*/{ name: "PRIME QUARTER-ACRE PLOT FOR SALE", location: "KERARAPON DRIVE", area: "Kerarapon Drive", type: "Land", status: "For sale", price: "KES 24,000,000", description: "An excellent opportunity to own prime land in the prestigious Kerarapon Drive neighbourhood!", image: "/images2/image118.webp",images: ["/images2/image118.webp", "/images2/image119.webp","/images2/image1２０.webp","/images２/image１２１.webp"],
features: ["Located in a serene and well-developed gated community", "Water and electricity readily available on site", "Tarmac road right upto the plot", "Beautiful scenic views","Surronded by elegant,modern maisonnettes","Peaceful,secure and well-established neighbourhood","Ideal for building a luxurious family home or a valuable investment"] }

];
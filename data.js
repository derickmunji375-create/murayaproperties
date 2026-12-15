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
features: ["Located in a serene and well-developed gated community", "Water and electricity readily available on site", "Tarmac road right upto the plot", "Beautiful scenic views","Surronded by elegant,modern maisonnettes","Peaceful,secure and well-established neighbourhood","Ideal for building a luxurious family home or a valuable investment"] },

/*15*/{ name: "LUXURY 5-BEDROOM VILLA", location: "KAREN", area: "Karen", type: "Apartments", status: "For let", price: "KES 700,000/month", description: "Set on a generous half acre compound,this beautiful residence offers spacious interiors,manicured gardens,ample parking,and a peaceful environment.Perfect for families, diplomats,and excecutives seeking privacy,comfort,and refined living", image: "/images/image142.webp",images: ["/images/image142.webp", "/images/image131.webp","/images/image132.webp","/images/image133.webp","/images/image134.webp","/images/image135.webp","/images/image136.webp","/images/image137.webp","/images/image138.webp","/images/image139.webp","/images/image140.webp","/images/image141.webp"],
features: ["Spacious 5 bedroom villa",
   "Set on a generous half acre compound",
   "Generously sized living and dining areas",
    "Beautifully landscaped gardens",
    "Ample parking spaces",
    "Peaceful,secure and well-established neighbourhood",
    "Secure gated community"] },


    /*16*/{ name: "ELEGANT 1-BEDROOM BUNGALOW", location: "KAREN,NAIROBI", area: "Karen", type: "Apartments", status: "For let", price: "KES 60,000/month", description: "Discover refined living in the serene suburbs of Karen. This beautifully designed 1-bedroom bungalow offers a perfect blend of modern luxury, comfort and nature, just minutes from Waterfront Karen and nearby shopping centres.", image: "/images/image147.webp",images: ["/images/image147.webp", "/images/image145.webp","/images/image146.webp","/images/image147.webp"],
features: ["Spacious 1-bedroom layout with premium finishes.",
   "Modern open-plan kitchen.",
   "Expansive private garden, ideal for relaxation, barbecues and small events.",
    "Unique ziplining feature within the compound",
    "Bright interiors with plenty of natural light.",
    "Quiet, leafy and secure environment.",
    "Elegant driveway.",
  "High-speed internet",
"Backup water supply"] },


/*17*/{ name: "LUXURY 1-BEDROOM COTTAGE", location: "KAREN,NAIROBI", area: "Karen", type: "Apartments", status: "For let", price: "KES 50,000/month", description: "The property offers a comfortable and modern living environment, conveniently located near The Waterfront, leading schools, Galleria Mall and other essential social amenities.", image: "/images/image149.webp",images: ["/images/image149.webp", "/images/image151.webp","/images/image152.webp","/images/image153.webp","/images/image154.webp","/images/image155.webp"],
features: ["Elegant 1-bedroom cottage.",
   "Quiet and secure neighbourhood.",
   "Spacious fitted wardrobes.",
    "Beautiful interior finishes.",
    "Convenient location with easy access to social amenities"] },



    /*18*/{ name: "LUXURY 7-BEDROOM RESIDENCE", location: "KAREN,NAIROBI", area: "Karen", type: "Houses", status: "For sale", price: "KES 200,000,000", description: "An exceptional luxury residence sitting on 0.5 acre in the prestigious New Kitusuru Estate.", image: "/images/image156.webp",images: ["/images/image156.webp", "/images/image157.webp","/images/image158.webp","/images/image159.webp"],
features: ["7 spacious bedrooms, 5 ensuite, including a basement room.",
   "Spacious sunken lounge and dining area opening onto a glass-covered shed.",
   "Large master bedroom with a private balcony, walk-in closet and customised dressing table.",
    "Fully equipped gym, with an adjoining half-basement room suitable for a wine cellar or prayer room",
    "Detached guest house with two ensuite bedrooms and a balcony.",
    "Gazebo above the gym.",
  "Self-contained DSQ.",
"Beautiful formal garden and kitchen garden.",
"Fitted kitchen with two sinks, ironing counter, washing machine and pantry",
"Spacious backyard with a dhobi sink, counter and drying lines.",
"Fully automatic electric generator backup.",
"Ample parking for at least 5 vehicles, including one sheltered parking space.",
"Underground water storage capacity of 60,000 litres, plus reliable city council water supply.",
"99-year leasehold title dating from 1989."] } ,



/*19*/{ name: "LUXURY 5-BEDROOM MAISONETTE +2 DSQS", location: "KAREN,NAIROBI", area: "Karen", type: "Apartments", status: "For let", price: "KES 550,000/month", description: "Experience exceptional family living in this beautiful 5-bedroom all-ensuite maisonette, set within an exclusive half-acre estate in the prestigious Fair Acres neighbourhood, Karen.", image: "/images/image169.webp",images: ["/images/image169.webp","/images/image170.webp","/images/image160.webp", "/images/image161.webp","/images/image162.webp","/images/image163.webp","/images/image164.webp"],
features: ["5 spacious all-ensuite bedrooms.",
   "5 spacious all-ensuite bedrooms.",
   "High ceilings.",
    "Spacious family room.",
    "Walking closet.",
  "Modern Android 2.0 smart toilets.",
"Beautifully manicured garden.",
"Exclusive estate comprising only 10 units",
"Very private and peaceful surroundings."] },


/*20*/{ name: "STUNNING 3-BEDROOM BUNGALOW", location: "KAREN,NAIROBI", area: "Karen", type: "Apartments", status: "For let", price: "KES 200,000/month", description: "Experience comfortable and elegant living in this beautiful 3-bedroom bungalow, situated in a secure and serene gated community in the prestigious Karen neighbourhood.", image: "/images/image178.webp",images: ["/images/image178.webp","/images/image172.webp","/images/image173.webp","/images/image174.webp","/images/image175.webp","/images/image176.webp"],
features: ["3 spacious ensuite bedrooms.",
   "Beautifully manicured garden.",
   "Spacious sunken lounge.",
"Modern open-plan kitchen.",
"Common washroom.",
"Secure gated community.",
"Peaceful and private residential environment.",
"No pets allowed."] },



/*21*/{ name: "LUXURY 5-BEDROOM HOUSE", location: "KAREN,NAIROBI", area: "Karen", type: "Apartments", status: "For let", price: "KES 250,000/month", description: "Experience luxury, comfort and privacy in this beautiful five-bedroom residence located in the prestigious Karen neighbourhood.", image: "/images/image180.webp",images: ["/images/image180.webp","/images/image180.webp","/images/image181.webp","/images/image182.webp","/images/image183.webp","/images/image184.webp","/images/image185.webp","/images/image186.webp"],
features: ["5 spacious bedrooms",
   "Private compound",
   "Beautiful mature garden",
"Cozy fireplace",
"Generous living spaces",
"Excellent location, just minutes from Galleria Mall",
" Service charge included in the rent"] },



/*22*/{ name: "LUXURY 5-BEDROOM VILLA", location: "KAREN,NAIROBI", area: "Karen", type: "Apartments", status: "For let", price: "KES 550,000/month", description: "Discover elegant living in this beautiful 5-bedroom villa, situated in the prestigious Karen neighbourhood along Bogani Road.", image: "/images/image189.webp",images: ["/images/image189.webp","/images/image190.webp","/images/image187.webp","/images/image188.webp","/images/image191.webp"],
features: ["5 spacious, all-en-suite bedrooms.",
   "Separate DSQ.",
   "Beautifully fitted kitchen.",
"Private swimming pool.",
"Spacious and elegant living areas",
"Exclusive compound shared by only two houses.",
"Serene, secure and prestigious neighbourhood."] },



/*23*/{ name: "EXCLUSIVE 5-BEDROOM HOUSE FOR SALE ", location: "KAREN,NAIROBI", area: "Karen", type: "Houses", status: "For sale", price: "KES 70,000,000", description: "Discover an exceptional opportunity to own a beautiful residence in the prestigious Karen neighbourhood, conveniently located near Resurrection Garden, with direct access via a tarmac road.", image: "/images/image198.webp",images: ["/images/image198.webp","/images/image197.webp","/images/image196.webp","/images/image195.webp","/images/image194.webp","/images/image193.webp","/images/image192.webp"],
features: ["5 spacious all-en-suite bedrooms.",
   "Sitting on a generous 0.7-acre parcel.",
   "Prime Karen location.",
"Easily accessible via a tarmac road.",
"Spacious private compound",
"Ideal for luxury family living or redevelopment investment."] },



/*24*/{ name: " ELEGANT 4-BEDROOM ALL-ENSUITE HOUSE ", location: "NGONG,MATASIA", area: "Ngong", type: "Houses", status: "For sale", price: "KES 35,000,000", description: "Looking for a spacious, secure and beautifully maintained family home in a peaceful neighbourhood? This impressive 4-bedroom residence in Vet-Ngong offers comfort, privacy and excellent living standards.", image: "/images/image210.webp",images: ["/images/image210.webp","/images/image211.webp","/images/image212.webp","/images/image213.webp","/images/image214.webp"],
features: ["4 spacious bedrooms, all ensuite.",
   "Separate Servant's Quarter (SQ).",
   "Solar backup power system.",
"Modern water-heating system.",
"Dedicated study and prayer room.",
"Perimeter wall with electric security system.",
"CCTV surveillance for enhanced security.",
"Remote-controlled entrance gate.",
"Beautifully landscaped and well-maintained garden.",
"Ample parking space for more than 10 vehicles.",
"Set on a generous quarter-acre (¼ acre) plot."] },











];

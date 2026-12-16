const regions = [
  {
    "id": "US",
    "name": "American",
    "items": [
      {
        "id": "us-01",
        "name": "Tenderloin steak",
        "description": "Grilled tenderloin, mash and pan jus. Ask which meat is used.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Beefsteak",
        "directPhoto": [
          "https://static.wixstatic.com/media/0dbaf7_d3c40edbda2045379c304919a1198ea5~mv2.jpg/v1/fill/w_980%2Ch_977%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_auto/0dbaf7_d3c40edbda2045379c304919a1198ea5~mv2.jpg",
          "https://www.corktucson.com/menus?menu=dinner-menu",
          "The Cork Tucson"
        ],
        "kind": "main"
      },
      {
        "id": "us-02",
        "name": "Philly cheesesteak",
        "description": "Thin-sliced meat, onions and melted cheese on a soft roll.",
        "diet": "N",
        "flavor": "creamy",
        "photoTitle": "Cheesesteak",
        "directPhoto": [
          "https://static.wixstatic.com/media/754773_0732d062154d4bc4b197c413a2844178~mv2.jpg/v1/fill/w_980%2Ch_668%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_auto/754773_0732d062154d4bc4b197c413a2844178~mv2.jpg",
          "https://www.tollmanjoes.com/copy-of-menu?menu=our-menu",
          "Toll Man Joe’s"
        ],
        "kind": "snack"
      },
      {
        "id": "us-03",
        "name": "Texas smoked brisket",
        "description": "Slow-smoked meat with a smoky crust; choose a lean cut.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Brisket",
        "directPhoto": [
          "https://mccormick.widen.net/content/dqwrpjkvbo/jpeg/texas_mustard_rubbed_brisket_2000x1125.jpg?anchor=0%2C0&color=ffffffff&crop=true&h=774&q=80&u=bqzncj&w=1376",
          "https://www.mccormick.com/blogs/frenchs-recipes/texas-mustard-rubbed-brisket",
          "McCormick"
        ],
        "specificPhoto": true,
        "kind": "main"
      },
      {
        "id": "us-04",
        "name": "Chicago deep-dish pizza",
        "description": "Thick tomato-and-cheese pie; choose a vegetable filling.",
        "diet": "V",
        "flavor": "rich",
        "photoTitle": "Chicago-style pizza",
        "directPhoto": [
          "https://media-cdn.tripadvisor.com/media/photo-s/1c/3a/51/42/photo0jpg.jpg",
          "https://www.tripadvisor.com/Restaurant_Review-g35805-d427880-Reviews-Giordano_s-Chicago_Illinois.html",
          "Tripadvisor"
        ],
        "kind": "main"
      },
      {
        "id": "us-05",
        "name": "Nashville hot chicken",
        "description": "Crispy, cayenne-spiced chicken; ask for less oil.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Hot chicken",
        "directPhoto": [
          "https://www.andy-cooks.com/cdn/shop/articles/20231121023810-andy-20cooks-20-20nashville-20hot-20chicken.jpg?v=1753774371",
          "https://www.andy-cooks.com/blogs/recipes/hot-chicken",
          "Andy Cooks"
        ],
        "kind": "main"
      },
      {
        "id": "us-06",
        "name": "Cajun jambalaya",
        "description": "Spiced rice with chicken, sausage or seafood.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Jambalaya",
        "kind": "main"
      },
      {
        "id": "us-07",
        "name": "New England clam chowder",
        "description": "Creamy clam, potato and herb soup.",
        "diet": "N",
        "flavor": "creamy",
        "photoTitle": "Clam chowder",
        "kind": "main"
      },
      {
        "id": "us-08",
        "name": "Louisiana seafood boil",
        "description": "Shellfish, corn and potatoes with Cajun seasoning.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Seafood boil",
        "kind": "main"
      },
      {
        "id": "us-09",
        "name": "Buffalo chicken wings",
        "description": "Tangy hot sauce, celery and blue cheese dip.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Buffalo wing",
        "kind": "snack",
        "new": true
      },
      {
        "id": "us-10",
        "name": "New York pastrami sandwich",
        "description": "Pepper-crusted smoked meat, rye and mustard.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Pastrami on rye",
        "kind": "snack",
        "new": true
      },
      {
        "id": "us-11",
        "name": "Chicken pot pie",
        "description": "Creamy chicken and vegetable filling under flaky pastry.",
        "diet": "N",
        "flavor": "creamy",
        "photoTitle": "Pot pie",
        "kind": "main",
        "new": true,
        "specificPhoto": true
      },
      {
        "id": "us-12",
        "name": "New York-style bagel with cream cheese",
        "description": "Chewy toasted bagel with a savoury cream cheese filling.",
        "diet": "V",
        "flavor": "creamy",
        "photoTitle": "Bagel and cream cheese",
        "kind": "snack",
        "new": true,
        "specificPhoto": true
      }
    ]
  },
  {
    "id": "GB",
    "name": "British & Irish",
    "items": [
      {
        "id": "gb-01",
        "name": "Sunday roast",
        "description": "Roasted meat, Yorkshire pudding, vegetables and gravy.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Sunday roast",
        "directPhoto": [
          "https://www.highlandcoasthotels.com/assets/images/_2000xAUTO_crop_center-center_none/sunday-roast.jpg",
          "https://www.highlandcoasthotels.com/dining",
          "Highland Coast Hotels"
        ],
        "kind": "main"
      },
      {
        "id": "gb-02",
        "name": "Tenderloin Wellington",
        "description": "Meat and mushroom duxelles wrapped in pastry.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Beef Wellington",
        "directPhoto": [
          "https://resizer.otstatic.com/v2/photos/huge/1/87589859.jpg",
          "https://www.opentable.ca/r/the-butternut-tree-edmonton",
          "The Butternut Tree"
        ],
        "kind": "main"
      },
      {
        "id": "gb-03",
        "name": "Full English breakfast",
        "description": "Eggs, sausages, beans, mushrooms and toast.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Full breakfast",
        "directPhoto": [
          "https://baconbythebox.b-cdn.net/wp-content/uploads/2023/12/full-english-breakfast.jpg.webp",
          "https://baconbythebox.com/blog/how-to-make-a-full-english-breakfast/",
          "Bacon by the Box"
        ],
        "kind": "main"
      },
      {
        "id": "gb-04",
        "name": "Shepherd’s pie",
        "description": "Minced lamb, gravy and baked mashed potatoes.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Shepherd's pie",
        "directPhoto": [
          "https://myhomemaderecipe.com/assets/images/Shepherd-s-Pie-hero.jpg?w=480",
          "https://myhomemaderecipe.com/recipes/classic-shepherds-pie",
          "Recipe reference"
        ],
        "kind": "main",
        "alternates": [
          [
            "https://image.idntimes.com/post/20250915/vecteezy_shepherd-s-pie-with-beef-and-vegetables_47104174_cf5cdee7-8073-4ca5-862f-1fd386d3c7e3.jpg",
            "https://www.idntimes.com/food/recipe/5-tips-membuat-shepherd-s-pie-dengan-lapisan-kentang-creamy-dan-daging-gurih-01-fspn2-npvgqw",
            "IDN Times"
          ]
        ]
      },
      {
        "id": "gb-05",
        "name": "Fish and chips",
        "description": "Battered fish, chunky chips and tartar sauce.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Fish and chips",
        "directPhoto": [
          "https://hearsaygastrolounge.com/assets/locations/tavern/Fish%20%26%20Chips.png",
          "https://hearsaygastrolounge.com/locations/tavern",
          "Hearsay"
        ],
        "kind": "main"
      },
      {
        "id": "gb-06",
        "name": "Bangers and mash",
        "description": "Sausages, creamy potatoes and onion gravy.",
        "diet": "N",
        "flavor": "creamy",
        "photoTitle": "Bangers and mash",
        "kind": "main"
      },
      {
        "id": "gb-07",
        "name": "Mushroom & leek pie",
        "description": "Savory vegetable pie with a creamy filling.",
        "diet": "V",
        "flavor": "creamy",
        "photoTitle": "Mushroom pie",
        "kind": "main",
        "specificPhoto": true
      },
      {
        "id": "gb-08",
        "name": "Irish lamb stew",
        "description": "Tender lamb, potatoes and carrots in a savory broth.",
        "diet": "N",
        "flavor": "light",
        "photoTitle": "Irish stew",
        "kind": "main"
      },
      {
        "id": "gb-09",
        "name": "Welsh rarebit",
        "description": "Toasted bread with a savoury mustard-cheese sauce.",
        "diet": "V",
        "flavor": "creamy",
        "photoTitle": "Welsh rarebit",
        "kind": "snack",
        "new": true
      },
      {
        "id": "gb-10",
        "name": "Cornish pasty",
        "description": "Baked pastry packed with meat, potato and onion.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Pasty",
        "kind": "snack",
        "new": true
      },
      {
        "id": "gb-11",
        "name": "Chicken tikka masala (British style)",
        "description": "Grilled chicken in a creamy, mildly spicy tomato sauce.",
        "diet": "N",
        "flavor": "creamy",
        "photoTitle": "Chicken tikka masala",
        "kind": "main",
        "new": true
      }
    ]
  },
  {
    "id": "IN",
    "name": "Regional Indian",
    "items": [
      {
        "id": "in-01",
        "name": "Kashmiri wazwan",
        "description": "Traditional feast; try rista, gushtaba and haak.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Wazwan",
        "kind": "main"
      },
      {
        "id": "in-02",
        "name": "Lucknowi galouti kebab",
        "description": "Delicate, finely minced spiced meat kebab.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Galouti kebab",
        "kind": "snack"
      },
      {
        "id": "in-03",
        "name": "Champaran handi mutton",
        "description": "Slow-cooked mutton with whole garlic and spices.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Champaran meat",
        "kind": "main"
      },
      {
        "id": "in-04",
        "name": "Kerala parotta & buff roast",
        "description": "Layered bread with spiced buffalo meat; ask for less oil.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Beef fry",
        "kind": "main",
        "specificPhoto": true
      },
      {
        "id": "in-05",
        "name": "Hyderabadi haleem",
        "description": "Slow-cooked meat, wheat and lentils.",
        "diet": "N",
        "flavor": "creamy",
        "photoTitle": "Hyderabadi haleem",
        "kind": "main"
      },
      {
        "id": "in-06",
        "name": "Mangalorean chicken ghee roast",
        "description": "Tangy red chilli and spice roast; request a modest amount of ghee.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Ghee roast",
        "kind": "main"
      },
      {
        "id": "in-07",
        "name": "Bengali kosha mangsho",
        "description": "Slow-cooked mutton in a deep, spiced gravy.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Kosha mangsho",
        "kind": "main"
      },
      {
        "id": "in-08",
        "name": "Assamese masor tenga",
        "description": "Light, tangy fish curry.",
        "diet": "N",
        "flavor": "light",
        "photoTitle": "Masor tenga",
        "kind": "main",
        "directPhoto": [
          "https://c.ndtvimg.com/2026-05/0bfa2cp_assamese-dishes_625x300_14_May_26.jpeg?im=FeatureCrop%2Calgorithm%3Ddnn%2Cwidth%3D384%2Cheight%3D384",
          "https://food.ndtv.com/food-drinks/5-traditional-assamese-recipes-that-keep-the-heat-away-11495233",
          "NDTV Food"
        ],
        "alternates": [],
        "specificPhoto": true
      },
      {
        "id": "in-09",
        "name": "Naga smoked pork",
        "description": "Smoked pork with bamboo shoots and regional chillies.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Naga cuisine",
        "specificPhoto": true,
        "kind": "main",
        "directPhoto": [
          "https://res.cloudinary.com/dffpmspl1/image/upload/v1771248020/Screenshot_20260215-161913_Instagram_lxxeym.png",
          "https://chefforecipes.com/recipes/smoked-pork-bamboo-shoot",
          "Cheffo"
        ]
      },
      {
        "id": "in-10",
        "name": "Meghalaya jadoh",
        "description": "Khasi-style rice cooked with meat and spices.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Jadoh",
        "kind": "main"
      },
      {
        "id": "in-11",
        "name": "Goan pork vindaloo",
        "description": "Tangy vinegar and chilli-based pork curry.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Vindaloo",
        "kind": "main"
      },
      {
        "id": "in-12",
        "name": "Chettinad chicken",
        "description": "Peppery, aromatic South Indian chicken.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Chicken Chettinad",
        "kind": "main"
      },
      {
        "id": "in-13",
        "name": "Rajasthani laal maas",
        "description": "Mutton cooked with red chillies.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Laal maas",
        "directPhoto": [
          "https://wanderon-images.gumlet.io/gallery/new/2025/09/08/1757278507447-laal-maas.jpg",
          "https://wanderon.in/blogs/famous-foods-of-rajasthan",
          "WanderOn"
        ],
        "kind": "main"
      },
      {
        "id": "in-14",
        "name": "Bihari litti chokha",
        "description": "Roasted sattu-stuffed dough with mashed vegetables.",
        "diet": "V",
        "flavor": "light",
        "photoTitle": "Litti chokha",
        "kind": "main"
      },
      {
        "id": "in-15",
        "name": "Kashmiri nadru yakhni",
        "description": "Lotus stem in a delicate yogurt-based gravy.",
        "diet": "V",
        "flavor": "creamy",
        "photoTitle": "Nadru yakhni",
        "directPhoto": [
          "https://static.toiimg.com/thumb/55578790.cms?height=800&imgsize=336991&width=800",
          "https://recipes.timesofindia.com/recipes/nadir-yakhni-by-pankaj-bhadouria/rs55578790.cms",
          "Times Food"
        ],
        "kind": "main",
        "alternates": [
          [
            "https://i.cdn.newsbytesapp.com/hn/images/l32020260519161223.png",
            "https://hindi.newsbytesapp.com/news/lifestyle/kashmiri-nadru-yakhni-recipe-to-make-for-your-loved-ones/story",
            "NewsBytes"
          ]
        ],
        "specificPhoto": true
      },
      {
        "id": "in-16",
        "name": "Gujarati undhiyu",
        "description": "Winter vegetables and fenugreek dumplings; ask for a less oily version.",
        "diet": "V",
        "flavor": "rich",
        "photoTitle": "Undhiyu",
        "kind": "main"
      },
      {
        "id": "in-17",
        "name": "Dahi ke kebab",
        "description": "Soft spiced hung-curd patties with green chutney.",
        "diet": "V",
        "flavor": "creamy",
        "photoTitle": "Dahi ke kebab",
        "kind": "snack",
        "new": true,
        "specificPhoto": true
      },
      {
        "id": "in-18",
        "name": "Kashmiri tabak maaz",
        "description": "Tender lamb ribs finished crisp; a richer occasional treat.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Tabak maaz",
        "kind": "snack",
        "new": true
      },
      {
        "id": "in-19",
        "name": "Bengali fish paturi",
        "description": "Mustard-coated fish steamed in banana leaf.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Paturi",
        "kind": "main",
        "new": true,
        "specificPhoto": true,
        "directPhoto": [
          "https://bengalibigfish.com/paturi.png",
          "https://bengalibigfish.com/",
          "Bengali BigFish"
        ]
      },
      {
        "id": "in-20",
        "name": "Malabar chicken biryani",
        "description": "Fragrant short-grain rice, chicken and warm spices.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Thalassery biryani",
        "kind": "main",
        "new": true
      },
      {
        "id": "in-21",
        "name": "Andhra gongura chicken",
        "description": "Chicken with tangy sorrel leaves and green chillies.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Gongura chicken",
        "kind": "main",
        "new": true,
        "directPhoto": [
          "https://images.deliveryhero.io/image/talabat/MenuItems/Andhra_gongura_Chicken638947320181099627.jpg",
          "https://www.talabat.com/uae/premium-biryani",
          "Talabat"
        ]
      },
      {
        "id": "in-22",
        "name": "Pesarattu",
        "description": "Crisp green gram dosa with ginger chutney.",
        "diet": "V",
        "flavor": "light",
        "photoTitle": "Pesarattu",
        "kind": "snack",
        "new": true
      },
      {
        "id": "in-23",
        "name": "Patra (alu vadi)",
        "description": "Steamed colocasia leaf rolls with spiced gram flour.",
        "diet": "V",
        "flavor": "spicy",
        "photoTitle": "Patra (food)",
        "kind": "snack",
        "new": true,
        "specificPhoto": true
      },
      {
        "id": "in-24",
        "name": "Himachali siddu",
        "description": "Steamed bread with a savoury walnut or lentil filling.",
        "diet": "V",
        "flavor": "light",
        "photoTitle": "Siddu",
        "kind": "snack",
        "new": true,
        "directPhoto": [
          "https://www.puremart.in/images/recipes/103-himachali-siddu-recipe-1779084355.jpeg",
          "https://www.puremart.in/recipes/traditional-himachali-siddu-recipe-kashmiri-walnut/103/",
          "PureMart"
        ],
        "specificPhoto": true
      }
    ]
  },
  {
    "id": "TH",
    "name": "Thai",
    "items": [
      {
        "id": "th-01",
        "name": "Pad Thai",
        "description": "Tamarind rice noodles with egg, peanuts and prawns or chicken.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Pad thai",
        "kind": "main"
      },
      {
        "id": "th-02",
        "name": "Tom yum goong",
        "description": "Hot, sour and aromatic prawn soup.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Tom yum",
        "kind": "main"
      },
      {
        "id": "th-03",
        "name": "Thai green curry",
        "description": "Coconut milk, herbs and green chillies; choose tofu and a vegetarian curry paste.",
        "diet": "V",
        "flavor": "creamy",
        "photoTitle": "Green curry",
        "kind": "main"
      },
      {
        "id": "th-04",
        "name": "Massaman curry",
        "description": "Coconut curry with potatoes, spices and meat.",
        "diet": "N",
        "flavor": "creamy",
        "photoTitle": "Massaman curry",
        "kind": "main"
      },
      {
        "id": "th-05",
        "name": "Khao soi",
        "description": "Northern Thai coconut curry noodles, usually with chicken.",
        "diet": "N",
        "flavor": "creamy",
        "photoTitle": "Khao soi",
        "directPhoto": [
          "https://static.wixstatic.com/media/b7b99e_d27997e5964844c79499c24922c7584d~mv2.png/v1/fill/w_980%2Ch_980%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/b7b99e_d27997e5964844c79499c24922c7584d~mv2.png",
          "https://www.traveldeals.com/blogs/chiang-mai-food-guide-must-try-dishes",
          "TravelDeals"
        ],
        "kind": "main"
      },
      {
        "id": "th-06",
        "name": "Pad kra pao",
        "description": "Holy basil and chilli stir-fry, often with a fried egg.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Phat kaphrao",
        "kind": "main"
      },
      {
        "id": "th-07",
        "name": "Som tam",
        "description": "Green papaya, lime and chilli; ask for no fish sauce or added sugar.",
        "diet": "V",
        "flavor": "spicy",
        "photoTitle": "Som tam",
        "kind": "main"
      },
      {
        "id": "th-08",
        "name": "Moo ping",
        "description": "Grilled marinated pork skewers.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Mu ping",
        "kind": "snack"
      },
      {
        "id": "th-09",
        "name": "Larb gai",
        "description": "Minced chicken salad with lime, herbs and toasted rice.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Larb",
        "kind": "main"
      },
      {
        "id": "th-10",
        "name": "Pad see ew",
        "description": "Wide rice noodles with greens, egg and savory soy sauce.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Phat si-io",
        "kind": "main"
      },
      {
        "id": "th-11",
        "name": "Chicken satay",
        "description": "Grilled skewers with creamy peanut dipping sauce.",
        "diet": "N",
        "flavor": "creamy",
        "photoTitle": "Satay",
        "kind": "snack",
        "new": true,
        "directPhoto": [
          "https://itsonly.recipes/images/recipeimages/thai-chicken-satay.webp",
          "https://itsonly.recipes/view/thai-chicken-satay",
          "ItsOnly Recipes"
        ],
        "specificPhoto": true
      },
      {
        "id": "th-12",
        "name": "Tom kha gai",
        "description": "Fragrant coconut chicken soup with galangal and lime.",
        "diet": "N",
        "flavor": "creamy",
        "photoTitle": "Tom kha gai",
        "kind": "main",
        "new": true
      },
      {
        "id": "th-13",
        "name": "Thai fresh spring rolls",
        "description": "Rice paper, herbs and crisp vegetables with dipping sauce.",
        "diet": "V",
        "flavor": "light",
        "photoTitle": "Fresh spring roll",
        "kind": "snack",
        "new": true,
        "specificPhoto": true
      },
      {
        "id": "th-14",
        "name": "Khao man gai",
        "description": "Poached chicken, fragrant rice and ginger-chilli sauce.",
        "diet": "N",
        "flavor": "light",
        "photoTitle": "Hainanese chicken rice",
        "kind": "main",
        "new": true,
        "specificPhoto": true
      },
      {
        "id": "th-15",
        "name": "Thai prawn glass noodles (goong ob woon sen)",
        "description": "Prawns and glass noodles steamed with ginger and pepper.",
        "diet": "N",
        "flavor": "light",
        "photoTitle": "Goong ob woon sen",
        "kind": "main",
        "new": true,
        "directPhoto": [
          "https://assets.bucketlistly.blog/sites/639b26afb83a540004858288/content_entry639b2d4bb83a54000485828d/647003f0fb0e1c0002ceba98/files/thai-authentic-shrimp-and-glass-noodles-header-img.jpg",
          "https://www.mintsmeals.com/posts/thai-authentic-shrimp-and-glass-noodles",
          "Mints Meals"
        ],
        "specificPhoto": true
      }
    ]
  },
  {
    "id": "KR",
    "name": "Korean",
    "items": [
      {
        "id": "kr-01",
        "name": "Korean BBQ",
        "description": "Tabletop grilled meat, lettuce wraps and banchan.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Korean barbecue",
        "kind": "main"
      },
      {
        "id": "kr-02",
        "name": "Bibimbap",
        "description": "Rice, vegetables, egg and gochujang; try the vegetable version.",
        "diet": "E",
        "flavor": "spicy",
        "photoTitle": "Bibimbap",
        "kind": "main"
      },
      {
        "id": "kr-03",
        "name": "Tteokbokki",
        "description": "Chewy rice cakes in chilli sauce, often with fish cakes; ask for less sugar.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Tteokbokki",
        "kind": "snack"
      },
      {
        "id": "kr-04",
        "name": "Korean fried chicken",
        "description": "Crispy double-fried chicken; try the dry, savory seasoning.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Korean fried chicken",
        "kind": "main"
      },
      {
        "id": "kr-05",
        "name": "Korean bossam",
        "description": "Boiled pork slices with lettuce, kimchi and savory dipping sauce.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Bossam (food)",
        "kind": "main"
      },
      {
        "id": "kr-06",
        "name": "Kimchi jjigae",
        "description": "Spicy fermented cabbage and tofu stew.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Kimchi-jjigae",
        "kind": "main"
      },
      {
        "id": "kr-07",
        "name": "Jajangmyeon",
        "description": "Noodles in savory black bean sauce, often with pork.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Jajangmyeon",
        "kind": "main"
      },
      {
        "id": "kr-08",
        "name": "Japchae",
        "description": "Sweet potato glass noodles, mushrooms and vegetables; choose meat-free.",
        "diet": "V",
        "flavor": "light",
        "photoTitle": "Japchae",
        "kind": "main"
      },
      {
        "id": "kr-09",
        "name": "Sundubu jjigae",
        "description": "Spicy soft tofu stew with egg or seafood.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Sundubu-jjigae",
        "kind": "main"
      },
      {
        "id": "kr-10",
        "name": "Kimbap",
        "description": "Rice rolls with vegetables, egg and seaweed.",
        "diet": "E",
        "flavor": "light",
        "photoTitle": "Gimbap",
        "kind": "snack"
      },
      {
        "id": "kr-11",
        "name": "Rosé tteokbokki",
        "description": "Chewy rice cakes in a creamy gochujang sauce; can be a little sweet.",
        "diet": "N",
        "flavor": "creamy",
        "photoTitle": "South Korean rosé sauce",
        "kind": "snack",
        "new": true,
        "directPhoto": [
          "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/rose_tteokbokki_sauce.jpg",
          "https://www.snapcalorie.com/nutrition/rose_tteokbokki_sauce_nutrition.html",
          "SnapCalorie"
        ],
        "specificPhoto": true
      },
      {
        "id": "kr-12",
        "name": "Mandu",
        "description": "Korean dumplings with meat and vegetable filling, steamed or pan-seared.",
        "diet": "N",
        "flavor": "light",
        "photoTitle": "Mandu (food)",
        "kind": "snack",
        "new": true,
        "directPhoto": [
          "https://image.idntimes.com/post/20230111/meal-5589923-960-720-5f33a6106b7b2abdfec00ff311918826-4fada7594fd26e495594bc9920025cc9.jpg",
          "https://www.idntimes.com/food/diet/tips-simpel-membuat-mandu-c1c2-01-tdp64-wdzqrl",
          "IDN Times"
        ]
      },
      {
        "id": "kr-13",
        "name": "Haemul pajeon",
        "description": "Savoury scallion pancake with seafood.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Pajeon",
        "kind": "snack",
        "new": true
      },
      {
        "id": "kr-14",
        "name": "Dakgalbi",
        "description": "Spicy chicken, cabbage and rice cakes cooked together.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Dak-galbi",
        "kind": "main",
        "new": true
      },
      {
        "id": "kr-15",
        "name": "Gyeran jjim",
        "description": "Soft, fluffy Korean steamed egg custard.",
        "diet": "E",
        "flavor": "light",
        "photoTitle": "Gyeran-jjim",
        "kind": "snack",
        "new": true
      }
    ]
  },
  {
    "id": "CN",
    "name": "Chinese & American-Chinese",
    "items": [
      {
        "id": "cn-01",
        "name": "Takeout chow mein",
        "description": "Savory wok noodles in a classic folded paper carton.",
        "diet": "V",
        "flavor": "rich",
        "photoTitle": "Chow mein",
        "kind": "main",
        "specificPhoto": true
      },
      {
        "id": "cn-02",
        "name": "Sichuan dry chilli chicken (laziji)",
        "description": "Chicken tossed with dried chillies and Sichuan pepper; request less oil.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Laziji",
        "kind": "main"
      },
      {
        "id": "cn-03",
        "name": "Peking duck",
        "description": "Crisp-skinned duck with pancakes, cucumber and sauce.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Peking duck",
        "kind": "main"
      },
      {
        "id": "cn-04",
        "name": "Xiao long bao",
        "description": "Delicate steamed dumplings filled with hot broth.",
        "diet": "N",
        "flavor": "light",
        "photoTitle": "Xiaolongbao",
        "directPhoto": [
          "https://static.wixstatic.com/media/b7b99e_266133ecc6014d6aaacd363e0cbca8cd~mv2.png/v1/fill/w_1000%2Ch_1000%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01/b7b99e_266133ecc6014d6aaacd363e0cbca8cd~mv2.png",
          "https://www.traveldeals.com/blogs/our-favorite-places-to-eat-in-shanghai",
          "TravelDeals"
        ],
        "kind": "snack"
      },
      {
        "id": "cn-05",
        "name": "Sichuan hot pot",
        "description": "Cook meat and vegetables in a spicy communal broth; choose a lighter base.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Hot pot",
        "kind": "main",
        "specificPhoto": true
      },
      {
        "id": "cn-06",
        "name": "Mapo tofu",
        "description": "Soft tofu with Sichuan pepper and chilli, traditionally with minced meat.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Mapo tofu",
        "kind": "main"
      },
      {
        "id": "cn-07",
        "name": "Dan dan noodles",
        "description": "Noodles with sesame, chilli and minced meat.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Dandan noodles",
        "kind": "main"
      },
      {
        "id": "cn-08",
        "name": "Kung pao chicken",
        "description": "Chicken, dried chillies and peanuts.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Kung Pao chicken",
        "kind": "main"
      },
      {
        "id": "cn-09",
        "name": "Biang biang noodles",
        "description": "Wide hand-pulled noodles with garlic and chilli; request less oil.",
        "diet": "V",
        "flavor": "spicy",
        "photoTitle": "Biangbiang noodles",
        "directPhoto": [
          "https://cdn.yamibuy.net/item/0beb70f8e3784f83ed731efd59c96e79_757x757.webp",
          "https://www.yami.com/zh/p/tomato-egg-noodles-tomato-beef-noodles-6-barrels-78g-85g-3pack-instant-noodles/3021169431",
          "Yami"
        ],
        "kind": "main"
      },
      {
        "id": "cn-10",
        "name": "Cantonese steamed fish",
        "description": "Delicate steamed fish with ginger, scallions and soy.",
        "diet": "N",
        "flavor": "light",
        "photoTitle": "Cantonese steamed fish",
        "kind": "main",
        "directPhoto": [
          "https://q7.itc.cn/q_70/images03/20250116/0e9bd6ef59c1464dbcd43e110460881d.jpeg",
          "https://www.sohu.com/a/849759292_121948403",
          "Sohu"
        ],
        "specificPhoto": true
      },
      {
        "id": "cn-11",
        "name": "Sheng jian bao",
        "description": "Shanghai pan-fried soup buns with a crisp base.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Shengjian mantou",
        "kind": "snack",
        "new": true
      },
      {
        "id": "cn-12",
        "name": "Har gow",
        "description": "Translucent Cantonese steamed shrimp dumplings.",
        "diet": "N",
        "flavor": "light",
        "photoTitle": "Har gow",
        "kind": "snack",
        "new": true
      },
      {
        "id": "cn-13",
        "name": "Char siu bao",
        "description": "Fluffy steamed buns filled with Cantonese barbecue pork; slightly sweet.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Cha siu bao",
        "kind": "snack",
        "new": true
      },
      {
        "id": "cn-14",
        "name": "Scallion pancakes",
        "description": "Flaky savoury spring-onion flatbread.",
        "diet": "V",
        "flavor": "rich",
        "photoTitle": "Cong you bing",
        "kind": "snack",
        "new": true,
        "directPhoto": [
          "https://mission-food.com/wp-content/uploads/2011/07/Chinese-Scallion-Pancakes-Featured.jpg",
          "https://mission-food.com/dim-sum-and-then-some-scallion-pancakes/",
          "Mission Food Adventure"
        ],
        "alternates": [
          [
            "https://media1.sitexo.com/cache/thumbs/5fdb4c9478957e0b8f400d90/0x0-none/kitajske_palacinke_z_mlado_cebulo01.jpg.webp",
            "https://www.zito.si/sl/izdelek/zito-kitajske-palacinke-z-mlado-cebulo-in-drobnjakom-moka-recepti",
            "Žito"
          ]
        ],
        "specificPhoto": true
      },
      {
        "id": "cn-15",
        "name": "Sichuan wontons in chilli oil",
        "description": "Silky pork wontons with spicy sauce; ask for less oil.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Hong you chao shou",
        "kind": "snack",
        "new": true
      },
      {
        "id": "cn-16",
        "name": "Hainanese chicken rice",
        "description": "Tender poached chicken with aromatic rice and chilli sauce.",
        "diet": "N",
        "flavor": "light",
        "photoTitle": "Hainanese chicken rice",
        "kind": "main",
        "new": true,
        "specificPhoto": true
      }
    ]
  },
  {
    "id": "MX",
    "name": "Mexican",
    "items": [
      {
        "id": "mx-01",
        "name": "Birria tacos",
        "description": "Slow-cooked meat tacos with a savory dipping broth.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Birria",
        "directPhoto": [
          "https://images.recetasmexas.com/images/recipes/1774517417422-tacos-de-birria-de-res-con-consome.webp",
          "https://recetasmexas.com/receta/tacos-de-birria-de-res-con-consome",
          "Recetas Mexas"
        ],
        "kind": "main"
      },
      {
        "id": "mx-02",
        "name": "Tacos al pastor",
        "description": "Marinated pork with onion, coriander and pineapple.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Al pastor",
        "kind": "main"
      },
      {
        "id": "mx-03",
        "name": "Enchiladas verdes",
        "description": "Filled tortillas with tangy green salsa and cheese.",
        "diet": "V",
        "flavor": "spicy",
        "photoTitle": "Enchilada",
        "kind": "main",
        "specificPhoto": true
      },
      {
        "id": "mx-04",
        "name": "Mole poblano",
        "description": "Meat with a complex sauce of chillies, spices and a little chocolate.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Mole poblano",
        "kind": "main"
      },
      {
        "id": "mx-05",
        "name": "Chilaquiles verdes",
        "description": "Tortilla chips in salsa with crema and egg.",
        "diet": "E",
        "flavor": "spicy",
        "photoTitle": "Chilaquiles",
        "kind": "main",
        "specificPhoto": true
      },
      {
        "id": "mx-06",
        "name": "Tamales",
        "description": "Steamed corn dough with a savory filling.",
        "diet": "V",
        "flavor": "light",
        "photoTitle": "Tamal",
        "kind": "snack"
      },
      {
        "id": "mx-08",
        "name": "Pozole rojo",
        "description": "Hearty red chilli and hominy soup with meat.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Pozole",
        "kind": "main",
        "specificPhoto": true
      },
      {
        "id": "mx-09",
        "name": "Chicken tinga tostadas",
        "description": "Crisp tortillas, smoky chipotle chicken, avocado and crema.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Tinga (dish)",
        "kind": "snack",
        "new": true,
        "directPhoto": [
          "https://savorarecipes.com/assets/chicken-tinga-tostadas-JjlzQDct.jpg",
          "https://savorarecipes.com/recipes/chicken-tinga-tostadas",
          "Savora Recipes"
        ],
        "specificPhoto": true
      },
      {
        "id": "mx-10",
        "name": "Quesadilla with mushrooms and Oaxaca cheese",
        "description": "Griddled tortilla with melted cheese and mushrooms.",
        "diet": "V",
        "flavor": "creamy",
        "photoTitle": "Quesadilla",
        "kind": "snack",
        "new": true,
        "specificPhoto": true,
        "directPhoto": [
          "https://s3.amazonaws.com/static.realcaliforniamilk.com/media/recipes_2/smoky-mushroom-oaxaca-quesadillas-paired-california-chardonnay.jpg",
          "https://www.realcaliforniamilk.com/recipe/smoky-mushroom-oaxaca-quesadillas-paired-california-chardonnay",
          "Real California Milk"
        ]
      },
      {
        "id": "mx-11",
        "name": "Poblano rajas con crema",
        "description": "Roasted poblano strips, onions and cream.",
        "diet": "V",
        "flavor": "creamy",
        "photoTitle": "Rajas con crema",
        "kind": "main",
        "new": true,
        "directPhoto": [
          "https://www.cookingcrusade.com/wp-content/uploads/media/02/95323755-rajas-con-crema-recipe-cookingcrusade-1024x1024.jpg",
          "https://www.cookingcrusade.com/recipes/rajas-con-crema-recipe/",
          "Recipe reference"
        ],
        "specificPhoto": true
      },
      {
        "id": "mx-12",
        "name": "Sopes with refried beans",
        "description": "Thick corn bases with beans, salsa and crema.",
        "diet": "V",
        "flavor": "creamy",
        "photoTitle": "Sope",
        "kind": "snack",
        "new": true,
        "specificPhoto": true
      },
      {
        "id": "mx-13",
        "name": "Baja fish tacos",
        "description": "Crisp fish, cabbage, lime and creamy chilli sauce.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Fish taco",
        "kind": "main",
        "new": true
      }
    ]
  },
  {
    "id": "JP",
    "name": "Japanese",
    "items": [
      {
        "id": "jp-01",
        "name": "Tonkotsu ramen",
        "description": "Creamy pork-bone broth, noodles and marinated egg.",
        "diet": "N",
        "flavor": "creamy",
        "photoTitle": "Tonkotsu ramen",
        "directPhoto": [
          "https://asiatiskarecept.se/japan/tonkotsu-ramen.webp",
          "https://asiatiskarecept.se/recept-japan/ramen/tonkotsu-ramen",
          "Asiatiska Recept"
        ],
        "kind": "main"
      },
      {
        "id": "jp-02",
        "name": "Japanese katsu curry",
        "description": "Crispy cutlet with a thick savory curry.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Katsu curry",
        "kind": "main"
      },
      {
        "id": "jp-03",
        "name": "Sushi & sashimi",
        "description": "Prepared rice and seafood, including raw fish at a reputable restaurant.",
        "diet": "N",
        "flavor": "light",
        "photoTitle": "Sushi",
        "kind": "main",
        "specificPhoto": true
      },
      {
        "id": "jp-04",
        "name": "Takoyaki",
        "description": "Savory octopus-filled batter balls.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Takoyaki",
        "kind": "snack"
      },
      {
        "id": "jp-05",
        "name": "Okonomiyaki",
        "description": "Cabbage-based savory pancake, often topped with meat.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Okonomiyaki",
        "kind": "main"
      },
      {
        "id": "jp-06",
        "name": "Unagi don",
        "description": "Grilled eel with rice and a savory-sweet glaze.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Unadon",
        "kind": "main"
      },
      {
        "id": "jp-07",
        "name": "Miso ramen",
        "description": "Savory fermented soybean broth with noodles and toppings.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Ramen",
        "kind": "main",
        "specificPhoto": true
      },
      {
        "id": "jp-08",
        "name": "Chawanmushi",
        "description": "Silky steamed savory egg custard, often with seafood.",
        "diet": "N",
        "flavor": "creamy",
        "photoTitle": "Chawanmushi",
        "kind": "main"
      },
      {
        "id": "jp-09",
        "name": "Yaki onigiri",
        "description": "Grilled rice balls with a crisp soy-seasoned crust.",
        "diet": "V",
        "flavor": "light",
        "photoTitle": "Yaki onigiri",
        "kind": "snack",
        "new": true,
        "directPhoto": [
          "https://tblg.k-img.com/restaurant/images/Rvw/249301/640x640_rect_4fd9bddd570ca3f700dbeba01c2c45b7.jpg",
          "https://tabelog.com/tokyo/A1313/A131301/13292426/",
          "Tabelog"
        ]
      },
      {
        "id": "jp-10",
        "name": "Gyoza",
        "description": "Japanese pan-seared dumplings with a crisp base and juicy filling.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Jiaozi",
        "kind": "snack",
        "new": true,
        "specificPhoto": true
      },
      {
        "id": "jp-11",
        "name": "Japanese karaage",
        "description": "Ginger-soy marinated crispy chicken bites.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Karaage",
        "kind": "snack",
        "new": true
      },
      {
        "id": "jp-12",
        "name": "Japanese omurice",
        "description": "Soft omelette over savoury seasoned rice; request less ketchup.",
        "diet": "E",
        "flavor": "creamy",
        "photoTitle": "Omurice",
        "kind": "main",
        "new": true
      }
    ]
  },
  {
    "id": "FR",
    "name": "French",
    "items": [
      {
        "id": "fr-01",
        "name": "French onion soup",
        "description": "Caramelized onion broth with toasted bread and melted cheese.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "French onion soup",
        "kind": "main"
      },
      {
        "id": "fr-02",
        "name": "Coq au vin",
        "description": "Chicken braised in wine, mushrooms and herbs.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Coq au vin",
        "kind": "main"
      },
      {
        "id": "fr-03",
        "name": "Bourguignon-style stew",
        "description": "Slow-braised red-wine meat stew; ask about locally lawful meat.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Beef bourguignon",
        "kind": "main"
      },
      {
        "id": "fr-04",
        "name": "Duck confit",
        "description": "Slow-cooked duck with crisp skin; rich rather than light.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Duck confit",
        "kind": "main"
      },
      {
        "id": "fr-05",
        "name": "Ratatouille",
        "description": "Tomato, zucchini, peppers and eggplant cooked with herbs.",
        "diet": "V",
        "flavor": "light",
        "photoTitle": "Ratatouille",
        "kind": "main"
      },
      {
        "id": "fr-06",
        "name": "Mushroom vol-au-vent",
        "description": "Flaky pastry filled with creamy mushrooms.",
        "diet": "V",
        "flavor": "creamy",
        "photoTitle": "Vol-au-vent",
        "specificPhoto": true,
        "kind": "main",
        "directPhoto": [
          "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/recipe_pics_v2/medium/mushroom_vol_au_vent.jpg",
          "https://www.snapcalorie.com/recipes/mushroom_vol_au_vent.html",
          "Illustrative reference"
        ]
      },
      {
        "id": "fr-07",
        "name": "Croque monsieur",
        "description": "Toasted ham and cheese sandwich with béchamel.",
        "diet": "N",
        "flavor": "creamy",
        "photoTitle": "Croque monsieur",
        "kind": "snack",
        "new": true
      },
      {
        "id": "fr-08",
        "name": "Galette complète",
        "description": "Buckwheat crêpe with egg, ham and cheese.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Galette complète",
        "kind": "main",
        "new": true,
        "specificPhoto": true
      }
    ]
  },
  {
    "id": "IT",
    "name": "Italian",
    "items": [
      {
        "id": "it-01",
        "name": "Neapolitan pizza",
        "description": "Wood-fired pizza with a soft center and airy crust.",
        "diet": "V",
        "flavor": "rich",
        "photoTitle": "Neapolitan pizza",
        "kind": "main"
      },
      {
        "id": "it-02",
        "name": "Traditional carbonara",
        "description": "Pasta with egg, pecorino and cured pork; no cream needed.",
        "diet": "N",
        "flavor": "creamy",
        "photoTitle": "Carbonara",
        "kind": "main"
      },
      {
        "id": "it-03",
        "name": "Ossobuco",
        "description": "Slow-braised shank with gremolata; ask which meat is used.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Ossobuco",
        "kind": "main"
      },
      {
        "id": "it-04",
        "name": "Risotto alla Milanese",
        "description": "Creamy saffron risotto, traditionally with meat stock.",
        "diet": "N",
        "flavor": "creamy",
        "photoTitle": "Risotto alla milanese",
        "kind": "main"
      },
      {
        "id": "it-05",
        "name": "Arancini",
        "description": "Crispy rice balls filled with cheese or mushrooms.",
        "diet": "V",
        "flavor": "rich",
        "photoTitle": "Arancini",
        "kind": "snack"
      },
      {
        "id": "it-06",
        "name": "Pasta alla Norma",
        "description": "Sicilian pasta with eggplant, tomato and ricotta salata.",
        "diet": "V",
        "flavor": "rich",
        "photoTitle": "Pasta alla Norma",
        "kind": "main"
      },
      {
        "id": "it-07",
        "name": "Gnocchi al gorgonzola",
        "description": "Pillowy potato dumplings with creamy blue cheese sauce.",
        "diet": "V",
        "flavor": "creamy",
        "photoTitle": "Gnocchi al gorgonzola",
        "kind": "main",
        "new": true,
        "specificPhoto": true
      },
      {
        "id": "it-08",
        "name": "Supplì",
        "description": "Roman rice croquettes with a molten mozzarella centre.",
        "diet": "V",
        "flavor": "rich",
        "photoTitle": "Supplì",
        "kind": "snack",
        "new": true
      },
      {
        "id": "it-09",
        "name": "Focaccia with rosemary",
        "description": "Airy oven-baked bread, herbs and sea salt; choose less oily versions.",
        "diet": "V",
        "flavor": "light",
        "photoTitle": "Focaccia",
        "kind": "snack",
        "new": true
      }
    ]
  },
  {
    "id": "EU",
    "name": "Other European",
    "items": [
      {
        "id": "eu-01",
        "name": "Georgian khachapuri",
        "description": "Boat-shaped bread filled with molten cheese, butter and egg.",
        "diet": "E",
        "flavor": "creamy",
        "photoTitle": "Khachapuri",
        "directPhoto": [
          "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/chachapuri_adjaruli.jpg",
          "https://www.snapcalorie.com/nutrition/chachapuri_adjaruli_nutrition.html",
          "SnapCalorie"
        ],
        "kind": "main",
        "specificPhoto": true
      },
      {
        "id": "eu-02",
        "name": "Swiss cheese fondue",
        "description": "Warm melted cheese with bread for dipping.",
        "diet": "V",
        "flavor": "creamy",
        "photoTitle": "Fondue",
        "kind": "main"
      },
      {
        "id": "eu-03",
        "name": "Spanish seafood paella",
        "description": "Saffron rice with seafood and a crisp base.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Paella",
        "kind": "main"
      },
      {
        "id": "eu-04",
        "name": "Hungarian goulash",
        "description": "Paprika-spiced meat and vegetable stew.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Goulash",
        "kind": "main"
      },
      {
        "id": "eu-05",
        "name": "Wiener schnitzel",
        "description": "Thin breaded cutlet; look for a lawful local meat alternative.",
        "diet": "N",
        "flavor": "rich",
        "photoTitle": "Wiener schnitzel",
        "kind": "main"
      },
      {
        "id": "eu-06",
        "name": "Spanish patatas bravas",
        "description": "Crisp potatoes with smoky spicy sauce and optional aioli.",
        "diet": "V",
        "flavor": "spicy",
        "photoTitle": "Patatas bravas",
        "kind": "snack",
        "new": true
      },
      {
        "id": "eu-07",
        "name": "Polish pierogi ruskie",
        "description": "Soft dumplings filled with potato, cheese and onion.",
        "diet": "V",
        "flavor": "creamy",
        "photoTitle": "Pierogi",
        "kind": "snack",
        "new": true
      }
    ]
  },
  {
    "id": "WW",
    "name": "Middle Eastern & Southeast Asian",
    "items": [
      {
        "id": "ww-01",
        "name": "Turkish İskender kebab",
        "description": "Sliced meat, bread, yogurt and tomato sauce.",
        "diet": "N",
        "flavor": "creamy",
        "photoTitle": "İskender kebap",
        "kind": "main"
      },
      {
        "id": "ww-02",
        "name": "Turkish pide",
        "description": "Boat-shaped flatbread filled with cheese or vegetables.",
        "diet": "V",
        "flavor": "rich",
        "photoTitle": "Pide (food)",
        "kind": "main"
      },
      {
        "id": "ww-03",
        "name": "Lebanese falafel & mezze",
        "description": "Chickpea fritters, hummus, salad and flatbread.",
        "diet": "V",
        "flavor": "creamy",
        "photoTitle": "Falafel",
        "kind": "snack",
        "specificPhoto": true
      },
      {
        "id": "ww-04",
        "name": "Indonesian rendang",
        "description": "Slow-cooked coconut and spice meat curry.",
        "diet": "N",
        "flavor": "spicy",
        "photoTitle": "Rendang",
        "kind": "main"
      },
      {
        "id": "ww-05",
        "name": "Vietnamese pho",
        "description": "Fragrant broth, rice noodles, herbs and chicken or other meat.",
        "diet": "N",
        "flavor": "light",
        "photoTitle": "Pho",
        "kind": "main"
      },
      {
        "id": "ww-06",
        "name": "Vietnamese bánh mì",
        "description": "Crisp baguette with savoury meat, herbs and pickled vegetables.",
        "diet": "N",
        "flavor": "light",
        "photoTitle": "Bánh mì",
        "kind": "snack",
        "new": true,
        "directPhoto": [
          "https://www.asiakingtravel.fr/cuploads/files/plats-emblematiqes-hoi-an-4.jpg",
          "https://www.asiakingtravel.fr/blog/10-plats-emblematiques-a-hoi-an.html",
          "Asia King Travel"
        ],
        "specificPhoto": true
      },
      {
        "id": "ww-07",
        "name": "Vietnamese gỏi cuốn",
        "description": "Fresh rice paper rolls with herbs, prawns and noodles.",
        "diet": "N",
        "flavor": "light",
        "photoTitle": "Gỏi cuốn",
        "kind": "snack",
        "new": true
      },
      {
        "id": "ww-08",
        "name": "Turkish gözleme",
        "description": "Thin griddled flatbread filled with spinach and cheese.",
        "diet": "V",
        "flavor": "light",
        "photoTitle": "Gözleme",
        "kind": "snack",
        "new": true
      },
      {
        "id": "ww-09",
        "name": "Lebanese manakish zaatar",
        "description": "Baked flatbread topped with fragrant thyme and sesame.",
        "diet": "V",
        "flavor": "light",
        "photoTitle": "Manakish",
        "kind": "snack",
        "new": true
      }
    ]
  }
];

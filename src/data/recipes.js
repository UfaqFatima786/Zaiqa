const photos = {
  'karachi-chicken-biryani': '/recipe-images/karachi-chicken-biryani.jpg',
  'chicken-karahi': '/recipe-images/chicken-karahi.jpg',
  'peshawari-chapli-kebab': '/recipe-images/peshawari-chapli-kebab.jpg',
  'beef-nihari': '/recipe-images/beef-nihari.jpg',
  'lahori-chargha': '/recipe-images/lahori-chargha.jpg',
  'chicken-handi': '/recipe-images/chicken-handi.jpg',
  'sindhi-biryani': '/recipe-images/sindhi-biryani.jpg',
  'beef-haleem': '/recipe-images/beef-haleem.jpg',
  'chicken-sajji': '/recipe-images/chicken-sajji.jpg',
  'seekh-kebab': '/recipe-images/seekh-kebab.jpg',
  'daal-chawal': '/recipe-images/daal-chawal.jpg',
  'aloo-gosht': '/recipe-images/aloo-gosht.jpg',
  'anda-paratha': '/recipe-images/anda-paratha.jpg',
  'aloo-samosa': '/recipe-images/aloo-samosa.jpg',
  'sheer-khurma': '/recipe-images/sheer-khurma.jpg',
  'shahi-tukray': '/recipe-images/shahi-tukray.jpg',
  'masala-chana': '/recipe-images/masala-chana.jpg',
  'mutton-kunaa': '/recipe-images/mutton-kunaa.jpg',
  'gajar-halwa': '/recipe-images/gajar-halwa.jpg',
  'chicken-pulao': '/recipe-images/chicken-pulao.jpg',
  'doodh-patti': '/recipe-images/doodh-patti.jpg',
};

const photoCredits = {
  'karachi-chicken-biryani': { artist: 'Nycexploring', license: 'CC0', source: 'https://commons.wikimedia.org/wiki/File:Chicken_Dum_Biryani_from_Hyderabadi_Zaiqa.jpg' },
  'chicken-karahi': { artist: 'Aykhan Zayedzadeh', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Chicken_karahi_in_Azerbaijan.jpg' },
  'peshawari-chapli-kebab': { artist: 'Murcotipton', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Chapli_Kebab.jpg' },
  'beef-nihari': { artist: 'Satcreak', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Beef_Nihari,_made_by_Saleha_Atif,_Pakistan.jpg' },
  'lahori-chargha': { artist: 'G.HarishGovindaraj', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Tandoori_Chicken_in_india.jpg' },
  'chicken-handi': { artist: 'Miansari66', license: 'CC0', source: 'https://commons.wikimedia.org/wiki/File:Punjabi_Chicken_Handi_1.JPG' },
  'sindhi-biryani': { artist: 'Radhikamprabhu82', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Sindhi_biryani.jpg' },
  'beef-haleem': { artist: 'QueerEcofeminist', license: 'CC0', source: 'https://commons.wikimedia.org/wiki/File:Mutton_haleem.jpg' },
  'chicken-sajji': { artist: 'Miansari66', license: 'CC0', source: 'https://commons.wikimedia.org/wiki/File:Sajji.JPG' },
  'seekh-kebab': { artist: 'Ishitadsa', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Indian_Chicken_Seekh_Kebab.jpg' },
  'daal-chawal': { artist: 'Wind Hashira', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Bhendi_chapati_and_dal_rice.jpg' },
  'aloo-gosht': { artist: 'AnshXAmolik', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Aloo-Gosht.jpg' },
  'anda-paratha': { artist: 'Vinodbarc', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Anda_Paratha.jpg' },
  'aloo-samosa': { artist: 'TAPAS KUMAR HALDER', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Aloo_samosa(Potato_Samosas),_Kolkata_-_West_Bengal_-_DSC_0057.jpg' },
  'sheer-khurma': { artist: 'Miansari66', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Sheer_Khurma_special_rotated_cropped.jpg' },
  'shahi-tukray': { artist: 'Rodrick rajive lal', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Shahi_Tukda_-_Dessert_of_India.jpg' },
  'masala-chana': { artist: 'Andy Li', license: 'CC0', source: 'https://commons.wikimedia.org/wiki/File:Chana_Masala_-_Mohammed_-_Spice_Of_Life_2024-05-27.jpg' },
  'mutton-kunaa': { artist: 'Billjones94', license: 'CC0', source: 'https://commons.wikimedia.org/wiki/File:Mutton_curry_photographed_in_West_Bengal,_India,_January_28,_2024.jpg' },
  'gajar-halwa': { artist: 'Oliver5783', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Halwa_Gajar_ka.jpg' },
  'chicken-pulao': { artist: 'Amrit Sufi', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Chicken_pulao_with_salad.jpg' },
  'doodh-patti': { artist: 'Dadhichbittu007', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Chai_In_Sakora.jpg' },
};

const completeRecipeDetails = {
  'karachi-chicken-biryani': {
    ingredients: ["750 g bone-in chicken, medium pieces", "3 cups (600 g) basmati rice, rinsed and soaked 30 minutes", "2 medium onions, thinly sliced", "2 tomatoes, chopped", "1 cup plain yogurt, whisked", "2 tbsp ginger-garlic paste", "2 tbsp biryani masala", "1/2 cup oil or ghee", "4 green chillies, slit", "1/2 cup chopped mint and coriander", "1 lemon, sliced", "1 small cinnamon stick, 4 cloves and 3 green cardamoms", "Salt to taste", "A pinch of saffron or yellow food colour mixed with 2 tbsp warm milk, optional"],
    steps: [
      "Rinse the rice until the water runs mostly clear. Soak it in fresh water for 30 minutes, then drain.",
      "Heat oil in a heavy pot. Fry the sliced onions over medium heat for 10-12 minutes until deep golden; remove half for layering.",
      "Add the whole spices to the remaining onions. Stir for 30 seconds, then add ginger-garlic paste and cook for 1 minute.",
      "Add chicken and sear for 5-6 minutes, turning so the pieces are coated. Mix in tomatoes, biryani masala and salt.",
      "Stir in yogurt and green chillies. Cover and simmer for 20-25 minutes, stirring occasionally, until chicken is cooked through and masala is thick.",
      "Bring a large pot of salted water to a boil. Add drained rice and boil for 5-7 minutes until about 70% cooked; grains should still have a firm centre. Drain immediately.",
      "Spread the rice over the chicken masala. Top with reserved onions, mint, coriander, lemon and saffron milk. Cover tightly.",
      "Cook on the lowest heat for 18-20 minutes. Rest covered for 10 minutes, then gently lift the rice from the sides and serve with raita."
    ]
  },
  'chicken-karahi': {
    ingredients: ["1 kg bone-in chicken, medium pieces", "4 tbsp neutral oil or ghee", "500 g ripe tomatoes, finely chopped", "1 tbsp ginger-garlic paste", "1 tsp crushed coriander seeds", "1 tsp crushed cumin seeds", "1 tsp red chilli flakes, or to taste", "1/2 tsp black pepper", "1 tsp salt, then adjust", "3 green chillies, sliced", "2 tbsp julienned fresh ginger", "1/2 cup chopped coriander", "1/2 tsp garam masala, optional"],
    steps: [
      "Pat the chicken dry and chop the tomatoes. Keep the ginger, chillies and coriander ready before heating the karahi.",
      "Heat oil in a wide karahi over medium-high heat. Add chicken in one layer and sear for 5-7 minutes, turning until lightly golden.",
      "Add ginger-garlic paste and cook for 1 minute, stirring so it does not catch on the bottom.",
      "Add tomatoes, crushed coriander, cumin, chilli flakes, black pepper and salt. Stir well and bring the mixture to a simmer.",
      "Cover and cook over medium-low heat for 20-25 minutes, stirring every 5 minutes, until the chicken is cooked through and tomatoes have softened.",
      "Remove the lid and cook on high for 5-8 minutes, stirring often, until the masala thickens and oil begins to separate.",
      "Taste and adjust salt or chilli. Add garam masala if using, then toss in green chillies, ginger and coriander.",
      "Cook uncovered for 2 more minutes and serve hot with naan, roti or steamed rice."
    ]
  },
  'peshawari-chapli-kebab': {
    ingredients: ["500 g beef mince with about 15% fat", "1 small onion, finely chopped and squeezed dry", "1 medium tomato, deseeded and finely diced", "1 egg", "2 tbsp cornflour or chickpea flour", "1 tbsp crushed coriander seeds", "1 tsp crushed cumin seeds", "1 tsp chilli flakes", "1/2 tsp black pepper", "2 tbsp chopped coriander", "1 tbsp dried pomegranate seeds, lightly crushed", "1 tsp salt, or to taste", "4-5 tbsp oil for shallow-frying"],
    steps: [
      "Squeeze excess liquid from the chopped onion and deseed the tomato; keeping the mixture dry helps the kebabs hold together.",
      "In a bowl, combine mince, onion, tomato, egg, flour, coriander, cumin, chilli flakes, pepper, coriander leaves, pomegranate seeds and salt.",
      "Mix firmly for 2-3 minutes until the mince feels sticky. Cover and refrigerate for 20-30 minutes.",
      "Divide into 5 portions. With lightly oiled hands, shape each into a thin, broad patty about 1 cm thick.",
      "Heat a thin layer of oil in a heavy frying pan over medium heat. Add patties without crowding the pan.",
      "Fry for 4-5 minutes on the first side until browned and crisp. Turn carefully and fry another 4-5 minutes, until the centre reaches 71 C (160 F).",
      "Transfer to a paper-lined plate and repeat with the remaining patties, adding a little oil as needed.",
      "Serve immediately with naan, sliced onion, lemon wedges and mint chutney."
    ]
  },
  'beef-nihari': {
    ingredients: ["1 kg beef shank or bone-in stew meat, large pieces", "1/2 cup oil or ghee", "2 medium onions, thinly sliced", "1 tbsp ginger-garlic paste", "2 tbsp nihari masala", "1 tsp Kashmiri chilli powder, optional", "8 cups hot water or unsalted stock", "1/4 cup wheat flour", "1/2 cup cold water for the flour slurry", "1 1/2 tsp salt, then adjust", "2 tbsp julienned ginger", "1/2 cup chopped coriander", "2 green chillies and lemon wedges, to serve"],
    steps: [
      "Pat the beef dry and season it with a little of the measured salt. Mix the wheat flour with cold water until completely smooth; set aside.",
      "Heat oil or ghee in a heavy pot. Fry onions over medium heat for 8-10 minutes until golden brown.",
      "Add ginger-garlic paste and cook for 1 minute. Stir in nihari masala and chilli powder for 30 seconds.",
      "Add beef and turn the pieces in the spice mixture for 4-5 minutes until coated and lightly browned.",
      "Pour in hot water, add remaining salt and bring to a boil. Cover and simmer very gently for 3-4 hours, until the beef is fork-tender. Add hot water if needed.",
      "For a faster method, pressure-cook at high pressure for 45-55 minutes, then allow the pressure to release naturally; check tenderness before proceeding.",
      "Stir the flour slurry again and pour it in gradually while stirring. Simmer uncovered for 15-20 minutes until the gravy lightly coats a spoon.",
      "Taste and adjust salt. Serve with ginger, coriander, green chilli, lemon and naan."
    ]
  },
  'lahori-chargha': {
    ingredients: ["1 whole chicken, about 1.2-1.5 kg, skin removed", "1/2 cup plain yogurt", "2 tbsp lemon juice or white vinegar", "1 tbsp ginger-garlic paste", "2 tbsp chargha or tikka masala", "1 tsp red chilli powder", "1/2 tsp turmeric", "1 tsp salt, or to taste", "2 tbsp oil, plus extra for brushing", "Lemon wedges and sliced onion, to serve"],
    steps: [
      "Pat the chicken dry. Make deep cuts through the thickest parts of the legs and breast so the marinade can reach the meat.",
      "Whisk yogurt, lemon juice, ginger-garlic paste, chargha masala, chilli, turmeric, salt and oil in a bowl.",
      "Rub the marinade all over the chicken and into each cut. Cover and refrigerate for at least 4 hours, preferably overnight.",
      "Bring the chicken close to room temperature for 30 minutes before cooking. Reserve any marinade that has not touched raw chicken.",
      "Steam the chicken on a rack over simmering water for 35-45 minutes, depending on size, until nearly cooked. Keep the lid on and refill the water if needed.",
      "For a crisp finish, brush with oil and roast at 220 C (425 F) for 15-20 minutes, turning once; alternatively shallow-fry carefully until evenly browned.",
      "Check the thickest part of the breast and thigh with a thermometer; the centre must reach 74 C (165 F). Rest for 10 minutes before carving.",
      "Serve with lemon, sliced onion, chutney and naan."
    ]
  },
  'chicken-handi': {
    ingredients: ["700 g boneless chicken, cut into bite-size pieces", "2 tbsp oil or ghee", "1 medium onion, finely chopped", "2 medium tomatoes, blended or grated", "1/2 cup plain yogurt, whisked", "1 tbsp ginger-garlic paste", "1 tsp coriander powder", "1/2 tsp cumin powder", "1/2 tsp red chilli powder, or to taste", "1/2 tsp garam masala", "1/3 cup cooking cream", "2 green chillies, slit", "1 tbsp julienned ginger", "1 tsp salt, or to taste"],
    steps: [
      "Season the chicken with half the salt and chilli powder. Whisk the yogurt until smooth and keep it at room temperature.",
      "Heat oil in a handi or heavy saucepan. Add onion and cook over medium heat for 6-8 minutes until soft and light golden.",
      "Add ginger-garlic paste and cook for 1 minute. Add coriander, cumin, chilli powder and remaining salt; stir for 30 seconds.",
      "Add chicken and sear for 5-6 minutes, turning until the outside is no longer pink.",
      "Stir in blended tomatoes. Cover and simmer for 10-12 minutes, stirring occasionally, until the tomato mixture thickens and oil shows at the edges.",
      "Lower the heat. Add yogurt a spoonful at a time while stirring continuously so it does not split. Simmer uncovered for 8-10 minutes until chicken is fully cooked.",
      "Stir in cream and garam masala. Simmer gently for 2-3 minutes; do not let the cream boil hard.",
      "Finish with green chillies and ginger. Taste and adjust seasoning, then serve with naan or paratha."
    ]
  },
  'sindhi-biryani': {
    ingredients: ["750 g bone-in chicken or mutton, medium pieces", "3 cups (600 g) basmati rice, rinsed and soaked 30 minutes", "2 medium onions, thinly sliced", "2 tomatoes, chopped", "2 medium potatoes, peeled and quartered", "1 cup plain yogurt, whisked", "2 tbsp ginger-garlic paste", "2 tbsp Sindhi biryani masala", "1/2 cup dried plums", "1/2 cup oil or ghee", "4 green chillies, slit", "1/2 cup chopped mint and coriander", "1 lemon, sliced", "1 tsp salt, then adjust", "A pinch of saffron or food colour in 2 tbsp warm milk, optional"],
    steps: [
      "Rinse and soak the rice for 30 minutes, then drain. Season the yogurt with biryani masala and half the salt.",
      "Heat oil in a heavy pot and fry onions for 10-12 minutes until golden. Remove half for the final rice layer.",
      "Add ginger-garlic paste and chicken or mutton. Sear for 5 minutes, stirring to coat the meat.",
      "Add tomatoes, yogurt mixture and remaining salt. Cover and cook chicken for about 20 minutes; if using mutton, simmer until nearly tender, adding hot water as needed.",
      "Add potatoes and dried plums. Cover and cook another 12-15 minutes, until potatoes are nearly tender and the masala is thick.",
      "Boil the rice in a large pot of salted water for 5-7 minutes, until about 70% cooked. Drain promptly so it does not become soft.",
      "Spread rice over the meat masala. Top with reserved onions, green chillies, mint, coriander, lemon and saffron milk.",
      "Cover tightly and steam on very low heat for 18-20 minutes. Rest for 10 minutes, then gently mix and serve with raita."
    ]
  },
  'beef-haleem': {
    ingredients: ["500 g boneless beef, cut into small cubes", "1/2 cup cracked wheat or haleem wheat", "1/4 cup chana dal", "1/4 cup yellow moong dal", "1/4 cup masoor dal", "1 medium onion, sliced", "1 tbsp ginger-garlic paste", "2 tbsp haleem masala", "1 tsp salt, or to taste", "8-9 cups water, divided", "1/4 cup ghee or oil", "1/2 cup fried onions", "1/2 cup chopped coriander", "2 tbsp julienned ginger and lemon wedges, to garnish"],
    steps: [
      "Rinse the cracked wheat and lentils. Soak them in separate bowls for at least 4 hours, or overnight; drain before cooking.",
      "Put beef, onion, ginger-garlic paste, haleem masala, salt and 5 cups water in a heavy pot. Bring to a boil and skim any foam.",
      "Cover and simmer for 1 1/2-2 hours until the beef is very tender. A pressure cooker takes about 35-40 minutes at high pressure; release naturally.",
      "In another pot, combine the soaked wheat and lentils with 3-4 cups fresh water. Simmer for 45-60 minutes, stirring often, until completely soft and porridge-like.",
      "Shred the cooked beef with two forks. Reserve the cooking broth and remove any large bones or whole spices if present.",
      "Combine the grains, shredded beef and enough reserved broth to make a thick mixture. Mash with a masher or pulse briefly with an immersion blender; leave some texture.",
      "Cook over low heat for 20-30 minutes, stirring frequently from the bottom to prevent sticking. Add hot water if it becomes too thick.",
      "Heat ghee in a small pan and brown the fried onions for 1-2 minutes. Stir half into the haleem and use the rest with coriander, ginger and lemon as garnish."
    ]
  },
  'chicken-sajji': {
    ingredients: ["1 whole chicken, about 1.2-1.5 kg", "2 tbsp lemon juice", "1 tbsp ginger-garlic paste", "1 tsp crushed black pepper", "1 tsp cumin powder", "1 tsp coriander powder", "1 1/2 tsp salt, or to taste", "2 tbsp oil or melted butter", "1/2 tsp red chilli powder, optional", "Lemon wedges and naan, to serve"],
    steps: [
      "Pat the chicken completely dry. Make deep slashes in the breast and legs, taking care not to cut through the bones.",
      "Mix lemon juice, ginger-garlic paste, black pepper, cumin, coriander, salt, chilli if using, and oil.",
      "Rub the seasoning into the cuts and over the entire chicken. Cover and refrigerate for at least 2 hours, or overnight.",
      "Take the chicken out of the refrigerator 30 minutes before roasting. Preheat the oven to 200 C (400 F).",
      "Place the chicken on a rack over a roasting tray, breast-side up. Roast for 70-90 minutes, basting with pan juices every 20 minutes.",
      "If the skin browns too quickly, loosely cover it with foil. Remove the foil for the final 10 minutes to crisp the skin.",
      "Check with a thermometer at the thickest part of the breast and thigh; the chicken is safe when it reaches 74 C (165 F). Rest loosely covered for 15 minutes.",
      "Carve and serve with naan, lemon wedges and the pan juices."
    ]
  },
  'seekh-kebab': {
    ingredients: ["500 g beef mince with about 15% fat", "1 small onion, finely grated and squeezed very dry", "1 tbsp ginger-garlic paste", "2 green chillies, finely chopped", "2 tbsp chopped coriander", "1 tsp cumin powder", "1 tsp coriander powder", "1 tsp chilli flakes", "1/2 tsp garam masala", "1 tsp salt, or to taste", "1 tbsp chickpea flour, if the mixture feels loose", "2 tbsp oil for brushing"],
    steps: [
      "Squeeze the grated onion firmly to remove as much liquid as possible; excess moisture makes kebabs fall off the skewers.",
      "Combine mince, onion, ginger-garlic paste, green chillies, coriander, cumin, coriander powder, chilli flakes, garam masala and salt.",
      "Knead the mixture firmly for 3-4 minutes until sticky. If it feels wet, mix in chickpea flour one teaspoon at a time.",
      "Cover and refrigerate for at least 30 minutes. Soak wooden skewers in water for 20 minutes if using.",
      "Divide into 8 portions. With wet hands, press each portion around a skewer into an even cylinder, sealing the ends.",
      "Brush lightly with oil. Grill over medium-high heat or under a hot oven grill for 10-14 minutes, turning every 2-3 minutes.",
      "Cook until well browned and the centre reaches 71 C (160 F). Rest for 3 minutes before sliding the kebabs off the skewers.",
      "Serve with paratha, sliced onion, lemon and mint chutney."
    ]
  },
  'daal-chawal': {
    ingredients: ["1 cup (200 g) masoor dal or split moong dal, rinsed", "1/2 tsp turmeric", "1 small tomato, chopped", "1 tsp salt, or to taste", "3 cups water for the dal, plus more as needed", "1 cup (200 g) basmati rice, rinsed", "1 1/2 cups water for the rice", "2 tbsp ghee", "4 garlic cloves, thinly sliced", "2 dried red chillies", "1/2 tsp cumin seeds", "1/4 tsp red chilli powder, optional"],
    steps: [
      "Rinse the dal several times until the water is mostly clear. Rinse the rice separately and soak it for 15 minutes.",
      "Put dal, turmeric, tomato, salt and 3 cups water in a saucepan. Bring to a boil and skim off any foam.",
      "Lower the heat and simmer uncovered for 20-25 minutes, stirring occasionally, until the lentils are soft. Add hot water if needed.",
      "Lightly mash the cooked dal with a spoon or whisk. Keep it pourable; simmer a few minutes longer if you prefer it thicker.",
      "Drain the soaked rice. Add it to a pot with 1 1/2 cups water and a pinch of salt. Bring to a boil, cover and cook on low for 12 minutes.",
      "Turn off the rice heat and let it stand covered for 10 minutes. Fluff gently with a fork.",
      "For the tarka, heat ghee in a small pan. Add cumin, dried chillies and sliced garlic; fry until the garlic is golden, not dark.",
      "Pour the hot tarka over the dal, add chilli powder if desired, and serve with rice, pickle and salad."
    ]
  },
  'aloo-gosht': {
    ingredients: ["700 g bone-in mutton or beef, medium pieces", "3 medium potatoes, peeled and quartered", "2 medium onions, thinly sliced", "2 tomatoes, chopped", "3 tbsp oil or ghee", "1 tbsp ginger-garlic paste", "1 tsp red chilli powder", "1/2 tsp turmeric", "1 tsp coriander powder", "1 tsp salt, or to taste", "4 cups hot water, plus more if needed", "1/2 cup chopped coriander", "1 green chilli, optional"],
    steps: [
      "Heat oil or ghee in a heavy pot. Add onions and fry over medium heat for 8-10 minutes until deep golden.",
      "Add ginger-garlic paste and cook for 1 minute. Add meat and sear for 5-7 minutes, stirring so all sides change colour.",
      "Add chilli powder, turmeric, coriander powder and salt. Stir for 30 seconds, then add tomatoes.",
      "Cook uncovered for 8-10 minutes, stirring and mashing the tomatoes, until the masala thickens and oil appears around the edges.",
      "Pour in hot water and bring to a boil. Cover and simmer gently until the meat is nearly tender: about 60-90 minutes for mutton or 90-120 minutes for beef.",
      "Add hot water during cooking if the gravy gets too thick. Stir occasionally to prevent sticking.",
      "Add potatoes and simmer covered for 20-25 minutes, until the potatoes are tender and the meat is fully cooked.",
      "Taste and adjust salt. Finish with coriander and green chilli; serve with roti, naan or rice."
    ]
  },
  'anda-paratha': {
    ingredients: ["2 plain parathas, homemade or store-bought", "2 large eggs", "1 small onion, finely chopped", "1 green chilli, finely chopped", "2 tbsp chopped coriander", "1/4 tsp red chilli flakes", "1/4 tsp salt, or to taste", "2-3 tbsp oil or ghee", "Mint chutney or ketchup, to serve"],
    steps: [
      "Whisk eggs in a bowl until the whites and yolks are combined. Stir in onion, green chilli, coriander, chilli flakes and salt.",
      "Warm a flat pan over medium heat. Add 1 teaspoon oil and cook one paratha for about 1 minute per side until flexible and lightly spotted.",
      "Move the paratha to a plate. Add another teaspoon of oil to the pan and pour in half the egg mixture, spreading it to roughly the size of the paratha.",
      "While the egg is still wet, place the warmed paratha on top and press gently so it sticks to the egg.",
      "Cook for 1-2 minutes until the egg is set underneath. Carefully flip the whole paratha and cook the other side for 1-2 minutes.",
      "Brush with a little ghee and press the edges lightly with a spatula so the egg cooks through.",
      "Repeat with the second paratha and remaining egg mixture.",
      "Cut into quarters and serve hot with chai and mint chutney."
    ]
  },
  'aloo-samosa': {
    ingredients: ["2 cups (250 g) all-purpose flour", "4 tbsp oil for the dough, plus oil for frying", "1/2 tsp salt for the dough", "About 1/2 cup water, added gradually", "3 medium potatoes, boiled and roughly mashed", "1/2 cup peas, fresh or frozen", "1 tsp cumin seeds", "1 tsp crushed coriander seeds", "1/2 tsp chilli powder", "1 green chilli, finely chopped", "2 tbsp chopped coriander", "1/2 tsp salt for the filling"],
    steps: [
      "Mix flour and 1/2 teaspoon salt. Rub in 4 tablespoons oil until the flour feels sandy. Add water gradually and knead into a firm dough.",
      "Cover the dough with a damp cloth and rest for 30 minutes. A firm dough helps the pastry stay crisp.",
      "For the filling, heat 1 teaspoon oil in a pan. Add cumin and crushed coriander; stir for 30 seconds.",
      "Add peas and cook for 3-4 minutes. Stir in potatoes, chilli powder, green chilli, coriander and filling salt. Mash lightly, then cool completely.",
      "Divide dough into 8 balls. Roll each into an oval about 2 mm thick and cut it in half.",
      "Dampen the straight edge of one half, fold it into a cone and press the seam to seal. Fill with potato mixture, leaving space at the top.",
      "Dampen the open edges, press firmly to seal, and set each samosa on its flat base. Keep covered while shaping the rest.",
      "Heat oil to about 160 C (320 F). Fry in small batches over medium-low heat for 8-10 minutes, turning gently, until crisp and golden. Drain before serving."
    ]
  },
  'sheer-khurma': {
    ingredients: ["1 litre full-fat milk", "1 cup (100 g) thin vermicelli, broken into short pieces", "6 dates, pitted and chopped", "2 tbsp ghee", "1/4 cup mixed almonds and pistachios, sliced", "3 tbsp sugar, or to taste", "4 green cardamom pods, lightly crushed", "2 tbsp raisins", "A few saffron strands, optional"],
    steps: [
      "Warm ghee in a heavy saucepan. Add almonds, pistachios and raisins; fry for 1-2 minutes until fragrant, then lift them out.",
      "In the same pan, add vermicelli and roast over low heat for 3-4 minutes, stirring constantly until lightly golden.",
      "In a separate pot, bring milk and crushed cardamom to a gentle boil. Lower the heat and simmer for 5 minutes.",
      "Pour the hot milk over the vermicelli. Add chopped dates and saffron if using.",
      "Simmer uncovered for 10-15 minutes, stirring often, until the vermicelli is soft and the milk is lightly thickened.",
      "Stir in sugar and half the fried nuts. Taste and add more sugar only if needed; dates already add sweetness.",
      "Turn off the heat and rest for 5 minutes. The pudding thickens further as it cools; loosen with warm milk if desired.",
      "Serve warm or chilled, topped with the remaining nuts and raisins."
    ]
  },
  'shahi-tukray': {
    ingredients: ["6 thick slices of bread", "750 ml full-fat milk", "1/3 cup sugar, or to taste", "3 green cardamom pods, crushed", "2 tbsp chopped almonds and pistachios", "3 tbsp ghee for frying", "A few saffron strands, optional", "1 tbsp chopped raisins, optional"],
    steps: [
      "Pour milk into a wide saucepan with crushed cardamom and saffron. Bring to a gentle boil, then lower the heat.",
      "Simmer the milk for 20-25 minutes, stirring and scraping the sides regularly, until reduced by about one-third.",
      "Stir in sugar and half the nuts. Simmer for 2 minutes, then turn off the heat; the rabri should be creamy, not overly thick.",
      "Trim the bread crusts if desired and cut each slice into triangles.",
      "Heat ghee in a frying pan over medium heat. Fry bread in batches for 1-2 minutes per side until evenly crisp and golden.",
      "Drain the fried bread briefly on a rack or paper towel. Arrange the pieces in a shallow serving dish.",
      "Pour warm rabri over the bread. For a crispier texture, add the rabri just before serving; for a softer dessert, rest it for 10 minutes.",
      "Garnish with remaining nuts and raisins. Serve warm or chilled."
    ]
  },
  'masala-chana': {
    ingredients: ["3 cups cooked chickpeas, about 2 cans drained and rinsed", "1 medium onion, finely chopped", "2 medium tomatoes, chopped", "1 tbsp ginger-garlic paste", "2 tbsp oil", "1 tsp cumin seeds", "1 tsp coriander powder", "1/2 tsp red chilli powder", "1/2 tsp turmeric", "1 tsp chaat masala", "1 tbsp tamarind water or lemon juice", "1 1/2 cups chickpea cooking liquid or water", "Salt to taste", "2 green chillies and 1/4 cup coriander, chopped"],
    steps: [
      "If using dried chickpeas, soak 1 cup overnight and boil until tender; reserve some cooking liquid. Drain canned chickpeas and rinse.",
      "Heat oil in a saucepan. Add cumin seeds and let them sizzle for 20 seconds.",
      "Add onion and cook for 6-8 minutes until soft and golden at the edges. Stir in ginger-garlic paste and cook for 1 minute.",
      "Add tomatoes, coriander powder, chilli powder, turmeric and salt. Cook for 8-10 minutes, stirring and mashing, until the tomatoes form a thick masala.",
      "Add chickpeas and 1 cup cooking liquid or water. Bring to a simmer and cook uncovered for 15 minutes.",
      "Mash about a quarter of the chickpeas against the pot to thicken the gravy. Add more liquid if it becomes too thick.",
      "Stir in chaat masala, tamarind water and green chillies. Simmer for 3-4 minutes, then taste and adjust salt or sourness.",
      "Turn off the heat and add coriander. Serve with naan or kulcha, plus sliced onion and lemon."
    ]
  },
  'mutton-kunaa': {
    ingredients: ["1 kg bone-in mutton, medium pieces", "3 tbsp ghee", "2 medium onions, thinly sliced", "2 tbsp ginger-garlic paste", "1/2 cup plain yogurt, whisked", "1 tbsp coriander powder", "1 tsp cumin powder", "1 tsp red chilli powder", "1/2 tsp turmeric", "1 tsp salt, or to taste", "5 cups hot water, plus more if needed", "1/2 tsp garam masala", "2 tbsp julienned ginger and 1/2 cup coriander, to garnish"],
    steps: [
      "Pat the mutton dry and bring the yogurt to room temperature. Heat ghee in a heavy pot over medium-high heat.",
      "Brown the mutton in batches for 4-5 minutes per batch; avoid crowding so it sears rather than steams. Transfer to a plate.",
      "Add onions to the same pot and fry for 8-10 minutes until deep golden. Add ginger-garlic paste and cook for 1 minute.",
      "Lower the heat. Stir in coriander, cumin, chilli, turmeric and salt for 30 seconds, then add the browned mutton back to the pot.",
      "Add yogurt a spoonful at a time, stirring continuously. Cook for 5-7 minutes until the yogurt is incorporated and the masala clings to the meat.",
      "Pour in hot water and bring to a boil. Cover and simmer gently for 1 1/2-2 hours, until the mutton is fork-tender; add hot water if needed.",
      "Remove the lid and simmer for 10-15 minutes to reduce the gravy to a thick, spoon-coating consistency. Stir often near the end.",
      "Stir in garam masala and garnish with ginger and coriander. Serve hot with naan or roti."
    ]
  },
  'gajar-halwa': {
    ingredients: ["1 kg red carrots, peeled and grated", "1 litre full-fat milk", "4 tbsp ghee", "1/2 cup sugar, or to taste", "1/2 tsp ground cardamom", "2 tbsp chopped almonds and pistachios", "100 g khoya, optional", "2 tbsp raisins, optional"],
    steps: [
      "Wash, peel and grate the carrots. Use the large holes of a grater so the carrots keep some texture while cooking.",
      "Add carrots and milk to a heavy-bottomed pot. Bring to a gentle boil, stirring so the milk does not scorch.",
      "Lower the heat and cook uncovered for 35-45 minutes, stirring every few minutes, until the milk is almost fully absorbed.",
      "Add ghee and cook for 8-10 minutes, stirring continuously, until the carrots look glossy and begin to release ghee at the edges.",
      "Stir in sugar and cardamom. The sugar will release moisture; cook for another 8-12 minutes until that liquid evaporates.",
      "Add crumbled khoya if using and cook for 3-4 minutes until it melts into the halwa.",
      "Taste and adjust sweetness. Stir in raisins and half the nuts.",
      "Serve warm, topped with the remaining nuts. Refrigerate leftovers promptly and reheat gently with a splash of milk."
    ]
  },
  'chicken-pulao': {
    ingredients: ["700 g bone-in chicken, medium pieces", "2 cups (400 g) basmati rice, rinsed and soaked 20 minutes", "1 medium onion, thinly sliced", "1 tbsp ginger-garlic paste", "1 cinnamon stick", "4 cloves and 4 black peppercorns", "1 black cardamom and 1 tsp cumin seeds", "5 cups water for the stock", "3 tbsp oil or ghee", "1-2 green chillies, slit", "1 1/2 tsp salt, or to taste", "1/2 cup chopped coriander, optional"],
    steps: [
      "Rinse and soak the rice for 20 minutes, then drain. Keep the rice aside while you prepare the stock.",
      "Put chicken, water, half the salt, cinnamon, cloves, peppercorns and black cardamom in a pot. Bring to a boil and skim the surface.",
      "Cover and simmer for 25-30 minutes, until the chicken is cooked through. Strain and measure 3 1/2 cups of stock; top up with hot water if needed.",
      "Heat oil or ghee in a heavy pot. Fry onion for 6-8 minutes until golden. Add cumin seeds and ginger-garlic paste; cook for 1 minute.",
      "Add cooked chicken and green chillies. Stir gently for 2-3 minutes so the chicken is coated without breaking apart.",
      "Add drained rice and measured stock. Taste the liquid and adjust salt; it should taste slightly saltier than you want the finished rice.",
      "Bring to a boil uncovered. Once most liquid has dropped below the rice surface, cover tightly and cook on the lowest heat for 12-15 minutes.",
      "Turn off the heat and leave covered for 10 minutes. Fluff carefully with a fork, garnish with coriander and serve with raita."
    ]
  },
  'doodh-patti': {
    ingredients: ["1 cup (240 ml) full-fat milk", "1 cup (240 ml) water", "2 tsp loose black tea or 2 tea bags", "2 green cardamom pods, lightly crushed", "2-3 tsp sugar, or to taste", "A small piece of fresh ginger, optional"],
    steps: [
      "Measure the milk and water. Lightly crush the cardamom pods; slice the ginger thinly if using.",
      "Add water, cardamom and ginger to a small saucepan. Bring to a boil and simmer for 2 minutes to release their flavour.",
      "Add loose tea and simmer for 1-2 minutes. Use less time for a lighter tea and more for a stronger brew.",
      "Pour in the milk and bring the mixture back to a gentle boil, watching closely so it does not boil over.",
      "Lower the heat and simmer for 3-5 minutes, stirring once or twice, until the tea is creamy and the colour deepens.",
      "Add sugar and stir until dissolved. Taste and adjust sweetness or strength with a splash of hot milk.",
      "Strain into two cups. For the traditional frothy finish, carefully pour the tea between the saucepan and cups once or twice.",
      "Serve immediately while hot."
    ]
  }
};

const make = (id, name, city, category, time, level, servings, image, description, ingredients, steps) => {
  const details = completeRecipeDetails[id];
  if (!details) throw new Error(`Missing complete recipe instructions for ${id}`);
  return {
    id,
    name,
    city,
    category,
    time,
    level,
    servings,
    image: photos[id] || photos[image],
    imageCredit: photoCredits[id],
    description,
    ingredients: details.ingredients || ingredients,
    steps: details.steps || steps
  };
};

export const recipes = [
  make('karachi-chicken-biryani','Karachi Chicken Biryani','Karachi','Rice & Biryani','70 min','Medium','4 servings','biryani','A fragrant, spicy Karachi-style biryani layered with masala chicken, basmati rice, mint and fried onions.',['750 g chicken','3 cups basmati rice','2 onions, thinly sliced','2 tomatoes, chopped','1 cup plain yogurt','2 tbsp ginger-garlic paste','Biryani masala, to taste','Mint, coriander and green chillies','Lemon slices and yellow food colour'],['Wash and soak rice for 30 minutes. Boil in salted water until 70% cooked, then drain.','Fry onions until golden. Add chicken and ginger-garlic paste; cook until the colour changes.','Add tomatoes, yogurt and biryani masala. Cook until chicken is tender and oil separates.','Layer rice over the chicken masala. Add mint, coriander, fried onions and a little coloured milk.','Cover tightly and steam on low heat for 18–20 minutes. Rest briefly, then gently mix and serve.']),
  make('chicken-karahi','Traditional Chicken Karahi','Lahore','Karahi & Handi','45 min','Medium','4 servings','karahi','A bold Pakistani dhaba favourite made with tomatoes, fresh ginger, green chillies and freshly ground spices.',['1 kg chicken','5 ripe tomatoes, chopped','3 tbsp oil or ghee','1 tbsp ginger-garlic paste','1 tsp crushed coriander','1 tsp crushed cumin','1 tsp red chilli flakes','Green chillies and fresh ginger','Fresh coriander'],['Heat oil in a karahi and add chicken. Fry on medium-high heat until lightly golden.','Add ginger-garlic paste and cook for a minute.','Add tomatoes, salt and spices. Cover and cook until tomatoes soften and chicken is tender.','Cook uncovered on high heat until the masala thickens and oil appears on the sides.','Finish with ginger strips, green chillies and coriander. Serve hot with naan.']),
  make('peshawari-chapli-kebab','Peshawari Chapli Kebab','Peshawar','BBQ & Kebabs','35 min','Medium','5 servings','kebab','Juicy, rustic minced-meat kebabs with crushed spices, tomato and the signature Peshawari flavour.',['500 g beef mince','1 small onion, finely chopped','1 tomato, deseeded and chopped','1 tbsp crushed coriander','1 tsp crushed cumin','1 tsp chilli flakes','1 egg','2 tbsp cornflour','Pomegranate seeds and salt'],['Combine mince, onion, tomato, spices, egg and cornflour in a bowl.','Mix thoroughly and rest for 20 minutes so the flavours combine.','Shape into large, thin patties with slightly uneven edges.','Shallow-fry in hot oil over medium heat until crisp and cooked through on both sides.','Serve with naan, mint chutney and sliced onions.']),
  make('beef-nihari','Slow-Cooked Beef Nihari','Karachi','Traditional Desi','4 hrs','Hard','6 servings','nihari','A deeply comforting Pakistani breakfast classic with tender beef, rich gravy, ginger and warming nihari spices.',['1 kg beef shank','1/2 cup oil or ghee','2 tbsp nihari masala','2 tbsp wheat flour','1 tbsp ginger-garlic paste','1 tsp red chilli powder','Salt to taste','Ginger, green chilli and coriander','Lemon wedges'],['Heat oil in a heavy pot. Add beef and ginger-garlic paste; sear lightly.','Add nihari masala, chilli and salt. Stir until fragrant.','Add 6–7 cups hot water, cover and simmer gently until beef is very tender.','Mix flour with water until smooth. Gradually stir into the pot to thicken the gravy.','Simmer for another 20 minutes. Garnish with ginger, coriander and green chilli.']),
  make('lahori-chargha','Lahori Chicken Chargha','Lahore','BBQ & Kebabs','90 min','Medium','4 servings','bbq','Whole chicken marinated in yoghurt, lemon and traditional Lahori spices, then steamed and crisped.',['1 whole chicken, skin removed','1/2 cup yogurt','2 tbsp lemon juice','1 tbsp ginger-garlic paste','2 tbsp chargha or tikka masala','1 tsp red chilli powder','1/2 tsp turmeric','Oil for frying or brushing'],['Make deep cuts in the chicken so the marinade reaches inside.','Mix yogurt, lemon, ginger-garlic and all spices. Coat the chicken thoroughly.','Cover and refrigerate for at least 4 hours, preferably overnight.','Steam until the chicken is nearly cooked through.','Brush with oil and roast or air-fry until golden and crisp.']),
  make('chicken-handi','Creamy Chicken Handi','Lahore','Karahi & Handi','50 min','Medium','4 servings','handi','A creamy, restaurant-style Pakistani handi with a velvety tomato-yogurt base and a gentle smoky finish.',['700 g boneless chicken','1/2 cup yogurt','1/3 cup cream','2 tomatoes, blended','1 onion, finely chopped','1 tbsp ginger-garlic paste','1 tsp coriander powder','1/2 tsp garam masala','Green chilli and ginger'],['Heat oil in a handi and soften the onion until translucent.','Add chicken and ginger-garlic paste; sauté until chicken changes colour.','Add blended tomatoes and spices. Cook until thick and oil separates.','Stir in yogurt and simmer until chicken is fully cooked.','Add cream and garam masala. Finish with ginger and green chilli.']),
  make('sindhi-biryani','Authentic Sindhi Biryani','Sindh','Rice & Biryani','75 min','Medium','5 servings','biryani','A lively Sindhi biryani known for its tangy notes, potatoes, plums and generous layers of spice.',['750 g chicken or mutton','3 cups basmati rice','2 potatoes, quartered','2 tomatoes','1 cup yogurt','1/2 cup dried plums','2 onions','Sindhi biryani masala','Mint, coriander and lemon'],['Soak rice, then boil until about 70% cooked and drain.','Fry onions until golden. Add meat, ginger-garlic, tomatoes and biryani masala.','Mix in yogurt, potatoes and dried plums. Cook until meat is tender.','Layer rice over the masala and top with mint, coriander and lemon.','Seal and steam on low heat until rice is fluffy and fully cooked.']),
  make('beef-haleem','Pakistani Beef Haleem','Hyderabad','Traditional Desi','3 hrs','Hard','6 servings','haleem','A hearty slow-cooked blend of beef, lentils and wheat, finished with fried onions, lemon and fresh herbs.',['500 g boneless beef','1/2 cup wheat or haleem wheat','1/4 cup each chana, moong and masoor daal','1 onion, sliced','1 tbsp ginger-garlic paste','Haleem masala','Ghee, lemon and fried onions','Fresh coriander and ginger'],['Soak wheat and lentils for several hours.','Cook beef with ginger-garlic, salt and haleem masala until very tender.','Boil soaked grains and lentils separately until completely soft.','Shred the beef and combine with the cooked grains. Mash or blend to your preferred texture.','Simmer together, stirring often, until thick and cohesive. Garnish generously.']),
  make('chicken-sajji','Balochi Chicken Sajji','Balochistan','BBQ & Kebabs','100 min','Medium','4 servings','bbq','A Balochi-inspired whole roasted chicken seasoned simply with salt, lemon and aromatic spices.',['1 whole chicken','2 tbsp lemon juice','1 tbsp ginger-garlic paste','1 tsp crushed black pepper','1 tsp cumin powder','1 tsp coriander powder','Salt to taste','Oil or butter for basting'],['Pat chicken dry and make deep cuts across the legs and breast.','Mix lemon, ginger-garlic, pepper, cumin, coriander, salt and oil. Rub all over.','Marinate for at least 2 hours.','Roast covered until nearly cooked, basting occasionally.','Uncover and roast at high heat until the skin is golden. Rest before serving.']),
  make('seekh-kebab','Beef Seekh Kebab','Karachi','BBQ & Kebabs','40 min','Medium','4 servings','kebab','Smoky, juicy Pakistani seekh kebabs seasoned with green chilli, coriander, cumin and fresh herbs.',['500 g beef mince','1 small onion, squeezed dry','1 tbsp ginger-garlic paste','2 green chillies, chopped','2 tbsp coriander leaves','1 tsp cumin powder','1 tsp coriander powder','1 tsp chilli flakes','Salt and oil'],['Combine mince with all ingredients and mix until slightly sticky.','Chill the mixture for 30 minutes to firm it up.','Shape around skewers with wet hands, pressing evenly.','Grill, pan-cook or bake, turning until browned and cooked through.','Brush lightly with oil and serve with chutney and paratha.']),
  make('daal-chawal','Desi Daal Chawal','Punjab','Everyday Favourites','35 min','Easy','3 servings','daal','A homestyle Pakistani comfort meal of soft lentils, steamed rice and a fragrant garlic-chilli tarka.',['1 cup masoor or moong daal','1/2 tsp turmeric','1 small tomato','1 tsp salt','2 tbsp ghee','4 garlic cloves, sliced','2 dried red chillies','1/2 tsp cumin seeds','2 cups rice'],['Wash daal and simmer with turmeric, tomato, salt and 3 cups water until soft.','Adjust the consistency with hot water and lightly mash.','For the tarka, heat ghee and fry garlic, cumin and dried chillies until aromatic.','Pour the hot tarka over the daal.','Serve with freshly steamed rice, pickle and salad.']),
  make('aloo-gosht','Aloo Gosht','Punjab','Traditional Desi','80 min','Medium','5 servings','karahi','A Pakistani family favourite of tender meat and potatoes cooked in a spiced onion-tomato gravy.',['700 g mutton or beef','3 potatoes, quartered','2 onions, sliced','2 tomatoes, chopped','1 tbsp ginger-garlic paste','1 tsp red chilli powder','1/2 tsp turmeric','1 tsp coriander powder','Fresh coriander'],['Fry onions in oil until golden, then add ginger-garlic paste.','Add meat and spices; bhunofy until the meat is coated.','Add tomatoes and cook until they break down and oil separates.','Add water, cover and cook until meat is nearly tender.','Add potatoes and cook until both meat and potatoes are soft. Garnish with coriander.']),
  make('anda-paratha','Anda Paratha','Karachi','Breakfast & Snacks','20 min','Easy','2 servings','breakfast','A beloved Pakistani street-style breakfast: flaky paratha wrapped around a spicy, fluffy egg.',['2 ready-made or homemade parathas','2 eggs','1 small onion, chopped','1 green chilli, chopped','Fresh coriander','Red chilli flakes and salt','Oil or ghee'],['Beat eggs with onion, chilli, coriander, salt and chilli flakes.','Heat a little oil on a flat pan and pour in the egg mixture.','Place a warmed paratha over the egg while it is still soft.','Flip carefully and cook the paratha until golden on both sides.','Fold and serve hot with chai and chutney.']),
  make('aloo-samosa','Pakistani Aloo Samosa','Punjab','Breakfast & Snacks','55 min','Medium','8 pieces','breakfast','Crisp triangular pastry filled with spiced potatoes, peas and fresh coriander.',['2 cups flour','3 boiled potatoes','1/2 cup peas','1 tsp cumin seeds','1 tsp crushed coriander','1/2 tsp chilli powder','Green chilli and coriander','Oil and salt'],['Rub a little oil into flour with salt, then add water to make a firm dough. Rest for 20 minutes.','Mash potatoes coarsely and mix with peas, spices, chilli and coriander.','Roll dough into ovals, cut in half and shape each half into a cone.','Fill with potato mixture and seal the edges with water.','Fry on medium-low heat until crisp and golden.']),
  make('sheer-khurma','Eid Special Sheer Khurma','Pakistan','Desserts & Mithai','40 min','Easy','6 servings','dessert','A festive Eid dessert made with vermicelli, milk, dates, nuts and fragrant cardamom.',['1 litre full-fat milk','1 cup thin vermicelli','6 dates, chopped','2 tbsp ghee','1/4 cup mixed nuts','3 tbsp sugar, or to taste','4 green cardamoms','A few raisins'],['Warm ghee in a pan and lightly fry the nuts and raisins. Set aside.','In the same pan, roast vermicelli until lightly golden.','Bring milk to a gentle boil with crushed cardamom.','Add vermicelli and dates; simmer until vermicelli is soft.','Sweeten to taste and finish with fried nuts. Serve warm or chilled.']),
  make('shahi-tukray','Shahi Tukray','Punjab','Desserts & Mithai','45 min','Medium','5 servings','dessert','Golden fried bread soaked in creamy cardamom rabri and topped with nuts.',['6 bread slices','750 ml milk','1/3 cup sugar','3 cardamom pods','2 tbsp chopped almonds and pistachios','2 tbsp ghee','A few saffron strands, optional'],['Simmer milk with cardamom until reduced and creamy. Add sugar and stir.','Trim bread edges and cut into triangles.','Shallow-fry bread in ghee until crisp and golden on both sides.','Arrange bread in a dish and pour warm thickened milk over it.','Garnish with nuts and saffron. Chill briefly before serving.']),
  make('masala-chana','Lahori Cholay','Lahore','Everyday Favourites','55 min','Easy','4 servings','daal','Spicy, tangy chickpeas in a thick Lahori-style masala, perfect with naan or kulcha.',['2 cups boiled chickpeas','1 onion, finely chopped','2 tomatoes, chopped','1 tbsp ginger-garlic paste','1 tsp cumin','1 tsp coriander powder','1 tsp chaat masala','Tamarind water','Green chilli and coriander'],['Heat oil and soften onion. Add ginger-garlic paste and cook briefly.','Add tomatoes and dry spices; cook into a thick masala.','Add boiled chickpeas and a little of their cooking liquid.','Simmer for 15–20 minutes, lightly mashing some chickpeas to thicken.','Finish with tamarind, chaat masala, green chilli and coriander.']),
  make('mutton-kunaa','Multani Mutton Kunna','Multan','Traditional Desi','2.5 hrs','Hard','5 servings','nihari','A rich Multani clay-pot style meat curry, slow-cooked until tender in a deeply spiced gravy.',['1 kg mutton','2 onions, sliced','1/2 cup yogurt','2 tbsp ginger-garlic paste','1 tbsp coriander powder','1 tsp cumin powder','1 tsp red chilli powder','1/2 tsp garam masala','Ghee and fresh ginger'],['Heat ghee in a heavy pot and brown the mutton in batches.','Add onions and ginger-garlic paste; cook until fragrant.','Add dry spices and yogurt. Stir well to coat the meat.','Add hot water, cover and slow-cook until mutton is very tender.','Reduce gravy to a rich consistency and garnish with ginger and coriander.']),
  make('gajar-halwa','Gajar Ka Halwa','Punjab','Desserts & Mithai','60 min','Medium','5 servings','dessert','A winter favourite of grated carrots slowly cooked with milk, ghee, sugar and cardamom.',['1 kg red carrots, grated','1 litre milk','4 tbsp ghee','1/2 cup sugar','1/2 tsp cardamom powder','2 tbsp chopped nuts','2 tbsp khoya, optional'],['Add grated carrots and milk to a heavy pan. Simmer until milk is mostly absorbed.','Stir frequently so the carrots cook evenly and do not stick.','Add ghee and cook until the mixture darkens slightly and thickens.','Add sugar and cardamom; cook until moisture evaporates.','Finish with khoya and nuts. Serve warm.']),
  make('chicken-pulao','Yakhni Chicken Pulao','Punjab','Rice & Biryani','65 min','Medium','4 servings','biryani','Aromatic Pakistani rice cooked in a gently spiced chicken yakhni with whole garam masala.',['700 g chicken','2 cups basmati rice','1 onion, sliced','1 tbsp ginger-garlic paste','1 cinnamon stick','4 cloves and 4 peppercorns','1 black cardamom','1 tsp cumin seeds','Salt and green chilli'],['Simmer chicken with whole spices, salt and water to make a fragrant stock. Strain and reserve both.','Fry onion in oil until golden. Add ginger-garlic and chicken pieces.','Add soaked rice and measured yakhni. Adjust salt.','Bring to a boil, then cover and cook on low heat until rice is tender.','Rest for 10 minutes and fluff gently before serving.']),
  make('doodh-patti','Pakistani Doodh Patti Chai','Pakistan','Breakfast & Snacks','12 min','Easy','2 cups','breakfast','Strong Pakistani tea brewed directly in milk with cardamom for a rich, comforting cup.',['1 1/2 cups water','1 cup full-fat milk','2 tsp loose black tea','2–3 cardamom pods','Sugar to taste'],['Bring water and lightly crushed cardamom to a boil.','Add tea leaves and simmer for 2 minutes.','Pour in milk and bring to a gentle boil.','Simmer until the tea reaches your preferred strength and colour.','Strain into cups and sweeten to taste.'])
];

export const categories = ['All','Rice & Biryani','Karahi & Handi','BBQ & Kebabs','Traditional Desi','Everyday Favourites','Breakfast & Snacks','Desserts & Mithai'];

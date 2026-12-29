const locations = [
  {
    name: "Friends Apartment Building",
    production: "Friends",
    format: "TV",
    borough: "Manhattan",
    neighborhood: "Greenwich Village",
    type: "Filming location",
    genres: ["Comedy", "Romance"],
    address: "90 Bedford St, New York, NY 10014",
    lat: 40.7327, lng: -74.0055,
    description: "The corner building at Bedford and Grove Streets is the exterior used for Monica and Rachel's apartment. It is a private residence — admire it from the street.",
    source: "https://en.wikipedia.org/wiki/Friends"
  },
  {
    name: "Carrie Bradshaw's Apartment",
    production: "Sex and the City",
    format: "TV",
    borough: "Manhattan",
    neighborhood: "West Village",
    type: "Filming location",
    genres: ["Romance", "Comedy", "Drama"],
    address: "66 Perry St, New York, NY 10014",
    lat: 40.7350, lng: -74.0036,
    description: "The brownstone stoop used for Carrie's apartment exterior is one of the West Village's most photographed TV landmarks. The building remains a private home.",
    source: "https://en.wikipedia.org/wiki/Sex_and_the_City"
  },
  {
    name: "Magnolia Bakery",
    production: "Sex and the City",
    format: "TV",
    borough: "Manhattan",
    neighborhood: "West Village",
    type: "Filming location",
    genres: ["Romance", "Comedy"],
    address: "401 Bleecker St, New York, NY 10014",
    lat: 40.7357, lng: -74.0058,
    description: "Carrie and Miranda ate cupcakes outside this Bleecker Street bakery in a memorable early episode. The shop is open to the public.",
    source: "https://en.wikipedia.org/wiki/Magnolia_Bakery"
  },
  {
    name: "The Plaza Hotel",
    production: "Home Alone 2: Lost in New York",
    format: "Movie",
    borough: "Manhattan",
    neighborhood: "Midtown",
    type: "Filming location",
    genres: ["Comedy", "Family", "Adventure"],
    address: "768 5th Ave, New York, NY 10019",
    lat: 40.7645, lng: -73.9745,
    description: "Kevin McCallister checks into the Plaza in Home Alone 2, and the hotel also appears in Sex and the City. The lobby and public areas are worth a look.",
    source: "https://en.wikipedia.org/wiki/Home_Alone_2:_Lost_in_New_York"
  },
  {
    name: "Grand Central Terminal",
    production: "The Avengers",
    format: "Movie",
    borough: "Manhattan",
    neighborhood: "Midtown East",
    type: "Filming location",
    genres: ["Action", "Sci-fi", "Adventure"],
    address: "89 E 42nd St, New York, NY 10017",
    lat: 40.7527, lng: -73.9772,
    description: "Grand Central's grand concourse hosted the Battle of New York in The Avengers. The terminal also appears in Men in Black, Gossip Girl and countless classic films.",
    source: "https://en.wikipedia.org/wiki/Grand_Central_Terminal"
  },
  {
    name: "New York Public Library",
    production: "Ghostbusters",
    format: "Movie",
    borough: "Manhattan",
    neighborhood: "Midtown",
    type: "Filming location",
    genres: ["Comedy", "Fantasy", "Sci-fi"],
    address: "476 5th Ave, New York, NY 10018",
    lat: 40.7532, lng: -73.9822,
    description: "The Stephen A. Schwarzman Building is where the Ghostbusters encounter their first ghost. Its marble halls and famous lions are free to visit.",
    source: "https://en.wikipedia.org/wiki/Ghostbusters"
  },
  {
    name: "The Empire Hotel",
    production: "Gossip Girl",
    format: "TV",
    borough: "Manhattan",
    neighborhood: "Upper West Side",
    type: "Filming location",
    genres: ["Drama", "Romance"],
    address: "44 W 63rd St, New York, NY 10023",
    lat: 40.7716, lng: -73.9820,
    description: "The Empire Hotel exterior served as Chuck Bass's hotel in Gossip Girl. The building sits just across from Lincoln Center.",
    source: "https://en.wikipedia.org/wiki/Gossip_Girl"
  },
  {
    name: "Bethesda Terrace & Fountain",
    production: "Enchanted",
    format: "Movie",
    borough: "Manhattan",
    neighborhood: "Central Park",
    type: "Filming location",
    genres: ["Fantasy", "Romance", "Comedy", "Family"],
    address: "Bethesda Terrace, Central Park, New York, NY 10024",
    lat: 40.7740, lng: -73.9707,
    description: "The heart of Central Park provided a fairy-tale backdrop for Enchanted. The Arcade and fountain are among the park's most cinematic spots.",
    source: "https://en.wikipedia.org/wiki/Enchanted_(film)"
  },
  {
    name: "Gapstow Bridge",
    production: "Home Alone 2: Lost in New York",
    format: "Movie",
    borough: "Manhattan",
    neighborhood: "Central Park",
    type: "Filming location",
    genres: ["Comedy", "Family", "Adventure"],
    address: "Gapstow Bridge, Central Park, New York, NY 10019",
    lat: 40.7669, lng: -73.9737,
    description: "Kevin and the pigeon lady meet at this stone bridge in the southeast corner of Central Park. The pond and skyline make it a favourite photo stop.",
    source: "https://en.wikipedia.org/wiki/Home_Alone_2:_Lost_in_New_York"
  },
  {
    name: "Katz's Delicatessen",
    production: "When Harry Met Sally...",
    format: "Movie",
    borough: "Manhattan",
    neighborhood: "Lower East Side",
    type: "Filming location",
    genres: ["Romance", "Comedy"],
    address: "205 E Houston St, New York, NY 10002",
    lat: 40.7223, lng: -73.9874,
    description: "The deli's famous pastrami sandwich and the 'I'll have what she's having' scene made Katz's a film landmark. It is still a working restaurant.",
    source: "https://en.wikipedia.org/wiki/Katz%27s_Delicatessen"
  },
  {
    name: "Tiffany & Co. Fifth Avenue",
    production: "Breakfast at Tiffany's",
    format: "Movie",
    borough: "Manhattan",
    neighborhood: "Midtown",
    type: "Filming location",
    genres: ["Romance", "Drama", "Comedy"],
    address: "727 5th Ave, New York, NY 10022",
    lat: 40.7626, lng: -73.9738,
    description: "Holly Golightly window-shops at Tiffany's in the opening scene. The Fifth Avenue flagship remains an iconic New York stop.",
    source: "https://en.wikipedia.org/wiki/Breakfast_at_Tiffany%27s_(film)"
  },
  {
    name: "FAO Schwarz",
    production: "Big",
    format: "Movie",
    borough: "Manhattan",
    neighborhood: "Midtown",
    type: "Filming location",
    genres: ["Comedy", "Fantasy", "Family"],
    address: "30 Rockefeller Plaza, New York, NY 10112",
    lat: 40.7587, lng: -73.9787,
    description: "The famous toy-store piano scene from Big was filmed at FAO Schwarz. The store's current Rockefeller Center location welcomes visitors.",
    source: "https://en.wikipedia.org/wiki/FAO_Schwarz"
  },
  {
    name: "Tom's Restaurant",
    production: "Seinfeld",
    format: "TV",
    borough: "Manhattan",
    neighborhood: "Morningside Heights",
    type: "Filming location",
    genres: ["Comedy"],
    address: "2880 Broadway, New York, NY 10025",
    lat: 40.8014, lng: -73.9654,
    description: "The exterior of Tom's Restaurant was used for Monk's Café in Seinfeld. The diner is a real neighbourhood institution near Columbia University.",
    source: "https://en.wikipedia.org/wiki/Tom%27s_Restaurant"
  },
  {
    name: "McGee's Pub",
    production: "How I Met Your Mother",
    format: "TV",
    borough: "Manhattan",
    neighborhood: "Midtown",
    type: "Inspired setting",
    genres: ["Comedy", "Romance"],
    address: "240 W 55th St, New York, NY 10019",
    lat: 40.7647, lng: -73.9832,
    description: "McGee's Pub is widely cited as the inspiration for MacLaren's, the gang's favourite bar. The show itself was filmed in Los Angeles.",
    source: "https://en.wikipedia.org/wiki/How_I_Met_Your_Mother"
  },
  {
    name: "Hook & Ladder 8",
    production: "Ghostbusters",
    format: "Movie",
    borough: "Manhattan",
    neighborhood: "Tribeca",
    type: "Filming location",
    genres: ["Comedy", "Fantasy", "Sci-fi"],
    address: "14 N Moore St, New York, NY 10013",
    lat: 40.7195, lng: -74.0065,
    description: "This working firehouse is the exterior of the Ghostbusters headquarters. A Ghostbusters sign and memorabilia are usually visible outside.",
    source: "https://en.wikipedia.org/wiki/Ghostbusters"
  },
  {
    name: "55 Central Park West",
    production: "Ghostbusters",
    format: "Movie",
    borough: "Manhattan",
    neighborhood: "Upper West Side",
    type: "Filming location",
    genres: ["Comedy", "Fantasy", "Sci-fi"],
    address: "55 Central Park West, New York, NY 10023",
    lat: 40.7725, lng: -73.9815,
    description: "The Art Deco apartment building became Dana Barrett's haunted home and the setting for the film's climactic rooftop battle. It is a private residence.",
    source: "https://en.wikipedia.org/wiki/Ghostbusters"
  },
  {
    name: "Café Lalo",
    production: "You've Got Mail",
    format: "Movie",
    borough: "Manhattan",
    neighborhood: "Upper West Side",
    type: "Filming location",
    genres: ["Romance", "Comedy"],
    address: "201 W 83rd St, New York, NY 10024",
    lat: 40.7847, lng: -73.9785,
    description: "The charming Upper West Side café appears in You've Got Mail and remains a popular spot for dessert and coffee.",
    source: "https://en.wikipedia.org/wiki/You%27ve_Got_Mail"
  },
  {
    name: "Empire State Building",
    production: "Sleepless in Seattle",
    format: "Movie",
    borough: "Manhattan",
    neighborhood: "Midtown",
    type: "Filming location",
    genres: ["Romance", "Drama", "Comedy"],
    address: "20 W 34th St, New York, NY 10001",
    lat: 40.7484, lng: -73.9857,
    description: "The observation deck provides the romantic finale of Sleepless in Seattle. It also appears in An Affair to Remember, the film that inspired it.",
    source: "https://en.wikipedia.org/wiki/Sleepless_in_Seattle"
  },
  {
    name: "Rockefeller Center",
    production: "Home Alone 2: Lost in New York",
    format: "Movie",
    borough: "Manhattan",
    neighborhood: "Midtown",
    type: "Filming location",
    genres: ["Comedy", "Family", "Adventure"],
    address: "45 Rockefeller Plaza, New York, NY 10111",
    lat: 40.7586, lng: -73.9786,
    description: "The Christmas tree and skating rink at Rockefeller Center feature in Home Alone 2. The plaza is also a setting in dozens of romantic comedies.",
    source: "https://en.wikipedia.org/wiki/Rockefeller_Center"
  },
  {
    name: "The Metropolitan Museum of Art",
    production: "Gossip Girl",
    format: "TV",
    borough: "Manhattan",
    neighborhood: "Upper East Side",
    type: "Filming location",
    genres: ["Drama", "Romance"],
    address: "1000 5th Ave, New York, NY 10028",
    lat: 40.7794, lng: -73.9632,
    description: "The Met's famous steps are a Gossip Girl gathering spot and a classic New York people-watching perch. The museum interior is open to visitors.",
    source: "https://en.wikipedia.org/wiki/Gossip_Girl"
  },
  {
    name: "American Museum of Natural History",
    production: "Night at the Museum",
    format: "Movie",
    borough: "Manhattan",
    neighborhood: "Upper West Side",
    type: "Filming location",
    genres: ["Fantasy", "Comedy", "Family", "Adventure"],
    address: "200 Central Park West, New York, NY 10024",
    lat: 40.7813, lng: -73.9740,
    description: "The museum's exterior and iconic spaces inspired the setting of Night at the Museum. Many interior scenes were recreated on a soundstage.",
    source: "https://en.wikipedia.org/wiki/Night_at_the_Museum"
  },
  {
    name: "Washington Square Park",
    production: "When Harry Met Sally...",
    format: "Movie",
    borough: "Manhattan",
    neighborhood: "Greenwich Village",
    type: "Filming location",
    genres: ["Romance", "Comedy"],
    address: "Washington Square, New York, NY 10012",
    lat: 40.7308, lng: -73.9973,
    description: "The park's arch and fountain are a quintessential Greenwich Village backdrop. The area has appeared in countless New York films and TV shows.",
    source: "https://en.wikipedia.org/wiki/Washington_Square_Park"
  },
  {
    name: "St. Patrick's Cathedral",
    production: "Spider-Man",
    format: "Movie",
    borough: "Manhattan",
    neighborhood: "Midtown",
    type: "Filming location",
    genres: ["Action", "Adventure", "Sci-fi"],
    address: "5 E 50th St, New York, NY 10022",
    lat: 40.7585, lng: -73.9759,
    description: "The cathedral's Fifth Avenue facade is one of Midtown's great cinematic backdrops. It appears in Spider-Man and many other New York-set productions.",
    source: "https://en.wikipedia.org/wiki/St._Patrick%27s_Cathedral_(Manhattan)"
  },
  {
    name: "Serendipity 3",
    production: "Serendipity",
    format: "Movie",
    borough: "Manhattan",
    neighborhood: "Upper East Side",
    type: "Filming location",
    genres: ["Romance", "Comedy"],
    address: "225 E 60th St, New York, NY 10022",
    lat: 40.7615, lng: -73.9674,
    description: "The whimsical café gave its name to the 2001 romantic comedy and is famous for its frozen hot chocolate.",
    source: "https://en.wikipedia.org/wiki/Serendipity_3"
  },
  {
    name: "The Original Soupman",
    production: "Seinfeld",
    format: "TV",
    borough: "Manhattan",
    neighborhood: "Midtown",
    type: "Inspired setting",
    genres: ["Comedy"],
    address: "259A W 55th St, New York, NY 10019",
    lat: 40.7648, lng: -73.9840,
    description: "The original soup stand inspired the Soup Nazi episode. The location has changed hands over the years, so check before visiting.",
    source: "https://en.wikipedia.org/wiki/The_Soup_Nazi"
  },
  {
    name: "Wall Street & the Financial District",
    production: "The Dark Knight Rises",
    format: "Movie",
    borough: "Manhattan",
    neighborhood: "Financial District",
    type: "Filming location",
    genres: ["Action", "Thriller", "Drama"],
    address: "Wall St, New York, NY 10005",
    lat: 40.7074, lng: -74.0113,
    description: "Lower Manhattan's canyon-like streets stood in for Gotham in The Dark Knight Rises. The stock exchange and surrounding blocks are iconic movie terrain.",
    source: "https://en.wikipedia.org/wiki/The_Dark_Knight_Rises"
  },
  {
    name: "Condé Nast Building",
    production: "The Devil Wears Prada",
    format: "Movie",
    borough: "Manhattan",
    neighborhood: "Midtown",
    type: "Inspired setting",
    genres: ["Comedy", "Drama"],
    address: "4 Times Square, New York, NY 10036",
    lat: 40.7557, lng: -73.9860,
    description: "The real-world magazine publisher's headquarters inspired the fictional Elias-Clarke building in The Devil Wears Prada. The film's office interiors were sets.",
    source: "https://en.wikipedia.org/wiki/The_Devil_Wears_Prada_(film)"
  },
  {
    name: "Brooklyn Bridge",
    production: "Enchanted",
    format: "Movie",
    borough: "Brooklyn",
    neighborhood: "DUMBO",
    type: "Filming location",
    genres: ["Fantasy", "Romance", "Comedy", "Family"],
    address: "Brooklyn Bridge, New York, NY 10038",
    lat: 40.7061, lng: -73.9969,
    description: "The bridge's Gothic towers and promenade have appeared in Enchanted and many New York romances. Walk or cycle across for the full experience.",
    source: "https://en.wikipedia.org/wiki/Brooklyn_Bridge"
  },
  {
    name: "Washington Street in DUMBO",
    production: "I Am Legend",
    format: "Movie",
    borough: "Brooklyn",
    neighborhood: "DUMBO",
    type: "Filming location",
    genres: ["Sci-fi", "Thriller", "Drama"],
    address: "Washington St & Water St, Brooklyn, NY 11201",
    lat: 40.7033, lng: -73.9890,
    description: "The famous view of the Manhattan Bridge framed by brick warehouses is a favourite film backdrop. I Am Legend used the eerie, empty streets of DUMBO.",
    source: "https://en.wikipedia.org/wiki/I_Am_Legend_(film)"
  },
  {
    name: "Grimaldi's Pizzeria",
    production: "Men in Black",
    format: "Movie",
    borough: "Brooklyn",
    neighborhood: "DUMBO",
    type: "Filming location",
    genres: ["Sci-fi", "Action", "Comedy"],
    address: "1 Front St, Brooklyn, NY 11201",
    lat: 40.7029, lng: -73.9934,
    description: "The coal-fired pizzeria under the Brooklyn Bridge is a DUMBO institution. It has cameoed in New York productions and is a favourite post-walk stop.",
    source: "https://en.wikipedia.org/wiki/Grimaldi%27s_Pizzeria"
  },
  {
    name: "Brooklyn Botanic Garden",
    production: "The Amazing Spider-Man",
    format: "Movie",
    borough: "Brooklyn",
    neighborhood: "Prospect Park",
    type: "Filming location",
    genres: ["Action", "Adventure", "Sci-fi"],
    address: "990 Washington Ave, Brooklyn, NY 11225",
    lat: 40.6676, lng: -73.9632,
    description: "The garden's Japanese Hill-and-Pond Garden and cherry blossoms offer a peaceful contrast to the city. Parts of the Spider-Man films were shot in Brooklyn.",
    source: "https://en.wikipedia.org/wiki/Brooklyn_Botanic_Garden"
  },
  {
    name: "Prospect Park Boathouse",
    production: "The Amazing Spider-Man",
    format: "Movie",
    borough: "Brooklyn",
    neighborhood: "Prospect Park",
    type: "Filming location",
    genres: ["Action", "Adventure", "Sci-fi"],
    address: "Prospect Park Boathouse, Brooklyn, NY 11215",
    lat: 40.6608, lng: -73.9632,
    description: "The 1905 boathouse sits on the Lullwater in Prospect Park. The park's wooded paths and lake have appeared in several New York productions.",
    source: "https://en.wikipedia.org/wiki/Prospect_Park_(Brooklyn)"
  },
  {
    name: "Williamsburg Bridge",
    production: "The French Connection",
    format: "Movie",
    borough: "Brooklyn",
    neighborhood: "Williamsburg",
    type: "Filming location",
    genres: ["Thriller", "Action", "Drama"],
    address: "Williamsburg Bridge, Brooklyn, NY 11211",
    lat: 40.7130, lng: -73.9720,
    description: "The bridge's steel towers and pedestrian path frame the Lower East Side skyline. New York's gritty 1970s cinema made good use of the bridge and surrounding streets.",
    source: "https://en.wikipedia.org/wiki/Williamsburg_Bridge"
  },
  {
    name: "McCarren Park",
    production: "The Avengers",
    format: "Movie",
    borough: "Brooklyn",
    neighborhood: "Williamsburg",
    type: "Filming location",
    genres: ["Action", "Sci-fi", "Adventure"],
    address: "776 Lorimer St, Brooklyn, NY 11222",
    lat: 40.7215, lng: -73.9500,
    description: "The sprawling Greenpoint-Williamsburg park is a local gathering place. Brooklyn's industrial waterfront has doubled for Gotham and sci-fi cityscapes.",
    source: "https://en.wikipedia.org/wiki/McCarren_Park"
  },
  {
    name: "Coney Island Cyclone",
    production: "Annie Hall",
    format: "Movie",
    borough: "Brooklyn",
    neighborhood: "Coney Island",
    type: "Filming location",
    genres: ["Romance", "Comedy", "Drama"],
    address: "1000 Surf Ave, Brooklyn, NY 11224",
    lat: 40.5755, lng: -73.9790,
    description: "The historic wooden roller coaster is a Coney Island icon. Annie Hall and many New York films have captured the boardwalk's nostalgic seaside atmosphere.",
    source: "https://en.wikipedia.org/wiki/Coney_Island_Cyclone"
  },
  {
    name: "Brooklyn Heights Promenade",
    production: "Moonstruck",
    format: "Movie",
    borough: "Brooklyn",
    neighborhood: "Brooklyn Heights",
    type: "Filming location",
    genres: ["Romance", "Comedy", "Drama"],
    address: "Brooklyn Heights Promenade, Brooklyn, NY 11201",
    lat: 40.6983, lng: -73.9967,
    description: "The promenade offers a sweeping view of Lower Manhattan and the Brooklyn Bridge. Its brownstones and skyline views have appeared in numerous films.",
    source: "https://en.wikipedia.org/wiki/Brooklyn_Heights_Promenade"
  },
  {
    name: "Unisphere",
    production: "Men in Black",
    format: "Movie",
    borough: "Queens",
    neighborhood: "Flushing Meadows Corona Park",
    type: "Filming location",
    genres: ["Sci-fi", "Action", "Comedy"],
    address: "Flushing Meadows Corona Park, Queens, NY 11375",
    lat: 40.7459, lng: -73.8448,
    description: "The giant steel globe from the 1964 World's Fair is a surreal sci-fi landmark. Its futuristic scale made it a natural fit for Men in Black.",
    source: "https://en.wikipedia.org/wiki/Unisphere"
  },
  {
    name: "Museum of the Moving Image",
    production: "Film & TV history",
    format: "Experience",
    borough: "Queens",
    neighborhood: "Astoria",
    type: "Fan experience",
    genres: ["Drama", "Comedy", "Sci-fi", "Fantasy"],
    address: "36-01 35th Ave, Queens, NY 11106",
    lat: 40.7565, lng: -73.9237,
    description: "A museum devoted to film, television and digital media, with exhibitions, screenings and a working studio. A great rainy-day stop for movie lovers.",
    source: "https://movingimage.org/"
  },
  {
    name: "Kaufman Astoria Studios",
    production: "New York film & TV production",
    format: "Experience",
    borough: "Queens",
    neighborhood: "Astoria",
    type: "Fan experience",
    genres: ["Drama", "Comedy"],
    address: "34-12 36th St, Queens, NY 11106",
    lat: 40.7560, lng: -73.9240,
    description: "A historic working studio where countless films and series have been produced. The surrounding Astoria film district is a pilgrimage for production fans.",
    source: "https://en.wikipedia.org/wiki/Kaufman_Astoria_Studios"
  },
  {
    name: "Queensboro Bridge",
    production: "Spider-Man",
    format: "Movie",
    borough: "Queens",
    neighborhood: "Long Island City",
    type: "Filming location",
    genres: ["Action", "Adventure", "Sci-fi"],
    address: "Queensboro Bridge, Queens, NY 11101",
    lat: 40.7567, lng: -73.9547,
    description: "The cantilever bridge connects Queens and Manhattan and has appeared in Spider-Man and other New York action films. The Roosevelt Island tram offers a close view.",
    source: "https://en.wikipedia.org/wiki/Queensboro_Bridge"
  },
  {
    name: "Flushing Meadows Corona Park",
    production: "Men in Black",
    format: "Movie",
    borough: "Queens",
    neighborhood: "Flushing",
    type: "Filming location",
    genres: ["Sci-fi", "Action", "Comedy"],
    address: "Grand Central Pkwy, Queens, NY 11375",
    lat: 40.7400, lng: -73.8400,
    description: "The park's futuristic World's Fair relics and wide-open spaces have been used in Men in Black and other productions. The Unisphere is its centrepiece.",
    source: "https://en.wikipedia.org/wiki/Flushing_Meadows_Corona_Park"
  },
  {
    name: "Astoria Park",
    production: "A Bronx Tale",
    format: "Movie",
    borough: "Queens",
    neighborhood: "Astoria",
    type: "Filming location",
    genres: ["Drama", "Romance"],
    address: "19 19th St, Queens, NY 11102",
    lat: 40.7795, lng: -73.9220,
    description: "The park's pool and waterfront views of the Hell Gate Bridge are classic Queens scenery. The borough has often stood in for other parts of New York on screen.",
    source: "https://en.wikipedia.org/wiki/Astoria_Park"
  },
  {
    name: "Yankee Stadium",
    production: "The Bronx on screen",
    format: "Experience",
    borough: "Bronx",
    neighborhood: "Concourse",
    type: "Fan experience",
    genres: ["Drama", "Family"],
    address: "1 E 161st St, Bronx, NY 10451",
    lat: 40.8296, lng: -73.9262,
    description: "The home of the New York Yankees is a Bronx landmark and a frequent backdrop in sports films and New York stories. Tours are available outside game days.",
    source: "https://en.wikipedia.org/wiki/Yankee_Stadium"
  },
  {
    name: "Bronx Zoo",
    production: "The Bronx on screen",
    format: "Experience",
    borough: "Bronx",
    neighborhood: "Fordham",
    type: "Fan experience",
    genres: ["Family", "Adventure"],
    address: "2300 Southern Blvd, Bronx, NY 10460",
    lat: 40.8506, lng: -73.8770,
    description: "One of the largest urban zoos in the world, the Bronx Zoo is a family destination and a New York institution. It has appeared in documentaries and films.",
    source: "https://en.wikipedia.org/wiki/Bronx_Zoo"
  },
  {
    name: "Arthur Avenue",
    production: "A Bronx Tale",
    format: "Movie",
    borough: "Bronx",
    neighborhood: "Belmont",
    type: "Filming location",
    genres: ["Drama", "Romance"],
    address: "Arthur Ave, Bronx, NY 10458",
    lat: 40.8530, lng: -73.8880,
    description: "The Belmont neighbourhood's Italian market street is the setting for A Bronx Tale. Its bakeries, butcher shops and restaurants are still thriving.",
    source: "https://en.wikipedia.org/wiki/Arthur_Avenue"
  },
  {
    name: "New York Botanical Garden",
    production: "The Bronx on screen",
    format: "Experience",
    borough: "Bronx",
    neighborhood: "Fordham",
    type: "Fan experience",
    genres: ["Family", "Fantasy"],
    address: "2900 Southern Blvd, Bronx, NY 10458",
    lat: 40.8623, lng: -73.8770,
    description: "A 250-acre garden with the landmark Enid A. Haupt Conservatory. Its glasshouse and seasonal exhibitions feel straight out of a film set.",
    source: "https://en.wikipedia.org/wiki/New_York_Botanical_Garden"
  },
  {
    name: "Staten Island Ferry",
    production: "Working Girl",
    format: "Movie",
    borough: "Staten Island",
    neighborhood: "St. George",
    type: "Filming location",
    genres: ["Romance", "Comedy", "Drama"],
    address: "4 Whitehall St, New York, NY 10004",
    lat: 40.6430, lng: -74.0730,
    description: "The free ferry crossing offers one of the best skyline views in New York. Working Girl's commute made the Staten Island Ferry part of movie history.",
    source: "https://en.wikipedia.org/wiki/Staten_Island_Ferry"
  },
  {
    name: "Snug Harbor Cultural Center",
    production: "Staten Island on screen",
    format: "Experience",
    borough: "Staten Island",
    neighborhood: "Livingston",
    type: "Fan experience",
    genres: ["Drama", "Fantasy"],
    address: "1000 Richmond Terrace, Staten Island, NY 10301",
    lat: 40.6430, lng: -74.1020,
    description: "A 19th-century sailors' retirement home turned arts campus, with gardens and Greek Revival architecture. A peaceful, cinematic escape from Manhattan.",
    source: "https://en.wikipedia.org/wiki/Snug_Harbor_Cultural_Center"
  },
  {
    name: "Alice Austen House",
    production: "Staten Island on screen",
    format: "Experience",
    borough: "Staten Island",
    neighborhood: "Rosebank",
    type: "Fan experience",
    genres: ["Drama", "Romance"],
    address: "2 Hylan Blvd, Staten Island, NY 10305",
    lat: 40.6150, lng: -74.0630,
    description: "The waterfront home of pioneering photographer Alice Austen is now a museum. Its lawn and views of the Narrows are a hidden Staten Island treasure.",
    source: "https://en.wikipedia.org/wiki/Alice_Austen_House"
  },
  {
    name: "Fort Wadsworth",
    production: "Staten Island on screen",
    format: "Experience",
    borough: "Staten Island",
    neighborhood: "Fort Wadsworth",
    type: "Fan experience",
    genres: ["Action", "Drama"],
    address: "210 New York Ave, Staten Island, NY 10305",
    lat: 40.6020, lng: -74.0570,
    description: "A former coastal defence fort with sweeping views of the Verrazzano-Narrows Bridge. The stone batteries and harbour vistas are quietly dramatic.",
    source: "https://en.wikipedia.org/wiki/Fort_Wadsworth"
  },
  {
    name: "The FRIENDS Experience",
    production: "Friends",
    format: "Experience",
    borough: "Manhattan",
    neighborhood: "Flatiron",
    type: "Fan experience",
    genres: ["Comedy", "Romance"],
    address: "130 E 23rd St, New York, NY 10010",
    lat: 40.7399, lng: -73.9847,
    description: "An immersive exhibition with recreations of the show's sets, including Central Perk and Monica's apartment. Check official listings for current dates and tickets.",
    source: "https://www.friendstheexperience.com/"
  },
  {
    name: "Harry Potter New York",
    production: "Harry Potter",
    format: "Experience",
    borough: "Manhattan",
    neighborhood: "Flatiron",
    type: "Fan experience",
    genres: ["Fantasy", "Family", "Adventure"],
    address: "935 Broadway, New York, NY 10010",
    lat: 40.7400, lng: -73.9890,
    description: "A multi-floor themed store with props, costumes and interactive experiences. A must for fantasy fans visiting New York.",
    source: "https://www.harrypotternewyork.com/"
  },
  {
    name: "Paley Center for Media",
    production: "TV history",
    format: "Experience",
    borough: "Manhattan",
    neighborhood: "Midtown",
    type: "Fan experience",
    genres: ["Drama", "Comedy", "Sci-fi", "Fantasy"],
    address: "25 W 52nd St, New York, NY 10019",
    lat: 40.7607, lng: -73.9790,
    description: "A museum and archive dedicated to television and radio, with screenings and special exhibitions. A quiet gem for TV lovers.",
    source: "https://www.paleycenter.org/"
  },
  {
    name: "On Location Tours",
    production: "Sex and the City & Gossip Girl",
    format: "Experience",
    borough: "Manhattan",
    neighborhood: "Midtown",
    type: "Fan experience",
    genres: ["Romance", "Comedy", "Drama"],
    address: "Downtown Manhattan, New York, NY",
    lat: 40.7580, lng: -73.9855,
    description: "Guided bus and walking tours focused on Sex and the City, Gossip Girl and other New York productions. Routes and schedules vary by season.",
    source: "https://onlocationtours.com/"
  }
];

const state = { search: "", genre: "All", format: "All", borough: "All", type: "All" };
const typeClass = { "Filming location": "actual", "Inspired setting": "inspired", "Fan experience": "experience" };
const boroughCenter = { Manhattan: [40.758, -73.985], Brooklyn: [40.678, -73.944], Queens: [40.728, -73.794], Bronx: [40.844, -73.864], "Staten Island": [40.579, -74.151] };

const map = L.map("map", { scrollWheelZoom: false }).setView([40.735, -73.97], 11);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

const markers = new Map();
const layer = L.layerGroup().addTo(map);

function markerIcon(type) {
  return L.divIcon({ className: "", html: `<div class="marker-pin ${typeClass[type]}"></div>`, iconSize: [18, 18], iconAnchor: [9, 9] });
}

function unique(key) { return [...new Set(locations.map(x => x[key]))].sort(); }

function fillSelect(id, values, allLabel) {
  const el = document.getElementById(id);
  values.forEach(v => { const o = document.createElement("option"); o.value = v; o.textContent = v; el.appendChild(o); });
}

fillSelect("filter-genre", [...new Set(locations.flatMap(x => x.genres))].sort(), "All genres");
fillSelect("filter-format", unique("format"), "Movies & TV");
fillSelect("filter-borough", unique("borough"), "All boroughs");
fillSelect("filter-type", unique("type"), "All types");

function productionList() { return [...new Set(locations.map(x => x.production))].length; }
document.getElementById("stat-locations").textContent = locations.length;
document.getElementById("stat-productions").textContent = productionList();

function matches(loc) {
  const q = state.search.toLowerCase();
  const haystack = [loc.name, loc.production, loc.address, loc.neighborhood, loc.borough, loc.description, ...loc.genres].join(" ").toLowerCase();
  return (!q || haystack.includes(q)) &&
    (state.genre === "All" || loc.genres.includes(state.genre)) &&
    (state.format === "All" || loc.format === state.format) &&
    (state.borough === "All" || loc.borough === state.borough) &&
    (state.type === "All" || loc.type === state.type);
}

function cardHtml(loc) {
  const gmaps = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(loc.address)}`;
  return `<article class="location-card" data-name="${loc.name.replace(/"/g,'&quot;')}" tabindex="0">
    <div class="card-top">
      <span class="type-pill ${typeClass[loc.type]}">${loc.type}</span>
      <span class="borough-label">${loc.borough}</span>
    </div>
    <h3>${loc.name}</h3>
    <p class="production-line">${loc.production} · ${loc.format}</p>
    <p class="card-desc">${loc.description}</p>
    <div class="card-bottom">
      <span>${loc.neighborhood}</span>
      <a href="${gmaps}" target="_blank" rel="noopener" onclick="event.stopPropagation()">Directions ↗</a>
    </div>
  </article>`;
}

function render() {
  const filtered = locations.filter(matches);
  layer.clearLayers();
  filtered.forEach(loc => {
    const m = L.marker([loc.lat, loc.lng], { icon: markerIcon(loc.type), title: loc.name })
      .bindPopup(`<strong>${loc.name}</strong><br>${loc.production}<br><small>${loc.address}</small>`)
      .on("click", () => openDialog(loc));
    m.addTo(layer);
  });
  document.getElementById("cards").innerHTML = filtered.map(cardHtml).join("");
  document.getElementById("result-count").textContent = `${filtered.length} location${filtered.length === 1 ? "" : "s"} found`;
  document.getElementById("empty").hidden = filtered.length > 0;
  document.querySelectorAll(".location-card").forEach(card => {
    const loc = locations.find(x => x.name === card.dataset.name);
    card.addEventListener("click", () => openDialog(loc));
    card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openDialog(loc); } });
  });
}

const dialog = document.getElementById("location-dialog");
function openDialog(loc) {
  const gmaps = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(loc.address)}`;
  document.getElementById("dialog-content").innerHTML = `<div class="dialog-body">
    <span class="type-pill ${typeClass[loc.type]}">${loc.type}</span>
    <h2>${loc.name}</h2>
    <p class="dialog-production">${loc.production} · ${loc.format}</p>
    <p class="dialog-address">${loc.address}<br>${loc.neighborhood}, ${loc.borough}</p>
    <p class="dialog-desc">${loc.description}</p>
    <div class="dialog-meta">${loc.genres.map(g => `<span>${g}</span>`).join("")}</div>
    <div class="dialog-actions">
      <a class="directions" href="${gmaps}" target="_blank" rel="noopener">Get directions</a>
      <a class="source" href="${loc.source}" target="_blank" rel="noopener">Learn more</a>
    </div>
  </div>`;
  dialog.showModal();
}

dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });

document.getElementById("search").addEventListener("input", e => { state.search = e.target.value.trim(); render(); });
[["filter-genre","genre"],["filter-format","format"],["filter-borough","borough"],["filter-type","type"]].forEach(([id, key]) => {
  document.getElementById(id).addEventListener("change", e => { state[key] = e.target.value; render(); });
});
document.getElementById("reset").addEventListener("click", () => {
  state.search = ""; state.genre = state.format = state.borough = state.type = "All";
  document.getElementById("search").value = "";
  ["filter-genre","filter-format","filter-borough","filter-type"].forEach(id => document.getElementById(id).value = "All");
  map.setView([40.735, -73.97], 11);
  render();
});
document.getElementById("locate").addEventListener("click", () => map.setView([40.735, -73.97], 11));
map.on("click", () => map.scrollWheelZoom.enable());

render();

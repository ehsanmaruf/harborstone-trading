/**
 * Sources and licences for the photos in assets/source. All are real photographs
 * from Wikimedia Commons, cropped and resized for the site. When you replace a
 * photo, update its entry here so the /credits/ page stays accurate.
 */
export type Credit = {
  image: string;
  subject: string;
  author: string;
  license: string;
  licenseUrl: string | null;
  source: string;
};

const CC0 = "https://creativecommons.org/publicdomain/zero/1.0/";

export const credits: Credit[] = [
  {
    image: "hero-container",
    subject: "Port container terminal",
    author: "Jan Pešula",
    license: "CC0 1.0",
    licenseUrl: CC0,
    source: "https://commons.wikimedia.org/wiki/File:Aahus_port_container_terminal.JPG",
  },
  {
    image: "basmati-rice",
    subject: "Basmati rice",
    author: "Ajay Suresh",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    source: "https://commons.wikimedia.org/wiki/File:Basmati_Rice_(49683600583).jpg",
  },
  {
    image: "other-agriculture",
    subject: "Lentil vendor in Kathmandu",
    author: "Dudva",
    license: "CC0 1.0",
    licenseUrl: CC0,
    source: "https://commons.wikimedia.org/wiki/File:Lentil_vendor_in_Kathmandu.jpg",
  },
  {
    image: "food-powders",
    subject: "Spices in an Indian kitchen",
    author: "Dharmadhyaksha",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    source: "https://commons.wikimedia.org/wiki/File:Spices_in_an_Indian_kitchen.JPG",
  },
  {
    image: "sugar",
    subject: "A bowl of sugar",
    author: "Sparkveela",
    license: "CC0 1.0",
    licenseUrl: CC0,
    source: "https://commons.wikimedia.org/wiki/File:A_Bowl_of_Sugar_2.jpg",
  },
  {
    image: "vegetables",
    subject: "Vegetables at a farmers market",
    author: "Lance Cheung, U.S. Department of Agriculture",
    license: "Public domain",
    licenseUrl: null,
    source: "https://commons.wikimedia.org/wiki/File:20180803-AMS-LSC-0001_(43891328261).jpg",
  },
  {
    image: "grains",
    subject: "Maize kernels",
    author: "U.S. Department of Agriculture",
    license: "Public domain",
    licenseUrl: null,
    source:
      "https://commons.wikimedia.org/wiki/File:2013_Harvest_Festival_and_Farmer%27s_Market_Outdoors_Season_Closure_(20131122-NRCS-LSC-0091).jpg",
  },
  {
    image: "oilseeds",
    subject: "Toasted sesame seeds",
    author: "dabok2014",
    license: "CC0 1.0",
    licenseUrl: CC0,
    source: "https://commons.wikimedia.org/wiki/File:Toasted_sesame_seeds_1.jpg",
  },
  {
    image: "edible-nuts",
    subject: "Mixed nuts",
    author: "Alabama Extension",
    license: "CC0 1.0",
    licenseUrl: CC0,
    source: "https://commons.wikimedia.org/wiki/File:Mixed_Nuts_(Alabama_Extension).jpg",
  },
  {
    image: "feed-fertilisers",
    subject: "Animal feed from bush biomass",
    author: "GIZ Bush Control and Biomass Utilisation Project",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:Animal_feed_from_bush_biomass.jpg",
  },
  {
    image: "cotton",
    subject: "Open cotton boll",
    author: "Alabama Extension",
    license: "CC0 1.0",
    licenseUrl: CC0,
    source: "https://commons.wikimedia.org/wiki/File:COTTON_open_boll_(48947824348).jpg",
  },
  {
    image: "jute-products",
    subject: "A village path through jute sticks in Bangladesh",
    author: "Sadot Arefin",
    license: "Public domain",
    licenseUrl: null,
    source: "https://commons.wikimedia.org/wiki/File:A_village_path_through_jute_sticks_in_Bangladesh.jpg",
  },
];

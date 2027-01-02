/* ==========================================================================
   FLAVOR LIST: the "See more flavors" panel at the bottom of each flavor page
   ==========================================================================
   The panel opens with the flavor BELOW this page in the list (the last one goes
   back to the first), then moves through the others in a random order. Move a
   line to change which flavor comes first.

   To add a flavor, copy a line and fill in:
     page   the page's file name, without .html
     name   the name people see
     bar    the product image in the dist folder
     top    the page's color at the top
     bottom the page's color at the bottom                                     */

// How the panel moves between flavors, in seconds
export const DISCOVERY = {
  change: true,     // false keeps the panel on the next flavor
  hold: 3,          // how long each flavor stays
  transition: 1.5,  // how long the change takes
  pull: true,       // keep scrolling past the end to open the flavor. false turns it off
};

export const FLAVORS = [
  { page: "blueberrykush",     name: "Blueberry Kush",      bar: "/bb-02.ca88592f.png",  top: "#0033a1", bottom: "#3cb4e5" },
  { page: "strawberryfields",  name: "Strawberry Fields",   bar: "/sf-02.102e187f.png",  top: "#ea0029", bottom: "#f89aba" },
  { page: "mangosunset",       name: "Mango Sunset",        bar: "/ms-01.3199fe75.png",  top: "#93d500", bottom: "#ff9015" },
  { page: "pinklemonade",      name: "Pink Lemonade",       bar: "/pl-02.a9d43992.png",  top: "#e44097", bottom: "#ffd600" },
  { page: "watermelonmimosa",  name: "Watermelon Mimosa",   bar: "/wm-02.221b231f.png",  top: "#f44c7f", bottom: "#70d44b" },
  { page: "pinklychee",        name: "Pink Lychee",         bar: "/ly-02.a26fb2e8.png",  top: "#ed40a9", bottom: "#4d008c" },
  { page: "peachdriver",       name: "Peach Driver",        bar: "/pd-02.9a660a12.png",  top: "#f89aba", bottom: "#ffb600" },
  { page: "orangetangie",      name: "Orange Tangie",       bar: "/ot-02.e4a5a02e.png",  top: "#ff4713", bottom: "#ffbf3c" },
  { page: "lemondiesel",       name: "Lemon Diesel",        bar: "/ld-02.2efcace5.png",  top: "#ffe800", bottom: "#00a0df" },
  { page: "limehaze",          name: "Lime Sorbet Haze",    bar: "/lh-02.03372920.png",  top: "#93d500", bottom: "#00b451" },
  { page: "pineappleexpress",  name: "Pineapple Express",   bar: "/pe-02.273e2bff.png",  top: "#72bf44", bottom: "#fdd900" },
  { page: "apricotjelly",      name: "Apricot Jelly",       bar: "/aj-02.f5d5e52f.png",  top: "#ffd690", bottom: "#faa720" },
  { page: "bluehawaiianpunch", name: "Blue Hawaiian Punch", bar: "/bhp-03.73eac9d8.png", top: "#00a6c8", bottom: "#77c5d5" },
];

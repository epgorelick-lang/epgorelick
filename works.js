// works.js: the list of artworks on the Work page, newest first.
// To hide a piece, change   show: true   to   show: false
// To add a piece: copy one whole block (from { to },), put the photo in the img folder as
//   my-photo.jpg  and change the words. In photos, write the name without ".jpg".
//   (A smaller copy called  my-photo-sm.jpg  is optional. It only makes the page load faster.)
// type is one of: "thread", "clay", "paint", "film".
// words is your own caption, shown in quotation marks. Leave it "" for none.
// sale says whether a piece can be bought:
//   "yes" shows a For sale tag and an "Ask to buy" button, "order" shows Made to order (the blankets),
//   "sold" shows Sold, and "" shows nothing.
// price is optional, for example "$40". It shows only on a piece marked "yes".
//   Without a price, the piece says "Message for the price".
window.WORKS = [
  {
    id: "pet-portrait", show: true, type: "thread", year: "2026",
    sale: "order", price: "",
    title: "Pet portrait blanket",
    medium: "Mosaic crochet, two colors of yarn", how: "Chart designed from scratch, then stitched by hand",
    size: "Approximately 5 ft x 3 ft", note: "The first commission",
    words: "Not only was this my first Mosaic Crochet commissioned, but it was also the first that I completely designed myself! Very proud of how it turned out.",
    photos: [
      ["blanket-held", "The finished blanket held up: a dog's portrait in navy on cream with a scroll border"],
      ["blanket-flat", "The stitched portrait seen flat"],
      ["chart-full", "The design chart for the blanket, drawn in small squares"],
      ["stitches-face", "Close view of the stitches around the dog's face"]
    ]
  },
  {
    id: "bear", show: true, type: "thread", year: "2026",
    sale: "order", price: "",
    title: "Mosaic Crochet Bear",
    medium: "Mosaic crochet, two colors of yarn", how: "58 hours of stitching", size: "", note: "",
    words: "Mosaic Crochet Bear!! 58 hrs later",
    photos: [["bear", "A crocheted blanket showing a bear's face in pink on sage green"]]
  },
  {
    id: "smoke-down", show: true, type: "clay", year: "2025",
    sale: "yes", price: "",
    title: "Smoke Down",
    medium: "Ceramic sculpture clay and low-fire glaze", how: "Coil building and carving", size: "", note: "",
    words: "",
    photos: [
      ["smoke-down-01", "A ceramic tree-stump character with a tired face, smoking, with a green bowl on top"],
      ["smoke-down-02", "The same sculpture from the side"],
      ["smoke-down-03", "The same sculpture from the back, showing the carved roots"]
    ]
  },
  {
    id: "day-in-my-brain", show: true, type: "paint", year: "2025",
    sale: "yes", price: "",
    title: "Take a Day in my Brain",
    medium: "Painting and mark making", how: "", size: "", note: "A collection: canvases and small painted sculptures",
    words: "Final collection for my freshman year painting class: Painting and Mark Making",
    photos: [
      ["day-in-my-brain-canvas", "A black canvas covered in white handwritten words, with a face in profile made of rainbow bands"],
      ["day-in-my-brain-02", "Four small black canvases covered in white words that together form a rainbow face"],
      ["day-in-my-brain-04", "Three small painted sculptures on a wall, two shaped like brains and one a rainbow skull"],
      ["day-in-my-brain-03", "A small skull painted in rainbow bands"],
      ["day-in-my-brain-05", "The whole collection hung together on a gallery wall"]
    ]
  },
  {
    id: "silly-mug", show: true, type: "clay", year: "2025",
    sale: "yes", price: "",
    title: "Silly little mug",
    medium: "Ceramic", how: "", size: "", note: "Ceramic project #4",
    words: "Silly little mug",
    photos: [["silly-mug-01", "A blue ceramic mug with carved wavy sides"]]
  },
  {
    id: "global-warming", show: true, type: "clay", year: "2025",
    sale: "yes", price: "",
    title: "Comment on global warming",
    medium: "Ceramic", how: "", size: "", note: "Ceramics project #3",
    words: "Comment on global warming",
    photos: [["global-warming-01", "A ceramic vase shaped like the Earth with a red rim"]]
  },
  {
    id: "gun-violence", show: true, type: "clay", year: "2025",
    sale: "", price: "",
    title: "Comment on gun violence",
    medium: "Ceramic", how: "", size: "", note: "Ceramics project #2",
    words: "Comment on gun violence",
    photos: [
      ["gun-violence-01", "A ceramic head with hands pressed to its face, holding a dried rose like a vase"],
      ["gun-violence-02", "The same ceramic head without the rose"],
      ["gun-violence-03", "The same ceramic head from the side"]
    ]
  },
  {
    id: "cat-pinch-pot", show: true, type: "clay", year: "2025",
    sale: "yes", price: "",
    title: "Cat pinch pot",
    medium: "Ceramic", how: "Pinch pot", size: "", note: "The first ceramics project",
    words: "1st ceramics project :)",
    photos: [
      ["cat-pinch-pot-01", "A small ceramic pot with a cat resting on its rim"],
      ["cat-pinch-pot-02", "The same pot seen from above"]
    ]
  },
  {
    id: "complementary", show: true, type: "paint", year: "2025",
    sale: "yes", price: "",
    title: "Complementary colors with reflecting light",
    medium: "Acrylic on canvas", how: "", size: "", note: "",
    words: "Assignment: complementary colors with reflecting light :)",
    photos: [["complementary-01", "A painting of a tall orange shape against a blue sky and dark mountains"]]
  },
  {
    // These portraits show other people. The photos are NOT in the img folder yet.
    // Ask each person first. Then copy the files from "extras (not online)/film" into "site/img"
    // and change show to true.
    id: "film-final", show: false, type: "film", year: "2024",
    sale: "", price: "",
    title: "Film photography final",
    medium: "Black-and-white film", how: "", size: "", note: "",
    words: "Film photography final :)",
    photos: [
      ["film-final-01", "Black-and-white film portrait"], ["film-final-02", "Black-and-white film portrait"],
      ["film-final-03", "Black-and-white film portrait"], ["film-final-04", "Black-and-white film portrait"],
      ["film-final-05", "Black-and-white film portrait"], ["film-final-06", "Black-and-white film portrait"],
      ["film-final-07", "Black-and-white film portrait"]
    ]
  }
];

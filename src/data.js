// All item information lives here. Every fact has a source link.
export const items = [
  { id: 1, name: 'Rosetta Stone', date: '196 BC', material: 'Granodiorite', location: 'British Museum, London',
    // Facts: one decree in three scripts; key to reading hieroglyphs.
    description: "A broken piece of a larger stone, carved with a decree in honour of King Ptolemy V. The same message is written in hieroglyphs, Demotic and Greek, so scholars used the Greek text to help them read hieroglyphs again.",
    found: 'In 1799 by French soldiers at Rashid (Rosetta).',
    left: 'Handed to the British in 1801 after the French surrender.',
    sources: ['https://www.pbs.org/newshour/world/egyptians-call-on-british-museum-to-return-the-rosetta-stone', 'https://en.wikipedia.org/wiki/Rosetta_Stone', 'https://hyperallergic.com/391501/rosetta-stone-3d-model-british-museum/'],
    model: '/models/rosetta.glb',
    image: '/images/rosetta.webp', // shown if the browser cannot show 3D
    credit: { creator: 'The British Museum', license: 'CC BY-NC-SA 4.0', link: 'https://sketchfab.com/3d-models/the-rosetta-stone-1e03509704a3490e99a173e53b93e282' } },
  { id: 2, name: 'Younger Memnon (Ramesses II)', date: 'About 1270 BC', material: 'Granite', location: 'British Museum, London',
    // Facts: upper part of a colossal statue from the Ramesseum, Thebes.
    description: "The head and chest of a giant statue of King Ramesses II, cut from two-coloured granite. The hole in its chest is said to come from Napoleon's soldiers, who tried to move it and failed.",
    found: 'At the Ramesseum temple in Thebes (Luxor).',
    left: 'Moved by Giovanni Belzoni in 1816 for the British consul Henry Salt.',
    sources: ['https://www.britishmuseum.org/our-work/departments/egypt-and-sudan', 'https://www.britishmuseum.org/collection/object/Y_EA19', 'https://en.wikipedia.org/wiki/Younger_Memnon'],
    model: '/models/memnon.glb',
    image: '/images/memnon.webp', // shown if the browser cannot show 3D
    credit: { creator: 'The British Museum', license: 'CC BY-NC-SA 4.0', link: 'https://sketchfab.com/3d-models/statue-of-ramesses-ii-the-younger-memnon-42cc89bb3fd840d7b0356bd536379a92' } },
  { id: 3, name: 'Gayer-Anderson Cat', date: '664–332 BC', material: 'Bronze', location: 'British Museum, London',
    // Facts: seated cat linked to the goddess Bastet; given by Major Gayer-Anderson.
    description: "A seated bronze cat that represents the goddess Bastet, with a scarab on its head and a winged scarab on its chest. X-rays show cracks around its body, which Major Gayer-Anderson repaired himself.",
    found: 'Said to come from Saqqara.',
    left: 'Bought in Cairo in 1934 by Major Gayer-Anderson, who later gave it to the museum.',
    sources: ['https://en.wikipedia.org/wiki/Gayer-Anderson_cat', 'https://www.britishmuseum.org/collection/animals/gayer-anderson-cat', 'https://en.wikipedia.org/wiki/Robert_Grenville_Gayer-Anderson'],
    model: '/models/cat.glb',
    image: '/images/cat.webp', // shown if the browser cannot show 3D
    credit: { creator: 'danielpett', license: 'CC BY 4.0', link: 'https://skfb.ly/o6E8K' } },
]

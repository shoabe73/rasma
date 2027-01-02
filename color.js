/* Coloring for Rasma. Works from a lesson's own lines, so a new drawing only needs an entry in COLORS:
   seal: hidden lines that close gaps or split a part; auto: [x, y, color] = where the app puts its own colors (200 x 200 sheet);
   shade: the thin lines also make parts. Only drawings listed here can be colored. */
const COLORS = {
  fish: { seal: ['M73 82 Q71 76 72 68', 'M73 118 Q71 124 72 132', 'M142 92 Q147 100 142 108'], auto: [[48, 88, 'yellow'], [100, 100, 'orange'], [165, 100, 'red'], [95, 64, 'red'], [98, 114, 'red'], [56, 89.7, 'white']] },
  cupcake: { seal: ['M68.2 113 L80.4 170', 'M131.8 113 L119.600 170', 'M81.200 117 L88 172', 'M118.800 117 L112 172'], auto: [[100, 156, 'sky'], [80, 145, 'blue'], [120, 145, 'blue'], [69, 140, 'sky'], [131, 140, 'sky'], [75, 107, 'pink'], [100, 86, 'cream'], [100, 60, 'pink'], [100, 28, 'red']] },
  butterfly: { seal: [], auto: [[100, 104, 'brown'], [45, 62, 'purple'], [155, 62, 'purple'], [64, 146, 'pink'], [136, 146, 'pink'], [56, 80, 'yellow'], [144, 80, 'yellow'], [74, 92, 'sky'], [126, 92, 'sky'], [72, 134, 'yellow'], [128, 134, 'yellow']] },
  cat: { seal: ['M99.3 158.0 L100.7 158.0', 'M100.7 158.0 L99.3 158.0'], auto: [[76.4, 80.9, 'orange'], [78.2, 104.9, 'black'], [72.4, 105.3, 'lime'], [114.2, 105.3, 'lime'], [126.7, 105.3, 'lime'], [84.9, 106.2, 'lime'], [120.4, 106.2, 'black'], [99.1, 125.8, 'pink']] },
  bird: { seal: ['M106.0 143.0 L106.2 144.7', 'M106.0 159.8 L105.8 161.1', 'M171.3 166.9 L170.6 173.8', 'M36 165 L38 172'], auto: [[49.3, 81.3, 'orange'], [48.4, 86.7, 'orange'], [69.8, 96.4, 'sky'], [101.3, 112, 'blue'], [98.7, 152.9, 'orange'], [60, 166, 'brown']] },
  turtle: { seal: ['M50.0 118.0 L49.4 119.5', 'M146.0 117.9 L146.3 119.6', 'M146.3 110.4 L144.7 111.1', 'M49.9 110.2 L51.2 110.4', 'M150.0 112.0 L148.4 113.2', 'M150.2 121.1 L149.6 118.7', 'M170.0 116.0 L172.1 121.9', 'M179.7 111.5 L182.4 112.1', 'M62.0 124.0 L62.3 122.5', 'M79.9 127.6 L80.3 125.1', 'M116.0 128.0 L116.0 125.1', 'M136.1 124.3 L135.4 122.2', 'M46.0 120.0 L46.7 118.8', 'M49.7 126.1 L51.4 120.0', 'M54.4 104.0 L53.4 103.8', 'M98.0 124.5 L97.8 126.0'], auto: [[92.9, 82.2, 'cream'], [68.4, 95.1, 'cream'], [126.2, 96, 'cream'], [97.3, 98.2, 'orange'], [161.3, 111.6, 'green'], [63.1, 112, 'brown'], [129.8, 112, 'brown'], [172.9, 117.8, 'green'], [46.2, 122.7, 'green'], [127.6, 132.9, 'green'], [68.4, 133.3, 'green']] },
  leaf: { seal: ['M97.0 192.0 L102.9 191.3', 'M103.0 192.0 L97.1 191.3', 'M68.1 98.1 L62.9 97.9', 'M131.9 98.1 L137.1 97.9'], auto: [[99.1, 83.1, 'green'], [88, 138.7, 'green'], [111.1, 138.7, 'green'], [99.6, 185.8, 'brown']] },
  mushroom: { seal: ['M50.0 172.0 L54.0 172.0', 'M54.0 172.0 L50.0 172.0', 'M60.0 172.0 L54.1 171.3', 'M136.0 172.0 L142.0 172.0', 'M142.0 172.0 L136.0 172.0', 'M148.0 172.0 L142.1 171.3'], auto: [[112.4, 63.6, 'white'], [77.8, 75.1, 'white'], [139.6, 85.3, 'white'], [106.2, 90.2, 'red'], [55.6, 91.1, 'white'], [97.8, 120, 'cream'], [99.6, 147.6, 'cream']] },
  mountain: { seal: ['M16.0 132.0 L20.0 132.0', 'M184.0 132.0 L181.6 131.4', 'M16 132 L-3 132', 'M183 132 L203 132'], auto: [[37.3, 44.4, 'yellow'], [77.3, 65.8, 'white'], [134.2, 96.9, 'blue'], [80.9, 108.4, 'purple'], [37.8, 125.8, 'green'], [157.3, 126.2, 'green'], [50.2, 126.7, 'green'], [170.7, 127.1, 'green'], [27.1, 127.6, 'purple'], [100, 162, 'sky']] },
  eye: { seal: ['M64 130 Q48 116 42 98', 'M142 124 Q155 110 158 94'], auto: [[85.8, 71.6, 'black'], [115.6, 72, 'black'], [104.9, 81.8, 'blue'], [89.3, 87.6, 'white'], [99.1, 105.3, 'black'], [68, 112, 'white'], [110.2, 120.9, 'white']] },
  face: { seal: ['M55.0 92.0 L57.0 92.0', 'M145.0 92.0 L142.8 91.8', 'M88.0 146.0 L88.7 144.8', 'M112.0 146.0 L111.3 144.8', 'M70.0 118.0 L73.9 114.1', 'M85.7 118.1 L82.0 114.2', 'M130.0 118.0 L126.1 114.2', 'M114.3 118.1 L118.0 114.2', 'M66.0 84.0 L64.5 82.8', 'M57.0 92.0 L55.0 92.0', 'M142.8 91.8 L145.0 92.0', 'M56 124 L68 124', 'M144 124 L132 124', 'M50 186 L150 186', 'M88 168 Q100 182 112 168'], auto: [[100, 40, 'brown'], [99.6, 97.8, 'cream'], [78.2, 104.9, 'sky'], [121.3, 106.2, 'sky'], [100, 156, 'cream'], [75, 182, 'pink']] },
  chibi: { seal: ['M88.0 115.0 L88.0 113.8', 'M99.4 160.9 L100.6 160.9', 'M112.0 115.0 L112.0 113.8', 'M100.6 160.9 L99.4 160.9', 'M79.0 141.0 L77.9 142.1', 'M120.5 141.2 L122.1 142.1'], auto: [[110.7, 40.4, 'brown'], [99.6, 80, 'cream'], [80.4, 86.7, 'sky'], [118.7, 86.7, 'sky'], [99.1, 128.4, 'red'], [71.1, 136.9, 'cream'], [127.1, 136.9, 'cream'], [93.3, 151.1, 'blue'], [90.7, 164.4, 'yellow'], [108, 164.9, 'yellow']] },
  robot: { seal: [], auto: [[99.6, 14.2, 'red'], [99.1, 44.9, 'sky'], [117.3, 56, 'yellow'], [81.3, 56.4, 'yellow'], [86.2, 77.3, 'white'], [95.1, 77.3, 'white'], [104, 77.3, 'white'], [112.9, 77.3, 'white'], [97.8, 92.4, 'grey'], [91.6, 117.3, 'yellow'], [80.4, 138.2, 'blue'], [45.8, 145.3, 'red'], [152.4, 145.3, 'red'], [81.8, 177.8, 'red'], [113.8, 177.8, 'red']] },
  monster: { seal: ['M92.9 125.2 L93.0 123.7', 'M107.1 125.2 L107.0 123.7'], auto: [[71.1, 43.6, 'yellow'], [128, 43.6, 'yellow'], [97.3, 70.7, 'white'], [99.1, 88.4, 'lime'], [64.9, 102.2, 'purple'], [109.8, 124.9, 'white'], [88, 125.3, 'white'], [99.1, 134.7, 'red']] },
  astro: { seal: ['M76.0 95.0 L76.9 94.2', 'M124.0 95.0 L123.2 94.1', 'M97.9 153.6 L97.9 152.0', 'M102.1 153.6 L102.1 152.0', 'M45.0 134.0 L43.8 134.1', 'M61.7 136.0 L63.7 137.3', 'M155.0 134.0 L156.2 134.1', 'M138.3 136.0 L136.3 137.3'], auto: [[97.8, 35.6, 'white'], [99.1, 65.3, 'sky'], [91.6, 120.9, 'grey'], [138.7, 123.6, 'orange'], [59.1, 124.9, 'orange'], [50.2, 140.9, 'blue'], [146.2, 140.9, 'blue'], [80.9, 141.3, 'orange'], [84.4, 161.8, 'orange'], [113.8, 161.8, 'orange'], [77.8, 180, 'blue'], [110.7, 180, 'blue']] },
  cactus: { seal: ['M99.5 36.0 L99.6 35.0', 'M100.5 36.0 L99.5 36.0', 'M95.0 92.0 L91.5 88.0', 'M104.8 92.2 L108.5 88.0'], auto: [[94.2, 18.7, 'pink'], [104, 18.7, 'pink'], [90.7, 26.7, 'pink'], [108.4, 26.7, 'pink'], [99.6, 28.4, 'yellow'], [56.4, 75.1, 'green'], [142.7, 76, 'green'], [99.6, 91.6, 'green'], [67.1, 125.8, 'brown'], [92.4, 152.9, 'orange']] },
  tea: { seal: ['M66.0 137.0 L66.7 136.1', 'M118.7 137.1 L117.8 135.7', 'M86.0 119.0 L82.2 116.1', 'M97.7 119.3 L101.8 116.0'], auto: [[84.4, 83.6, 'brown'], [152.9, 104, 'sky'], [90.2, 116, 'sky'], [85.3, 152, 'yellow']] },
  star: { seal: [], auto: [[97.8, 103.1, 'yellow']] },
  moon: { seal: [], auto: [[140.9, 64.4, 'orange'], [83.6, 92.4, 'yellow'], [163.6, 96, 'orange']] },
  umbrella: { seal: [], auto: [[66.2, 76.9, 'red'], [132.9, 77.8, 'blue'], [99.6, 79.1, 'yellow']] },
  house: { seal: ['M130.0 42.0 L130.2 48.0'], auto: [[129.3, 53.8, 'grey'], [98.7, 77.3, 'red'], [76.9, 116, 'sky'], [121.3, 116, 'sky'], [68.4, 116.4, 'sky'], [130.7, 116.4, 'sky'], [68, 124.9, 'sky'], [76.9, 124.9, 'sky'], [121.3, 124.9, 'sky'], [130.2, 124.9, 'sky'], [99.6, 138.7, 'brown'], [72.4, 147.1, 'cream']] },
  boat: { seal: ['M22 166 Q10 160 -3 164', 'M178 166 Q190 172 203 166'], auto: [[103.1, 37.3, 'red'], [121.3, 100, 'yellow'], [81.8, 104.9, 'orange'], [80, 143.1, 'brown'], [98.2, 164, 'blue'], [100, 190, 'blue']] },
  balloon: { seal: [], auto: [[99.1, 68, 'red'], [99.6, 128.9, 'red']] },
  rabbit: { seal: ['M67.6 165.7 L67.2 164.7', 'M132.4 165.7 L132.8 164.7', 'M96 170 L104 170'], auto: [[112.4, 28, 'pink'], [86.7, 28.9, 'pink'], [86.7, 80.4, 'black'], [112.4, 80.4, 'black'], [99.6, 96, 'cream'], [70, 140, 'cream'], [78.2, 169.8, 'white'], [118.2, 169.8, 'white']] },
  hedgehog: { seal: ['M138.6 89.7 L136.6 87.5', 'M70.0 142.0 L70.2 140.7', 'M81.0 143.7 L81.4 141.5', 'M169.0 122.0 L170.4 124.3'], auto: [[136.4, 84.9, 'pink'], [89.3, 104.4, 'brown'], [152.4, 104.4, 'black'], [173.3, 115.6, 'black'], [150.2, 119.1, 'cream'], [128.9, 143.1, 'cream'], [73.8, 144.9, 'cream']] },
  panda: { seal: ['M68.0 104.0 L70.3 100.7', 'M57.8 165.6 L59.9 166.6', 'M132.0 104.0 L129.4 101.0', 'M142.2 165.6 L140.1 166.6', 'M72 112 L88 126', 'M128 112 L112 126'], auto: [[132, 36.9, 'black'], [68, 37.8, 'black'], [98.7, 53.3, 'white'], [116.4, 72, 'grey'], [81.8, 72.9, 'grey'], [98.2, 87.6, 'black'], [98.7, 135.1, 'white'], [71, 137, 'black'], [129, 137, 'black'], [73.3, 169.3, 'black'], [124.9, 169.3, 'black']] },
  whale: { seal: [], auto: [[53.3, 101.3, 'white'], [86.7, 108, 'blue'], [102.2, 144.9, 'blue']] },
  tulip: { seal: ['M94.4 92.9 L97.0 94.0', 'M105.6 92.9 L103.0 94.0', 'M97.0 94.0 L94.4 92.9', 'M96.0 185.7 L102.0 185.7', 'M103.0 94.0 L105.6 92.9', 'M102.0 185.7 L96.1 185.0', 'M95 93 Q100 95 105 93'], auto: [[125.8, 57.3, 'red'], [70, 60, 'red'], [99.1, 65.3, 'pink'], [100, 125, 'green'], [79.1, 132.4, 'green'], [123.6, 134.2, 'green']] },
  daisy: { seal: ['M115.8 73.3 L114.8 73.4', 'M116.0 78.7 L114.8 78.3', 'M102.7 91.8 L102.3 90.8', 'M97.3 92.0 L97.4 90.8', 'M84.2 78.7 L85.3 78.8', 'M84.0 73.3 L85.3 73.2', 'M97.3 60.2 L97.5 61.2', 'M102.7 60.0 L102.8 61.3', 'M115.0 81.6 L114.1 81.0', 'M112.5 86.4 L111.3 85.8', 'M110.2 88.3 L109.8 87.3', 'M105.7 91.3 L105.0 90.1', 'M94.4 91.0 L94.7 90.1', 'M89.6 88.5 L90.5 87.6', 'M84.7 81.7 L86.0 81.5', 'M85.0 70.4 L86.0 70.5', 'M87.5 65.6 L88.5 66.3', 'M94.3 60.7 L94.8 61.9', 'M105.6 61.0 L105.5 62.0', 'M110.4 63.5 L109.7 64.5', 'M115.3 70.3 L114.1 70.7', 'M98.0 127.0 L98.7 125.8', 'M98.0 187.8 L102.0 187.9', 'M102.0 127.0 L101.5 125.7', 'M102.0 187.9 L98.1 187.1', 'M103.2 151.4 L102.1 151.5'], auto: [[99.6, 35.6, 'pink'], [78.2, 39.1, 'pink'], [120, 40, 'pink'], [63.1, 54.2, 'pink'], [136, 54.2, 'pink'], [59.6, 75.6, 'pink'], [99.6, 75.6, 'yellow'], [131.6, 75.6, 'pink'], [72.9, 90.7, 'pink'], [126.2, 90.7, 'pink'], [83.6, 103.1, 'pink'], [115.6, 104, 'pink'], [99.6, 107.6, 'pink'], [99.1, 131.1, 'green'], [118.2, 144, 'green'], [80.9, 153.8, 'green']] },
  strawberry: { seal: ['M99.4 171.6 L100.6 171.6', 'M100.6 171.6 L99.4 171.6'], auto: [[103.6, 41.3, 'green'], [99.6, 64, 'green'], [99.1, 112.4, 'red']] },
  acorn: { seal: ['M57.0 96.0 L57.1 94.9', 'M143.0 96.2 L142.7 94.9'], auto: [[98.7, 58.7, 'brown'], [96.4, 82.2, 'brown'], [99.6, 123.6, 'orange']] },
  icecream: { seal: ['M93.0 82.0 L88.2 78.1', 'M106.6 82.4 L111.8 78.1'], auto: [[99.6, 76.4, 'pink'], [99.6, 120.9, 'orange']] },
  donut: { seal: ['M95.0 122.0 L89.5 120.3', 'M104.8 122.2 L110.7 120.9'], auto: [[92.4, 123.6, 'pink'], [98.7, 148.4, 'cream']] },
  avocado: { seal: ['M99.4 172.0 L100.6 172.0', 'M100.6 172.0 L99.4 172.0', 'M95.0 88.0 L91.5 84.0', 'M104.9 88.1 L108.5 84.0'], auto: [[99.1, 32.4, 'green'], [99.6, 84.4, 'lime'], [99.1, 127.6, 'brown']] },
  twin: { seal: ['M61.2 99.1 L58.0 99.8', 'M138.8 99.1 L142.0 99.8', 'M54.0 88.0 L57.0 88.0', 'M146.0 88.0 L143.0 88.0', 'M52 186 L148 186', 'M90 162 Q100 176 110 162'], auto: [[99.6, 41.8, 'pink'], [49.3, 56.4, 'yellow'], [148.9, 57.3, 'yellow'], [35.1, 76.9, 'pink'], [164, 76.9, 'pink'], [92, 100, 'cream'], [98.2, 132, 'red'], [100, 158, 'cream'], [75, 182, 'sky']] },
  spiky: { seal: ['M57.0 98.0 L55.4 99.6', 'M143.0 98.0 L144.0 100.0', 'M58.9 116.0 L60.5 115.1', 'M141.1 116.0 L139.5 115.1', 'M66.0 99.0 L68.0 100.0', 'M90.0 104.0 L88.0 104.2', 'M134.0 99.0 L132.0 100.0', 'M110.0 104.0 L112.0 104.2', 'M64.0 89.0 L60.1 87.6', 'M136.0 89.0 L140.8 87.8', 'M58.0 92.0 L57.0 98.0', 'M142.0 91.9 L143.0 98.0', 'M44 186 L156 186', 'M66 183 L66 188', 'M134 183 L134 188'], auto: [[70.7, 53.8, 'yellow'], [72, 103.1, 'white'], [126.2, 103.1, 'white'], [52.9, 104.4, 'cream'], [146.2, 104.4, 'cream'], [78.7, 106.2, 'green'], [120.4, 106.2, 'green'], [99.1, 125.8, 'cream'], [98.7, 161.8, 'cream'], [60, 170, 'blue'], [140, 170, 'blue'], [100, 182, 'blue']] },
  ghost: { seal: [], auto: [[84, 76.9, 'white'], [115.1, 76.9, 'white'], [46.7, 103.6, 'sky'], [99.1, 103.6, 'pink'], [152, 113.8, 'sky'], [76.9, 133.8, 'sky']] },
  snowman: { seal: ['M85.0 92.0 L86.7 88.8', 'M115.5 92.1 L113.7 88.6', 'M79.0 84.0 L80.1 82.8', 'M120.8 84.2 L119.6 83.1', 'M101.1 103.4 L101.1 102.0', 'M60.0 118.0 L58.4 117.4', 'M140.0 118.0 L141.5 117.2', 'M101 67 L100 75'], auto: [[92.4, 24, 'black'], [84, 38.7, 'red'], [95.1, 42.7, 'red'], [99.6, 65.8, 'white'], [108, 71, 'orange'], [99.1, 96.4, 'red'], [108.9, 113.3, 'red'], [81.8, 128.9, 'white']] },
  penguin: { seal: ['M61.0 112.7 L59.8 112.6', 'M139.0 112.7 L140.2 112.6'], auto: [[98.7, 40, 'blue'], [99.6, 80.9, 'orange'], [52.9, 116.9, 'blue'], [99.1, 116.9, 'white'], [146.2, 117.8, 'blue'], [88, 175.1, 'orange'], [110.2, 175.1, 'orange']] },
  rocket: { seal: ['M83.8 130.2 L83.9 128.0', 'M116.2 130.2 L116.1 128.0', 'M95.0 140.0 L94.9 134.0', 'M105.0 140.5 L104.7 134.0'], auto: [[159.1, 40, 'yellow'], [99.6, 41.8, 'red'], [39.6, 49.3, 'yellow'], [99.6, 76.4, 'sky'], [99.6, 88, 'yellow'], [163.1, 93.8, 'yellow'], [99.1, 108, 'grey'], [127.1, 120.9, 'red'], [71.6, 122.2, 'red'], [99.1, 138.2, 'yellow'], [99.6, 163.6, 'orange']] },
  rainbow: { seal: ['M40.0 122.0 L40.1 120.8', 'M52.0 122.0 L52.8 123.9', 'M148.0 121.7 L147.2 123.9', 'M64.0 122.0 L63.1 123.8', 'M136.0 121.9 L136.9 123.8'], auto: [[94.7, 55.6, 'red'], [99.6, 67.6, 'yellow'], [96.4, 79.6, 'blue'], [33.8, 137.8, 'sky'], [142.2, 138.7, 'sky']] },
  kite: { seal: [], auto: [[41.3, 36, 'sky'], [110.7, 58.2, 'yellow'], [88, 59.6, 'red'], [86.2, 83.6, 'blue'], [112, 83.6, 'green'], [87.6, 141.8, 'pink'], [103.6, 141.8, 'pink'], [97.8, 161.8, 'orange'], [112.9, 161.8, 'orange']] },
  puppy: { seal: ['M69.1 76.4 L66.4 76.6', 'M130.9 76.4 L133.5 76.9', 'M95.0 94.0 L95.0 92.2', 'M104.9 94.3 L105.0 92.2', 'M97.0 142.7 L103.0 142.7', 'M103.0 142.7 L97.0 142.7', 'M138.2 170.0 L137.1 169.1'], auto: [[98.7, 53.3, 'cream'], [86.2, 66.7, 'black'], [112, 67.6, 'black'], [57.3, 79.6, 'brown'], [141.8, 79.6, 'brown'], [99.6, 80, 'black'], [99.1, 93.8, 'pink'], [99.1, 108.9, 'yellow'], [79.1, 146.7, 'cream'], [143.1, 160.9, 'cream']] },
  horse: { seal: ['M86.0 46.0 L87.0 44.0', 'M90.0 48.3 L86.0 46.0', 'M96.0 48.0 L98.6 47.8', 'M84 188 L166 188', 'M150 178 L151 189'], auto: [[82.7, 58.7, 'cream'], [131, 108, 'cream'], [60, 110, 'brown']] },
  giraffe: { seal: ['M99.4 125.0 L100.6 125.0', 'M100.6 125.0 L99.4 125.0', 'M88.0 54.0 L88.8 56.1', 'M112.0 54.0 L110.9 55.9', 'M95.0 50.0 L96.0 53.4', 'M105.0 50.0 L104.3 53.4', 'M79.8 74.1 L81.4 73.9', 'M120.2 74.1 L118.6 73.9', 'M77.2 67.1 L80.1 64.9', 'M122.8 67.1 L119.9 64.9', 'M83.0 67.0 L81.7 66.9', 'M117.0 67.0 L118.3 66.9', 'M92.0 117.0 L88.9 119.2', 'M107.8 117.1 L111.1 119.2', 'M89.0 122.0 L90.1 120.9', 'M111.0 122.0 L109.9 120.9', 'M66 188 L134 188'], shade: true, auto: [[89.8, 28.4, 'brown'], [109.3, 28.4, 'brown'], [89.8, 38.2, 'yellow'], [108.9, 40.4, 'yellow'], [60.4, 62.2, 'orange'], [136.9, 63.1, 'orange'], [100, 64, 'brown'], [86.2, 72.9, 'black'], [112.4, 73.3, 'black'], [100, 88, 'brown'], [99.6, 92.4, 'yellow'], [97.8, 121.8, 'cream'], [100, 138, 'brown'], [103, 147, 'yellow'], [112, 155, 'brown'], [92, 159, 'brown'], [108, 179, 'brown'], [84, 180, 'brown']] },
  wolf: { seal: ['M85.1 143.1 L83.0 144.7', 'M114.9 143.1 L117.0 144.7', 'M60.0 104.0 L55.6 101.7', 'M90.8 120.4 L91.3 121.4', 'M140.0 104.0 L144.4 101.7', 'M109.2 120.4 L108.9 121.5'], auto: [[99.6, 72.9, 'grey'], [76.9, 90.2, 'yellow'], [121.3, 90.2, 'yellow'], [72.9, 121.8, 'white'], [126.2, 121.8, 'white'], [99.6, 125.3, 'black'], [98.7, 149.3, 'white']] },
  rose: { seal: ['M96.0 189.9 L102.0 189.9', 'M102.0 189.9 L96.1 189.2'], auto: [[99.1, 69.8, 'red'], [65.8, 76.4, 'pink'], [99.1, 113.3, 'green'], [76, 140, 'green'], [124.4, 154.7, 'green']] },
  tree: { seal: ['M88.0 124.0 L87.7 129.9', 'M84.0 181.0 L80.9 175.8', 'M115.9 181.0 L119.2 175.2', 'M97.0 128.0 L97.4 129.1', 'M102.0 126.0 L102.7 127.2'], auto: [[106.2, 82.2, 'green'], [100, 164.9, 'brown']] },
  unicorn: { seal: ['M125.6 109.7 L126.9 110.2', 'M91.0 53.0 L91.0 54.0', 'M108.9 52.4 L108.3 53.9', 'M92.0 127.0 L91.2 121.0', 'M107.8 127.1 L108.8 121.0', 'M76.6 124.2 L78.4 123.1', 'M123.4 124.2 L121.6 123.1', 'M110.5 56.3 L111.1 54.7'], auto: [[99.6, 44.4, 'yellow'], [123.6, 47.1, 'white'], [76.9, 49.3, 'white'], [95.1, 60.4, 'pink'], [113.3, 76.9, 'white'], [57.8, 105.8, 'purple'], [141.3, 105.8, 'sky'], [99.1, 117.8, 'pink']] },
  dragon: { seal: ['M65.8 82.0 L67.2 81.4', 'M134.2 82.0 L132.8 81.4', 'M88.0 98.0 L88.5 96.9', 'M112.0 98.0 L111.5 96.9', 'M67.0 116.0 L68.2 116.2', 'M62.7 132.8 L64.9 132.7', 'M133.0 116.0 L131.8 116.2', 'M137.3 132.8 L135.1 132.7', 'M74.0 114.0 L69.6 112.3', 'M82.4 128.2 L81.4 127.9', 'M126.0 114.0 L130.4 112.3', 'M117.6 128.2 L118.6 127.9', 'M134.0 160.0 L132.6 159.7', 'M137.0 148.0 L135.0 148.0'], auto: [[80.9, 30.2, 'orange'], [117.3, 31.1, 'orange'], [114.7, 64.9, 'white'], [58.7, 65.8, 'orange'], [82.7, 65.8, 'white'], [140.4, 65.8, 'orange'], [99.6, 83.6, 'lime'], [78.7, 106.2, 'lime'], [120.4, 106.2, 'lime'], [35.1, 108, 'purple'], [164, 108, 'purple'], [99.6, 128, 'yellow'], [72.9, 136, 'lime'], [126.2, 136, 'lime'], [139.6, 154.7, 'lime'], [75.6, 170.7, 'lime'], [120.9, 170.7, 'lime']] },
  lips: { seal: ['M44.0 102.0 L43.6 99.3', 'M155.8 102.3 L155.9 99.3'], auto: [[85.8, 88.4, 'red'], [97.3, 119.6, 'pink']] },
  hand: { seal: ['M80 188 L126 188'], auto: [[100, 150, 'cream']] },
  car: { seal: ['M30.0 116.0 L28.8 114.9', 'M101.0 127.6 L101.1 134.0'], auto: [[86.2, 90.7, 'sky'], [114.2, 91.1, 'sky'], [167.1, 116.4, 'yellow'], [93.8, 116.9, 'red'], [60.4, 124.4, 'black'], [140.4, 124.4, 'black'], [60.9, 135.6, 'grey'], [140.9, 135.6, 'grey']] },
  shark: { seal: ['M86.0 74.0 L85.8 76.0', 'M32.0 111.0 L29.7 113.5'], auto: [[105.3, 65.3, 'blue'], [85.3, 102.2, 'blue'], [87.1, 136.9, 'blue']] },
  lion: { seal: [], auto: [[95.1, 56, 'orange'], [74.7, 64, 'yellow'], [124.4, 64, 'yellow'], [99.6, 76.4, 'yellow'], [112.4, 89.3, 'black'], [86.2, 90.7, 'black'], [99.1, 106.2, 'pink'], [138.2, 122.2, 'orange']] },
  heart: { seal: [], auto: [[98.7, 102.2, 'red']] },
  flame: { seal: [], auto: [[112.4, 89.3, 'orange'], [99.1, 144.4, 'yellow']] },
  snowflake: { seal: [], auto: [[20, 20, 'sky'], [102.7, 92, 'white'], [96, 92.4, 'white'], [90.7, 99.6, 'white'], [108.4, 99.6, 'white'], [95.6, 106.2, 'white'], [102.7, 106.2, 'white']] },
  castle: { seal: [], auto: [[52.9, 30.7, 'red'], [152.9, 31.1, 'red'], [49.3, 71.6, 'blue'], [149.3, 72.9, 'blue'], [49.3, 110.7, 'yellow'], [149.8, 110.7, 'yellow'], [79.6, 124.9, 'cream'], [49.8, 133.3, 'grey'], [149.3, 133.3, 'grey'], [92.4, 152.9, 'brown'], [106.7, 152.9, 'brown']] }
};
const PAINT = { red: '#e5484d', orange: '#ff9f43', yellow: '#ffd94a', lime: '#a8d95b', green: '#2fa37c', sky: '#7fd0f7', blue: '#3f7be0', purple: '#9b7cf0', pink: '#ff9ecb', cream: '#f8d9ae', brown: '#a56b40', grey: '#a9aec2', black: '#3b3e4d', white: '#ffffff' };
const SIZE = 900, maps = {};

/* Split the sheet into parts. Every pixel under a line joins its nearest part, so paint always reaches the line. */
function partsOf(id, strokes) {
  if (maps[id]) return maps[id];
  const keys = Object.keys(maps); if (keys.length > 5) delete maps[keys[0]];
  const c = document.createElement('canvas'); c.width = c.height = SIZE;
  const x = c.getContext('2d', { willReadFrequently: true }), k = SIZE / 200, n = SIZE * SIZE;
  x.scale(k, k); x.lineCap = x.lineJoin = 'round';
  for (const q of strokes) if (q.k == 's' || COLORS[id].shade && q.k == 'h') for (const p of q.p) { x.lineWidth = 2; x.stroke(new Path2D(p)); }
  x.lineWidth = 1; for (const p of COLORS[id].seal) x.stroke(new Path2D(p));
  const px = x.getImageData(0, 0, SIZE, SIZE).data, at = new Int16Array(n), todo = new Int32Array(n), box = [null];
  for (let i = 0; i < n; i++) at[i] = px[i * 4 + 3] > 110 ? -1 : 0;
  const near = (i, f) => { const a = i % SIZE; if (a) f(i - 1); if (a < SIZE - 1) f(i + 1); if (i >= SIZE) f(i - SIZE); if (i < n - SIZE) f(i + SIZE); };
  for (let i = 0; i < n; i++) if (!at[i]) {
    const me = box.length; let end = 1, j = 0; todo[0] = i; at[i] = me;
    for (; j < end; j++) near(todo[j], o => { if (!at[o]) { at[o] = me; todo[end++] = o; } });
    if (end < 300) { for (j = 0; j < end; j++) at[todo[j]] = -1; } else box.push([SIZE, SIZE, 0, 0]);
  }
  let end = 0; for (let i = 0; i < n; i++) if (at[i] > 0) todo[end++] = i;
  for (let j = 0; j < end; j++) near(todo[j], o => { if (at[o] < 0) { at[o] = at[todo[j]]; todo[end++] = o; } });
  for (let i = 0; i < n; i++) { const b = box[at[i]], a = i % SIZE, d = i / SIZE | 0; if (a < b[0]) b[0] = a; if (d < b[1]) b[1] = d; if (a > b[2]) b[2] = a; if (d > b[3]) b[3] = d; }
  const part = (X, Y) => at[Math.min(SIZE - 1, Math.max(0, Y * k | 0)) * SIZE + Math.min(SIZE - 1, Math.max(0, X * k | 0))];
  return maps[id] = { at, box, k, part };
}

const rgb = name => PAINT[name].match(/\w\w/g).map(v => parseInt(v, 16));
/* One part as a small picture in one color. */
function stencil(map, part, name) {
  const [l, t, r, b] = map.box[part], w = r - l + 1, h = b - t + 1, c = document.createElement('canvas'), x = (c.width = w, c.height = h, c.getContext('2d')), im = x.createImageData(w, h), q = rgb(name);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (map.at[(t + j) * SIZE + l + i] == part) { const o = (j * w + i) * 4; im.data[o] = q[0]; im.data[o + 1] = q[1]; im.data[o + 2] = q[2]; im.data[o + 3] = 255; }
  x.putImageData(im, 0, 0); return { c, l, t, w, h };
}

/* A canvas that holds the paint. The lines are a separate drawing on top of it. */
class Paint {
  constructor(canvas, id, strokes) {
    canvas.width = canvas.height = SIZE;
    this.x = canvas.getContext('2d'); this.map = partsOf(id, strokes); this.id = id; this.on = {}; this.run = []; this.raf = 0;
    this.base = document.createElement('canvas'); this.base.width = this.base.height = SIZE;
  }
  auto() { return COLORS[this.id].auto; }
  name(part) { return this.on[part]?.[2] || ''; }
  points() { return Object.values(this.on); }
  /* Show colors at once, from a list of [x, y, color]. */
  set(list) { cancelAnimationFrame(this.raf); this.run = []; this.on = {}; const b = this.base.getContext('2d'); b.clearRect(0, 0, SIZE, SIZE);
    for (const q of list || []) if (PAINT[q[2]]) this.on[this.map.part(q[0], q[1])] = q;
    for (const p in this.on) { const s = stencil(this.map, +p, this.on[p][2]); b.drawImage(s.c, s.l, s.t); } this.draw(); }
  /* Let a color spread from the point x, y through its part. An empty name wipes the part. */
  fill(name, x, y, ms = 380, wait = 0) {
    const part = this.map.part(x, y); if (name) this.on[part] = [+x.toFixed(1), +y.toFixed(1), name]; else delete this.on[part];
    const s = stencil(this.map, part, name || 'white'), k = this.map.k, far = Math.max(...[[s.l, s.t], [s.l + s.w, s.t], [s.l, s.t + s.h], [s.l + s.w, s.t + s.h]].map(([a, b]) => Math.hypot(a - x * k, b - y * k)));
    this.run.push({ s, wipe: !name, x: x * k, y: y * k, far, ms: Math.max(1, ms), from: performance.now() + wait });
    cancelAnimationFrame(this.raf); this.tick(performance.now());
  }
  put(ctx, r, grow) { ctx.save(); if (r.wipe) ctx.globalCompositeOperation = 'destination-out'; if (grow < 1) { ctx.beginPath(); ctx.arc(r.x, r.y, r.far * grow, 0, 7); ctx.clip(); } ctx.drawImage(r.s.c, r.s.l, r.s.t); ctx.restore(); }
  draw(now = 0) { this.x.clearRect(0, 0, SIZE, SIZE); this.x.drawImage(this.base, 0, 0);
    for (const r of this.run) { const g = (now - r.from) / r.ms; if (g > 0) this.put(this.x, r, 1 - (1 - Math.min(1, g)) ** 2); } }
  tick(now) { while (this.run.length && now >= this.run[0].from + this.run[0].ms) this.put(this.base.getContext('2d'), this.run.shift(), 1);
    this.draw(now); if (this.run.length) this.raf = requestAnimationFrame(t => this.tick(t)); }
}

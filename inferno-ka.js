(function(){"use strict";
const scriptURL=document.currentScript.src;
const assetBase=new URL("./",scriptURL);
const embeddedAssets={atlas:{"knight":[{"x":0,"y":0,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[129,170,239,352],"headY":-111,"headX":1.2872867363786327,"headSlope":-0.019004442744165292},{"x":384,"y":0,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[119,170,239,352],"headY":-111,"headX":0.6028890705914307,"headSlope":-0.013151682740529429},{"x":768,"y":0,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[105,170,238,352],"headY":-111,"headX":0.8100054674685566,"headSlope":-0.022268969566379852},{"x":1152,"y":0,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[107,170,239,352],"headY":-111,"headX":1.0185944763467205,"headSlope":-0.04108031609133075},{"x":1536,"y":0,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[106,171,236,352],"headY":-108,"headX":-0.1475903614457934,"headSlope":-0.004098589715826458},{"x":1920,"y":0,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[126,170,238,352],"headY":-111,"headX":1.191852463528761,"headSlope":-0.03190611785928755},{"x":0,"y":448,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[84,176,244,352],"headY":-104,"headX":1.7622903412377013,"headSlope":-0.08677230832502988},{"x":384,"y":448,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[76,176,241,352],"headY":-106,"headX":2.375622619396438,"headSlope":-0.12495786424123695},{"x":768,"y":448,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[84,176,237,352],"headY":-103,"headX":1.875178520422736,"headSlope":-0.11829721915347981},{"x":1152,"y":448,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[75,176,239,352],"headY":-103,"headX":1.230811706239649,"headSlope":-0.08802829738888955},{"x":1536,"y":448,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[74,178,239,352],"headY":-102,"headX":1.9912872400224728,"headSlope":-0.10587339610875547},{"x":1920,"y":448,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[82,181,241,352],"headY":-100,"headX":2.1312481730488173,"headSlope":-0.09743194553772402},{"x":0,"y":896,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[89,212,238,352],"headY":-73,"headX":0.7825473030217438,"headSlope":-0.020297012863853974},{"x":384,"y":896,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[115,174,239,352],"headY":-107,"headX":0.643203883495147,"headSlope":-0.004406679024206153},{"x":768,"y":896,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[114,194,238,352],"headY":-88,"headX":2.5985853227232667,"headSlope":-0.058975425869023844},{"x":1152,"y":896,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[107,195,236,352],"headY":-89,"headX":2.000301659125199,"headSlope":-0.06264925237955377},{"x":1536,"y":896,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[88,206,237,352],"headY":-75,"headX":-0.17470525187567887,"headSlope":0.005149694105646014},{"x":1920,"y":896,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[121,179,238,352],"headY":-103,"headX":0.7766610831937442,"headSlope":-0.016841848958108377},{"x":0,"y":1344,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[58,181,242,352],"headY":-103,"headX":2.9711652794292434,"headSlope":-0.04544480679229239},{"x":384,"y":1344,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[23,203,239,352],"headY":-81,"headX":0.044088739118222975,"headSlope":0.08682125921120222},{"x":768,"y":1344,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[65,204,239,352],"headY":-79,"headX":-0.25843881856539497,"headSlope":0.02162523164081365},{"x":1152,"y":1344,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[112,147,250,352],"headY":-92,"headX":0.555870317909978,"headSlope":0.16930524654948606},{"x":1536,"y":1344,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[103,134,239,352],"headY":-108,"headX":5.211220110361751,"headSlope":0.223886316500749},{"x":1920,"y":1344,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[68,186,239,352],"headY":-98,"headX":2.661214953271042,"headSlope":0.020308693368516467},{"x":0,"y":1792,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[91,192,248,352],"headY":-90,"headX":0.23299707126585645,"headSlope":0.09645621761741972},{"x":384,"y":1792,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[90,234,276,352],"headY":-69,"headX":1.5494252873563141,"headSlope":0.09789016963712077},{"x":768,"y":1792,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[88,215,243,352],"headY":-67,"headX":1.818209781605674,"headSlope":-0.06986798738149028},{"x":1152,"y":1792,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[110,209,242,352],"headY":-70,"headX":0.4408402020739288,"headSlope":-0.035590161212917346},{"x":1536,"y":1792,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[141,154,241,352],"headY":-124,"headX":0.11118598382748246,"headSlope":-0.015450416125232149},{"x":1920,"y":1792,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[131,166,240,352],"headY":-115,"headX":0.9375340971085677,"headSlope":-0.020214223501851952},{"x":0,"y":2240,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[136,218,276,352],"headY":-99,"headX":0.5574712643678197,"headSlope":-0.04313832108820446},{"x":384,"y":2240,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[120,231,294,352],"headY":-70,"headX":2.722523744911797,"headSlope":-0.2013755408687623},{"x":768,"y":2240,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[84,247,254,352],"headY":-50,"headX":-2.372771474878448,"headSlope":0.18923490940890153},{"x":1152,"y":2240,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[111,266,273,352],"headY":-41,"headX":20.57757847533631,"headSlope":-0.03454058964143712},{"x":1536,"y":2240,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[101,267,283,352],"headY":-32,"headX":17.97737789203086,"headSlope":-0.3442237807453791},{"x":1920,"y":2240,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[114,190,269,352],"headY":-25,"headX":26.068476977567883,"headSlope":-0.08530905042880144},{"x":0,"y":2688,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[34,195,240,350],"headY":-93,"headX":4.044753553069256,"headSlope":-0.003293810046198244},{"x":384,"y":2688,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[116,81,239,350],"headY":-119,"headX":0.8631147540983477,"headSlope":0.1731856619324585},{"x":768,"y":2688,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[103,42,236,350],"headY":-142,"headX":-1.7031712473572895,"headSlope":0.2039718097306068},{"x":1152,"y":2688,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[95,181,282,350],"headY":-104,"headX":-0.566625539790266,"headSlope":0.1804400200432162},{"x":1536,"y":2688,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[105,131,239,350],"headY":-121,"headX":3.772756827048113,"headSlope":0.006823283619818516},{"x":1920,"y":2688,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[128,179,236,398],"headY":-107,"headX":-2.4419004006869045,"headSlope":-0.020570807714171035},{"x":0,"y":3136,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[116,173,260,398],"headY":-112,"headX":-1.8012188044109223,"headSlope":0.011571210685999958},{"x":384,"y":3136,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[92,179,238,350],"headY":-119,"headX":1.0671591672263219,"headSlope":0.28476495013631126},{"x":768,"y":3136,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[150,165,237,350],"headY":-122,"headX":0.6722096956031578,"headSlope":-0.03295907725289983},{"x":1152,"y":3136,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[126,192,237,350],"headY":-94,"headX":0.36239980568373653,"headSlope":0.041308447301893925},{"x":1536,"y":3136,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[94,186,263,350],"headY":-94,"headX":-0.3640295090307859,"headSlope":0.041451772397936106},{"x":1920,"y":3136,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[142,164,238,350],"headY":-125,"headX":1.2126402835203862,"headSlope":0.0026715127885674713},{"x":0,"y":3584,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[61,235,238,350],"headY":-61,"headX":4.500824810293636,"headSlope":-0.032030945942727124},{"x":384,"y":3584,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[45,220,237,350],"headY":-69,"headX":3.394592854843893,"headSlope":0.031529788024064254},{"x":768,"y":3584,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[25,220,236,350],"headY":-73,"headX":5.671201061711997,"headSlope":0.09303084161735321},{"x":1152,"y":3584,"w":384,"h":448,"anchorX":192,"anchorY":350,"bounds":[56,220,235,350],"headY":-73,"headX":5.1968843221743555,"headSlope":-0.010198909029242493}],"grimm":[{"x":0,"y":0,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[237,76,443,294],"headY":-170,"headX":-1.3309859154929597,"headSlope":-0.2990943601938312},{"x":512,"y":0,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[139,79,378,294],"headY":-177,"headX":0.5612648221343761,"headSlope":-0.5282900653946159},{"x":1024,"y":0,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[220,117,434,294],"headY":-134,"headX":-1.408730158730151,"headSlope":0.3451067198650403},{"x":1536,"y":0,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[216,178,435,294],"headY":-64,"headX":-1.099859353023902,"headSlope":0.4265416910988846},{"x":2048,"y":0,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[229,92,424,294],"headY":-151,"headX":-2.314321926489214,"headSlope":0.03015844104960053},{"x":2560,"y":0,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[233,78,350,294],"headY":-173,"headX":0.2591414944355961,"headSlope":-0.3927203372261878},{"x":0,"y":320,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[230,95,422,294],"headY":-157,"headX":1.8568935427574047,"headSlope":-0.25027926240619747},{"x":512,"y":320,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[209,156,408,294],"headY":-101,"headX":0.05691056910569614,"headSlope":-0.4221389908976812},{"x":1024,"y":320,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[197,128,474,294],"headY":-124,"headX":-2.2998204667863433,"headSlope":-0.08118483637129541},{"x":1536,"y":320,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[107,122,307,294],"headY":-117,"headX":9.287077826725408,"headSlope":-0.8},{"x":2048,"y":320,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[160,84,321,294],"headY":-142,"headX":0.24242424242424931,"headSlope":0.5573548006385405},{"x":2560,"y":320,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[239,90,396,294],"headY":-166,"headX":0.9641509433962483,"headSlope":-0.43909559473352017},{"x":0,"y":640,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[201,88,338,294],"headY":-171,"headX":-0.0028653295129004164,"headSlope":-0.04803714553583103},{"x":512,"y":640,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[231,119,371,294],"headY":-103,"headX":-1.7458256029684662,"headSlope":0.03666079659100791},{"x":1024,"y":640,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[236,103,380,294],"headY":-32,"headX":-0.7850467289719631,"headSlope":-0.19278365898344088},{"x":1536,"y":640,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[239,165,466,294],"headY":-31,"headX":0.5466101694915153,"headSlope":-0.3725399306704298},{"x":2048,"y":640,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[238,177,497,294],"headY":-51,"headX":0.47280334728034745,"headSlope":-0.444326814008935},{"x":2560,"y":640,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[228,167,391,294],"headY":-62,"headX":-1.1113537117904002,"headSlope":0.17425827723926562},{"x":0,"y":960,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[234,91,340,294],"headY":-160,"headX":0.032085561497353865,"headSlope":-0.3834646825319878},{"x":512,"y":960,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[205,89,340,294],"headY":-164,"headX":-0.687732342007422,"headSlope":-0.3353389897986353},{"x":1024,"y":960,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[150,95,372,294],"headY":-160,"headX":0.8384754990925671,"headSlope":-0.4527123245016229},{"x":1536,"y":960,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[166,96,368,294],"headY":-159,"headX":0.4653284671533129,"headSlope":-0.4782726178945408},{"x":2048,"y":960,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[138,98,399,294],"headY":-155,"headX":0.40830449826989934,"headSlope":-0.3620554609267927},{"x":2560,"y":960,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[237,90,333,294],"headY":-163,"headX":1.097484276729574,"headSlope":-0.44068274994536033},{"x":0,"y":1280,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[193,111,303,294],"headY":-141,"headX":0.3692870201097094,"headSlope":0.3038862063002935},{"x":512,"y":1280,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[208,102,303,294],"headY":-127,"headX":-2.607142857142861,"headSlope":-0.46213520502401184},{"x":1024,"y":1280,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[205,91,368,294],"headY":-162,"headX":-0.1679626749611316,"headSlope":-0.35521934007315276},{"x":1536,"y":1280,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[198,98,387,294],"headY":-153,"headX":0.949479940564629,"headSlope":-0.3808523849756836},{"x":2048,"y":1280,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[122,97,391,294],"headY":-96.5},{"x":2560,"y":1280,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[172,210,341,294],"headY":-40},{"x":0,"y":1600,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[176,96,337,294],"headY":-168,"headX":-12.528301886792462,"headSlope":-0.5644285509031929},{"x":512,"y":1600,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[158,77,353,294],"headY":-181,"headX":2.303142329020318,"headSlope":-0.24910884792736335},{"x":1024,"y":1600,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[155,98,357,294],"headY":-166,"headX":-11.368972746331224,"headSlope":-0.7513465349082581},{"x":1536,"y":1600,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[236,117,398,294],"headY":-127,"headX":-1.6051560379918612,"headSlope":-0.14633137023342366},{"x":2048,"y":1600,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[218,185,418,294],"headY":-50,"headX":-1.18264014466547,"headSlope":0.1496012190714891},{"x":2560,"y":1600,"w":512,"h":320,"anchorX":256,"anchorY":292,"bounds":[160,89,351,294],"headY":-100.5}],"effects":[{"x":0,"y":0,"w":256,"h":256,"anchorX":128,"anchorY":128},{"x":256,"y":0,"w":256,"h":256,"anchorX":128,"anchorY":128},{"x":512,"y":0,"w":256,"h":256,"anchorX":128,"anchorY":128},{"x":768,"y":0,"w":256,"h":256,"anchorX":128,"anchorY":128},{"x":0,"y":256,"w":256,"h":256,"anchorX":128,"anchorY":128},{"x":256,"y":256,"w":256,"h":256,"anchorX":128,"anchorY":128},{"x":512,"y":256,"w":256,"h":256,"anchorX":128,"anchorY":128},{"x":768,"y":256,"w":256,"h":256,"anchorX":128,"anchorY":128},{"x":0,"y":512,"w":256,"h":256,"anchorX":128,"anchorY":128},{"x":256,"y":512,"w":256,"h":256,"anchorX":128,"anchorY":128},{"x":512,"y":512,"w":256,"h":256,"anchorX":128,"anchorY":128},{"x":768,"y":512,"w":256,"h":256,"anchorX":128,"anchorY":128},{"x":0,"y":768,"w":256,"h":256,"anchorX":128,"anchorY":128},{"x":256,"y":768,"w":256,"h":256,"anchorX":128,"anchorY":128},{"x":512,"y":768,"w":256,"h":256,"anchorX":128,"anchorY":128},{"x":768,"y":768,"w":256,"h":256,"anchorX":128,"anchorY":128}],"grimm-movement":[{"x":32,"y":80,"w":235,"h":163,"anchorX":25,"anchorY":162},{"x":282,"y":88,"w":226,"h":155,"anchorX":23,"anchorY":154},{"x":511,"y":87,"w":244,"h":156,"anchorX":21,"anchorY":155},{"x":768,"y":88,"w":225,"h":155,"anchorX":19,"anchorY":154},{"x":1009,"y":107,"w":227,"h":136,"anchorX":21,"anchorY":135},{"x":1263,"y":140,"w":262,"h":103,"anchorX":19,"anchorY":102},{"x":24,"y":380,"w":251,"h":128,"anchorX":21,"anchorY":127},{"x":305,"y":327,"w":235,"h":183,"anchorX":55,"anchorY":182},{"x":558,"y":287,"w":209,"h":224,"anchorX":60,"anchorY":223},{"x":804,"y":274,"w":218,"h":237,"anchorX":52,"anchorY":236},{"x":1056,"y":281,"w":211,"h":228,"anchorX":52,"anchorY":227},{"x":1268,"y":264,"w":251,"h":249,"anchorX":89,"anchorY":248},{"x":48,"y":533,"w":191,"h":226,"anchorX":41,"anchorY":225},{"x":315,"y":564,"w":196,"h":194,"anchorX":22,"anchorY":193},{"x":545,"y":555,"w":203,"h":183,"anchorX":23,"anchorY":182},{"x":776,"y":563,"w":269,"h":182,"anchorX":27,"anchorY":181},{"x":1028,"y":565,"w":235,"h":186,"anchorX":21,"anchorY":185},{"x":1316,"y":571,"w":192,"h":188,"anchorX":23,"anchorY":187},{"x":25,"y":825,"w":226,"h":161,"anchorX":21,"anchorY":160},{"x":268,"y":888,"w":250,"h":97,"anchorX":38,"anchorY":96},{"x":530,"y":893,"w":257,"h":92,"anchorX":23,"anchorY":91},{"x":805,"y":870,"w":240,"h":115,"anchorX":32,"anchorY":114},{"x":1074,"y":812,"w":222,"h":175,"anchorX":21,"anchorY":174},{"x":1332,"y":771,"w":177,"h":216,"anchorX":47,"anchorY":215}],"grimm-flame":[{"x":0,"y":4,"w":256,"h":252,"anchorX":89,"anchorY":240},{"x":256,"y":4,"w":256,"h":252,"anchorX":90,"anchorY":240},{"x":512,"y":4,"w":256,"h":252,"anchorX":94,"anchorY":240},{"x":768,"y":4,"w":256,"h":252,"anchorX":97,"anchorY":240},{"x":1024,"y":4,"w":256,"h":252,"anchorX":97,"anchorY":240},{"x":1280,"y":4,"w":256,"h":252,"anchorX":96,"anchorY":240},{"x":0,"y":260,"w":256,"h":252,"anchorX":92,"anchorY":240},{"x":256,"y":260,"w":256,"h":252,"anchorX":101,"anchorY":240},{"x":512,"y":260,"w":256,"h":252,"anchorX":128,"anchorY":240},{"x":768,"y":260,"w":256,"h":252,"anchorX":128,"anchorY":240},{"x":1024,"y":260,"w":256,"h":252,"anchorX":128,"anchorY":240},{"x":1280,"y":260,"w":256,"h":252,"anchorX":128,"anchorY":240},{"x":0,"y":516,"w":256,"h":252,"anchorX":128,"anchorY":240},{"x":256,"y":516,"w":256,"h":252,"anchorX":128,"anchorY":240},{"x":512,"y":516,"w":256,"h":252,"anchorX":128,"anchorY":240},{"x":768,"y":516,"w":256,"h":252,"anchorX":128,"anchorY":240},{"x":1024,"y":516,"w":256,"h":252,"anchorX":105,"anchorY":240},{"x":1280,"y":516,"w":256,"h":252,"anchorX":100,"anchorY":240},{"x":0,"y":772,"w":256,"h":252,"anchorX":86,"anchorY":240},{"x":256,"y":772,"w":256,"h":252,"anchorX":81,"anchorY":240},{"x":512,"y":772,"w":256,"h":252,"anchorX":79,"anchorY":240},{"x":768,"y":772,"w":256,"h":252,"anchorX":75,"anchorY":240},{"x":1024,"y":772,"w":256,"h":252,"anchorX":81,"anchorY":240},{"x":1280,"y":772,"w":256,"h":252,"anchorX":84,"anchorY":240}],"grimm-stagger":[{"x":0,"y":0,"w":256,"h":256,"anchorX":61,"anchorY":256},{"x":256,"y":0,"w":256,"h":256,"anchorX":57,"anchorY":256},{"x":512,"y":0,"w":256,"h":256,"anchorX":60,"anchorY":256},{"x":768,"y":0,"w":256,"h":256,"anchorX":71,"anchorY":256},{"x":1024,"y":0,"w":256,"h":256,"anchorX":128,"anchorY":256},{"x":1280,"y":0,"w":256,"h":256,"anchorX":126.41176470588235,"anchorY":238.78235294117647},{"x":36,"y":343,"w":203,"h":120,"anchorX":91.85915492957747,"anchorY":134.98591549295776},{"x":272,"y":349,"w":229,"h":114,"anchorX":109.48936170212767,"anchorY":128.48936170212767},{"x":525,"y":374,"w":233,"h":90,"anchorX":111.52380952380952,"anchorY":106.82539682539687},{"x":774,"y":398,"w":250,"h":76,"anchorX":118.73636363636365,"anchorY":96.35454545454547},{"x":1037,"y":367,"w":226,"h":96,"anchorX":110.5333333333333,"anchorY":112.83703703703702},{"x":1291,"y":348,"w":226,"h":115,"anchorX":110.7651515151515,"anchorY":131.90151515151513},{"x":30,"y":574,"w":198,"h":113,"anchorX":93.46268656716418,"anchorY":129.51492537313436},{"x":276,"y":581,"w":232,"h":105,"anchorX":109.44604316546759,"anchorY":121.87769784172656},{"x":526,"y":604,"w":240,"h":88,"anchorX":114.81818181818176,"anchorY":104.93388429752065},{"x":777,"y":623,"w":247,"h":75,"anchorX":116.35593220338978,"anchorY":95.68644067796606},{"x":1037,"y":594,"w":234,"h":92,"anchorX":113.39855072463774,"anchorY":110.36956521739125},{"x":1312,"y":569,"w":201,"h":117,"anchorX":91.57746478873241,"anchorY":133.03521126760563},{"x":0,"y":768,"w":256,"h":256,"anchorX":122.88571428571429,"anchorY":192.38857142857142},{"x":256,"y":768,"w":256,"h":256,"anchorX":84,"anchorY":220},{"x":512,"y":768,"w":256,"h":256,"anchorX":84,"anchorY":222},{"x":768,"y":768,"w":256,"h":256,"anchorX":73,"anchorY":220},{"x":1024,"y":768,"w":256,"h":256,"anchorX":63,"anchorY":223},{"x":1280,"y":768,"w":256,"h":256,"anchorX":54,"anchorY":225}],"grimm-bats":[{"x":0,"y":0,"w":224,"h":256,"anchorX":99,"anchorY":238},{"x":270,"y":0,"w":227,"h":256,"anchorX":90,"anchorY":238},{"x":530,"y":0,"w":226,"h":256,"anchorX":89,"anchorY":238},{"x":778,"y":0,"w":242,"h":256,"anchorX":111,"anchorY":238},{"x":1037,"y":0,"w":250,"h":256,"anchorX":115,"anchorY":238},{"x":1294,"y":0,"w":234,"h":256,"anchorX":122,"anchorY":238},{"x":0,"y":256,"w":237,"h":256,"anchorX":112,"anchorY":238},{"x":250,"y":256,"w":254,"h":256,"anchorX":111,"anchorY":238},{"x":509,"y":256,"w":260,"h":256,"anchorX":114,"anchorY":238},{"x":788,"y":256,"w":241,"h":256,"anchorX":105,"anchorY":238},{"x":1045,"y":256,"w":249,"h":256,"anchorX":104,"anchorY":238},{"x":1301,"y":256,"w":228,"h":256,"anchorX":109,"anchorY":238},{"x":0,"y":512,"w":241,"h":256,"anchorX":108,"anchorY":238},{"x":252,"y":512,"w":256,"h":256,"anchorX":112,"anchorY":238},{"x":514,"y":512,"w":250,"h":256,"anchorX":115,"anchorY":238},{"x":787,"y":512,"w":253,"h":256,"anchorX":110,"anchorY":238},{"x":1048,"y":512,"w":248,"h":256,"anchorX":103,"anchorY":238},{"x":1297,"y":512,"w":233,"h":256,"anchorX":113,"anchorY":238},{"x":0,"y":768,"w":259,"h":256,"anchorX":113,"anchorY":238},{"x":280,"y":768,"w":232,"h":256,"anchorX":90,"anchorY":238},{"x":549,"y":768,"w":221,"h":256,"anchorX":75,"anchorY":238},{"x":808,"y":768,"w":223,"h":256,"anchorX":80,"anchorY":238},{"x":1072,"y":768,"w":223,"h":256,"anchorX":78,"anchorY":238},{"x":1339,"y":768,"w":187,"h":256,"anchorX":66,"anchorY":238}],"grimm-spikes":[{"x":0,"y":0,"w":256,"h":256,"anchorX":128,"anchorY":242},{"x":256,"y":0,"w":256,"h":256,"anchorX":128,"anchorY":242},{"x":512,"y":0,"w":256,"h":256,"anchorX":128,"anchorY":242},{"x":768,"y":0,"w":256,"h":256,"anchorX":128,"anchorY":242},{"x":1024,"y":0,"w":256,"h":256,"anchorX":128,"anchorY":242},{"x":1280,"y":0,"w":256,"h":256,"anchorX":128,"anchorY":242},{"x":0,"y":256,"w":256,"h":256,"anchorX":128,"anchorY":242},{"x":256,"y":256,"w":256,"h":256,"anchorX":128,"anchorY":242},{"x":512,"y":256,"w":256,"h":256,"anchorX":128,"anchorY":242},{"x":768,"y":256,"w":256,"h":256,"anchorX":128,"anchorY":242},{"x":1024,"y":256,"w":256,"h":256,"anchorX":128,"anchorY":242},{"x":1280,"y":256,"w":256,"h":256,"anchorX":128,"anchorY":242},{"x":0,"y":512,"w":256,"h":256,"anchorX":128,"anchorY":242},{"x":256,"y":512,"w":256,"h":256,"anchorX":128,"anchorY":242},{"x":512,"y":512,"w":256,"h":256,"anchorX":128,"anchorY":242},{"x":768,"y":512,"w":256,"h":256,"anchorX":128,"anchorY":242},{"x":1024,"y":512,"w":256,"h":256,"anchorX":128,"anchorY":242},{"x":1280,"y":512,"w":256,"h":256,"anchorX":128,"anchorY":242},{"x":0,"y":768,"w":256,"h":256,"anchorX":128,"anchorY":242},{"x":256,"y":768,"w":256,"h":256,"anchorX":128,"anchorY":242},{"x":512,"y":768,"w":256,"h":256,"anchorX":128,"anchorY":242},{"x":768,"y":768,"w":256,"h":256,"anchorX":128,"anchorY":242},{"x":1024,"y":768,"w":256,"h":256,"anchorX":128,"anchorY":242},{"x":1280,"y":768,"w":256,"h":256,"anchorX":128,"anchorY":242}],"wings":[{"x":0,"y":0,"w":362,"h":362,"anchorX":181,"anchorY":209.95999999999998},{"x":362,"y":0,"w":362,"h":362,"anchorX":181,"anchorY":209.95999999999998},{"x":724,"y":0,"w":362,"h":362,"anchorX":181,"anchorY":209.95999999999998},{"x":1086,"y":0,"w":362,"h":362,"anchorX":181,"anchorY":209.95999999999998},{"x":0,"y":362,"w":362,"h":362,"anchorX":181,"anchorY":209.95999999999998},{"x":362,"y":362,"w":362,"h":362,"anchorX":181,"anchorY":209.95999999999998},{"x":724,"y":362,"w":362,"h":362,"anchorX":181,"anchorY":209.95999999999998},{"x":1086,"y":362,"w":362,"h":362,"anchorX":181,"anchorY":209.95999999999998},{"x":0,"y":724,"w":362,"h":362,"anchorX":181,"anchorY":209.95999999999998},{"x":362,"y":724,"w":362,"h":362,"anchorX":181,"anchorY":209.95999999999998},{"x":724,"y":724,"w":362,"h":362,"anchorX":181,"anchorY":209.95999999999998},{"x":1086,"y":724,"w":362,"h":362,"anchorX":181,"anchorY":209.95999999999998}],"shade-soul":[{"x":0,"y":0,"w":362,"h":362,"anchorX":289.6,"anchorY":181},{"x":362,"y":0,"w":362,"h":362,"anchorX":289.6,"anchorY":181},{"x":724,"y":0,"w":362,"h":362,"anchorX":289.6,"anchorY":181},{"x":1086,"y":0,"w":362,"h":362,"anchorX":289.6,"anchorY":181},{"x":0,"y":362,"w":362,"h":362,"anchorX":289.6,"anchorY":181},{"x":362,"y":362,"w":362,"h":362,"anchorX":289.6,"anchorY":181},{"x":724,"y":362,"w":362,"h":362,"anchorX":289.6,"anchorY":181},{"x":1086,"y":362,"w":362,"h":362,"anchorX":289.6,"anchorY":181},{"x":0,"y":724,"w":362,"h":362,"anchorX":289.6,"anchorY":181},{"x":362,"y":724,"w":362,"h":362,"anchorX":289.6,"anchorY":181},{"x":724,"y":724,"w":362,"h":362,"anchorX":289.6,"anchorY":181},{"x":1086,"y":724,"w":362,"h":362,"anchorX":289.6,"anchorY":181}],"abyss-shriek":[{"x":0,"y":732,"w":221,"h":168,"anchorX":110.5,"anchorY":157},{"x":221,"y":732,"w":222,"h":168,"anchorX":111,"anchorY":157},{"x":443,"y":732,"w":222,"h":168,"anchorX":111,"anchorY":157},{"x":665,"y":732,"w":222,"h":168,"anchorX":111,"anchorY":157},{"x":0,"y":925,"w":221,"h":228,"anchorX":110.5,"anchorY":218},{"x":221,"y":925,"w":222,"h":228,"anchorX":111,"anchorY":218},{"x":443,"y":925,"w":222,"h":228,"anchorX":111,"anchorY":218},{"x":665,"y":925,"w":222,"h":228,"anchorX":111,"anchorY":218},{"x":0,"y":1183,"w":221,"h":224,"anchorX":110.5,"anchorY":212},{"x":221,"y":1183,"w":222,"h":224,"anchorX":111,"anchorY":212},{"x":443,"y":1183,"w":222,"h":224,"anchorX":111,"anchorY":212},{"x":665,"y":1183,"w":222,"h":224,"anchorX":111,"anchorY":212},{"x":0,"y":1445,"w":221,"h":223,"anchorX":110.5,"anchorY":211},{"x":221,"y":1445,"w":222,"h":223,"anchorX":111,"anchorY":211},{"x":443,"y":1445,"w":222,"h":223,"anchorX":111,"anchorY":211},{"x":665,"y":1445,"w":222,"h":223,"anchorX":111,"anchorY":211}],"grimm-columns":[{"x":0,"y":0,"w":313,"h":313,"anchorX":156.5,"anchorY":303.61},{"x":313,"y":0,"w":314,"h":313,"anchorX":157,"anchorY":303.61},{"x":627,"y":0,"w":313,"h":313,"anchorX":156.5,"anchorY":303.61},{"x":940,"y":0,"w":314,"h":313,"anchorX":157,"anchorY":303.61},{"x":0,"y":313,"w":313,"h":314,"anchorX":156.5,"anchorY":304.58},{"x":313,"y":313,"w":314,"h":314,"anchorX":157,"anchorY":304.58},{"x":627,"y":313,"w":313,"h":314,"anchorX":156.5,"anchorY":304.58},{"x":940,"y":313,"w":314,"h":314,"anchorX":157,"anchorY":304.58},{"x":0,"y":627,"w":313,"h":313,"anchorX":156.5,"anchorY":303.61},{"x":313,"y":627,"w":314,"h":313,"anchorX":157,"anchorY":303.61},{"x":627,"y":627,"w":313,"h":313,"anchorX":156.5,"anchorY":303.61},{"x":940,"y":627,"w":314,"h":313,"anchorX":157,"anchorY":303.61},{"x":0,"y":940,"w":313,"h":314,"anchorX":156.5,"anchorY":304.58},{"x":313,"y":940,"w":314,"h":314,"anchorX":157,"anchorY":304.58},{"x":627,"y":940,"w":313,"h":314,"anchorX":156.5,"anchorY":304.58},{"x":940,"y":940,"w":314,"h":314,"anchorX":157,"anchorY":304.58}],"fire-columns":[{"x":0,"y":0,"w":313,"h":313,"anchorX":156.5,"anchorY":303.61},{"x":313,"y":0,"w":314,"h":313,"anchorX":157,"anchorY":303.61},{"x":627,"y":0,"w":313,"h":313,"anchorX":156.5,"anchorY":303.61},{"x":940,"y":0,"w":314,"h":313,"anchorX":157,"anchorY":303.61},{"x":0,"y":313,"w":313,"h":314,"anchorX":156.5,"anchorY":304.58},{"x":313,"y":313,"w":314,"h":314,"anchorX":157,"anchorY":304.58},{"x":627,"y":313,"w":313,"h":314,"anchorX":156.5,"anchorY":304.58},{"x":940,"y":313,"w":314,"h":314,"anchorX":157,"anchorY":304.58},{"x":0,"y":627,"w":313,"h":313,"anchorX":156.5,"anchorY":303.61},{"x":313,"y":627,"w":314,"h":313,"anchorX":157,"anchorY":303.61},{"x":627,"y":627,"w":313,"h":313,"anchorX":156.5,"anchorY":303.61},{"x":940,"y":627,"w":314,"h":313,"anchorX":157,"anchorY":303.61},{"x":0,"y":940,"w":313,"h":314,"anchorX":156.5,"anchorY":304.58},{"x":313,"y":940,"w":314,"h":314,"anchorX":157,"anchorY":304.58},{"x":627,"y":940,"w":313,"h":314,"anchorX":156.5,"anchorY":304.58},{"x":940,"y":940,"w":314,"h":314,"anchorX":157,"anchorY":304.58}],"grimm-riposte":[{"x":0,"y":0,"w":313,"h":313,"anchorX":110,"anchorY":303.61},{"x":313,"y":0,"w":314,"h":313,"anchorX":110,"anchorY":303.61},{"x":627,"y":0,"w":313,"h":313,"anchorX":110,"anchorY":303.61},{"x":940,"y":0,"w":314,"h":313,"anchorX":110,"anchorY":303.61},{"x":0,"y":313,"w":313,"h":314,"anchorX":110,"anchorY":304.58},{"x":313,"y":313,"w":314,"h":314,"anchorX":110,"anchorY":304.58},{"x":627,"y":313,"w":313,"h":314,"anchorX":110,"anchorY":304.58},{"x":940,"y":313,"w":314,"h":314,"anchorX":110,"anchorY":304.58},{"x":0,"y":627,"w":313,"h":313,"anchorX":110,"anchorY":303.61},{"x":313,"y":627,"w":314,"h":313,"anchorX":110,"anchorY":303.61},{"x":627,"y":627,"w":313,"h":313,"anchorX":110,"anchorY":303.61},{"x":940,"y":627,"w":314,"h":313,"anchorX":110,"anchorY":303.61},{"x":0,"y":940,"w":313,"h":314,"anchorX":110,"anchorY":304.58},{"x":313,"y":940,"w":314,"h":314,"anchorX":110,"anchorY":304.58},{"x":627,"y":940,"w":313,"h":314,"anchorX":110,"anchorY":304.58},{"x":940,"y":940,"w":314,"h":314,"anchorX":110,"anchorY":304.58}],"shade-dash":[{"x":0,"y":0,"w":443,"h":443,"anchorX":245.796992481203,"anchorY":343.6616541353384},{"x":443,"y":0,"w":444,"h":443,"anchorX":256.6951871657754,"anchorY":343.76737967914437},{"x":887,"y":0,"w":443,"h":443,"anchorX":283.62,"anchorY":344.36571428571426},{"x":1330,"y":0,"w":444,"h":443,"anchorX":329.47447447447445,"anchorY":346.5045045045045},{"x":0,"y":443,"w":443,"h":444,"anchorX":328.0527704485488,"anchorY":347.06596306068604},{"x":443,"y":443,"w":444,"h":444,"anchorX":297.65533980582524,"anchorY":343.1796116504854},{"x":887,"y":443,"w":443,"h":444,"anchorX":266.38613861386136,"anchorY":343.78217821782175},{"x":1330,"y":443,"w":444,"h":444,"anchorX":237.52969121140143,"anchorY":345.30878859857484}],"grimm-inferno":[{"x":0,"y":0,"w":313,"h":313,"anchorX":156.5,"anchorY":269.18},{"x":313,"y":0,"w":314,"h":313,"anchorX":157,"anchorY":269.18},{"x":627,"y":0,"w":313,"h":313,"anchorX":156.5,"anchorY":269.18},{"x":940,"y":0,"w":314,"h":313,"anchorX":157,"anchorY":269.18},{"x":0,"y":313,"w":313,"h":314,"anchorX":156.5,"anchorY":270.04},{"x":313,"y":313,"w":314,"h":314,"anchorX":157,"anchorY":270.04},{"x":627,"y":313,"w":313,"h":314,"anchorX":156.5,"anchorY":270.04},{"x":940,"y":313,"w":314,"h":314,"anchorX":157,"anchorY":270.04},{"x":0,"y":627,"w":313,"h":313,"anchorX":156.5,"anchorY":269.18},{"x":313,"y":627,"w":314,"h":313,"anchorX":157,"anchorY":269.18},{"x":627,"y":627,"w":313,"h":313,"anchorX":156.5,"anchorY":269.18},{"x":940,"y":627,"w":314,"h":313,"anchorX":157,"anchorY":269.18},{"x":0,"y":940,"w":313,"h":314,"anchorX":156.5,"anchorY":270.04},{"x":313,"y":940,"w":314,"h":314,"anchorX":157,"anchorY":270.04},{"x":627,"y":940,"w":313,"h":314,"anchorX":156.5,"anchorY":270.04},{"x":940,"y":940,"w":314,"h":314,"anchorX":157,"anchorY":270.04}],"inferno-fireball":[{"x":0,"y":0,"w":1254,"h":1254,"anchorX":627,"anchorY":627}],"grimm-bow":[{"x":0,"y":0,"w":256,"h":256,"anchorX":132.5,"anchorY":241},{"x":256,"y":0,"w":256,"h":256,"anchorX":134.5,"anchorY":241},{"x":512,"y":0,"w":256,"h":256,"anchorX":134.5,"anchorY":241},{"x":768,"y":0,"w":256,"h":256,"anchorX":134.5,"anchorY":241},{"x":1024,"y":0,"w":256,"h":256,"anchorX":135,"anchorY":240},{"x":1280,"y":0,"w":256,"h":256,"anchorX":136,"anchorY":240},{"x":0,"y":256,"w":256,"h":256,"anchorX":136,"anchorY":240},{"x":256,"y":256,"w":256,"h":256,"anchorX":136,"anchorY":241},{"x":512,"y":256,"w":256,"h":256,"anchorX":136.5,"anchorY":241},{"x":768,"y":256,"w":256,"h":256,"anchorX":137,"anchorY":240},{"x":1024,"y":256,"w":256,"h":256,"anchorX":134.5,"anchorY":240},{"x":1280,"y":256,"w":256,"h":256,"anchorX":136,"anchorY":240},{"x":0,"y":512,"w":256,"h":256,"anchorX":137,"anchorY":240},{"x":256,"y":512,"w":256,"h":256,"anchorX":128.5,"anchorY":240},{"x":512,"y":512,"w":256,"h":256,"anchorX":128,"anchorY":240},{"x":768,"y":512,"w":256,"h":256,"anchorX":127.5,"anchorY":240},{"x":1024,"y":512,"w":256,"h":256,"anchorX":129,"anchorY":240},{"x":1280,"y":512,"w":256,"h":256,"anchorX":129,"anchorY":240},{"x":0,"y":768,"w":256,"h":256,"anchorX":129.5,"anchorY":240},{"x":256,"y":768,"w":256,"h":256,"anchorX":137.5,"anchorY":240},{"x":512,"y":768,"w":256,"h":256,"anchorX":136,"anchorY":240},{"x":768,"y":768,"w":256,"h":256,"anchorX":134.5,"anchorY":240},{"x":1024,"y":768,"w":256,"h":256,"anchorX":134,"anchorY":240},{"x":1280,"y":768,"w":256,"h":256,"anchorX":132.5,"anchorY":240}],"grimm-fireballs":[{"x":0,"y":10,"w":88,"h":82,"anchorX":44.0,"anchorY":41.0},{"x":88,"y":0,"w":99,"h":103,"anchorX":49.5,"anchorY":51.5},{"x":187,"y":3,"w":90,"h":96,"anchorX":45.0,"anchorY":48.0},{"x":277,"y":8,"w":90,"h":86,"anchorX":45.0,"anchorY":43.0},{"x":367,"y":5,"w":99,"h":93,"anchorX":49.5,"anchorY":46.5},{"x":466,"y":3,"w":97,"h":96,"anchorX":48.5,"anchorY":48.0},{"x":563,"y":1,"w":97,"h":100,"anchorX":48.5,"anchorY":50.0},{"x":660,"y":6,"w":85,"h":91,"anchorX":42.5,"anchorY":45.5}],"grimm-ground-spike":[{"x":0,"y":0,"w":21,"h":448,"anchorX":10.5,"anchorY":448}],"descending-dark":[{"x":0,"y":0,"w":315,"h":311,"anchorX":157,"anchorY":293},{"x":315,"y":0,"w":315,"h":311,"anchorX":157,"anchorY":293},{"x":630,"y":0,"w":315,"h":311,"anchorX":157,"anchorY":293},{"x":945,"y":0,"w":315,"h":311,"anchorX":157,"anchorY":293},{"x":0,"y":311,"w":315,"h":311,"anchorX":157,"anchorY":293},{"x":315,"y":311,"w":315,"h":311,"anchorX":157,"anchorY":293},{"x":630,"y":311,"w":315,"h":311,"anchorX":157,"anchorY":293},{"x":945,"y":311,"w":315,"h":311,"anchorX":157,"anchorY":293},{"x":0,"y":623,"w":315,"h":311,"anchorX":157,"anchorY":293},{"x":315,"y":623,"w":315,"h":311,"anchorX":157,"anchorY":293},{"x":630,"y":623,"w":315,"h":311,"anchorX":157,"anchorY":293},{"x":945,"y":623,"w":315,"h":311,"anchorX":157,"anchorY":293},{"x":0,"y":935,"w":315,"h":311,"anchorX":157,"anchorY":293},{"x":315,"y":935,"w":315,"h":311,"anchorX":157,"anchorY":293},{"x":630,"y":935,"w":315,"h":311,"anchorX":157,"anchorY":293},{"x":945,"y":935,"w":315,"h":311,"anchorX":157,"anchorY":293}]}};
const shell="\n<div class=\"app\">\n<header><a class=\"wordmark\" href=\"./\" aria-label=\"Inferno King Grimm home\"><span class=\"small-ornament\">\u25c7</span> HOLLOW KNIGHT <span class=\"divider\"></span><span class=\"edition\">INFERNO KING GRIMM</span></a><div class=\"utilities\"><button id=\"sound\" aria-pressed=\"false\" title=\"Toggle original synthesized ambience\">SOUND <span>OFF</span></button><button id=\"new-window\" title=\"Open game in a new window\">OPEN GAME \u2197</button><button id=\"fullscreen\" title=\"Enter fullscreen\">FULLSCREEN <span>\u2922</span></button></div></header>\n<main>\n<section class=\"stage\" id=\"stage\" aria-label=\"Grimm boss fight\">\n<canvas id=\"game\" width=\"1280\" height=\"720\" tabindex=\"0\" aria-label=\"Playable boss fight. Left and Right move, Z jumps and double jumps, X attacks, C shade dashes when ready (two-second recharge), tap A casts Shade Soul, Down plus tap A casts Descending Dark, Up plus tap A casts Abyss Shriek, hold A heals. Escape pauses.\"></canvas>\n<div id=\"loading\" class=\"loading\"><span class=\"loading-flame\">\u25c7</span><p>Lighting the lanterns\u2026</p></div>\n<div id=\"title\" class=\"overlay title hidden\">\n<div class=\"title-copy\"><p class=\"eyebrow\"><span></span> A HOLLOW KNIGHT FAN ENCOUNTER</p><h1>INFERNO<br><em>KING GRIMM</em></h1><p class=\"tagline\">A battle with the flame.</p><label class=\"roster-label\" for=\"boss-select\">CHOOSE AN ENCOUNTER</label><select id=\"boss-select\" class=\"boss-select\" aria-describedby=\"boss-summary\"><option value=\"legacy\">Legacy: Inferno King Grimm</option><option value=\"pendulum-stag\">01 — The Pendulum Stag</option><option value=\"vellum-leviathan\">02 — Vellum Leviathan</option><option value=\"tidal-bellmaker\">03 — The Tidal Bellmaker</option><option value=\"rootbound-cartographer\">04 — Rootbound Cartographer</option><option value=\"prism-regent\">05 — Prism Regent</option><option value=\"ashen-marionettist\">06 — Ashen Marionettist</option><option value=\"stormglass-koi\">07 — Stormglass Koi</option><option value=\"inkless-archivist\">08 — The Inkless Archivist</option><option value=\"lunar-foundry\">09 — Lunar Foundry</option><option value=\"sable-astrolabe\">10 — Sable Astrolabe</option><option value=\"bloom-engine\">11 — Bloom Engine</option><option value=\"hollow-meteorologist\">12 — The Hollow Meteorologist</option></select><p id=\"boss-summary\" class=\"boss-summary\">The original fight, preserved unchanged.</p><div class=\"flourish\">\u2500\u2500\u2500\u2500\u2500 \u25c7 \u2500\u2500\u2500\u2500\u2500</div><p class=\"invitation\">The lantern is lit. The stage awaits.<br>Take your place in the fight.</p><label class=\"practice-option\"><input id=\"puffer-practice\" type=\"checkbox\"><span>PUFFERFISH PRACTICE <small>Repeat the pufferfish attack endlessly</small></span></label><label class=\"practice-option\"><input id=\"super-anthony\" type=\"checkbox\"><span>Super Anthony Mode</span></label><button id=\"start\" class=\"primary\">ENTER THE FIGHT <span>\u2192</span></button><p class=\"start-hint\">or press Enter</p></div>\n<div class=\"title-bottom\"><span>DIRTMOUTH <i> / </i> THE TROUPE'S TENT</span><span>PERSONAL FAN DEMO \u00b7 UNOFFICIAL</span></div>\n</div>\n<div id=\"pause\" class=\"overlay modal hidden\"><div class=\"panel\"><p class=\"eyebrow\">THE FLAME CAN WAIT</p><h2>Intermission</h2><p>Take a breath. The battle will continue.</p><button id=\"resume\" class=\"primary\">RETURN TO THE STAGE <span>\u2192</span></button><button id=\"quit\" class=\"secondary\">Return to title</button></div></div>\n<div id=\"result\" class=\"overlay modal hidden\"><div class=\"panel\"><p id=\"result-eyebrow\" class=\"eyebrow\"></p><h2 id=\"result-title\"></h2><p id=\"result-copy\"></p><div id=\"results\" class=\"results\"></div><button id=\"restart\" class=\"primary\">BATTLE AGAIN <span>\u2192</span></button><button id=\"result-quit\" class=\"secondary\">Return to title</button></div></div>\n<button id=\"pause-button\" class=\"pause-button hidden\" title=\"Pause (Escape)\" aria-label=\"Pause game\">\u2161</button>\n<div id=\"debug-stats\" class=\"debug-stats hidden\"></div><div id=\"key-viewer\" class=\"key-viewer hidden\"></div><div id=\"announcement\" class=\"announcement\" aria-live=\"polite\"></div>\n</section>\n<div class=\"below-stage\"><div class=\"controls\"><span><kbd>\u2190</kbd><kbd>\u2192</kbd> Move</span><span><kbd>Z</kbd> Jump \u00d72</span><span><kbd>X</kbd> Nail</span><span><kbd>C</kbd> Dash / Shade</span><span><kbd>A</kbd> Tap: Shade Soul / Hold: Focus</span><span><kbd>\u2191</kbd><kbd>A</kbd> Abyss Shriek</span><span><kbd>\u2191</kbd><kbd>\u2193</kbd> Aim nail</span><span><kbd>\u2193</kbd><kbd>A</kbd> Descending Dark</span><span><kbd>Esc</kbd> Pause</span></div><p class=\"tip\" id=\"tip\">Press Z again in the air for wings. Tap A for Shade Soul, Up + tap A for Abyss Shriek; hold A to heal (33 SOUL).</p></div>\n</main>\n<footer><span>THE FIGHT MUST BE COMPLETED.</span><span>Fan-made with admiration. Hollow Knight & its characters belong to Team Cherry.</span></footer>\n</div>\n";
const styles=":root{color-scheme:dark;--ink:#0b080c;--paper:#eee4d6;--muted:#9b8c8d;--red:#c94b59;--line:#38252c}*{box-sizing:border-box}body{margin:0;background:#0b080c;color:var(--paper);font-family:Arial,Helvetica,sans-serif}.app{max-width:1600px;margin:auto;padding:0 36px}header{height:86px;display:flex;align-items:center;justify-content:space-between;gap:20px}.wordmark{font:14px Georgia,serif;letter-spacing:3px;color:#e6dcd2;text-decoration:none;display:flex;align-items:center;gap:17px}.small-ornament{color:#c95c66;font-size:28px}.divider{height:16px;width:1px;background:#49343a}.edition{font:10px Arial,sans-serif;letter-spacing:2.5px;color:#ac989b}.utilities{display:flex;gap:26px}button{color:inherit;font:inherit;cursor:pointer}button:focus-visible,a:focus-visible,canvas:focus-visible{outline:2px solid #f1c2c4;outline-offset:5px}.utilities button{background:none;border:0;padding:10px 0;font-size:9px;letter-spacing:1.6px;color:#9f8d91}.utilities span{color:#e8d8d6;margin-left:6px}.stage{position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;background:#110a0f;box-shadow:0 0 0 1px #40252e,0 18px 70px #0009}canvas{display:block;width:100%;height:100%;outline:none!important}.overlay{position:absolute;inset:0}.hidden{display:none!important}.title{background:linear-gradient(90deg,rgba(9,6,13,.9),rgba(10,7,13,.58) 42%,rgba(9,6,13,0) 72%);animation:appear 1.3s ease}.title-copy{position:absolute;left:8%;top:15%;width:52%}.eyebrow{font-size:9px;font-weight:500;letter-spacing:3px;color:#c28a8e;margin:0 0 22px;display:flex;align-items:center;gap:12px}.eyebrow span{width:28px;height:1px;background:#a94c5b}h1{font-family:Georgia,'Times New Roman',serif;font-size:clamp(36px,5.7vw,83px);font-weight:normal;letter-spacing:3px;line-height:1.06;margin:0;color:#f3e9db;text-shadow:0 2px 25px #0008}h1 em{font-weight:normal;font-style:normal;font-size:1.16em;letter-spacing:7px}.tagline{font:italic clamp(14px,1.7vw,23px) Georgia,serif;color:#bda5a5;margin:20px 0 15px}.flourish{color:#9e5963;font-size:12px;letter-spacing:4px;margin:20px 0}.invitation{font:12px/1.9 Arial,sans-serif;color:#c5b1b1;letter-spacing:.2px;margin:0 0 24px}.primary{display:flex;align-items:center;justify-content:space-between;gap:30px;min-width:245px;padding:16px 24px;background:linear-gradient(100deg,#692431,#431b27);border:1px solid #a24e5c;box-shadow:inset 0 0 0 3px #160b1538,0 4px 24px #0004;font-size:10px;letter-spacing:2.3px;transition:background .2s,box-shadow .2s}.primary:hover{background:#873041;box-shadow:0 0 28px #a7294433}.primary span{font:22px Georgia;line-height:12px}.start-hint{font-size:9px;letter-spacing:1px;color:#8a737b;margin:12px 0 0 52px}.title-bottom{position:absolute;bottom:4.5%;left:5%;right:5%;display:flex;justify-content:space-between;color:#b9999d;font-size:8px;letter-spacing:2px}.title-bottom i{color:#75444b;font-style:normal;margin:0 10px}.below-stage{padding:24px 0 0;text-align:center}.controls{display:flex;gap:25px;align-items:center;justify-content:center;flex-wrap:wrap;color:#b9a9ab;font-size:10px}.controls>span{display:flex;align-items:center;gap:7px}kbd{font:10px Arial,sans-serif;color:#d4c5c8;display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:23px;padding:0 5px;border:1px solid #49313b;border-radius:3px;background:#191017;box-shadow:0 2px 0 #0005}kbd+kbd{margin-left:-4px}.tip{font:italic 12px Georgia,serif;color:#8d767f;margin:20px 0 6px}footer{display:flex;justify-content:space-between;gap:25px;padding:30px 0;color:#6d5963;font-size:9px;line-height:1.6}footer>span:first-child{font-size:8px;letter-spacing:2px}.modal{background:#08050cbb;backdrop-filter:blur(5px);display:grid;place-items:center;text-align:center}.panel{max-width:480px;padding:30px}.panel .eyebrow{justify-content:center}.panel h2{font:normal clamp(36px,5vw,66px) Georgia,serif;margin:12px 0 18px}.panel>p:not(.eyebrow){font:italic 16px/1.7 Georgia,serif;color:#c1a9ad;margin-bottom:24px}.panel .primary{margin:24px auto 6px}.secondary{background:none;border:0;font-size:11px;letter-spacing:1px;padding:14px;color:#ab929b}.secondary:hover{color:#fff}.results{display:flex;justify-content:center;gap:30px;font:10px/2 Arial;color:#bda2ab}.results strong{display:block;font:24px Georgia;color:#ede1dc}.pause-button{position:absolute;right:30px;top:26px;background:#130a1288;border:1px solid #76515f66;width:34px;height:34px;color:#cab6bd;font:13px Georgia}.announcement{position:absolute;left:20%;right:20%;top:25%;text-align:center;color:#f5e3df;font:italic 18px Georgia;letter-spacing:2px;pointer-events:none;text-shadow:0 3px 12px #000;transition:opacity .6s}.loading{position:absolute;inset:0;display:grid;place-content:center;text-align:center;background:#100a10;color:#aa8790;font:italic 16px Georgia;letter-spacing:1px}.loading-flame{font:50px Georgia;color:#c8445e;animation:pulse 1.3s infinite}.stage:fullscreen{width:100vw;height:100vh;aspect-ratio:auto;display:grid;place-items:center;background:#000}.stage:fullscreen canvas{width:min(100vw,177.7778vh);height:min(100vh,56.25vw)}.stage:fullscreen .overlay{inset:0}@keyframes appear{from{opacity:0}to{opacity:1}}@keyframes pulse{50%{opacity:.35}}@media(min-width:1500px){.app{max-width:1480px}header{height:90px}}@media(max-width:800px){.app{padding:0 14px}header{height:65px}.wordmark{font-size:11px;letter-spacing:2px;gap:10px}.edition,.divider{display:none}.utilities{gap:16px}.utilities button{font-size:8px}.title-copy{top:12%}.eyebrow{font-size:7px;letter-spacing:1.5px;margin-bottom:12px}h1{font-size:6vw}.tagline{margin:12px 0}.flourish{margin:12px 0;font-size:8px}.invitation{display:none}.primary{min-width:180px;padding:12px 16px;font-size:8px}.start-hint{display:none}.title-bottom{font-size:6px;letter-spacing:1px}.controls{gap:12px}.below-stage{padding-top:20px}footer{display:block;text-align:center}footer span{display:block;margin-bottom:8px}.panel{padding:15px}.panel .eyebrow{margin-bottom:6px}.panel h2{font-size:32px;margin:5px}.panel>p:not(.eyebrow){font-size:13px;margin:10px}.panel .primary{margin:10px auto}.results strong{font-size:18px}.pause-button{top:12px;right:12px}}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n@media(min-width:801px) and (max-width:1100px){.title-copy{top:13%}.title-copy .eyebrow{font-size:8px;margin-bottom:14px;letter-spacing:2px}.tagline{font-size:16px;margin:14px 0 18px}.flourish{display:none}.invitation{font-size:11px;line-height:1.65;margin-bottom:18px}.title-copy .primary{padding:13px 22px;min-width:220px}.start-hint{margin-top:8px}.title-bottom{bottom:4%}}\n.practice-option{display:flex;align-items:center;gap:10px;margin:0 0 16px;color:#e0c3c7;font-size:9px;letter-spacing:1.6px;cursor:pointer}.practice-option input{width:16px;height:16px;margin:0;accent-color:#be4459}.practice-option span{display:flex;flex-direction:column;gap:4px}.practice-option small{font:italic 11px Georgia,serif;color:#967e85;letter-spacing:.2px}\n\ncanvas{filter:hue-rotate(275deg) saturate(.85) brightness(.8)}body{background:#090312}.primary{background:#391353;border-color:#9658b5}\n\n.debug-stats{position:absolute;right:18px;top:68px;color:white;background:#14051dcc;padding:8px 12px;font:14px monospace;pointer-events:none}.key-viewer{position:absolute;bottom:8px;left:50%;transform:translateX(-50%);display:flex;gap:5px;pointer-events:none}.key-viewer kbd{min-width:28px;height:27px;background:#170b24;color:white}.key-viewer kbd.pressed{background:#b968ff;color:white;box-shadow:0 0 14px #d39aff;border-color:white}.title-copy{top:7%}.roster-label{display:block;margin:12px 0 5px;font:700 9px/1 Arial,sans-serif;letter-spacing:2px;color:#dcc8ef}.boss-select{width:min(340px,92%);padding:8px 10px;border:1px solid #8d5cab;background:#12091d;color:#fff;font:12px Georgia,serif;letter-spacing:.4px}.boss-select:focus{outline:2px solid #d39aff;outline-offset:2px}.boss-summary{min-height:28px;max-width:350px;margin:6px 0 8px;color:#c9b9d2;font:10px/1.35 Arial,sans-serif}.title-copy .flourish{margin:10px 0}.title-copy .invitation{margin-bottom:12px}\n\n[hidden]{display:none!important}@media(max-width:600px){.app{padding:0 5px}header{height:44px}.wordmark{font-size:9px}.title-copy{top:5%;left:5%;width:70%}.title-copy .eyebrow,.title-copy .tagline,.title-bottom{display:none}.title-copy h1{font-size:5vw;margin-bottom:8px}.practice-option{margin-bottom:7px;font-size:8px;letter-spacing:0}.practice-option small{display:none}.primary{padding:7px 12px;min-width:155px}.utilities{gap:10px}.controls{gap:7px}}\n";
document.body.innerHTML=shell;const style=document.createElement("style");style.textContent=styles;document.head.appendChild(style);
const modules={};
modules["simulation"]=(function(){
/** Deterministic combat model. Coordinates are feet positions in a 1280\u00d7720 arena. */
const WORLD={width:1536,height:864,ground:662.4,left:81.6,right:1454.4};
const ATTACKS=['bats','dash','spikes','dive','pillars','plunge'];
const GRIMM_SPEED=1.872;
const FOCUS_HOLD=.18;
const COLUMN_DURATION=7;
const INFERNO_RADIUS=WORLD.width/4;
const MINI_BLAST_RADIUS=INFERNO_RADIUS/2;
const PUFFER_END=19.2;
const COLUMN_ACTIVE_END=6.85;
const NAIL_DAMAGE=20;
const SHRIEK_RADIUS=WORLD.height/2;
/** Exact rectangle intersection with a circular +/-45 degree upward sector. */
function shriekHits(spell,box,radius=SHRIEK_RADIUS){
 const x=clamp(0,box.x-spell.x,box.x+box.w-spell.x);
 const y=Math.max(0,spell.y-box.y-box.h,Math.abs(x));
 return y<=spell.y-box.y&&x*x+y*y<=radius*radius;
}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*clamp(t,0,1);
const approach=(v,target,step)=>v<target?Math.min(v+step,target):Math.max(v-step,target);
class Encounter{
 constructor(seed=3471){this.seed=seed;this.events=[];this.pufferPractice=false;this.reset('title');}
 random(){this.seed=(Math.imul(this.seed,1664525)+1013904223)>>>0;return this.seed/4294967296;}
 emit(type,data={}){this.events.push({type,...data});}
 reset(mode='intro'){
  this.mode=mode;this.modeTime=0;this.time=0;this.elapsed=0;this.hitstop=0;this.projectiles=[];this.nightmareFlames=[];this.nightmarePillars=[];this.spikes=[];this.columns=[];this.blasts=[];this.effects=[];this.trails=[];this.events=[];
  this.stats={hits:0,damage:0,heals:0,dashes:0,spells:0,doubleJumps:0};this.attackIndex=0;this.pufferThreshold=0;this.staggerHits=0;this.pendingStagger=false;this.spells=[];this.attackSpeed=GRIMM_SPEED;
  this.player={x:330,y:WORLD.ground,vx:0,vy:0,facing:1,hp:5,soul:0,invuln:0,grounded:true,coyote:.1,jumpBuffer:0,dash:0,dashCooldown:0,dashDirection:0,shadeDash:false,shadeCooldown:0,airDash:false,attack:0,attackAge:0,attackDir:'side',attackHit:false,attackCooldown:0,focus:0,hurt:0,turn:0,land:0,healed:0,animTime:0,state:'idle'};
  this.previous=null;
  Object.assign(this.player,{airJump:false,wings:0,cast:0,castKind:'shade',castCooldown:0,aHeld:0,aDown:false,aAimUp:false,aCancelled:false});
  this.boss={x:950,y:WORLD.ground,hp:3000,maxHp:3000,facing:-1,attack:'idle',age:0,stage:'idle',frame:0,hurt:0,visible:true,vulnerable:false,contact:false,serial:0,flags:new Set(),startX:950,startY:WORLD.ground,targetX:330};
 }
 snapshot(){return {player:{x:this.player.x,y:this.player.y},boss:{x:this.boss.x,y:this.boss.y,serial:this.boss.serial}};}
 start(){this.seed=crypto.getRandomValues(new Uint32Array(1))[0];this.reset('intro');this.boss.x=WORLD.width/2;this.boss.y=WORLD.ground-320;this.emit('start');}
 pause(){if(['intro','playing'].includes(this.mode)){this.resumeMode=this.mode;this.mode='paused';this.emit('pause');}}
 resume(){if(this.mode==='paused'){this.mode=this.resumeMode;this.emit('resume');}}
 fx(kind,x,y,life=.4,scale=1,extra={}){this.effects.push({kind,x,y,life,maxLife:life,scale,age:0,...extra});}
 burst(kind,x,y,count=8){for(let i=0;i<count;i++){const a=this.random()*Math.PI*2,s=50+this.random()*150;this.fx(kind,x,y,.35+this.random()*.5,.12+this.random()*.16,{vx:Math.cos(a)*s,vy:Math.sin(a)*s});}}
 update(dt,input={held:new Set(),pressed:new Set(),released:new Set()}){
  if(['paused','title','won'].includes(this.mode))return;
  this.previous=this.snapshot();
  if(this.hitstop>0){this.hitstop-=dt;return;}
  this.time+=dt;this.modeTime+=dt;
  for(const e of this.effects){e.age+=dt;e.life-=dt;e.x+=(e.vx||0)*dt;e.y+=(e.vy||0)*dt;}
  this.effects=this.effects.filter(e=>e.life>0);
  for(const t of this.trails)t.life-=dt;this.trails=this.trails.filter(t=>t.life>0);
  this.player.invuln=Math.max(0,this.player.invuln-dt);this.boss.hurt=Math.max(0,this.boss.hurt-dt);
  if(this.mode==='intro'){
   this.updatePlayer(dt,input,true);
   this.boss.x=WORLD.width/2;this.boss.y=WORLD.ground-320;this.boss.frame=26;this.boss.visible=true;this.boss.contact=false;
   if(this.modeTime>=.8){this.mode='playing';this.modeTime=0;this.nextAttack();this.emit('fight');}
   return;
  }
  if(this.mode==='dying'){
   const p=this.player;p.vx*=Math.pow(.04,dt);p.x=clamp(p.x+p.vx*dt,WORLD.left,WORLD.right);p.vy+=1850*dt;p.y=Math.min(WORLD.ground,p.y+p.vy*dt);
   if(this.modeTime>2.2){this.mode='dead';this.emit('dead');}return;
  }
  if(this.mode==='victory'){
   this.updatePlayer(dt,input);this.updateHazards(dt);const fall=clamp(this.modeTime/.65,0,1);this.boss.y=lerp(this.boss.defeatStartY??WORLD.ground,WORLD.ground,fall*fall*(3-2*fall));this.boss.frame=this.modeTime<.5?33:this.modeTime<1.5?34:35;
   if(this.modeTime>1.5 && !this.boss.flags.has('end')){this.boss.flags.add('end');this.burst('ember',this.boss.x,this.boss.y-60,32);this.emit('defeat');}
   if(this.modeTime>3.2){this.mode='won';this.emit('won');}return;
  }
  if(this.mode!=='playing')return;
  this.elapsed+=dt;this.updatePlayer(dt,input);const oldX=this.boss.x,oldY=this.boss.y;this.updateBoss(dt);
  const b=this.boss;
  if(['dash','dive'].includes(b.attack)&&['lunge','diving','uppercut'].includes(b.stage)){
   const count=Math.max(1,Math.ceil(Math.hypot(b.x-oldX,b.y-oldY)/18));
   for(let i=0;i<count;i++)this.nightmareFlames.push({x:lerp(oldX,b.x,i/count),y:lerp(oldY,b.y,i/count)-18,life:.65});
  }
  this.updateHazards(dt);
  if(this.mode==='playing'){this.resolveNail();this.resolveContact();}
 }
 updatePlayer(dt,input,intro=false){
  const p=this.player,h=input.held,pressed=input.pressed;p.animTime+=dt;p.land=Math.max(0,p.land-dt);p.healed=Math.max(0,p.healed-dt);p.hurt=Math.max(0,p.hurt-dt);p.turn=Math.max(0,p.turn-dt);
  p.attackCooldown=Math.max(0,p.attackCooldown-dt);p.dashCooldown=Math.max(0,p.dashCooldown-dt);p.shadeCooldown=Math.max(0,p.shadeCooldown-dt);p.coyote=p.grounded?.09:Math.max(0,p.coyote-dt);
  p.darkImmune=Math.max(0,(p.darkImmune||0)-dt);p.wings=Math.max(0,p.wings-dt);p.cast=Math.max(0,p.cast-dt);p.castCooldown=Math.max(0,p.castCooldown-dt);
  if(h.has('KeyA')){if(!p.aDown){p.aHeld=0;p.aCancelled=false;}p.aDown=true;p.aHeld+=dt;p.aAimUp=h.has('ArrowUp');p.aAimDown=h.has('ArrowDown');}
  else{
   if(input.released?.has('KeyA')&&(p.aDown||pressed.has('KeyA'))&&p.aHeld<FOCUS_HOLD&&!p.aCancelled&&!intro)(p.aAimDown||h.has('ArrowDown')?this.castDark():this.castShade(p.aAimUp||h.has('ArrowUp')));
   p.aDown=false;p.aHeld=0;p.aAimUp=false;p.aCancelled=false;
  }
  if(p.attack>0){p.attack-=dt;p.attackAge+=dt;}
  if(pressed.has('KeyZ'))p.jumpBuffer=.12;else p.jumpBuffer=Math.max(0,p.jumpBuffer-dt);
  const direction=(h.has('ArrowRight')?1:0)-(h.has('ArrowLeft')?1:0);
  const focusing=h.has('KeyA')&&p.aHeld>=FOCUS_HOLD&&p.grounded&&p.soul>=33&&p.hp<5&&p.dash<=0&&p.hurt===0&&p.attack<=0&&p.cast<=0&&!direction;
  if(focusing){p.focus+=dt;p.vx=approach(p.vx,0,3000*dt);if(p.focus>=1.05){p.soul-=33;p.hp++;p.focus=0;p.healed=.25;this.stats.heals++;this.fx('heal',p.x,p.y-40,.7,1.1);this.burst('soul',p.x,p.y-40,9);this.emit('heal');}}
  else p.focus=0;
  if(p.jumpBuffer>0&&p.coyote>0&&!focusing&&p.hurt===0){p.vy=-790;p.grounded=false;p.coyote=0;p.jumpBuffer=0;p.animTime=0;this.fx('dust',p.x,p.y,.3,.45);this.emit('jump');}
  else if(pressed.has('KeyZ')&&!p.grounded&&!p.airJump&&!focusing&&p.hurt===0&&p.dash<=0){p.vy=-940;p.airJump=true;p.jumpBuffer=0;p.wings=.45;p.animTime=0;this.stats.doubleJumps++;this.emit('double-jump');}
  if(input.released?.has('KeyZ')&&p.vy<-240)p.vy=-240;
  if(pressed.has('KeyC')&&p.dashCooldown<=0&&!p.airDash&&!focusing&&p.hurt===0){if(direction)p.facing=direction;p.shadeDash=p.shadeCooldown<=0;if(p.shadeDash)p.shadeCooldown=2;p.dash=.18;p.dashCooldown=.7;p.dashDirection=p.facing;p.airDash=!p.grounded;p.vy=0;p.animTime=0;p.attack=0;this.stats.dashes++;this.emit('dash');}
  if(pressed.has('KeyX')&&p.attackCooldown<=0&&!focusing&&p.hurt===0&&p.dash<=0){
   p.attack=.27;p.attackAge=0;p.attackCooldown=.33;p.attackHit=false;p.attackDir=h.has('ArrowUp')?'up':h.has('ArrowDown')&&!p.grounded?'down':'side';this.emit('nail');
  }
  if(direction&&p.dash<=0&&p.hurt===0){if(p.facing!==direction){p.turn=.1;}p.facing=direction;}
  if(p.dash>0){p.dash=Math.max(0,p.dash-dt);p.vx=p.facing*760;p.vy=0;if(Math.floor(p.dash*70)!==Math.floor((p.dash+dt)*70))this.trails.push({x:p.x,y:p.y,facing:p.facing,shade:p.shadeDash,life:.2});}
  else if(p.hurt<=0){if(direction&&p.dashDirection){if(direction!==p.dashDirection)p.vx=direction*295;p.dashDirection=0;}else p.vx=approach(p.vx,focusing?0:direction*295,(direction?2600:3400)*dt);}
  if(p.dark){p.dark+=dt;p.vx=0;if(p.dark<.36)p.vy=p.dark<.16?-260:0;else p.vy=1400;}
  p.x=clamp(p.x+p.vx*dt,WORLD.left,WORLD.right);
  if(p.dash<=0)p.vy+=1850*dt;
  p.y+=p.vy*dt;
  if(p.y>=WORLD.ground){if(p.dark){const duration=Math.max(.4,1-p.dark);p.dark=0;this.spells.push({kind:'dark',x:p.x,y:WORLD.ground,age:0,life:duration,duration,radius:297});this.emit('shriek');}if(!p.grounded&&p.vy>150){p.land=.12;this.fx('dust',p.x,WORLD.ground,.25,.4);}p.y=WORLD.ground;p.vy=0;p.grounded=true;p.airDash=false;p.airJump=false;}else p.grounded=false;
  const old=p.state;p.state=p.hurt>0?'hurt':p.dash>0?'dash':focusing?'focus':p.attack>0?'attack':!p.grounded?(p.vy<0?'jump':'fall'):p.turn>0?'turn':Math.abs(p.vx)>20?'run':p.land>0?'land':'idle';
  if(old!==p.state)p.animTime=0;
 }
 castDark(){const p=this.player;if(p.soul<33||p.hurt>0||p.castCooldown>0)return false;p.dash=0;p.soul-=33;p.dark=.001;p.darkImmune=.8;p.vy=-320;p.grounded=false;p.invuln=Math.max(p.invuln,.8);p.castCooldown=1;p.attack=0;this.emit('shade');return true;}
 castShade(up=false){
  const p=this.player;if(p.soul<33||p.hurt>0||p.dash>0||p.castCooldown>0)return false;
  p.soul-=33;p.cast=up?.45:.25;p.castKind=up?'shriek':'shade';p.castCooldown=up?.5:.32;p.focus=0;p.attack=0;this.stats.spells++;
  if(up)this.spells.push({kind:'shriek',x:p.x,y:p.y-35,age:0,life:1.5,active:.45,radius:SHRIEK_RADIUS,hit:false});
  else this.spells.push({kind:'shade',x:p.x+p.facing*24,y:p.y-35,vx:p.facing*1440,age:0,life:1.7,hit:false});
  this.emit(up?'shriek':'shade');return true;
 }
 beginAttack(kind){
  const b=this.boss,p=this.player;b.attack=kind;b.age=0;b.flags=new Set();b.serial++;b.vulnerable=false;b.contact=false;b.visible=true;
  const left=p.x<WORLD.width/2;b.x=left?WORLD.right-182:WORLD.left+182;b.y=WORLD.ground;b.facing=left?-1:1;
  if(kind==='dash'){b.x=clamp(p.x-b.facing*330,WORLD.left+152,WORLD.right-152);}
  if(kind==='plunge'){b.x=clamp(p.x,WORLD.left+172,WORLD.right-172);b.y=WORLD.ground-(552-100)*.7;b.plungeWarning=.5;b.visible=false;b.stage='smoke-warning';}
  if(kind==='dash'){b.feint=this.random()<.3;}
  if(kind==='dive'){b.x=clamp(p.x-b.facing*260,WORLD.left+152,WORLD.right-152);b.y=WORLD.ground-255;}
  if(kind==='pillars'){b.x=clamp(p.x<WORLD.width/2?850:430,180,1100);b.y=WORLD.ground-230;}
  if(kind==='puffer'){b.x=WORLD.width/2;b.y=WORLD.ground-185;b.lastGap=-1;}
  if(kind==='inferno'){b.x=WORLD.width*(.25+this.random()*.5);b.y=WORLD.ground;}
  if(kind==='firestorm'){
   b.x=WORLD.width/2;b.y=WORLD.ground;
   // Reserve a reachable ground pocket, then scatter all eight circles anew.
   let safe=clamp(p.x+(this.random()-.5)*300,WORLD.left+40,WORLD.right-40);
   safe=p.x<WORLD.width/2?Math.min(safe,560):Math.max(safe,720);b.blastSafeX=safe;this.blasts=[];
   for(let tries=0;this.blasts.length<8&&tries<800;tries++){
    const x=96+this.random()*1088,y=90+this.random()*380;
    const nearX=clamp(x,safe-30,safe+30),nearY=clamp(y,WORLD.ground-57,WORLD.ground);
    if((x-nearX)**2+(y-nearY)**2<(MINI_BLAST_RADIUS+12)**2||this.blasts.some(q=>Math.hypot(x-q.x,y-q.y)<125))continue;
    this.blasts.push({x,y,r:MINI_BLAST_RADIUS,age:0});
   }
   // Bounded fallback remains random and safely above the reserved pocket.
   while(this.blasts.length<8)this.blasts.push({x:96+this.random()*1088,y:90+this.random()*100,r:MINI_BLAST_RADIUS,age:0});
  }
  if(kind==='riposte'){b.x=p.x+(p.x<WORLD.width/2?150:-150);b.facing=p.x<b.x?-1:1;b.stage='guard';b.vulnerable=true;}
  if(kind==='columns'){b.x=WORLD.width/2;this.columns=[160,400,640,880,1120].map((x,i)=>({x,baseX:x,index:i,width:50,top:-50,age:0,active:false}));}
  if(kind==='spikes'){b.x=WORLD.width/2;b.y=WORLD.ground;}
  if(kind==='stagger'){b.x=clamp(p.x+250,WORLD.left+152,WORLD.right-152);b.y=WORLD.ground-105;}
  b.startX=b.x;b.startY=b.y;b.targetX=p.x;b.targetY=p.y;b.frame=26;
  this.emit('attack',{attack:kind});
 }
 finishAttack(){this.columns=[];this.blasts=[];const b=this.boss;b.exitVisible=b.visible;b.exitFrame=b.frame;b.attack='vanish';b.age=0;b.vulnerable=false;b.contact=false;}
 nextAttack(){
  const b=this.boss;
  if(this.pufferPractice){this.beginAttack('puffer');return;}
  if(this.pufferThreshold<3&&b.hp/b.maxHp<=[.75,.5,.25][this.pufferThreshold]){this.pufferThreshold++;this.beginAttack('puffer');return;}
  this.pendingStagger=false;
  const choices=ATTACKS.filter(a=>a!==b.lastAttack);const next=choices[Math.floor(this.random()*choices.length)];b.lastAttack=next;this.beginAttack(next);
 }
 once(key,fn){if(!this.boss.flags.has(key)){this.boss.flags.add(key);fn();}}
 shoot(x,y,vx,vy,kind='fire',extra={}){this.projectiles.push({x,y,vx,vy,kind,age:0,life:6,speed:this.attackSpeed,r:kind==='bat'?13:11,...extra});}
 updateBoss(dt){
  if(this.boss.attack==='plunge'&&this.boss.plungeWarning>0){const b=this.boss;b.plungeWarning=Math.max(0,b.plungeWarning-dt);b.visible=false;b.contact=false;b.vulnerable=false;b.stage='smoke-warning';return;}
  const b=this.boss,p=this.player;b.age+=dt*(b.attack==='puffer'?1.44:['stagger','columns','riposte','riposte-counter','inferno','firestorm'].includes(b.attack)?1:this.attackSpeed);const t=b.age;
  b.visible=true;b.contact=t>.35;b.vulnerable=t>.27;b.stage='anticipation';
  if(b.attack==='vanish'){b.frame=t<.14?24:25;b.visible=b.exitVisible;b.vulnerable=false;b.contact=false;b.stage='vanishing';if(t>.48)this.nextAttack();return;}
  if(t<.24&&!['columns','riposte','riposte-counter','inferno','firestorm'].includes(b.attack)){b.frame=26;return;}
  switch(b.attack){
   case 'bats':{
    b.frame=t<.38?18:t<.55?19:t<.83?20:t<.9+4*.75*GRIMM_SPEED?[20,21,22][Math.floor((t-.83)*8)%3]:23;
    b.stage=t<.83?'anticipation':t<.9+4*.75*GRIMM_SPEED?'casting':'recovery';
    for(let i=0;i<4;i++)if(t>=.9+i*.75*GRIMM_SPEED)this.once('bat'+i,()=>{for(let j=0;j<3;j++)this.shoot(b.x+b.facing*50,WORLD.ground-25-j*65,b.facing*295*1.8,0,'fire',{speed:1.584,r:23,size:86,source:'woven',originY:WORLD.ground-25-j*65,phase:i%2?Math.PI:0});this.emit('fire');});
    if(t>.9+3*.75*GRIMM_SPEED+.8)this.finishAttack();break;
   }
   case 'dash':{
    if(t>=.75&&b.feint)this.once('feint',()=>{const target=2*p.x-b.startX,clearance=150;if(Math.abs(target-p.x)<clearance||target<WORLD.left+clearance||target>WORLD.right-clearance)return;b.x=target;b.startX=target;b.facing=p.x<b.x?-1:1;this.fx('impact',b.x,b.y-80,.2,2);});
    if(t<.8){b.frame=t<.48?6:7;}
    else if(t<1.2){b.stage='lunge';b.contact=true;b.frame=t<1?8:9;b.x=clamp(b.startX+b.facing*720*(t-.8),WORLD.left+10,WORLD.right-10);}
    else if(t<1.85){b.stage='uppercut';b.contact=true;b.frame=10;b.x=clamp(b.startX+b.facing*(288+190*(t-1.2)),WORLD.left+10,WORLD.right-10);b.y=WORLD.ground-310*Math.sin((t-1.2)/.85*Math.PI/2);
     if(t>1.5)this.once('fire',()=>{for(let i=-3;i<=3;i++)this.shoot(b.x+i*28,b.y-95,i*(500/3),-80,'fire',{gravity:600,r:19,size:86,speed:1.44*1.33,source:'uppercut'});this.emit('fire');});
    }else if(t<2.25){b.frame=24;b.vulnerable=false;b.contact=false;}
    else{b.visible=false;b.vulnerable=false;b.stage='recovery';}
    if(t>2.85)this.finishAttack();break;
   }
   case 'dive':{
    if(t>=.9)this.once('drops',()=>{for(let j=-1;j<=1;j++)this.shoot(b.x+j*28,b.y-35,j*170,80,'fire',{gravity:600,r:19,size:86});});
    if(t<.85){b.frame=t<.55?12:13;b.y=b.startY+Math.sin(t*4)*4;}
    else if(t<1.3){b.stage='diving';b.frame=14;b.contact=true;const q=(t-.85)/.45;b.x=lerp(b.startX,b.targetX+b.facing*55,q);b.y=lerp(b.startY,WORLD.ground,q);}
    else if(t<1.88){b.stage='lunge';b.frame=16;b.contact=true;b.y=WORLD.ground;b.x=clamp(b.targetX+b.facing*(55+760*(t-1.3)),WORLD.left,WORLD.right);}
    else{b.stage='recovery';b.frame=t<2.05?17:23;b.y=WORLD.ground;}
    if(t>2.7)this.finishAttack();break;
   }
   case 'spikes':{
    b.x=WORLD.width/2;b.y=WORLD.ground;b.visible=true;b.vulnerable=true;b.stage='planted';
    for(let wave=0;wave<2;wave++)if(t>=.5+wave*1.9)this.once('spike'+wave,()=>{for(let i=0;i<12;i++)this.spikes.push({x:132+i*104.4+wave*52.2,age:0,warn:1.1,active:.7,life:2.05,height:WORLD.ground+30,baseOffset:30,rotation:(this.random()*10-5)*Math.PI/180});this.emit('spikes');});
    if(t>4.6){this.spikes=[];this.finishAttack();}break;
   }
   case 'plunge':{
    b.frame=14;b.stage='diving';b.contact=t>.6;b.y=t<.6?b.startY:lerp(b.startY,WORLD.ground,(t-.6)/.6);
    for(let k=0;k<2;k++)if(t>=.7+k*.2)this.once('rain'+k,()=>{for(const d of [100+this.random()*100,250+this.random()*160])for(const side of [-1,1])this.shoot(clamp(b.x+side*d,40,WORLD.width-40),b.y,0,120,'fire',{gravity:600,r:19,size:86});});
    if(t>=1.2)this.once('splash',()=>{for(let j=-3;j<=3;j++)this.shoot(b.x,WORLD.ground-30,j*130,-450,'fire',{gravity:600,r:19,size:86});this.emit('fire');});
    if(t>2.4)this.finishAttack();break;
   }
   case 'pillars':{
    b.stage='casting';b.contact=true;b.vulnerable=true;b.frame=21;
    for(let i=0;i<4;i++)if(t>=.65+i*.65)this.once('pillar'+i,()=>{this.nightmarePillars.push({x:p.x,age:0,life:2.3,warn:.55});this.emit('fire');});
    if(t>4.5)this.finishAttack();break;
   }
   case 'firestorm':{
    b.x=WORLD.width/2;b.y=WORLD.ground;b.stage=t<2?'charging':'exploding';b.vulnerable=true;b.contact=t>.35;
    for(const blast of this.blasts)blast.age=t;
    if(t>=2)this.once('firestorm-blast',()=>{this.emit('fire');for(const q of this.blasts){const x=clamp(q.x,p.x-12,p.x+12),y=clamp(q.y,p.y-51,p.y-3);if((x-q.x)**2+(y-q.y)**2<=q.r*q.r){this.hurtPlayer(Math.sign(p.x-q.x)||1,1,0);break;}}});
    if(t>=3)this.finishAttack();break;
   }
   case 'inferno':{
    b.x=b.startX;b.y=WORLD.ground;b.stage=t<3?'charging':t<3.4?'exploding':'recovery';b.contact=t<3;b.vulnerable=t<3||t>=3.4;
    if(t>=3)this.once('inferno-blast',()=>{
     this.emit('inferno-blast');this.emit('fire');
     const cy=b.y-150,x=clamp(b.x,p.x-12,p.x+12),y=clamp(cy,p.y-51,p.y-3);
     if((x-b.x)**2+(y-cy)**2<=INFERNO_RADIUS**2)this.hurtPlayer(Math.sign(p.x-b.x)||1,2,0);
    });
    if(t>=4)this.finishAttack();break;
   }
   case 'riposte':{
    b.stage='guard';b.y=WORLD.ground;b.contact=true;b.vulnerable=true;b.facing=p.x<b.x?-1:1;
    if(t>=2){
     // Continue straight into the existing ground lunge/uppercut, without teleporting.
     b.attack='dash';b.age=.8;b.startX=b.x;b.startY=b.y;b.flags=new Set();b.stage='lunge';b.serial++;this.emit('attack',{attack:'dash'});
    }break;
   }
   case 'riposte-counter':{
    b.stage='counter';b.contact=false;b.vulnerable=false;
    if(!b.counterHit&&!(p.dash>0&&p.shadeDash)){
     const dx=b.x-p.x,dy=(b.y-38)-p.y,distance=Math.hypot(dx,dy);
     if(distance>0&&distance<230){const pull=Math.min(distance,900*dt)/distance;p.x=clamp(p.x+dx*pull,WORLD.left,WORLD.right);p.y+=dy*pull;p.vx=0;p.vy=0;p.grounded=false;}
    }
    if(t>=.5)this.finishAttack();break;
   }
   case 'columns':{
    // Real seconds: 1.5 s telegraph/descent, 5.35 s sweep, .15 s extinguish.
    const rise=clamp(t/.6,0,1);b.x=WORLD.width/2;b.y=WORLD.ground-270*(1-(1-rise)**3);
    b.contact=true;b.vulnerable=true;b.stage=t<.6?'rising':t<1.5?'descending':t<COLUMN_ACTIVE_END?'sweeping':'recovery';
    for(const c of this.columns){c.age=t;c.active=t>=1.5&&t<COLUMN_ACTIVE_END;c.x=c.baseX+(t>=1.5?320*Math.sin((Math.min(t,COLUMN_ACTIVE_END)-1.5)*.6125):0);}
    if(t>=.6)this.once('columns-fire',()=>this.emit('fire'));
    if(t>=COLUMN_DURATION)this.finishAttack();break;
   }
   case 'puffer':{
    b.x=WORLD.width/2;b.y=WORLD.ground-185;b.frame=t>19?26:t>18.4?30:t>17.66?32:t<.65?30:Math.floor(t*3)%2?31:32;
    b.contact=t>.7;b.vulnerable=false;b.stage=t<1.1?'anticipation':t<17.66?'barrage':'recovery';
    for(let wave=0;wave<18;wave++)if(t>=1.05+wave*.9)this.once('hunter'+wave,()=>{this.shoot(b.x+(wave%2?60:-60),b.y-50,0,70,'fire',{speed:1,r:19,size:86,source:'hunter'});this.emit('fire');});
    if(t>PUFFER_END){this.projectiles=this.projectiles.filter(q=>q.source!=='hunter');this.finishAttack();}break;
   }
   case 'stagger':{
    b.stage='stagger';b.frame=t<.45?27:t<1.25?28:t<2.55?29:26;b.x=b.startX+Math.sin(t*2)*35;b.y=b.startY+Math.sin(t*4)*13;b.contact=false;b.vulnerable=t>.45&&t<2.55;
    if(t>3.15)this.finishAttack();break;
   }
  }

 }
 updateHazards(dt){
  const p=this.player;
  for(const f of this.nightmareFlames){f.life-=dt;if(Math.abs(p.x-f.x)<28&&p.y>f.y-22&&p.y-55<f.y+22)this.hurtPlayer(Math.sign(p.x-f.x)||1);}
  this.nightmareFlames=this.nightmareFlames.filter(f=>f.life>0);
  for(const f of this.nightmarePillars){f.age+=dt*this.attackSpeed;f.life-=dt*this.attackSpeed;if(f.age>f.warn&&Math.abs(p.x-f.x)<40&&p.y>80)this.hurtPlayer(Math.sign(p.x-f.x)||1);}
  this.nightmarePillars=this.nightmarePillars.filter(f=>f.life>0);
  this.updateSpells(dt);if(!['playing','victory'].includes(this.mode))return;
  for(const c of this.columns){
   if(c.active&&p.x+12>c.x-c.width/2&&p.x-12<c.x+c.width/2&&p.y-3>c.top&&p.y-51<WORLD.ground){
    if(this.hurtPlayer(Math.sign(p.x-c.x)||1)){this.finishAttack();break;}
   }
  }
  for(const q of this.projectiles){const step=dt*(q.speed??this.attackSpeed);q.previousX=q.x;q.previousY=q.y;q.age+=step;q.life-=step;
   
   if(q.source==='hunter'){const dx=p.x-q.x,dy=p.y-25-q.y,d=Math.max(1,Math.hypot(dx,dy));q.vx=approach(q.vx,dx/d*432,1080*step);q.vy=approach(q.vy,Math.abs(dx)>100?clamp(dy*.225,22.5,58.5):Math.max(108,dy/d*306),630*step);if(p.dash>0&&p.shadeDash&&Math.abs(q.x-p.x)<q.r+25&&q.y>p.y-75&&q.y<p.y+25){q.life=0;continue;}if(q.y>=WORLD.ground-q.r){q.life=0;continue;}}
   if(q.source==='woven')q.y=q.originY+18*Math.sin(q.age*7+q.phase);
   q.vy+=(q.gravity||0)*step;q.x+=q.vx*step;q.y+=q.vy*step;
   if(q.source==='puffer-wall'){const u=clamp(q.age/.45,0,1);q.y=lerp(q.originY,q.laneY,u*u*(3-2*u));q.vy=u<1?(q.laneY-q.originY)*6*u*(1-u)/.45:0;}
   if(q.floorY!==undefined&&q.y>=q.floorY){
    q.y=q.floorY;q.vy=0;q.gravity=0;
    if(!q.grounded){q.grounded=true;this.fx('flame',q.x,q.y,.22,.32);if(q.stopOnFloor){q.vx=0;q.life=Math.min(q.life,.1);}else if(q.vx===0)q.life=Math.min(q.life,.22);}
   }
   if(q.y>WORLD.ground+18||q.y<-80||q.x<-90||q.x>WORLD.width+90)q.life=0;
   if(Math.abs(q.x-p.x)<q.r+14&&q.y>p.y-57-q.r&&q.y<p.y+q.r){if(this.hurtPlayer(Math.sign(q.vx)))q.life=0;}
  }
  this.projectiles=this.projectiles.filter(q=>q.life>0);
  for(const s of this.spikes){s.age+=dt*this.attackSpeed;s.life-=dt*this.attackSpeed;if(s.age>s.warn&&s.age<s.warn+s.active&&Math.abs(p.x-(s.x+Math.sin(s.rotation)*(WORLD.ground+30-(p.y-28))))<25.5&&p.y>WORLD.ground-s.height+30)this.hurtPlayer(Math.sign(p.x-s.x)||1);}
  this.spikes=this.spikes.filter(s=>s.life>0);
 }
 nailBox(){const p=this.player;if(p.attackDir==='up')return{x:p.x-32,y:p.y-155,w:64,h:115};if(p.attackDir==='down')return{x:p.x-30,y:p.y-10,w:60,h:95};return{x:p.facing>0?p.x+8:p.x-107,y:p.y-70,w:99,h:68};}
 pufferScale(){const t=this.boss.age,ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};return .8+.22*ease((t-.24)/.96)*(1-ease((t-17.66)/1.34));}
 bossBox(){const b=this.boss,s=this.pufferScale();if(b.stage==='lunge')return{x:b.x-35,y:b.y-82,w:70,h:82};return b.attack==='stagger'?{x:b.x-60,y:b.y-75,w:120,h:75}:b.attack==='puffer'?{x:b.x-75*s,y:b.y-198*s,w:150*s,h:198*s}:{x:b.x-32,y:b.y-153,w:64,h:153};}
 resolveNail(){
  const p=this.player,b=this.boss;if(p.attack<=0||p.attackAge<.045||p.attackAge>.2||p.attackHit)return;
  const a=this.nailBox(),bb=this.bossBox(),overlap=(c,d)=>c.x<d.x+d.w&&c.x+c.w>d.x&&c.y<d.y+d.h&&c.y+c.h>d.y;
  // Flaming bats can be cut away; each swing can clear multiple projectiles.
  for(const q of this.projectiles){if(q.kind==='bat'&&overlap(a,{x:q.x-16,y:q.y-15,w:32,h:30})){q.life=0;this.fx('impact',q.x,q.y,.22,.45);}}
  if(!b.visible||!overlap(a,bb))return;
  if(b.attack==='riposte'){
   p.attackHit=true;b.attack='riposte-counter';b.age=0;b.stage='counter';b.vulnerable=false;b.contact=false;b.serial++;
   b.counterHit=false;p.attack=0;this.emit('nail');return;
  }
  if(b.attack==='puffer'){
   p.attackHit=true;
   if(p.attackDir==='down'&&p.y<=bb.y+12){this.pogo();p.y=Math.min(p.y,bb.y-6);this.fx('impact',p.x,bb.y,.16,.5);this.emit('pogo');}
   return;
  }
  if(!b.vulnerable)return;
  p.attackHit=true;p.soul=Math.min(99,p.soul+11);b.hp=Math.max(0,b.hp-NAIL_DAMAGE);b.hurt=.12;this.stats.hits++;this.staggerHits++;
  
  if(p.attackDir==='down')this.pogo();
  else if(p.attackDir==='side'){p.x=clamp(p.x-p.facing*5,WORLD.left,WORLD.right);}
  this.fx('impact',clamp(p.x,bb.x,bb.x+bb.w),clamp(p.y-40,bb.y,bb.y+bb.h),.25,.9);this.burst('soul',p.x,p.y-45,5);this.hitstop=.035;this.emit('hit');
  this.checkVictory();
 }
 pogo(){const p=this.player;p.vy=-560;p.airDash=false;p.airJump=false;p.dashCooldown=0;p.grounded=false;}
 checkVictory(){
  const b=this.boss,p=this.player;
  if(b.hp<=0&&this.mode==='playing'){this.mode='victory';this.modeTime=0;b.flags=new Set();b.contact=false;b.vulnerable=false;b.defeatStartY=b.y;this.hitstop=0;this.columns=[];this.blasts=[];p.invuln=10;this.emit('victory');}
 }
 updateSpells(dt){
  const b=this.boss,box=this.bossBox();
  for(const q of this.spells){
   q.previousX=q.x;q.age+=dt;q.life-=dt;
   if(q.kind==='dark'){const dx=clamp(q.x,box.x,box.x+box.w)-q.x,dy=clamp(q.y,box.y,box.y+box.h)-q.y;if(!q.hit&&dx*dx+dy*dy<=q.radius*q.radius){q.hit=true;b.hp=Math.max(0,b.hp-NAIL_DAMAGE*3);this.checkVictory();}continue;}
   if(q.kind==='shriek'){
    if(q.age<=q.active&&!q.hit&&this.mode==='playing'&&b.visible&&(b.vulnerable||b.attack==='puffer')&&shriekHits(q,box,q.radius*clamp(q.age/.18,0,1))){
     q.hit=true;b.hp=Math.max(0,b.hp-NAIL_DAMAGE*5);b.hurt=.12;this.fx('impact',b.x,b.y-80,.3,1.1);this.emit('hit');this.checkVictory();
    }
    continue;
   }
   q.x+=q.vx*dt;
   // Sweep the projectile's leading body through this tick, avoiding tunnelling.
   const left=Math.min(q.previousX,q.x)-28,right=Math.max(q.previousX,q.x)+28;
   if(this.mode==='playing'&&b.visible&&(b.vulnerable||b.attack==='puffer')&&!q.hit&&right>box.x&&left<box.x+box.w&&q.y+16>box.y&&q.y-16<box.y+box.h){
    q.hit=true;b.hp=Math.max(0,b.hp-NAIL_DAMAGE*3);b.hurt=.12;this.fx('impact',b.x,q.y,.25,.8);this.emit('hit');this.checkVictory();
   }
  }
  this.spells=this.spells.filter(q=>q.life>0&&q.x>-200&&q.x<WORLD.width+200);
 }
 resolveContact(){
  const b=this.boss,p=this.player;
  if(b.visible&&b.attack==='riposte-counter'){
   // The pull must bring the Knight into Grimm before the counter deals damage.
   if(!b.counterHit&&Math.hypot(p.x-b.x,(p.y-27)-(b.y-65))<=22)b.counterHit=this.hurtPlayer(Math.sign(p.x-b.x)||1);
   return;
  }
  if(!b.visible||!b.contact)return;
  // Inset ellipses follow the solid mask/body, rather than the empty corners
  // of a tall rectangular hitbox or the wide decorative trailing cloak.
  let shapes;
  if(b.attack==='puffer'){const s=this.pufferScale();shapes=[[0,-82,76,70],[0,-170,13,18]].map(shape=>shape.map(v=>v*s));}
  else if(b.stage==='lunge')shapes=[[0,-40,18,25],[-b.facing*24,-25,35,18]];
  else if(b.stage==='diving')shapes=[[0,-35,16,28],[-b.facing*20,-72,16,30]];
  else shapes=[[0,-132,12,21],[0,-67,18,47]];
  for(const [dx,dy,rx,ry]of shapes){const cx=b.x+dx,cy=b.y+dy,x=clamp(cx,p.x-12,p.x+12),y=clamp(cy,p.y-51,p.y-3);if(((x-cx)/rx)**2+((y-cy)/ry)**2<1){if(this.hurtPlayer(Math.sign(p.x-b.x)||1)&&b.attack==='columns')this.finishAttack();break;}}
 }
 hurtPlayer(direction=1,damage=2,hitPause=.065){
  const p=this.player;if(this.mode!=='playing'||p.invuln>0||p.darkImmune>0||(p.dash>0&&p.shadeDash))return false;
  p.hp=Math.max(0,p.hp-damage);this.stats.damage+=damage;p.invuln=1.35;p.hurt=.28;p.focus=0;p.aCancelled=true;p.attack=0;p.dash=0;p.dashDirection=0;p.vx=direction*320;p.vy=-280;p.grounded=false;
  this.hitstop=hitPause;this.fx('impact',p.x,p.y-40,.35,.8);this.burst('soul',p.x,p.y-40,8);this.emit('hurt');
  if(p.hp<=0){this.mode='dying';this.modeTime=0;this.projectiles=[];this.nightmareFlames=[];this.nightmarePillars=[];this.spikes=[];this.columns=[];this.blasts=[];this.spells=[];this.boss.contact=false;this.emit('dying');}return true;
 }
}

return {WORLD,ATTACKS,GRIMM_SPEED,FOCUS_HOLD,COLUMN_DURATION,INFERNO_RADIUS,MINI_BLAST_RADIUS,PUFFER_END,COLUMN_ACTIVE_END,NAIL_DAMAGE,SHRIEK_RADIUS,shriekHits,clamp,lerp,Encounter};})();
modules["animation"]=(function(){
/** Pose timelines are evaluated continuously, independent of the physics tick.
 * Repeated keys deliberately hold a pose while the cloth rig keeps it alive.
 */
const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
function sampleTrack(keys,time){
 if(time<=keys[0][0])return{a:keys[0][1],b:keys[0][1],mix:0};
 for(let i=1;i<keys.length;i++)if(time<keys[i][0]){
  const [start,a]=keys[i-1],[end,b]=keys[i],duration=end-start;
  // Move the rig through the whole interval, but exchange ink drawings quickly
  // around its midpoint. Long transparent dissolves create duplicate faces.
  const window=Math.min(.075,duration*.7);
  return{a,b,morph:smooth((time-start)/duration),mix:smooth((time-start-duration/2+window/2)/window)};
 }
 const frame=keys.at(-1)[1];return{a:frame,b:frame,mix:0};
}
const GRIMM_TRACKS={
 bow:[[0,0],[.4,0],[.85,1],[1.2,2],[1.65,3],[2.2,3],[2.75,4],[3.25,5],[3.7,5]],
 bats:[[0,25],[.12,26],[.24,18],[.46,19],[.76,20],[.9,22],[1.08,21],[1.28,22],[1.46,21],[1.66,22],[1.88,21],[2.2,23],[3.05,23]],
 dash:[[0,25],[.12,26],[.24,6],[.58,7],[.79,7],[.9,8],[1.15,9],[1.32,10],[1.7,11],[1.85,24],[2.1,25]],
 dive:[[0,25],[.12,26],[.24,12],[.58,13],[.84,13],[.96,14],[1.2,15],[1.34,16],[1.78,16],[1.97,17],[2.24,23],[2.7,23]],
 spikes:[[0,26],[.18,24],[.4,25],[.5,25]],
 inflate:[[0,25],[.12,26],[.24,18],[.53,30],[.86,32],[1.2,31]],
 deflate:[[17.66,31],[18.1,32],[18.4,30],[19,26],[19.2,26]],
 stagger:[[0,25],[.12,26],[.24,27],[.65,28],[1.25,29],[2.2,29],[2.55,28],[2.88,27],[3.15,26]],
 defeat:[[0,33],[.45,34],[1.2,34],[1.7,35],[3.2,35]],
 idle:[[0,0],[1.25,5],[2.5,0]]
};
function grimmPose(game){
 const b=game.boss,t=b.age;
 let pose,opacity=b.visible?1:0,scale=.8,cloth=4,stretchX=1,stretchY=1;
 if(game.mode==='title')pose=sampleTrack(GRIMM_TRACKS.idle,game.time%2.5);
 else if(game.mode==='intro')pose=sampleTrack(GRIMM_TRACKS.bow,game.modeTime);
 else if(['victory','won'].includes(game.mode)){
  pose=sampleTrack(GRIMM_TRACKS.defeat,game.modeTime);opacity=1-smooth((game.modeTime-2)/1.2);cloth=8;
 }else if(b.attack==='vanish'){
  pose=sampleTrack([[0,b.exitFrame??23],[.14,24],[.3,25]],t);opacity=(b.exitVisible?1:0)*(1-smooth(t/.3));cloth=8;
 }else if(b.attack==='puffer'){
  if(t<1.2)pose=sampleTrack(GRIMM_TRACKS.inflate,t);
  else if(t>17.66)pose=sampleTrack(GRIMM_TRACKS.deflate,t);
  else pose=sampleTrack([[0,31],[.23,32],[.58,31]],(t-1.2+.58*10)%.58);
  const inflate=smooth((t-.24)/.96)*(1-smooth((t-17.66)/1.34));
  scale=.8+.22*inflate;stretchX=1+.035*Math.sin((t-1.2)*Math.PI*2/.58)*inflate;stretchY=1-.025*Math.sin((t-1.2)*Math.PI*2/.58)*inflate;cloth=3;
 }else{pose=sampleTrack(GRIMM_TRACKS[b.attack]??GRIMM_TRACKS.idle,t);cloth=['dash','dive'].includes(b.attack)?7:b.attack==='stagger'?8:4;}
 if(!['title','intro','victory','won'].includes(game.mode)&&b.attack!=='vanish'){
  opacity*=smooth(t/.2);
  if(b.attack==='spikes')opacity*=1-smooth((t-.27)/.23);
  if(b.attack==='dash'&&t>1.85)opacity*=1-smooth((t-1.85)/.25);
 }
 // Pose recoil is blended into the rig, not an instant replacement of a casting pose.
 const recoil=b.hurt>0?Math.sin(Math.min(1,b.hurt/.12)*Math.PI):0;
 if(recoil>0&&b.y===552&&['anticipation','recovery'].includes(b.stage)){pose={a:pose.mix>.5?pose.b:pose.a,b:33,mix:recoil*.65};}
 stretchX*=1-.035*recoil;stretchY*=1+.025*recoil;
 if(b.attack==='stagger'&&t>1.25&&t<2.2)stretchX*=1+.15*Math.sin(t*24);
 return{...pose,opacity,scale,cloth,stretchX,stretchY,recoil};
}
class PoseTransition{
 constructor(duration=.065){this.duration=duration;this.clear();}
 clear(){this.a=this.b=null;this.elapsed=0;}
 sample(frame,dt){
  if(this.b===null){this.a=this.b=frame;this.elapsed=this.duration;}
  if(frame!==this.b){this.a=this.elapsed<this.duration*.5?this.a:this.b;this.b=frame;this.elapsed=0;}
  this.elapsed=Math.min(this.duration,this.elapsed+dt);
  return{a:this.a,b:this.b,mix:smooth(this.elapsed/this.duration)};
 }
}

return {smooth,sampleTrack,GRIMM_TRACKS,grimmPose,PoseTransition};})();
modules["sprite-rig"]=(function(){
/** Cached illustrated Knight poses, with the existing short drawing blends.
 * Stable poses draw directly; only transitions need an offscreen composite.
 * Avoid rebuilding and uploading forty warped strips for a subpixel cloak sway.
 */
class SpriteRig{
 constructor(assets,makeCanvas=()=>document.createElement('canvas')){
  this.assets=assets;this.makeCanvas=makeCanvas;this.frames=new Map();this.buffers=new Map();
 }
 frame(sheet,index){
  const key=`${sheet}:${index}`;if(this.frames.has(key))return this.frames.get(key);
  const f=this.assets.atlas[sheet][index],image=this.makeCanvas();image.width=f.w;image.height=f.h;
  const c=image.getContext('2d');
  if(sheet==='grimm'&&[15,16].includes(index)){c.translate(f.anchorX*2,0);c.scale(-1,1);}
  c.drawImage(this.assets[sheet],f.x,f.y,f.w,f.h,0,0,f.w,f.h);
  const value={image,f};this.frames.set(key,value);return value;
 }
 buffer(sheet){
  if(!this.buffers.has(sheet)){
   const f=this.assets.atlas[sheet][0],image=this.makeCanvas();image.width=f.w+64;image.height=f.h+64;
   this.buffers.set(sheet,{image,c:image.getContext('2d'),anchorX:f.anchorX+32,anchorY:f.anchorY+32});
  }return this.buffers.get(sheet);
 }
 paint(ctx,sheet,pose,{x,y,scale=1,flip=false,alpha=1,stretchX=1,stretchY=1,rotation=0}){
  if(alpha<=0)return;
  const mix=pose.a===pose.b?0:pose.mix;
  let image,anchorX,anchorY;
  if(mix<=0||mix>=1){
   const frame=this.frame(sheet,mix>=1?pose.b:pose.a);image=frame.image;({anchorX,anchorY}=frame.f);
  }else{
   const buffer=this.buffer(sheet);({image,anchorX,anchorY}=buffer);const c=buffer.c;
   c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,image.width,image.height);c.translate(anchorX,anchorY);c.globalCompositeOperation='lighter';
   for(const [index,weight]of [[pose.a,1-mix],[pose.b,mix]]){const {image,f}=this.frame(sheet,index);c.globalAlpha=weight;c.drawImage(image,-f.anchorX,-f.anchorY);}
   c.globalCompositeOperation='source-over';c.globalAlpha=1;
  }
  ctx.save();ctx.globalAlpha*=alpha;ctx.translate(x,y);ctx.rotate(rotation);ctx.scale((flip?-1:1)*scale*stretchX,scale*stretchY);ctx.drawImage(image,-anchorX,-anchorY);ctx.restore();
 }
}

return {SpriteRig};})();
modules["grimm-sheets"]=(function(){
/** Authored cel animations. Every index selects a different ink drawing.
 * No strip deformation, mask morphing, stretching, or pose crossfades.
 * The combat clock owns playback, so pause and hit-stop freeze the drawing too.
 */
const GRIMM_SHEETS=['bow','movement','flame','stagger','bats','spikes','columns','riposte','inferno'];
const range=(t,start,end,first,last)=>first+Math.min(last-first,Math.max(0,Math.floor((t-start)/(end-start)*(last-first+1))));
const cel=(action,frame,extra={})=>({sheet:`grimm-${action}`,frame,scale:.72,flip:true,...extra});
function grimmSheet(game){
 const b=game.boss,t=b.age;
 if(game.mode==='intro'||(game.mode==='paused'&&game.resumeMode==='intro'))return cel('flame',range(game.modeTime,0,.8,12,23));
 if(['title','victory','won'].includes(game.mode))return null;
 if(b.attack==='vanish')return cel('flame',range(t,0,.48,0,11));
 if(t<.24&&['bats','dash','dive','spikes','puffer','stagger'].includes(b.attack))return cel('flame',range(t,0,.24,12,23));
 switch(b.attack){
  case 'pillars':return cel('bats',6+Math.floor(t*12)%12);
  case 'firestorm':return cel('bats',t<2?5:6+Math.floor((t-2)*12)%12,{flip:false});
  case 'inferno':return cel('inferno',t<.6?range(t,0,.6,0,3):t<1.4?range(t,.6,1.4,4,7):t<3?8+Math.floor((t-1.4)*12)%4:range(t,3,4,12,15),{scale:.72,flip:false});
  case 'riposte':return cel('riposte',t<.3?range(t,0,.3,0,3):4+Math.floor((t-.3)*8)%4,{scale:.59});
  case 'riposte-counter':return cel('riposte',range(t,0,.5,8,15),{scale:.59});
  case 'columns':return cel('columns',t<.6?range(t,0,.6,0,3):t<1.5?range(t,.6,1.5,4,7):t<6.85?8+Math.floor((t-1.5)*12)%4:range(t,6.85,7,12,15),{flip:false,scale:.59});
  case 'bats':
   if(t>=.9&&b.stage==='casting')return cel('bats',6+Math.floor((t-.9)*12)%12);
   return cel('bats',t<.9?range(t,.24,.9,0,5):t<2.04?range(t,.9,2.04,6,17):range(t,2.04,2.7,18,23));
  case 'dash':
   if(t>=1.85)return cel('flame',range(t,1.85,2.25,0,11));
   return cel('movement',t<1.2?range(t,.24,1.2,0,5):range(t,1.2,1.85,6,11));
  case 'dive':
   return cel('movement',t<.85?range(t,.24,.85,12,13):t<1.3?range(t,.85,1.3,14,17):t<1.88?range(t,1.3,1.88,18,20):range(t,1.88,2.6,21,23));
  case 'spikes':
   return cel('spikes',t<.82?range(t,.24,.82,0,5):t<1.32?range(t,.82,1.32,6,11):t<2.02?range(t,1.32,2.02,12,17):range(t,2.02,2.75,18,23),{flip:false});
  case 'stagger':{
   // One full wingbeat uses twelve individual drawings; it loops at 24 fps.
   const frame=t<.75?range(t,.24,.75,0,5):t<2.55?6+Math.floor((t-.75)*24)%12:range(t,2.55,3.15,18,23);
   return cel('stagger',frame,{flip:false});
  }
  default:return null;
 }
}

return {GRIMM_SHEETS,grimmSheet};})();
modules["renderer"]=(function(){
const {WORLD,clamp,lerp,COLUMN_DURATION,COLUMN_ACTIVE_END,INFERNO_RADIUS,MINI_BLAST_RADIUS} = modules["simulation"];
const {grimmPose,PoseTransition} = modules["animation"];
const {SpriteRig} = modules["sprite-rig"];
const {GRIMM_SHEETS,grimmSheet} = modules["grimm-sheets"];
const fxFrames={bat:0,fire:3,spike:5,teleport:6,flame:7,slash:8,impact:9,soul:10,heal:11,mask:12,emptyMask:13,ember:14,candle:15,dust:10};
async function loadAssets(embedded=null){
 const base=assetBase;
 const atlas=embedded?.atlas??await fetch(new URL('atlas.json',base)).then(r=>{if(!r.ok)throw Error('Sprite manifest failed to load');return r.json();});
 const files=[...['descending-dark','grimm-fireballs','grimm-ground-spike','arena','knight','grimm','effects','wings','shade-soul','abyss-shriek','fire-columns','shade-dash','inferno-fireball'].map(key=>[key,`${key}.${key==='arena'?'webp':'png'}`]),...GRIMM_SHEETS.map(key=>[`grimm-${key}`,`grimm-${key}.png`])];
 const payload=window.infernoAssetData;
 if(payload){
  const entries=await Promise.all(files.map(async([key])=>{
   const encoded=payload[key];if(!encoded)throw Error(`Sprite payload missing: ${key}`);
   const binary=atob(encoded),bytes=new Uint8Array(binary.length);
   for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
   return[key,await createImageBitmap(new Blob([bytes],{type:'image/webp'}))];
  }));
  return{...Object.fromEntries(entries),atlas};
 }
 const entries=await Promise.all(files.map(async([key,file])=>{const img=new Image();img.src=new URL(file,base).href;await img.decode();return[key,img];}));return{...Object.fromEntries(entries),atlas};
}
class Renderer{
 constructor(canvas,assets){this.canvas=canvas;this.ctx=canvas.getContext('2d',{alpha:false});this.assets=assets;this.rig=new SpriteRig(assets);this.knightTransition=new PoseTransition(.055);this.lastMode=null;this.clock=0;this.shake=0;this.flash=0;this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;this.embers=Array.from({length:30},(_,i)=>({x:(i*149.43)%1280,y:(i*81.7)%720,s:3+i%5,speed:8+i%7,phase:i*1.47}));this.resize();}
 resize(){const rect=this.canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2,1920/Math.max(1,rect.width),1080/Math.max(1,rect.height)),w=Math.max(1,Math.round(rect.width*dpr)),h=Math.max(1,Math.round(rect.height*dpr));if(this.canvas.width!==w||this.canvas.height!==h){this.canvas.width=w;this.canvas.height=h;this.hudCache=null;this.backgroundCache=null;this.spriteCache=new Map();this.spritePixels=0;this.infernoCache=null;}this.ctx.setTransform(w/1280,0,0,h/720,0,0);this.ctx.imageSmoothingEnabled=true;this.ctx.imageSmoothingQuality='high';if(!this.infernoCache)this.prepareInferno();}
 prepareInferno(){
  // Prepare once behind the loading screen (and on resolution changes).
  // Dedicated retention prevents the general sprite LRU from evicting the blast.
  this.infernoCache=new Map();
  for(let frame=0;frame<16;frame++)this.cachedSprite('grimm-inferno',frame,.72);
  const a=this.assets.atlas['inferno-fireball'][0];this.cachedSprite('inferno-fireball',0,INFERNO_RADIUS*2/a.w);this.cachedSprite('inferno-fireball',0,MINI_BLAST_RADIUS*2/a.w);
  // Touch each prepared surface before combat so first-use uploads happen here.
  for(const image of this.infernoCache.values())this.ctx.drawImage(image,0,0);
  const radius=INFERNO_RADIUS,reach=Math.sqrt(radius*radius-150*150),image=document.createElement('canvas'),sx=this.canvas.width/1280,sy=this.canvas.height/720;
  image.width=Math.ceil(radius*2*sx);image.height=Math.ceil((radius+158)*sy);
  const c=image.getContext('2d');c.setTransform(sx,0,0,sy,radius*sx,radius*sy);
  const glow=c.createRadialGradient(0,0,20,0,0,radius);glow.addColorStop(0,'rgba(245,20,35,.37)');glow.addColorStop(.8,'rgba(220,8,28,.28)');glow.addColorStop(1,'rgba(240,20,35,.03)');c.fillStyle=glow;c.beginPath();c.arc(0,0,radius,0,Math.PI*2);c.fill();c.strokeStyle='rgba(255,55,65,.85)';c.lineWidth=3;c.stroke();
  c.translate(0,150);c.scale(1,.1);const floor=c.createRadialGradient(0,0,0,0,0,reach);floor.addColorStop(0,'rgba(255,80,90,.8)');floor.addColorStop(.85,'rgba(255,20,40,.65)');floor.addColorStop(1,'rgba(180,0,20,0)');c.fillStyle=floor;c.fillRect(-reach,-reach,reach*2,reach*2);this.infernoWarning=image;this.ctx.drawImage(image,0,0);
  const tile=document.createElement('canvas'),r=MINI_BLAST_RADIUS;tile.width=Math.ceil(r*2*sx);tile.height=Math.ceil(r*2*sy);const tc=tile.getContext('2d');tc.setTransform(sx,0,0,sy,r*sx,r*sy);const red=tc.createRadialGradient(0,0,0,0,0,r);red.addColorStop(0,'rgba(255,60,70,.55)');red.addColorStop(.8,'rgba(235,12,35,.3)');red.addColorStop(1,'rgba(255,25,45,.1)');tc.fillStyle=red;tc.beginPath();tc.arc(0,0,r-2,0,Math.PI*2);tc.fill();tc.strokeStyle='#ff4c62';tc.lineWidth=3;tc.stroke();this.blastWarning=tile;this.ctx.drawImage(tile,0,0);
 }
 cachedSprite(sheet,frame,scale){
  // Reuse high-quality resampling for repeated sizes. Animated shrinking/growing
  // effects keep their original path, so they don't churn through the cache.
  const fixed=sheet!=='effects'||[.3,8/256,10/256,12/256,14/256,16/256,18/256,20/256,32/256,40/256,54/256,72/256,77/256,86/256,132/256,135/256].includes(scale);
  if(!fixed)return null;
  this.spriteCache??=new Map();this.spritePixels??=0;
  const key=`${sheet}:${frame}:${scale}`,pinned=sheet==='grimm-inferno'||sheet==='inferno-fireball',found=(pinned?this.infernoCache:this.spriteCache).get(key);
  if(found&&pinned)return found;
  if(found){this.spriteCache.delete(key);this.spriteCache.set(key,found);return found;}
  const a=this.assets.atlas[sheet][frame],image=document.createElement('canvas');
  image.width=Math.max(1,Math.ceil(a.w*scale*this.canvas.width/1280));image.height=Math.max(1,Math.ceil(a.h*scale*this.canvas.height/720));
  const ctx=image.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(this.assets[sheet],a.x,a.y,a.w,a.h,0,0,image.width,image.height);
  if(pinned){this.infernoCache.set(key,image);return image;}
  const pixels=image.width*image.height;
  while(this.spritePixels+pixels>8*1024*1024&&this.spriteCache.size){const key=this.spriteCache.keys().next().value,old=this.spriteCache.get(key);this.spritePixels-=old.width*old.height;this.spriteCache.delete(key);}
  if(pixels<=8*1024*1024){this.spriteCache.set(key,image);this.spritePixels+=pixels;}
  return image;
 }
 sprite(sheet,frame,x,y,scale=1,flip=false,alpha=1,rotation=0){const c=this.ctx,a=this.assets.atlas[sheet][frame];if(!a||alpha<=0||scale<=0)return;const cached=this.cachedSprite(sheet,frame,scale);c.save();c.globalAlpha*=alpha;c.translate(x,y);if(rotation)c.rotate(rotation);c.scale(flip?-scale:scale,scale);if(cached)c.drawImage(cached,0,0,cached.width,cached.height,-a.anchorX,-a.anchorY,a.w,a.h);else c.drawImage(this.assets[sheet],a.x,a.y,a.w,a.h,-a.anchorX,-a.anchorY,a.w,a.h);c.restore();}
 effect(kind,x,y,size=80,alpha=1,rotation=0){this.sprite('effects',typeof kind==='number'?kind:fxFrames[kind],x,y,size/256,false,alpha,rotation);}
 grimm(game,x,y,title=false){
  const action=grimmSheet(game),b=game.boss,c=this.ctx;
  c.save();c.filter=b.hurt>0?'brightness(2) saturate(3)':'brightness(1.7) saturate(3)';
  if(action)this.sprite(action.sheet,action.frame,x,y,action.scale,action.flip&&b.facing===1);
  else{
   const pose=grimmPose(game),frame=pose.mix<.5?pose.a:pose.b;
   // Legacy title/puffer/defeat drawings remain intact too: no cloth rig.
   this.sprite('grimm',frame,x,y,title?1.28:pose.scale,b.facing===1,pose.opacity);
  }
  c.restore();
 }
 shriek(q){
  const c=this.ctx,active=q.age<=q.active;
  const frame=active?Math.min(11,Math.floor(q.age/q.active*12)):12+Math.min(3,Math.floor((q.age-q.active)/1.05*4));
  const fade=active?.9:.65*Math.pow(clamp(q.life/1.05,0,1),1.25);
  c.save();c.beginPath();c.moveTo(q.x,q.y);c.arc(q.x,q.y,q.radius,-Math.PI*.75,-Math.PI*.25);c.closePath();c.clip();
  this.sprite('abyss-shriek',frame,q.x,q.y,1.8,false,fade);
  if(active)for(let i=0;i<9;i++){
   const u=clamp((q.age-i*.009)/.34,0,1),a=(i/8-.5)*Math.PI/2,dx=Math.sin(a)*q.radius,dy=Math.cos(a)*q.radius;
   // x is quadratic in upward distance: individual spirits follow parabolas.
   const x=q.x+dx*(.35*u+.65*u*u),y=q.y-dy*u,rotation=Math.atan2(-dy,dx*(.35+1.3*u));
   this.sprite('shade-soul',4+Math.floor(q.age*20+i)%4,x,y,.19,false,Math.sin(u*Math.PI)*.85,rotation);
  }
  c.restore();
 }
 playerFrame(p,game){
  if(['dying','dead'].includes(game.mode))return 30+Math.min(5,Math.floor(game.modeTime*3));
  if(p.state==='hurt')return p.hurt>.18?30:p.hurt>.09?31:32;
  if(p.state==='dash')return 48+Math.min(3,Math.floor(p.animTime*23));
  if(p.state==='focus')return p.focus<.18?44:p.focus<.45?45:46;
  if(p.state==='attack'){if(p.attackDir==='up')return 36+Math.min(3,Math.floor(p.attackAge/.075));if(p.attackDir==='down')return 40+Math.min(3,Math.floor(p.attackAge/.075));return p.attackAge<.055?18:p.attackAge<.17?19:p.attackAge<.22?20:23;}
  if(p.state==='run')return 6+Math.floor(p.animTime*14)%6;
  if(p.state==='jump')return p.animTime<.04?12:p.animTime<.15?13:14;
  if(p.state==='fall')return 15;if(p.state==='turn')return p.turn>.05?3:4;if(p.state==='land')return p.land>.06?16:17;if(p.healed>0)return 47;
  return [0,1,2,1,0,5][Math.floor(p.animTime*5)%6];
 }
 draw(game,dt,interpolation=1){
  if(game.mode==='won')dt=0;
  this.clock+=dt;this.shake=Math.max(0,this.shake-dt*10);this.flash=Math.max(0,this.flash-dt*3);const c=this.ctx,t=this.clock,p={...game.player},b={...game.boss};
  const phase=game.mode==='title'?this.clock:game.time;
  if(game.previous&&!['paused','title','dead','won'].includes(game.mode)){
   p.x=lerp(game.previous.player.x,p.x,interpolation);p.y=lerp(game.previous.player.y,p.y,interpolation);
   if(game.previous.boss.serial===b.serial){b.x=lerp(game.previous.boss.x,b.x,interpolation);b.y=lerp(game.previous.boss.y,b.y,interpolation);}
  }
  if(this.lastMode!==game.mode&&['title','intro'].includes(game.mode))this.knightTransition.clear();this.lastMode=game.mode;
  c.save();c.clearRect(0,0,1280,720);const ox=this.reduced?0:(p.x-640)*-.0025;
  if(!this.backgroundCache){
   const sx=this.canvas.width/1280,sy=this.canvas.height/720;
   this.backgroundCache=[[1288,725,0,this.assets.arena.height],[1280,168,720,this.assets.arena.height-720]].map(([w,h,y,sh])=>{const image=document.createElement('canvas');image.width=Math.ceil(w*sx);image.height=Math.ceil(h*sy);const c=image.getContext('2d',{alpha:false});c.imageSmoothingQuality='high';c.drawImage(this.assets.arena,0,y,this.assets.arena.width,sh,0,0,image.width,image.height);return image;});
  }
  const zoom=1.1,targetX=clamp(p.x,640/zoom,WORLD.width-640/zoom);this.cameraX??=targetX;this.cameraX=lerp(this.cameraX,targetX,1-Math.exp(-dt*6));c.save();c.translate(640,552);c.scale(zoom,zoom);c.translate(-this.cameraX,-WORLD.ground);
  c.drawImage(this.backgroundCache[0],ox-4,-3,WORLD.width+8,WORLD.height+5);
  if(game.encounterId){
   c.drawImage(this.assets.arena,0,0,1280,620,0,0,WORLD.width,WORLD.ground);
   c.drawImage(this.assets.arena,0,620,1280,100,0,WORLD.ground,WORLD.width,WORLD.height-WORLD.ground);
  }else c.drawImage(this.backgroundCache[1],0,WORLD.ground,WORLD.width,WORLD.height-WORLD.ground);
  if(game.mode==='title'){c.fillStyle='rgba(9,4,13,.15)';c.fillRect(0,0,1280,720);}
  if(b.attack==='puffer'&&game.mode==='playing'){c.fillStyle=`rgba(105,0,27,${.06+Math.sin(t*2)*.025})`;c.fillRect(0,0,1280,720);}
  if(!game.encounterId)for(const e of this.embers){const y=(e.y-t*e.speed)%680;this.effect('ember',e.x+Math.sin(t*.35+e.phase)*14,(y+680)%680,e.s*2,.2+Math.sin(t+e.phase)*.08);}
  c.save();if(!this.reduced)c.translate(Math.sin(t*89)*this.shake*.9,Math.cos(t*73)*this.shake*.5);
  if(b.attack==='inferno'&&b.age<3){c.save();c.globalAlpha=.35+.65*clamp(b.age/3,0,1);c.drawImage(this.infernoWarning,b.x-INFERNO_RADIUS,b.y-150-INFERNO_RADIUS,INFERNO_RADIUS*2,INFERNO_RADIUS+158);c.restore();}
  for(const q of game.blasts)if(q.age<2){c.save();c.beginPath();c.rect(0,0,WORLD.width,WORLD.ground+8);c.clip();c.globalAlpha=.45+.55*clamp(q.age/2,0,1);c.drawImage(this.blastWarning,q.x-q.r,q.y-q.r,q.r*2,q.r*2);c.restore();}
  for(const column of game.columns){
   const age=column.age,x=column.x;
   if(age<1.5){
    c.save();c.translate(x,WORLD.ground);c.scale(.5,.32);c.globalCompositeOperation='screen';const glow=c.createRadialGradient(0,0,0,0,0,80);glow.addColorStop(0,'rgba(255,105,110,1)');glow.addColorStop(.45,'rgba(255,15,35,.95)');glow.addColorStop(1,'rgba(150,0,15,0)');c.globalAlpha=.9+.1*Math.sin(age*14);c.fillStyle=glow;c.fillRect(-80,-80,160,160);c.restore();
   }
   if(age>=.6){
    const progress=clamp((age-.6)/.9,0,1),bottom=lerp(column.top,WORLD.ground,progress),frame=age<1.5?Math.min(3,Math.floor(progress*4)):age<COLUMN_ACTIVE_END?4+Math.floor((age-1.5)*20)%8:12+Math.min(3,Math.floor((age-COLUMN_ACTIVE_END)/.15*4));
    // Stretch only the descending VFX length; preserve its pointed flame tip.
    c.save();if(age<1.5){const a=this.assets.atlas['fire-columns'][frame],tip=[190,300,307,307][frame];c.translate(x,column.top);c.scale(.5,Math.max(.001,(bottom-column.top)/tip));this.sprite('fire-columns',frame,0,a.anchorY,1,false,.75);}else{const a=this.assets.atlas['fire-columns'][frame];c.translate(x,WORLD.ground);c.scale(.5,(WORLD.ground-column.top)/a.anchorY);this.sprite('fire-columns',frame,0,0,1);}c.restore();
   }
  }
  for(const s of game.spikes){const scale=s.age<s.warn?.12:Math.min(clamp((s.age-s.warn)/.12,0,1),clamp((s.warn+s.active+.2-s.age)/.2,0,1));c.save();c.beginPath();c.rect(0,0,WORLD.width,WORLD.ground);c.clip();c.translate(s.x,WORLD.ground+30);c.rotate(s.rotation);c.scale(1.25,scale*(WORLD.ground+30)/448);this.sprite('grimm-ground-spike',0,0,0,1);c.restore();}

  if(game.mode==='title'&&game.encounterId!=='pendulum-stag'){
   this.grimm({...game,time:this.clock},925,559,true);
   this.effect('ember',908,399,13,.7);
  }
  else{
   if(b.visible&&!['dead','won'].includes(game.mode)&&game.encounterId!=='pendulum-stag'){
    this.grimm(game,b.x,b.y);
   }
   if(game.encounterId)c.filter='hue-rotate(275deg) saturate(.85) brightness(.8)';
   for(const trail of game.trails)this.sprite(trail.shade?'shade-dash':'knight',trail.shade?3:25,trail.x,trail.y,trail.shade?.4:.45,trail.facing<0,trail.life/.2*.25);
   if(p.wings>0)this.sprite('wings',Math.min(11,Math.floor((.45-p.wings)/.45*12)),p.x,p.y-32,.45);
   const alpha=p.invuln>0&&game.mode==='playing'?(Math.floor(t*16)%2?.4:1):1;if(p.dark)this.sprite('descending-dark',Math.min(7,Math.floor(p.dark*18)),p.x,p.y,.3);else if(p.dash>0&&p.shadeDash)this.sprite('shade-dash',Math.min(7,Math.floor((.18-p.dash)/.18*8)),p.x,p.y,.4,p.facing<0);else this.rig.paint(c,'knight',this.knightTransition.sample(this.playerFrame(p,game),game.mode==='paused'?0:dt),{x:p.x,y:p.y,scale:.45,flip:p.facing<0,alpha,phase,cloth:this.reduced?0:2});
   if(p.cast>0&&p.castKind==='shade')this.sprite('shade-soul',Math.min(3,Math.floor((.25-p.cast)*16)),p.x+p.facing*30,p.y-35,.35,p.facing<0,.8);
   if(p.focus>0){this.effect('heal',p.x,p.y-43,135,.35+clamp(p.focus,0,.7)*.65);for(let i=0;i<3;i++)this.effect('soul',p.x+Math.sin(t*5+i*2)*26,p.y-25-((t*50+i*24)%70),18,.6);}
   if(p.attack>0&&p.attackAge>.04&&p.attackAge<.22){const progress=(p.attackAge-.04)/.18,opacity=Math.sin(progress*Math.PI)*.8,x=p.x+(p.attackDir==='side'?p.facing*62:0),y=p.y+(p.attackDir==='up'?-108:p.attackDir==='down'?38:-38),rot=p.attackDir==='up'?-Math.PI/2:p.attackDir==='down'?Math.PI/2:p.facing<0?Math.PI:0;this.effect('slash',x,y,125,opacity,rot);}
  }
  for(const q of game.blasts)if(q.age>=2&&q.age<2.65){const age=q.age-2,a=this.assets.atlas['inferno-fireball'][0];c.save();c.beginPath();c.rect(0,0,WORLD.width,WORLD.ground+8);c.clip();this.sprite('inferno-fireball',0,q.x,q.y,q.r*2/a.w,false,clamp((.65-age)/.4,0,1),age*Math.PI*8);c.restore();}
  if(b.attack==='inferno'&&b.age>=3&&b.age<3.65){
   const age=b.age-3,a=this.assets.atlas['inferno-fireball'][0],grow=.9+.1*clamp(age/.06,0,1),fade=clamp((.65-age)/.4,0,1);
   c.save();c.beginPath();c.rect(0,0,WORLD.width,WORLD.ground+8);c.clip();c.translate(b.x,b.y-150);c.scale(grow,grow);this.sprite('inferno-fireball',0,0,0,INFERNO_RADIUS*2/a.w,false,fade,age*Math.PI*8);c.restore();
  }
  for(const f of game.nightmareFlames)this.effect('flame',f.x,f.y,72,Math.min(1,f.life*5));
  for(const f of game.nightmarePillars){
   if(f.age<f.warn){c.save();c.fillStyle=`rgba(255,35,55,${.35+.4*f.age/f.warn})`;c.beginPath();c.ellipse(f.x,WORLD.ground,40,9,0,0,Math.PI*2);c.fill();c.restore();}
   else{c.save();c.translate(f.x,WORLD.ground);c.scale(.35,1.8);this.sprite('fire-columns',8+Math.floor(f.age*12)%4,0,0,1,false,Math.min(1,f.life*3));c.restore();}
  }
  for(const q of game.spells){if(q.kind==='dark'){this.sprite('descending-dark',8+Math.min(7,Math.floor(q.age/(q.duration||.5)*8)),q.x,q.y,q.radius*2/256,false,clamp(q.life/.2,0,1));continue;}if(q.kind==='shriek'){this.shriek(q);continue;}const frame=q.age<.12?Math.min(3,Math.floor(q.age/.03)):q.life<.15?8+Math.min(3,Math.floor((.15-q.life)/.0375)):4+Math.floor(q.age*18)%4;this.sprite('shade-soul',frame,lerp(q.previousX??q.x,q.x,interpolation),q.y,.48,q.vx<0);}
  for(const q of game.projectiles)this.sprite('grimm-fireballs',Math.floor(q.age/(q.duration||.5)*8)%this.assets.atlas['grimm-fireballs'].length,q.x,q.y,(q.size??72)/172*1.68,false,1,Math.atan2(q.vy,q.vx)-Math.PI);

  if(game.encounterId)c.filter='none';
  for(const e of game.effects){const fade=clamp(e.life/e.maxLife,0,1);this.effect(e.kind,e.x,e.y,(e.kind==='dust'?90:130)*e.scale,fade,e.kind==='dust'?Math.PI/2:0);}
  if(game.columns.length){c.save();c.globalAlpha=clamp(b.age/.3,0,1)*clamp((COLUMN_DURATION-b.age)/.15,0,1);const haze=c.createLinearGradient(0,0,0,210);haze.addColorStop(0,'#66091d');haze.addColorStop(.25,'rgba(112,9,29,.97)');haze.addColorStop(.65,'rgba(115,9,30,.55)');haze.addColorStop(1,'rgba(100,5,25,0)');c.fillStyle=haze;c.fillRect(0,0,1280,210);c.restore();}
  if(b.attack==='plunge'&&b.plungeWarning>0){const progress=1-b.plungeWarning/.5;for(let i=0;i<7;i++){const angle=i*Math.PI*2/7;this.effect('teleport',b.x+Math.cos(angle)*(35+progress*55),b.startY-65+Math.sin(angle)*45,220+progress*70,.65);}}
  if(game.superAnthony&&game.mode!=='title')this.debugAreas(game);
  if(game.encounterId!=='pendulum-stag'&&(game.mode==='intro'||(game.mode==='paused'&&game.resumeMode==='intro'))){const a=game.modeTime;for(let i=0;i<7;i++)this.effect('teleport',b.x+Math.sin(i*2.4)*90,b.y-60+Math.cos(i*2.4)*50,260,Math.max(0,1-a/.8)*.8);c.save();c.globalCompositeOperation='screen';this.effect('impact',b.x,b.y-80,260,Math.max(0,1-a/.45));c.restore();}
  c.restore();c.restore();if(!game.encounterId){this.effect('candle',44+ox*2,602,132,.8);this.effect('candle',1236+ox*2,602,132,.8);}
  if(this.flash>0){c.fillStyle=`rgba(245,222,218,${this.flash*.1})`;c.fillRect(0,0,1280,720);}
  if(game.mode!=='title')this.hud(game);
  if(game.mode==='dying'){c.fillStyle=`rgba(9,5,15,${clamp((game.modeTime-.8)/3,0,.45)})`;c.fillRect(0,0,1280,720);}c.restore();
 }
 debugAreas(game){
  const c=this.ctx,p=game.player,b=game.boss;c.save();c.lineWidth=1.5;
  const box=(r,color)=>{c.strokeStyle=color;c.strokeRect(r.x,r.y,r.w,r.h);},circle=(x,y,r,color)=>{c.strokeStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.stroke();};
  box({x:p.x-14,y:p.y-57,w:28,h:57},p.invuln>0?'#a0ffff':'#00ff80');
  if(b.visible){box(game.bossBox(),b.vulnerable?'#00ffff':'#888888');if(b.contact){let shapes=b.attack==='puffer'?[[0,-82,76,70],[0,-170,13,18]].map(a=>a.map(v=>v*game.pufferScale())):b.stage==='lunge'?[[0,-40,18,25],[-b.facing*24,-25,35,18]]:b.stage==='diving'?[[0,-35,16,28],[-b.facing*20,-72,16,30]]:[[0,-132,12,21],[0,-67,18,47]];for(const [dx,dy,rx,ry]of shapes){c.strokeStyle='#ff4040';c.beginPath();c.ellipse(b.x+dx,b.y+dy,rx,ry,0,0,Math.PI*2);c.stroke();}}}
  if(p.attack>0)box(game.nailBox(),'#ffff00');
  for(const q of game.projectiles)box({x:q.x-q.r,y:q.y-q.r,w:q.r*2,h:q.r*2},'#ff5050');
  for(const q of game.spells){if(q.kind==='dark')circle(q.x,q.y,q.radius,'#ffff00');else if(q.kind==='shriek'){c.strokeStyle='#ffff00';c.beginPath();c.moveTo(q.x,q.y);c.arc(q.x,q.y,q.radius*clamp(q.age/.18,0,1),-Math.PI*.75,-Math.PI*.25);c.closePath();c.stroke();}else box({x:Math.min(q.previousX??q.x,q.x)-28,y:q.y-16,w:Math.abs(q.x-(q.previousX??q.x))+56,h:32},'#ffff00');}
  for(const f of game.nightmareFlames)box({x:f.x-28,y:f.y-22,w:56,h:44},'#ff5050');
  for(const f of game.nightmarePillars)box({x:f.x-40,y:80,w:80,h:WORLD.ground-80},f.age>f.warn?'#ff5050':'#aaaaaa');
  for(const s of game.spikes){c.save();c.translate(s.x,WORLD.ground+30);c.transform(1,0,-Math.sin(s.rotation),1,0,0);box({x:-25.5,y:-s.height,w:51,h:s.height},s.age>s.warn&&s.age<s.warn+s.active?'#ff5050':'#aaaaaa');c.restore();}
  for(const q of game.columns)box({x:q.x-q.width/2,y:q.top,w:q.width,h:WORLD.ground-q.top},'#ff5050');
  for(const q of game.blasts)circle(q.x,q.y,q.r,'#ff5050');c.restore();
 }
 hud(game){
  const p=game.player,b=game.boss,showBoss=['playing','paused','victory','won'].includes(game.mode);
  const key=[p.hp,p.soul,b.hp,b.maxHp,showBoss].join(':');
  if(this.hudCache?.key!==key){
   const main=this.ctx,sx=this.canvas.width/1280,sy=this.canvas.height/720;
   const tiles=[];
   try{for(const [x,y,w,h]of [[20,15,330,110],[430,630,420,60]]){
    const image=document.createElement('canvas');image.width=Math.ceil(w*sx);image.height=Math.ceil(h*sy);
    const c=image.getContext('2d');c.setTransform(sx,0,0,sy,-x*sx,-y*sy);c.imageSmoothingQuality='high';this.ctx=c;this.paintHud(game);tiles.push({image,x,y,w,h});
   }}finally{this.ctx=main;}
   this.hudCache={key,tiles};
  }
  for(const {image,x,y,w,h}of this.hudCache.tiles)this.ctx.drawImage(image,x,y,w,h);
  this.ctx.save();this.ctx.font='10px Arial';this.ctx.fillStyle=p.shadeCooldown<=0?'#eee7f5':'#a99aac';this.ctx.fillText(p.shadeCooldown<=0?'SHADE DASH READY':`SHADE DASH ${p.shadeCooldown.toFixed(1)}s`,114,119);this.ctx.restore();
  if(p.focus>0){this.ctx.save();this.ctx.fillStyle='#cbd2e2';this.ctx.fillRect(114,92,192*clamp(p.focus/1.05,0,1),2);this.ctx.restore();}
 }
 paintHud(game){
  const c=this.ctx,p=game.player,b=game.boss;c.save();c.shadowColor='#08050d';c.shadowBlur=12;this.effect('soul',68,64,77,.26+.74*p.soul/99);c.fillStyle='#e6dee6';c.font='13px Georgia';c.textAlign='center';c.fillText(String(p.soul),68,72);c.font='8px Arial';c.letterSpacing='2px';c.fillStyle='#aa93a4';c.fillText('SOUL',68,108);c.shadowBlur=0;c.strokeStyle='#745765';c.lineWidth=1;c.beginPath();c.arc(68,65,32,.6,Math.PI*2+.6);c.stroke();c.strokeStyle='#e0d9e7';c.lineWidth=2;c.beginPath();c.arc(68,65,32,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(.001,p.soul/99));c.stroke();
  for(let i=0;i<5;i++)this.effect(i<p.hp?'mask':'emptyMask',130+i*40,61,40,i<p.hp?1:.4);
  if(['playing','paused','victory','won'].includes(game.mode)){c.textAlign='center';c.font='10px Georgia';c.letterSpacing='4px';c.fillStyle='#c4a4ac';c.fillText(game.encounterId==='pendulum-stag'?'THE PENDULUM STAG':'INFERNO KING GRIMM',640,655);c.letterSpacing='0px';c.fillStyle='#38232d';c.fillRect(461,669,358,3);c.fillStyle='#ba5366';c.fillRect(461,669,358*b.hp/b.maxHp,3);c.fillStyle='#a8808c';c.font='12px Georgia';c.fillText('\u25c7',448,675);c.fillText('\u25c7',832,675);}c.restore();
 }
 introduction(t){const c=this.ctx,alpha=Math.min(clamp(t/.5,0,1),clamp((3.7-t)/.6,0,1));c.save();c.globalAlpha=alpha;c.textAlign='center';c.fillStyle='#eee1de';c.shadowColor='#000';c.shadowBlur=15;c.font='12px Georgia';c.letterSpacing='5px';c.fillText('TROUPE MASTER',640,625);c.font='44px Georgia';c.letterSpacing='9px';c.fillText('GRIMM',640,678);c.restore();}
}

return {loadAssets,Renderer};})();
(async function(){
const {Encounter,WORLD,clamp,lerp} = modules["simulation"];
const {loadAssets,Renderer} = modules["renderer"];

const STAG_BOSS_SVG=`<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="240" viewBox="0 0 1440 240">
<defs>
 <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff0a2"/><stop offset=".35" stop-color="#b97a2d"/><stop offset=".7" stop-color="#5f3219"/><stop offset="1" stop-color="#e0a64f"/></linearGradient>
 <linearGradient id="patina"><stop stop-color="#7be0c3"/><stop offset="1" stop-color="#165c59"/></linearGradient>
 <filter id="glow"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <symbol id="body" viewBox="0 0 240 240">
  <ellipse cx="117" cy="126" rx="58" ry="34" fill="url(#brass)" stroke="#321d17" stroke-width="7"/>
  <path d="M67 126Q50 108 52 85L77 91Q86 103 88 115M166 116Q177 87 168 62L195 50Q205 82 184 126" fill="none" stroke="url(#patina)" stroke-width="15" stroke-linecap="round"/>
  <circle cx="177" cy="64" r="27" fill="url(#brass)" stroke="#321d17" stroke-width="7"/>
  <path d="M166 45Q139 24 142 5M170 42Q151 17 162 2M185 43Q204 17 199 2M190 48Q221 29 225 10" fill="none" stroke="#e9c46f" stroke-width="7" stroke-linecap="round"/>
  <path d="M175 61l18-7-7 18z" fill="#eaffff" filter="url(#glow)"/>
  <circle cx="112" cy="130" r="12" fill="#173d3d" stroke="#8cead0" stroke-width="4"/>
  <path d="M112 142V187" stroke="#594126" stroke-width="6"/><circle cx="112" cy="198" r="15" fill="#f8d56a" stroke="#513018" stroke-width="6"/>
 </symbol>
</defs>
<rect width="1440" height="240" fill="none"/>
<g transform="translate(0)"><use href="#body" width="240" height="240"/><path d="M79 149L65 214M102 154L95 220M139 154L147 220M160 147L180 213" stroke="#9b6a31" stroke-width="11" stroke-linecap="round"/></g>
<g transform="translate(240)"><use href="#body" width="240" height="240"/><path d="M79 149L49 201M102 154L110 218M139 154L127 218M160 147L194 198" stroke="#a87836" stroke-width="11" stroke-linecap="round"/><path d="M112 142L95 184" stroke="#f5d46a" stroke-width="6"/></g>
<g transform="translate(480)"><use href="#body" width="240" height="240"/><path d="M79 149L42 184M102 154L80 207M139 154L160 207M160 147L204 179" stroke="#b47e39" stroke-width="11" stroke-linecap="round"/><path d="M112 142L74 166" stroke="#f9df80" stroke-width="6"/></g>
<g transform="translate(720)"><use href="#body" width="240" height="240"/><path d="M79 149L67 218M102 154L111 211M139 154L132 210M160 147L177 218" stroke="#9b6a31" stroke-width="11" stroke-linecap="round"/><path d="M112 142L136 183" stroke="#fff0a2" stroke-width="6"/></g>
<g transform="translate(960)"><use href="#body" width="240" height="240"/><path d="M79 149L100 203M102 154L71 190M139 154L173 193M160 147L146 211" stroke="#a87836" stroke-width="11" stroke-linecap="round"/><path d="M112 142L153 159" stroke="#fff0a2" stroke-width="6"/></g>
<g transform="translate(1200)"><use href="#body" width="240" height="240"/><path d="M79 149L55 214M102 154L116 215M139 154L126 215M160 147L189 211" stroke="#b47e39" stroke-width="11" stroke-linecap="round"/><circle cx="112" cy="198" r="22" fill="none" stroke="#eaffff" stroke-width="4" filter="url(#glow)"/></g>
</svg>`;
const STAG_ATTACK_SVG=`<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="180" viewBox="0 0 1920 180">
<defs><filter id="g"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><radialGradient id="gear"><stop stop-color="#fff8c5"/><stop offset=".45" stop-color="#d19a3a"/><stop offset="1" stop-color="#4b2a19"/></radialGradient></defs>
<rect width="1920" height="180" fill="none"/>
<g stroke-linecap="round">
 <g transform="translate(80 90) rotate(0)"><circle r="35" fill="url(#gear)" stroke="#fff1a2" stroke-width="3"/><circle r="24" fill="#163d46" stroke="#f4c761" stroke-width="4"/><path d="M0-30L8-8 30 0 8 8 0 30-8 8-30 0-8-8Z" fill="#ffdc80"/><circle r="5" fill="white" filter="url(#g)"/></g>
 <g transform="translate(240 90) rotate(22.5)"><circle r="35" fill="url(#gear)" stroke="#fff1a2" stroke-width="3"/><circle r="24" fill="#163d46" stroke="#f4c761" stroke-width="4"/><path d="M0-30L8-8 30 0 8 8 0 30-8 8-30 0-8-8Z" fill="#ffdc80"/><circle r="6" fill="white" filter="url(#g)"/></g>
 <g transform="translate(400 90) rotate(45)"><circle r="35" fill="url(#gear)" stroke="#fff1a2" stroke-width="3"/><circle r="24" fill="#163d46" stroke="#f4c761" stroke-width="4"/><path d="M0-30L8-8 30 0 8 8 0 30-8 8-30 0-8-8Z" fill="#ffdc80"/><circle r="7" fill="white" filter="url(#g)"/></g>
 <g transform="translate(560 90) rotate(67.5)"><circle r="35" fill="url(#gear)" stroke="#fff1a2" stroke-width="3"/><circle r="24" fill="#163d46" stroke="#f4c761" stroke-width="4"/><path d="M0-30L8-8 30 0 8 8 0 30-8 8-30 0-8-8Z" fill="#ffdc80"/><circle r="8" fill="white" filter="url(#g)"/></g>
</g>
<g fill="url(#gear)" stroke="#fff0a2" stroke-width="5">
 <path transform="translate(720 90)" d="M0-54L11-38 30-45 33-25 53-20 43-2 57 12 40 23 43 44 22 43 10 60-5 45-25 53-29 32-50 28-40 8-56-5-38-18-42-38-20-39z"/>
 <path transform="translate(880 90) rotate(22)" d="M0-54L11-38 30-45 33-25 53-20 43-2 57 12 40 23 43 44 22 43 10 60-5 45-25 53-29 32-50 28-40 8-56-5-38-18-42-38-20-39z"/>
 <path transform="translate(1040 90) rotate(45)" d="M0-54L11-38 30-45 33-25 53-20 43-2 57 12 40 23 43 44 22 43 10 60-5 45-25 53-29 32-50 28-40 8-56-5-38-18-42-38-20-39z"/>
 <path transform="translate(1200 90) rotate(67)" d="M0-54L11-38 30-45 33-25 53-20 43-2 57 12 40 23 43 44 22 43 10 60-5 45-25 53-29 32-50 28-40 8-56-5-38-18-42-38-20-39z"/>
</g>
<g transform="translate(1280)" fill="none" stroke="#8cead0" filter="url(#g)">
 <g><rect x="19" y="18" width="122" height="144" rx="8" stroke-width="3"/><path d="M35 146L55 40 82 132 108 35 129 145" stroke-width="7"/></g>
 <g transform="translate(160)"><rect x="15" y="14" width="130" height="152" rx="8" stroke-width="5"/><path d="M31 146L58 35 83 137 110 32 134 146" stroke-width="9"/></g>
 <g transform="translate(320)"><rect x="10" y="10" width="140" height="160" rx="8" stroke-width="7"/><path d="M27 146L60 28 84 143 114 27 138 146" stroke-width="11"/></g>
 <g transform="translate(480)" opacity=".35"><rect x="7" y="7" width="146" height="166" rx="8" stroke-width="4"/><path d="M25 146L61 25 84 147 116 24 140 146" stroke-width="7"/></g>
</g>
</svg>`;
const STAG_ARENA_SVG=`<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
<defs>
 <radialGradient id="sky"><stop stop-color="#173c43"/><stop offset=".55" stop-color="#091b28"/><stop offset="1" stop-color="#02050c"/></radialGradient>
 <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5b6c61"/><stop offset=".08" stop-color="#263c38"/><stop offset="1" stop-color="#06090b"/></linearGradient>
 <filter id="glow"><feGaussianBlur stdDeviation="5"/></filter>
</defs>
<rect width="1280" height="720" fill="url(#sky)"/>
<circle cx="640" cy="330" r="292" fill="none" stroke="#d3a84a" stroke-opacity=".25" stroke-width="8"/>
<circle cx="640" cy="330" r="225" fill="none" stroke="#71c9b8" stroke-opacity=".22" stroke-width="3"/>
<g stroke="#e7c467" stroke-width="5" stroke-linecap="round" opacity=".65">
 <path d="M640 31v38M790 72l-19 33M899 181l-33 19M940 330h-38M899 479l-33-19M790 588l-19-33M490 588l19-33M381 479l33-19M340 330h38M381 181l33 19M490 72l19 33"/>
</g>
<g fill="#8cead0" opacity=".14" filter="url(#glow)"><path d="M640 80L680 330 640 580 600 330z"/><path d="M390 330L640 290 890 330 640 370z"/></g>
<path d="M0 615Q150 570 300 615T600 615T900 615T1280 615V720H0z" fill="url(#floor)"/>
<path d="M0 620H1280" stroke="#f0cd69" stroke-opacity=".5" stroke-width="5"/>
<g fill="#0a1114" stroke="#5f8c7f" stroke-width="4"><path d="M75 620V280l38-54 38 54v340z"/><path d="M1129 620V280l38-54 38 54v340z"/></g>
<g fill="#e9c65e" opacity=".7"><circle cx="113" cy="300" r="7"/><circle cx="1167" cy="300" r="7"/><circle cx="640" cy="330" r="9"/></g>
</svg>`;
const svgImage=svg=>new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>{
 const sheet=document.createElement('canvas');
 sheet.width=image.naturalWidth;sheet.height=image.naturalHeight;
 sheet.getContext('2d').drawImage(image,0,0);resolve(sheet);
};image.onerror=reject;image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);});
class PendulumEncounter extends Encounter{
 constructor(seed=3471){super(seed);this.encounterId='pendulum-stag';this.reset('title');}
 reset(mode='intro'){
  super.reset(mode);
  if(!this.encounterId)return;
  this.stagHazards=[];this.phase=1;this.phaseShown=false;this.attackIndex=0;
  Object.assign(this.boss,{x:900,y:WORLD.ground,hp:1200,maxHp:1200,attack:'idle',stage:'idle',visible:true,vulnerable:false,contact:false,serial:0,frame:0});
 }
 start(seed=crypto.getRandomValues(new Uint32Array(1))[0]){this.initialSeed=this.seed=seed>>>0;this.reset('intro');this.boss.x=WORLD.width/2;this.boss.y=WORLD.ground;this.emit('start');}
 bossBox(){const b=this.boss;return{x:b.x-98,y:b.y-174,w:196,h:174};}
 nextAttack(){
  const set=this.phase===1?['pendulum','gear-moons','time-lanes','clock-bound']:['pendulum','time-lanes','clock-bound','gear-moons'];
  let next=set[this.attackIndex++%set.length];if(next===this.boss.lastAttack)next=set[(this.attackIndex++)%set.length];
  this.boss.lastAttack=next;this.beginStagAttack(next);
 }
 beginStagAttack(kind){
  const b=this.boss,p=this.player;b.attack=kind;b.age=0;b.flags=new Set();b.serial++;b.stage='anticipation';b.visible=true;b.vulnerable=false;b.contact=false;b.frame=0;
  if(kind==='pendulum'){b.x=clamp(p.x+(p.x<768?1:-1)*(260+this.random()*80),350,1186);b.y=WORLD.ground;b.facing=p.x<b.x?-1:1;}
  if(kind==='gear-moons'){b.x=p.x<WORLD.width/2?1020:410;b.y=WORLD.ground;b.facing=p.x<b.x?-1:1;}
  if(kind==='time-lanes'){b.x=WORLD.width/2;b.y=WORLD.ground;b.facing=p.x<b.x?-1:1;}
  if(kind==='clock-bound'){b.x=p.x<WORLD.width/2?1040:400;b.y=WORLD.ground;b.facing=b.x>p.x?-1:1;b.startX=b.x;b.targetX=b.facing>0?1040:400;}
  if(kind==='phase'){b.x=WORLD.width/2;b.y=WORLD.ground;b.stage='phase-change';}
  this.emit('attack',{attack:kind});
 }
 finishStagAttack(){
  this.stagHazards=[];
  if(!this.phaseShown&&this.boss.hp<=this.boss.maxHp/2){this.phase=2;this.phaseShown=true;this.beginStagAttack('phase');return;}
  const b=this.boss;b.attack='stag-recovery';b.age=0;b.stage='recovery';b.vulnerable=false;b.contact=false;b.serial++;
 }
 onceStag(key,fn){if(!this.boss.flags.has(key)){this.boss.flags.add(key);fn();}}
 updateBoss(dt){
  const b=this.boss,p=this.player;b.age+=dt;const t=b.age;b.visible=true;b.contact=false;b.vulnerable=false;
  if(b.attack==='stag-recovery'){b.stage='recovery';b.frame=5;if(t>.48)this.nextAttack();return;}
  if(b.attack==='phase'){b.stage=t<.7?'phase-tell':t<1.45?'phase-active':'recovery';b.frame=t<.7?5:Math.floor(t*8)%2?2:4;b.vulnerable=t>.7;this.onceStag('rings',()=>{this.stagHazards.push({kind:'phase-ring',age:0,life:1.45,x:b.x,y:b.y-105});});if(t>2)this.finishStagAttack();return;}
  if(b.attack==='pendulum'){
   b.stage=t<.75?'tell':t<2.05?'active':'recovery';b.frame=t<.75?1:t<2.05?2:0;b.vulnerable=t>.35;b.contact=true;
   const direction=b.facing;this.onceStag('weight',()=>this.stagHazards.push({kind:'pendulum',age:0,life:2.05,boss:b,direction}));
   if(t>2.65)this.finishStagAttack();return;
  }
  if(b.attack==='gear-moons'){
   b.stage=t<.55?'tell':t<2.9?'active':'recovery';if(t>=2.9)this.stagHazards=[];b.frame=t<.55?0:3;b.vulnerable=true;b.contact=true;
   for(let i=0;i<(this.phase===1?4:6);i++)if(t>=.55+i*.38)this.onceStag('gear'+i,()=>{const dx=p.x-b.x,dy=p.y-60-(b.y-100),d=Math.max(1,Math.hypot(dx,dy));const speed=310+(i%2)*55+this.random()*40;this.stagHazards.push({kind:'gear',age:0,life:5,x:b.x+b.facing*70,y:b.y-105,vx:dx/d*speed,vy:dy/d*speed-55,r:34,spin:i});});
   if(t>3.35)this.finishStagAttack();return;
  }
  if(b.attack==='time-lanes'){
   b.stage=t<1.03?'tell':t<(this.phase===1?2.75:3.48)?'active':'recovery';b.frame=t<.5?5:4;b.vulnerable=true;b.contact=t>=.5;
   const count=this.phase===1?5:7;
   for(let i=0;i<count;i++)if(t>=.35+i*.36)this.onceStag('lane'+i,()=>{const order=this.phase===1?i:count-1-i;const gap=170+this.random()*30,x=clamp(p.x+(order-Math.floor(count/2))*gap,WORLD.left+34,WORLD.right-34);this.stagHazards.push({kind:'lane',age:0,life:1.3,x,warn:.68,active:.28,index:i});});
   if(t>3.6)this.finishStagAttack();return;
  }
  if(b.attack==='clock-bound'){
   b.stage=t<.65?'tell':t<1.55?'active':'recovery';b.frame=t<.65?1:Math.floor(t*9)%2?2:4;b.vulnerable=t>.25;b.contact=t>=.65&&t<1.55;
   if(t>=.65&&t<1.55){const q=(t-.65)/.9;b.x=lerp(b.startX,b.targetX,q);b.y=WORLD.ground-Math.sin(q*Math.PI)*(this.phase===1?220:285);}
   else if(t>=1.55)b.y=WORLD.ground;
   if(t>2.15)this.finishStagAttack();return;
  }
  this.nextAttack();
 }
 updateHazards(dt){
  const p=this.player;this.updateSpells(dt);
  for(const h of this.stagHazards){h.age+=dt;h.life-=dt;
   if(h.kind==='pendulum'){
    const u=clamp((h.age-.75)/1.30,0,1);
    const angle=-1.28*Math.cos(Math.PI*u)*h.direction;
    h.x=h.boss.x+310*Math.sin(angle);
    h.y=WORLD.ground-40-110*(1-Math.cos(angle));
    const dx=clamp(h.x,p.x-12,p.x+12)-h.x,dy=clamp(h.y,p.y-51,p.y-3)-h.y;
    if(h.age>=.75&&h.life>0&&dx*dx+dy*dy<=35*35)this.hurtPlayer(Math.sign(p.x-h.x)||1);
   }
   if(h.kind==='gear'){h.vy+=260*dt;h.x+=h.vx*dt;h.y+=h.vy*dt;if(h.y>WORLD.ground-h.r){h.y=WORLD.ground-h.r;h.vy=-Math.abs(h.vy)*.72;h.vx*=.94;}if(Math.hypot(p.x-h.x,(p.y-30)-h.y)<h.r+18)this.hurtPlayer(Math.sign(h.vx)||1);if(h.x<WORLD.left-80||h.x>WORLD.right+80)h.life=0;}
   if(h.kind==='lane'&&h.age>h.warn&&h.age<h.warn+h.active&&Math.abs(p.x-h.x)<51&&p.y>WORLD.ground-210)this.hurtPlayer(Math.sign(p.x-h.x)||1);
   if(h.kind==='phase-ring'){h.r=h.age*460;if(h.age>=.7&&Math.abs(Math.hypot(p.x-h.x,(p.y-30)-h.y)-h.r)<24)this.hurtPlayer(Math.sign(p.x-h.x)||1);}
  }
  this.stagHazards=this.stagHazards.filter(h=>h.life>0);
 }
 resolveContact(){
  const b=this.boss,p=this.player;if(!b.visible||!b.contact)return;
  const x=clamp(b.x,p.x-12,p.x+12),y=clamp(b.y-88,p.y-55,p.y-3);
  if(((x-b.x)/82)**2+((y-(b.y-88))/72)**2<1)this.hurtPlayer(Math.sign(p.x-b.x)||1);
 }
}
const Sound=class{event(){} update(){} async toggle(){return false;}};
const $=id=>document.getElementById(id),canvas=$('game'),sound=new Sound();
let game=new Encounter(),renderer,legacyArena,stagArt,previous=performance.now(),accumulator=0;
const held=new Set(),pressed=new Set(),released=new Set(),keys=new Set(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyZ','KeyX','KeyC','KeyA','Escape','Enter']);
const BOSS_ROSTER={
 legacy:'The original fight, preserved unchanged.',
 'pendulum-stag':'A brass clockwork stag bounds across a rotating observatory.',
 'vellum-leviathan':'A folded-paper serpent floods a living archive with ink.',
 'tidal-bellmaker':'A four-armed diver weaponizes bells and pressure rings.',
 'rootbound-cartographer':'A wooden tripod draws hazardous paths across a living map.',
 'prism-regent':'An empty crystal crown refracts the arena into lethal color bands.',
 'ashen-marionettist':'A burning fly-rig pulls an ember puppet through string grids.',
 'stormglass-koi':'A transparent sky-fish carries a thundercloud through a rain garden.',
 'inkless-archivist':'A wheel-bodied automaton records and erases movement.',
 'lunar-foundry':'A walking crescent furnace forges hazards under shifting gravity.',
 'sable-astrolabe':'Black orbital rings turn a desert star map into moving gates.',
 'bloom-engine':'A greenhouse machine ricochets seeds through mechanical flowers.',
 'hollow-meteorologist':'A broken weather instrument conducts opposing storm fronts.'
};
const hide=id=>$(id).classList.add('hidden'),show=id=>$(id).classList.remove('hidden');
function clearKeys(){held.clear();pressed.clear();released.clear();}
function setEncounter(id){const stag=id==='pendulum-stag';if(stag!== (game instanceof PendulumEncounter))game=stag?new PendulumEncounter():new Encounter();game.reset('title');if(renderer&&stagArt){renderer.assets.arena=stag?stagArt.arena:legacyArena;renderer.backgroundCache=null;renderer.cameraX=undefined;canvas.style.filter=stag?'none':'';}}
function selectBoss(){const id=$('boss-select').value,ready=id==='legacy'||id==='pendulum-stag';if(ready)setEncounter(id);const stag=id==='pendulum-stag';document.querySelector('.title-copy h1').innerHTML=stag?'THE PENDULUM<br><em>STAG</em>':'INFERNO<br><em>KING GRIMM</em>';document.querySelector('.title-copy .tagline').textContent=stag?'The clock has found its prey.':'A battle with the flame.';$('boss-summary').textContent=BOSS_ROSTER[id]+(ready?'':' Planned encounter — implementation and verification pending.');$('start').disabled=!ready;$('start').innerHTML=ready?'ENTER THE FIGHT <span>→</span>':'IN DEVELOPMENT';}
function start(){const id=$('boss-select').value;if(!['legacy','pendulum-stag'].includes(id)){selectBoss();return;}setEncounter(id);clearKeys();game.pufferPractice=id==='legacy'&&$('puffer-practice').checked;game.superAnthony=$('super-anthony').checked;hide('title');hide('result');hide('pause');show('pause-button');runTick=0;trace=[];const param=new URLSearchParams(location.search).get('stagSeed');
game.start(id==='pendulum-stag'&&/^\d{1,10}$/.test(param)&&Number(param)<=4294967295?Number(param):undefined);
canvas.focus();$('announcement').textContent=id==='pendulum-stag'?'THE PENDULUM STAG — CLOCKWORK AWAKENS':'';$('tip').textContent=id==='pendulum-stag'?'Read the chest weight, cross beneath the high arc, and move before the clock lane stamps.':'Strike to gather SOUL. Find a quiet moment, then hold A to heal. Tap A for Shade Soul; Up + tap A for Abyss Shriek.';}
function title(){clearKeys();hide('result');hide('pause');hide('pause-button');show('title');game.reset('title');$('start').focus();}
function pause(){if(['playing','intro'].includes(game.mode)){game.pause();clearKeys();show('pause');$('resume').focus();}}
function resume(){game.resume();hide('pause');clearKeys();canvas.focus();}
function result(won){hide('pause-button');show('result');$('result-eyebrow').textContent=won?'THE FIGHT IS COMPLETE':'THE FLAME STILL BURNS';$('result-title').textContent=won?'A splendid battle.':'The battle goes on.';$('result-copy').textContent=won?'The final bow is yours. Until the lantern calls again.':'Even a fallen vessel may take the stage again.';const secs=Math.floor(game.elapsed);$('results').replaceChildren();for(const [value,label]of [[`${Math.floor(secs/60)}:${String(secs%60).padStart(2,'0')}`,'ON STAGE'],[game.stats.hits,'NAIL HITS'],[game.stats.heals,'MASKS HEALED']]){const el=document.createElement('div'),strong=document.createElement('strong');strong.textContent=value;el.append(strong,document.createTextNode(label));$('results').append(el);}$('restart').focus();}
$('new-window').onclick=()=>{const pop=window.open('','_blank','popup,width=1280,height=850');if(!pop){$('tip').textContent='Allow pop-ups, then click OPEN GAME again.';return;}pop.document.open();pop.infernoAssetData=window.infernoAssetData;pop.document.write('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Inferno King Grimm</title></head><body><p>Loading Inferno King Grimm\u2026</p><script src="'+scriptURL+'"><'+'/script></body></html>');pop.document.close();};
$('boss-select').onchange=selectBoss;$('start').onclick=start;$('restart').onclick=start;$('resume').onclick=resume;$('quit').onclick=title;$('result-quit').onclick=title;$('pause-button').onclick=pause;
$('sound').hidden=true;$('sound').onclick=async()=>{try{const on=await sound.toggle();$('sound').setAttribute('aria-pressed',String(on));$('sound').querySelector('span').textContent=on?'ON':'OFF';}catch{$('sound').querySelector('span').textContent='UNAVAILABLE';}};
$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('stage').requestFullscreen();}catch{$('tip').textContent='Fullscreen is unavailable in this browser. The game still works in this window.';}};
window.addEventListener('keydown',e=>{if(e.target===$('boss-select')||!keys.has(e.code))return;if(e.code==='Enter'&&e.target instanceof HTMLButtonElement)return;e.preventDefault();if(e.code==='Escape'&&!e.repeat){if(game.mode==='paused')resume();else pause();return;}if(e.code==='Enter'&&!e.repeat){if(['title','dead','won'].includes(game.mode))start();return;}if(!held.has(e.code))pressed.add(e.code);held.add(e.code);});
window.addEventListener('keyup',e=>{if(keys.has(e.code)){e.preventDefault();held.delete(e.code);released.add(e.code);}});
window.addEventListener('blur',()=>{clearKeys();pause();});document.addEventListener('visibilitychange',()=>{if(document.hidden){clearKeys();pause();}});
window.addEventListener('resize',()=>renderer?.resize());document.addEventListener('fullscreenchange',()=>setTimeout(()=>renderer?.resize(),50));
try{const assets=await loadAssets(embeddedAssets);[stagArt]=await Promise.all([Promise.all([svgImage(STAG_BOSS_SVG),svgImage(STAG_ATTACK_SVG),svgImage(STAG_ARENA_SVG)]).then(([boss,attacks,arena])=>({boss,attacks,arena}))]);legacyArena=assets.arena;renderer=new Renderer(canvas,assets);hide('loading');show('title');selectBoss();}catch(e){$('loading').innerHTML='<p>The lanterns could not be lit.</p><p>Some game assets could not load. Please reload and try again.</p>';console.error(e);throw e;}
let fpsFrames=0,fpsElapsed=0,fps=0;const keyNodes=new Map();for(const [code,label]of [['ArrowLeft','\u2190'],['ArrowRight','\u2192'],['ArrowUp','\u2191'],['ArrowDown','\u2193'],['KeyZ','Z'],['KeyX','X'],['KeyC','C'],['KeyA','A'],['Escape','Esc'],['Enter','Enter']]){const el=document.createElement('kbd');el.textContent=label;$('key-viewer').append(el);keyNodes.set(code,el);}
function drawPendulum(renderer,game){
 if(!(game instanceof PendulumEncounter)||!stagArt)return;const c=renderer.ctx,b={...game.boss},t=game.time;if(game.mode==='intro'||(game.mode==='paused'&&game.resumeMode==='intro'))b.y=WORLD.ground-170*(1-game.modeTime/.8);c.save();c.setTransform(renderer.canvas.width/1280,0,0,renderer.canvas.height/720,0,0);c.translate(640,552);c.scale(1.1,1.1);c.translate(-(renderer.cameraX??640),-WORLD.ground);
 for(const h of game.stagHazards){c.save();if(h.kind==='pendulum'){
   c.strokeStyle='#c49a52';c.lineWidth=4;c.beginPath();c.moveTo(b.x,b.y-100);c.lineTo(h.x,h.y);c.stroke();
   if(h.age<.75){c.globalAlpha=.55;c.setLineDash([7,9]);c.beginPath();c.ellipse(b.x,WORLD.ground-150,310,110,0,Math.PI/2-1.28,Math.PI/2+1.28);c.stroke();}
   c.drawImage(stagArt.attacks,160*(Math.floor(h.age*12)%4),0,160,180,h.x-80,h.y-90,160,180);
  }if(h.kind==='lane'){const frame=8+Math.min(3,Math.floor(h.age/Math.max(.01,h.warn)*3));c.globalAlpha=h.age<h.warn ? .45+.35*Math.sin(h.age*24) : .95;c.drawImage(stagArt.attacks,frame*160,0,160,180,h.x-80,WORLD.ground-205,160,205);}if(h.kind==='phase-ring'){c.strokeStyle='#8cead0';c.globalAlpha=Math.max(0,1-h.age/1.45);c.lineWidth=10;c.beginPath();c.arc(h.x,h.y,h.r||0,0,Math.PI*2);c.stroke();}c.restore();}
 if(!['dead','won'].includes(game.mode)){let frame=b.stage==='tell'?1:b.stage==='active'?2:b.stage==='phase-active'?5:b.stage==='recovery'?0:Math.floor(t*6)%2?3:4;frame=clamp(frame,0,5);c.save();if(b.facing<0){c.translate(b.x*2,0);c.scale(-1,1);}c.drawImage(stagArt.boss,frame*240,0,240,240,b.x-120,b.y-225,240,240);c.restore();}
 // Draw airborne gears in front of the body so the launch is visible.
 for(const h of game.stagHazards){
  if(h.kind!=='gear')continue;
  c.save();
  const frame=4+(Math.floor(h.age*10)+h.spin)%4;
  c.translate(h.x,h.y);c.rotate(h.age*6);
  c.drawImage(stagArt.attacks,frame*160,0,160,180,-46,-46,92,92);
  c.restore();
 }
 c.restore();
}
const replayPage=location.pathname.endsWith('/tests/stag.html');
let runTick=0,trace=[];
Object.defineProperty(window,'encounterReplay',{get:()=>({id:game.encounterId||'legacy',seed:game.initialSeed,hz:120,ticks:runTick,changes:trace.map(row=>row.slice())})});
function frame(now){const realDt=Math.max(.001,(now-previous)/1000);fpsFrames++;fpsElapsed+=realDt;if(fpsElapsed>=.25){fps=Math.round(fpsFrames/fpsElapsed);fpsFrames=0;fpsElapsed=0;}const active=game.superAnthony&&game.mode!=='title';$('debug-stats').classList.toggle('hidden',!active);$('key-viewer').classList.toggle('hidden',!active);if(active){$('debug-stats').textContent=`${game.elapsed.toFixed(2)} s \u00b7 ${fps} FPS`;for(const [key,el]of keyNodes)el.classList.toggle('pressed',held.has(key));}const dt=Math.min((now-previous)/1000,.05);previous=now;accumulator+=dt;while(accumulator>=1/120){if(game.encounterId&&['intro','playing','dying','victory'].includes(game.mode)){
 if(replayPage)window.dispatchEvent(new CustomEvent('encounter-tick',{detail:runTick}));
 const snapshot=[...held].sort().join(','),down=[...pressed].join(','),up=[...released].join(',');
 if(down||up||snapshot!==(trace.at(-1)?.[1]??''))trace.push([runTick,snapshot,down,up]);
 runTick++;
 if(game.elapsed>1.2&&$('announcement').textContent)$('announcement').textContent='';
}
game.update(1/120,{held,pressed,released});pressed.clear();released.clear();accumulator-=1/120;}for(const e of game.events){sound.event(e.type);if(e.type==='hit'){renderer.shake=.8;renderer.flash=.3;}if(e.type==='inferno-blast'){renderer.shake=9;renderer.flash=.8;}if(e.type==='hurt'){renderer.shake=Math.max(renderer.shake,2);renderer.flash=Math.max(renderer.flash,.6);}if(e.type==='dead')result(false);if(e.type==='won')result(true);}game.events=[];canvas.dataset.state=JSON.stringify({encounter:game.encounterId||'legacy',mode:game.mode,seed:game.initialSeed??game.seed,phase:game.phase,tick:runTick,elapsed:Number(game.elapsed.toFixed(3)),damage:game.stats.damage,hp:game.player.hp,bossHp:game.boss.hp,attack:game.boss.attack,stage:game.boss.stage,hazards:game.stagHazards?.length||0});renderer.draw(game,dt,accumulator/(1/120));drawPendulum(renderer,game);sound.update(game.mode!=='paused');requestAnimationFrame(frame);}
requestAnimationFrame(frame);
Object.defineProperty(window,'grimmStatus',{get:()=>({mode:game.mode,hp:game.player.hp,soul:game.player.soul,player:{x:game.player.x,y:game.player.y,state:game.player.state},boss:{hp:game.boss.hp,attack:game.boss.attack,stage:game.boss.stage},assets:337,stats:{...game.stats}})});
// Module export is consumed only by the separate local UI verification page.


})().catch(console.error);
})();

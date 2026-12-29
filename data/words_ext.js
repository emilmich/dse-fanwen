// 補充單字詞（虛詞及一詞多義，配合「字詞解釋只收單字詞」）
// 會被 app.js 合併入 WORDS 並統一過濾為單字
window.WORDS_EXT = window.WORDS_EXT || [];
window.WORDS_EXT.push(
// ============ 01 論仁、論孝、論君子 ============
{id:"01-101", ch:1, term:"惡", jp:"wu1", pos:"代詞", meaning:"怎麼、哪裏（疑問詞）", context:"君子去仁，惡乎成名？", cats:["虛詞"]},
{id:"01-102", ch:1, term:"惡", jp:"wu3", pos:"動詞", meaning:"憎惡、討厭", context:"貧與賤，是人之所惡也；不以其道得之，不去也。", cats:["一詞多義"]},
{id:"01-103", ch:1, term:"之", jp:"zi1", pos:"助詞", meaning:"的（表領屬）", context:"富與貴，是人之所欲也。", cats:["虛詞"]},
{id:"01-104", ch:1, term:"其", jp:"kei4", pos:"代詞", meaning:"他的、那些", context:"不以其道得之，不處也。", cats:["虛詞"]},
{id:"01-105", ch:1, term:"以", jp:"ji5", pos:"介詞", meaning:"用、憑", context:"生，事之以禮；死，葬之以禮，祭之以禮。", cats:["虛詞"]},
{id:"01-106", ch:1, term:"則", jp:"zak1", pos:"連詞", meaning:"就、便", context:"君子不重則不威，學則不固。", cats:["虛詞"]},
// ============ 02 魚我所欲也 ============
{id:"02-101", ch:2, term:"為", jp:"wai6", pos:"介詞", meaning:"為了", context:"今為宮室之美為之。", cats:["虛詞"], note:"第一個「為」"},
{id:"02-102", ch:2, term:"為", jp:"wai4", pos:"動詞", meaning:"做、實行", context:"使人之所惡莫甚於死者，則凡可以辟患者，何不為也？", cats:["一詞多義"]},
{id:"02-103", ch:2, term:"是", jp:"si6", pos:"代詞", meaning:"這、這種", context:"非獨賢者有是心也。", cats:["虛詞"]},
{id:"02-104", ch:2, term:"耳", jp:"ji5", pos:"語氣詞", meaning:"罷了", context:"人皆有之，賢者能勿喪耳。", cats:["虛詞"]},
{id:"02-105", ch:2, term:"於", jp:"jyu1", pos:"介詞", meaning:"比……更", context:"所欲有甚於生者。", cats:["虛詞"]},
{id:"02-106", ch:2, term:"之", jp:"zi1", pos:"代詞", meaning:"它（此指本心）", context:"非獨賢者有是心也，人皆有之。", cats:["一詞多義"]},
// ============ 03 逍遙遊 ============
{id:"03-101", ch:3, term:"或", jp:"waak6", pos:"代詞", meaning:"有的人", context:"能不龜手一也，或以封，或不免於洴澼絖。", cats:["虛詞"]},
{id:"03-102", ch:3, term:"為", jp:"wai6", pos:"介詞", meaning:"因為", context:"吾為其無用而掊之。", cats:["一詞多義"]},
{id:"03-103", ch:3, term:"而", jp:"ji4", pos:"連詞", meaning:"連接兩個動作（不譯）", context:"我樹之成而實五石。", cats:["虛詞"]},
{id:"03-104", ch:3, term:"其", jp:"kei4", pos:"代詞", meaning:"它（指葫蘆）", context:"以盛水漿，其堅不能自舉也。", cats:["一詞多義"]},
{id:"03-105", ch:3, term:"以", jp:"ji5", pos:"介詞", meaning:"用（來）", context:"以盛水漿，其堅不能自舉也。", cats:["一詞多義"]},
// ============ 04 勸學 ============
{id:"04-101", ch:4, term:"而", jp:"ji4", pos:"連詞", meaning:"卻（轉折）", context:"青，取之於藍，而青於藍。", cats:["一詞多義"]},
{id:"04-102", ch:4, term:"而", jp:"ji4", pos:"連詞", meaning:"地（連接狀語和動詞）", context:"吾嘗終日而思矣，不如須臾之所學也。", cats:["一詞多義"]},
{id:"04-103", ch:4, term:"之", jp:"zi1", pos:"代詞", meaning:"它（指木材）", context:"輮使之然也。", cats:["一詞多義"]},
{id:"04-104", ch:4, term:"於", jp:"jyu1", pos:"介詞", meaning:"比……更", context:"冰，水為之，而寒於水。", cats:["一詞多義"]},
{id:"04-105", ch:4, term:"於", jp:"jyu1", pos:"介詞", meaning:"從", context:"青，取之於藍。", cats:["一詞多義"]},
{id:"04-106", ch:4, term:"中", jp:"zung3", pos:"動詞", meaning:"合乎、符合", context:"木直中繩。", cats:["一詞多義"]},
// ============ 05 廉頗藺相如列傳 ============
{id:"05-111", ch:5, term:"使", jp:"si2", pos:"動詞", meaning:"派、派遣", context:"秦昭王聞之，使人遺趙王書，願以十五城請易璧。", cats:["一詞多義"]},
{id:"05-112", ch:5, term:"使", jp:"si3", pos:"動詞", meaning:"出使", context:"計未定，求人可使報秦者，未得。", cats:["一詞多義"]},
{id:"05-113", ch:5, term:"乃", jp:"naai5", pos:"副詞", meaning:"才、這就", context:"臣乃敢上璧。", cats:["虛詞"]},
{id:"05-114", ch:5, term:"乃", jp:"naai5", pos:"副詞", meaning:"卻、竟然", context:"今君乃亡趙走燕。", cats:["一詞多義"]},
{id:"05-115", ch:5, term:"因", jp:"jan1", pos:"介詞", meaning:"趁機、於是", context:"相如因持璧卻立，倚柱。", cats:["一詞多義"]},
{id:"05-116", ch:5, term:"見", jp:"gin3", pos:"助詞", meaning:"被（被動標記）", context:"秦城恐不可得，徒見欺。", cats:["虛詞"]},
{id:"05-117", ch:5, term:"其", jp:"kei4", pos:"代詞", meaning:"那（指示代詞）", context:"其勢必不敢留君。", cats:["一詞多義"]},
{id:"05-118", ch:5, term:"負", jp:"fu6", pos:"動詞", meaning:"違背、辜負", context:"相如度秦王雖齋，決負約不償城。", cats:["一詞多義"]},
{id:"05-119", ch:5, term:"衣", jp:"ji3", pos:"動詞", meaning:"穿（名詞作動詞）", context:"乃使其從者衣褐，懷其璧。", cats:["詞類活用"]},
// ============ 06 出師表 ============
{id:"06-101", ch:6, term:"以", jp:"ji5", pos:"連詞", meaning:"來（表目的）", context:"誠宜開張聖聽，以光先帝遺德。", cats:["一詞多義"]},
{id:"06-102", ch:6, term:"以", jp:"ji5", pos:"動詞", meaning:"因為", context:"先帝不以臣卑鄙，猥自枉屈。", cats:["一詞多義"]},
{id:"06-103", ch:6, term:"之", jp:"zi1", pos:"助詞", meaning:"的", context:"此誠危急存亡之秋也。", cats:["一詞多義"]},
{id:"06-104", ch:6, term:"者", jp:"ze2", pos:"代詞", meaning:"……的人", context:"若有作姦犯科，及為忠善者。", cats:["虛詞"]},
{id:"06-105", ch:6, term:"躬", jp:"gung1", pos:"副詞", meaning:"親自（名詞作狀語）", context:"臣本布衣，躬耕於南陽。", cats:["詞類活用"]},
{id:"06-106", ch:6, term:"卑", jp:"bei1", pos:"形容詞", meaning:"地位低微", context:"先帝不以臣卑鄙，猥自枉屈。", cats:["一詞多義"]},
{id:"06-107", ch:6, term:"其", jp:"kei4", pos:"代詞", meaning:"他、他們的", context:"宜付有司，論其刑賞。", cats:["一詞多義"]},
// ============ 07 師說 ============
{id:"07-101", ch:7, term:"於", jp:"jyu1", pos:"介詞", meaning:"被", context:"不拘於時。", cats:["一詞多義"]},
{id:"07-102", ch:7, term:"於", jp:"jyu1", pos:"介詞", meaning:"比……更", context:"是故弟子不必不如師，師不必賢於弟子。", cats:["一詞多義"]},
{id:"07-103", ch:7, term:"於", jp:"jyu1", pos:"介詞", meaning:"向", context:"不拘於時，學於余。", cats:["一詞多義"], note:"後一個「於」"},
{id:"07-104", ch:7, term:"乎", jp:"fu4", pos:"介詞", meaning:"在（同「於」）", context:"生乎吾前，其聞道也，固先乎吾。", cats:["一詞多義"]},
{id:"07-105", ch:7, term:"乎", jp:"fu4", pos:"語氣詞", meaning:"嗎、呢（疑問語氣）", context:"夫庸知其年之先後生於吾乎？", cats:["一詞多義"]},
{id:"07-106", ch:7, term:"其", jp:"kei4", pos:"副詞", meaning:"大概（推測語氣）", context:"其皆出於此乎？", cats:["一詞多義"]},
{id:"07-107", ch:7, term:"之", jp:"zi1", pos:"代詞", meaning:"他（代詞）", context:"吾從而師之。", cats:["一詞多義"]},
{id:"07-108", ch:7, term:"而", jp:"ji4", pos:"連詞", meaning:"卻（轉折）", context:"惑而不從師，其為惑也，終不解矣。", cats:["一詞多義"]},
{id:"07-109", ch:7, term:"而", jp:"ji4", pos:"連詞", meaning:"地（連接狀語和動詞）", context:"則群聚而笑之。", cats:["一詞多義"]},
{id:"07-110", ch:7, term:"故", jp:"gu3", pos:"連詞", meaning:"因此、所以", context:"是故聖益聖，愚益愚。", cats:["虛詞"]},
// ============ 08 始得西山宴遊記 ============
{id:"08-101", ch:8, term:"是", jp:"si6", pos:"代詞", meaning:"這、此", context:"自余為僇人，居是州，恆惴慄。", cats:["一詞多義"]},
{id:"08-102", ch:8, term:"之", jp:"zi1", pos:"代詞", meaning:"它（指西山）", context:"望西山，始指異之。", cats:["一詞多義"]},
{id:"08-103", ch:8, term:"而", jp:"ji4", pos:"連詞", meaning:"地（連接狀語和動詞）", context:"其隙也，則施施而行，漫漫而遊。", cats:["一詞多義"]},
{id:"08-104", ch:8, term:"而", jp:"ji4", pos:"連詞", meaning:"就、然後", context:"覺而起，起而歸。", cats:["一詞多義"]},
{id:"08-105", ch:8, term:"故", jp:"gu3", pos:"連詞", meaning:"所以", context:"故為之文以志。", cats:["一詞多義"]},
{id:"08-106", ch:8, term:"為", jp:"wai4", pos:"動詞", meaning:"作、寫", context:"故為之文以志。", cats:["一詞多義"]},
// ============ 09 岳陽樓記 ============
{id:"09-101", ch:9, term:"以", jp:"ji5", pos:"介詞", meaning:"因為", context:"不以物喜，不以己悲。", cats:["一詞多義"]},
{id:"09-102", ch:9, term:"則", jp:"zak1", pos:"連詞", meaning:"就、便", context:"登斯樓也，則有去國懷鄉。", cats:["一詞多義"]},
{id:"09-103", ch:9, term:"則", jp:"zak1", pos:"副詞", meaning:"就是（表判斷）", context:"此則岳陽樓之大觀也。", cats:["一詞多義"]},
{id:"09-104", ch:9, term:"或", jp:"waak6", pos:"副詞", meaning:"或許、或者", context:"予嘗求古仁人之心，或異二者之為。", cats:["一詞多義"]},
{id:"09-105", ch:9, term:"之", jp:"zi1", pos:"助詞", meaning:"的", context:"覽物之情，得無異乎？", cats:["一詞多義"]},
{id:"09-106", ch:9, term:"而", jp:"ji4", pos:"連詞", meaning:"就、然後", context:"感極而悲者矣。", cats:["一詞多義"]},
{id:"09-107", ch:9, term:"微", jp:"mei4", pos:"副詞", meaning:"沒有……（如果沒有）", context:"微斯人，吾誰與歸！", cats:["虛詞"]},
// ============ 10 六國論 ============
{id:"10-101", ch:10, term:"以", jp:"ji5", pos:"介詞", meaning:"因為", context:"不賂者以賂者喪。", cats:["一詞多義"]},
{id:"10-102", ch:10, term:"之", jp:"zi1", pos:"代詞", meaning:"它（此指文中的道理）", context:"此言得之。", cats:["一詞多義"]},
{id:"10-103", ch:10, term:"其", jp:"kei4", pos:"代詞", meaning:"它們（指兩者比較的數目）", context:"較秦之所得，與戰勝而得者，其實百倍。", cats:["一詞多義"]},
{id:"10-104", ch:10, term:"與", jp:"jyu5", pos:"連詞", meaning:"和、跟", context:"較秦之所得，與戰勝而得者。", cats:["一詞多義"]},
{id:"10-105", ch:10, term:"猶", jp:"jau4", pos:"副詞", meaning:"還、仍然", context:"刺客不行，良將猶在。", cats:["一詞多義"]},
// ============ 12 詞三首 ============
{id:"12-101", ch:12, part:3, term:"度", jp:"dou6", pos:"量詞", meaning:"次、回", context:"眾裡尋他千百度；驀然回首，那人卻在，燈火闌珊處。", cats:["重點字詞"]},
{id:"12-102", ch:12, part:1, term:"華", jp:"waa4", pos:"形容詞", meaning:"花白（白）", context:"多情應笑我，早生華髮。", cats:["一詞多義"]}
);

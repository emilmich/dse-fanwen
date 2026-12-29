// DSE 指定篇章文言句式資料（淺白解釋版）
// 欄位：
//   type=類別, name=句式名稱, formula=口訣／公式, plain=白話解釋, note=補充提示
//   examples=[{ch, part, sentence=原文, translation=語譯, analysis=說明, restored=正裝語序（倒裝句適用）}]
window.PATTERNS = [
{
  type:"判斷句", name:"「A 是 B」",
  formula:"……者，……也 → ……是……",
  plain:"「A 是 B」的句子。文言不用「是」，改用「……者，……也」，看到就譯成「……是……」。",
  note:"其他記號：只用「也」／「者」、用「則」「為」加強判斷、「誠」加強語氣；「非」＝不是（否定判斷）。",
  examples:[
    {ch:5, sentence:"廉頗者，趙之良將也。", translation:"廉頗是趙國的良將。", analysis:"「者……也」式判斷句。"},
    {ch:5, sentence:"藺相如者，趙人也。", translation:"藺相如是趙國人。", analysis:"「者……也」式判斷句。"},
    {ch:7, sentence:"師者，所以傳道、受業、解惑也。", translation:"老師是傳授道理、教授學業、解答疑難的人。", analysis:"「者……也」式判斷句。"},
    {ch:7, sentence:"道之所存，師之所存也。", translation:"道理存在的地方，就是老師存在的地方。", analysis:"只用「也」的判斷句。"},
    {ch:9, sentence:"此則岳陽樓之大觀也。", translation:"這就是岳陽樓雄偉壯麗的景象。", analysis:"以「則」加強判斷、「也」收結。"},
    {ch:6, sentence:"此誠危急存亡之秋也。", translation:"這實在是国家危急存亡的關鍵時刻。", analysis:"以「誠」加強判斷、「也」收結。"},
    {ch:10, sentence:"六國破滅，非兵不利，戰不善，弊在賂秦。", translation:"六國滅亡，不是因為兵器不鋒利、仗打得不好，弊病在於賄賂秦國。", analysis:"以「非」作否定判斷。"},
    {ch:10, sentence:"賂秦而力虧，破滅之道也。", translation:"賄賂秦國以致國力損耗，就是滅亡的原因。", analysis:"只用「也」的判斷句。"},
    {ch:3, sentence:"我世世為洴澼絖。", translation:"我們世世代代都是做漂洗絲絮這門行業的。", analysis:"以「為」表判斷。"},
    {ch:1, sentence:"富與貴，是人之所欲也。", translation:"財富和顯貴，是人人都想得到的。", analysis:"「也」收結的判斷句。"},
    {ch:1, sentence:"貧與賤，是人之所惡也。", translation:"貧窮和低賤，是人人都厭惡的。", analysis:"「也」收結的判斷句。"},
    {ch:5, sentence:"和氏璧，天下所共傳寶也。", translation:"和氏璧，是天下人都公認的寶物。", analysis:"只用「也」的判斷句。"}
  ]
},
{
  type:"被動句", name:"「被……」",
  formula:"見／於／為／為……所 = 被",
  plain:"「被……怎樣」的句子。文言表示「被」有四個常見記號：見、於、為、為……所；也有些句子沒有記號，要從意思判斷。",
  note:"「見＋動詞」＝被……；「動詞＋於＋人」＝被某人……；「為＋動詞」或「為＋人＋動詞」＝被……；「為……所……」＝被……。",
  examples:[
    {ch:5, sentence:"秦城恐不可得，徒見欺。", translation:"恐怕得不到秦國的城池，白白地被欺騙。", analysis:"「見＋動詞」表被動。"},
    {ch:5, sentence:"臣誠恐見欺於王而負趙。", translation:"我實在害怕被大王欺騙而對不起趙國。", analysis:"「見……於……」式被動。"},
    {ch:5, sentence:"而君幸於趙王。", translation:"而您被趙王寵幸。", analysis:"「動詞＋於＋施事者」表被動。"},
    {ch:7, sentence:"不拘於時，學於余。", translation:"（李蟠）不被當時的風氣束縛，向我學習。", analysis:"前句「於」表被動；後句「於」為介詞「向」。"},
    {ch:10, sentence:"而為秦人積威之所劫。", translation:"卻被秦國人長久積累的威勢所脅迫。", analysis:"「為……所……」式被動。"},
    {ch:10, sentence:"為國者無使為積威之所劫哉！", translation:"治理國家的人不要被長久積累的威勢所脅迫啊！", analysis:"「為……所……」式被動。"},
    {ch:10, sentence:"洎牧以讒誅。", translation:"等到李牧因讒言而被殺。", analysis:"無記號的意念被動句，「被殺」。"},
    {ch:5, sentence:"使不辱於諸侯。", translation:"出使諸侯而不被諸侯羞辱。", analysis:"「動詞＋於＋施事者」表被動。"},
    {ch:3, sentence:"不夭斤斧，物無害者。", translation:"（大樹）不被斧頭砍伐而夭折，沒有事物傷害它。", analysis:"無記號的意念被動句，「被砍伐」。"}
  ]
},
{
  type:"倒裝句", name:"賓語前置",
  formula:"把賓語放回原位（動詞／介詞後面）",
  plain:"現代文「我吃蘋果」，賓語「蘋果」放在動詞後面；文言有時把賓語搬到前面。翻譯時把賓語搬回動詞或介詞後面，就讀得通。",
  note:"三種常見情況：一、疑問句中「何／誰／安／焉／奚／胡／孰／曷」等疑問代詞作賓語前置；二、否定句（不／莫／未／無）中代詞「之／己／余」作賓語前置；三、用「之」或「是」把賓語提前（「句讀之不知」）。",
  examples:[
    {ch:5, sentence:"王問：「何以知之？」", translation:"趙王問：「憑什麼知道他（可以出使）？」", analysis:"疑問代詞「何」作介詞「以」的賓語而前置。", restored:"以何知之"},
    {ch:5, sentence:"君何以知燕王？", translation:"您憑什麼知道燕王（可信）？", analysis:"疑問代詞「何」前置。", restored:"君以何知燕王"},
    {ch:9, sentence:"微斯人，吾誰與歸！", translation:"（如果）沒有這樣的人，我與誰同歸呢！", analysis:"疑問代詞「誰」作介詞「與」的賓語而前置。", restored:"吾與誰歸"},
    {ch:1, sentence:"不敬，何以別乎？", translation:"（對父母）不恭敬，那用什麼來分別（人和犬馬）呢？", analysis:"疑問代詞「何」前置。", restored:"以何別乎"},
    {ch:1, sentence:"君子病無能焉，不病人之不已知也。", translation:"君子憂慮自己沒有才能，不憂慮別人不了解自己。", analysis:"否定句（「不」）中代詞「己」作賓語而前置。", restored:"不知己"},
    {ch:7, sentence:"句讀之不知，惑之不解。", translation:"不懂得斷句，不能解答疑難。", analysis:"用「之」把賓語提前，即「不知句讀，不解惑」。", restored:"不知句讀，不解惑"},
    {ch:2, sentence:"萬鍾於我何加焉！", translation:"萬鍾的俸祿對我有什麼好處呢！", analysis:"疑問代詞「何」作動詞「加」的賓語而前置。", restored:"加何（有甚麼好處）"}
  ]
},
{
  type:"倒裝句", name:"定語後置",
  formula:"名詞＋之＋定語 → 定語＋的＋名詞",
  plain:"現代文說「鋒利的爪牙」，文言卻倒轉成「爪牙之利」。見到「名詞＋之＋定語」或「名詞＋定語＋者」，譯成「定語＋的＋名詞」就讀得通。",
  note:"「之」字式：爪牙之利＝利之爪牙（鋒利的爪牙）；「者」字式：人可使報秦者＝可使報秦之人（可以出使回覆秦國的人）。",
  examples:[
    {ch:4, sentence:"螾無爪牙之利，筋骨之強。", translation:"蚯蚓沒有鋒利的爪牙、強健的筋骨。", analysis:"「之」字定語後置。", restored:"利之爪牙，強之筋骨"},
    {ch:5, sentence:"計未定，求人可使報秦者，未得。", translation:"計策還沒有定下來，想找一個可以出使回覆秦國的人，還未找到。", analysis:"「者」字定語後置。", restored:"求可使報秦之人"},
    {ch:5, sentence:"秦自繆公以來二十餘君，未嘗有堅明約束者也。", translation:"秦國自繆公以來二十多位君主，沒有一個是堅守信約的。", analysis:"「者」字定語後置。", restored:"未嘗有堅明約束之君"},
    {ch:8, sentence:"以為凡是州之山水有異態者，皆我有也。", translation:"（我）以為凡是這個州形態奇特的山水，我都遊覽過了。", analysis:"「者」字定語後置。", restored:"有異態之山水"},
    {ch:4, sentence:"非蛇蟮之穴無可寄託者。", translation:"（螃蟹）如果沒有蛇和鱔魚的洞穴，就沒有可以寄託的地方。", analysis:"「者」字定語後置。", restored:"無可寄託之穴"}
  ]
},
{
  type:"倒裝句", name:"狀語後置（介賓結構後置）",
  formula:"於＋賓語放在動詞後 → 現代文搬到動詞前",
  plain:"「從藍草中提取」這種「在／從／向／比……」修飾成分，現代文放在動詞前，文言卻放在動詞後。翻譯時把它搬到動詞前面：「取之於藍」→ 於藍取之。",
  note:"常見記號：於、以、乎（＝於）。例如「取之於藍」＝於藍取之；「寒於水」＝於水寒；「學於余」＝於余學。",
  examples:[
    {ch:4, sentence:"青，取之於藍，而青於藍。", translation:"靛青，是從藍草中提取的，但比藍草更青。", analysis:"「取之於藍」即「於藍取之」。", restored:"於藍取之；於藍青"},
    {ch:4, sentence:"冰，水為之，而寒於水。", translation:"冰，是由水凝結而成的，但比水更寒冷。", analysis:"「寒於水」即「於水寒」。", restored:"於水寒"},
    {ch:7, sentence:"不拘於時，學於余。", translation:"（李蟠）不被當時的風氣束縛，向我學習。", analysis:"「學於余」即「於余學」。", restored:"於余學"},
    {ch:7, sentence:"而恥學於師。", translation:"卻把向老師學習當做可恥的事。", analysis:"「學於師」即「於師學」。", restored:"於師學"},
    {ch:3, sentence:"夫子固拙於用大矣。", translation:"您實在是不善於運用大東西啊。", analysis:"「拙於用大」即「於用大拙」。", restored:"於用大拙"},
    {ch:2, sentence:"所欲有甚於生者。", translation:"（我）想要的東西中有比生命更重要的。", analysis:"「甚於生」即「於生甚」。", restored:"於生甚"},
    {ch:10, sentence:"趙嘗五戰於秦，二敗而三勝。", translation:"趙國曾經五次跟秦國作戰，兩次戰敗而三次獲勝。", analysis:"「五戰於秦」即「於秦五戰」。", restored:"於秦五戰"},
    {ch:6, sentence:"三顧臣於草廬之中，諮臣以當世之事。", translation:"三次到草廬探訪我，向我詢問當世的大事。", analysis:"「顧臣於草廬之中」即「於草廬之中顧臣」。", restored:"於草廬之中三顧臣"}
  ]
},
{
  type:"省略句", name:"「省略成分，譯時補回」",
  formula:"省略主語／賓語／動詞／介詞 → 翻譯時自己補回",
  plain:"文言為求簡潔，常省略主語、賓語、動詞或介詞。翻譯時要按上文下理，把省略的成分補回來，才讀得通。",
  note:"常見省略：承前省略主語（我／他／他們）；省略賓語「之」；省略動詞「為」；省略介詞「於」「以」。",
  examples:[
    {ch:5, sentence:"相如奉璧奏秦王。秦王大喜，傳以示美人及左右。", translation:"藺相如捧著玉璧獻給秦王。秦王十分高興，把璧傳給美人和侍從觀看。", analysis:"「傳以（之）示美人及左右」省略賓語「之」（指璧）。"},
    {ch:1, sentence:"生，事之以禮；死，葬之以禮，祭之以禮。", translation:"（子女）在父母生前以禮侍奉他們；父母死後，以禮安葬他們，以禮祭祀他們。", analysis:"承前省略主語「子女」。"},
    {ch:8, sentence:"到則披草而坐，傾壺而醉。", translation:"（我）到達就撥開草叢坐下，倒盡壺中的酒喝醉。", analysis:"承前省略主語「余（作者）」。"},
    {ch:8, sentence:"遂命僕人過湘江，緣染溪。", translation:"（我）於是命令僕人渡過湘江，沿著染溪而行。", analysis:"承前省略主語「余（作者）」。"},
    {ch:3, sentence:"越有難，吳王使之將。", translation:"越國發生戰亂，吳王派他做將領。", analysis:"「使之（為）將」省略動詞「為」。"},
    {ch:2, sentence:"鄉為身死而不受，今為宮室之美為之。", translation:"從前為了禮義寧死也不接受，如今卻為了住宅的華美而接受了。", analysis:"「為（之）身死而不受」省略介詞賓語「之」（指禮義）。"},
    {ch:3, sentence:"客得之，以說吳王。", translation:"客人得到藥方，拿它去說服吳王。", analysis:"「以（之）說吳王」省略賓語「之」（指藥方）。"}
  ]
},
{
  type:"比較句", name:"「和……比，誰更……？」",
  formula:"孰與 = 和……相比；A 於 B = 比 B 更……",
  plain:"「孰與」用於比較兩者強弱：「廉將軍孰與秦王？」＝廉將軍與秦王相比，誰更厲害？「於」表示「比……更……」：「賢於弟子」＝比弟子賢能。",
  note:"也有不用「於」的直接比較：「其賢不及孔子」＝他們的才能比不上孔子。",
  examples:[
    {ch:5, sentence:"公之視廉將軍孰與秦王？", translation:"你們看廉將軍與秦王相比，誰更厲害？", analysis:"「孰與」表比較。"},
    {ch:7, sentence:"師不必賢於弟子。", translation:"老師不一定比弟子賢能。", analysis:"「賢於弟子」即「比弟子賢能」。"},
    {ch:4, sentence:"青，取之於藍，而青於藍。", translation:"靛青，是從藍草中提取的，但比藍草更青。", analysis:"「青於藍」即「比藍草更青」。"},
    {ch:10, sentence:"其勢弱於秦。", translation:"（六國的）勢力比秦國弱小。", analysis:"「弱於秦」即「比秦國弱小」。"},
    {ch:7, sentence:"郯子之徒，其賢不及孔子。", translation:"郯子這一類人，他們的才能比不上孔子。", analysis:"不用「於」的直接比較。"}
  ]
}
];

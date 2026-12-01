/**
 * Gmeek Music Player v10 - 华语私人雷达歌单
 * 纯 HTML5 Audio, 无 eval/new Function, 兼容 GitHub Pages CSP
 * 歌单: 网易云 2829883282 (华语私人雷达)
 */
(function () {
  'use strict';

  function initPlayer() {

  var HARDCODED_SONGS = [
    { name: "西界", artist: "林俊杰", url: "https://music.163.com/song/media/outer/url?id=26305536.mp3", cover: "https://p3.music.126.net/Pz4sEpA7nsiyIdIrswTx9A==/109951167894836691.jpg", id: "26305536" },
    { name: "认真的雪", artist: "薛之谦", url: "https://music.163.com/song/media/outer/url?id=5254815.mp3", cover: "https://p3.music.126.net/ukJi8SPQR0StMTHS31titg==/109951163449486613.jpg", id: "5254815" },
    { name: "年少有为", artist: "李荣浩", url: "https://music.163.com/song/media/outer/url?id=1468114204.mp3", cover: "https://p3.music.126.net/o0VyGUABowZl5BGWf8nBYg==/109951172341406695.jpg", id: "1468114204" },
    { name: "周旋", artist: "王以太/艾热AIR", url: "https://music.163.com/song/media/outer/url?id=3404238777.mp3", cover: "https://p2.music.126.net/rDv1qod6MDsYcEHKtxCdAA==/109951173532089932.jpg", id: "3404238777" },
    { name: "再等冬天(Memories)", artist: "h3R3", url: "https://music.163.com/song/media/outer/url?id=1927693793.mp3", cover: "https://p1.music.126.net/JBe7AwcGkYHhleOfQvY2hg==/109951169798343077.jpg", id: "1927693793" },
    { name: "空山灵雨 feat.旅行团", artist: "新裤子/旅行团乐队", url: "https://music.163.com/song/media/outer/url?id=2712645752.mp3", cover: "https://p3.music.126.net/arfLbEKWiZlHnSkC-FQacw==/109951172161804297.jpg", id: "2712645752" },
    { name: "红", artist: "罗言", url: "https://music.163.com/song/media/outer/url?id=1918576268.mp3", cover: "https://p2.music.126.net/G-inyKjA-jO5MuOuV3g7Pg==/109951167027986653.jpg", id: "1918576268" },
    { name: "雪 Distance", artist: "Capper/罗言", url: "https://music.163.com/song/media/outer/url?id=2026224214.mp3", cover: "https://p2.music.126.net/cGTKkFl5qcXIDYPo7PrmDA==/109951168431655039.jpg", id: "2026224214" },
    { name: "冬天又来临", artist: "罗言", url: "https://music.163.com/song/media/outer/url?id=3460493895.mp3", cover: "https://p3.music.126.net/TnaPKtQVBg_kT3OOpxtH0Q==/109951174269909108.jpg", id: "3460493895" },
    { name: "十二月的奇迹", artist: "罗言", url: "https://music.163.com/song/media/outer/url?id=2650136893.mp3", cover: "https://p4.music.126.net/5iX3dhC570qFn1UpN7LTMw==/109951170188105517.jpg", id: "2650136893" },
    { name: "若把你", artist: "Kirsty刘瑾睿", url: "https://music.163.com/song/media/outer/url?id=865632948.mp3", cover: "https://p4.music.126.net/M877M2-VhWZiLPVFORf9iQ==/109951163401482434.jpg", id: "865632948" },
    { name: "杀死那个石家庄人", artist: "万能青年旅店", url: "https://music.163.com/song/media/outer/url?id=386844.mp3", cover: "https://p1.music.126.net/W1kczDCB4-r-uNAznD1ljg==/108851651165850.jpg", id: "386844" },

    { name: "总有一天你会出现在我身边", artist: "棱镜乐队", url: "https://music.163.com/song/media/outer/url?id=1303027499.mp3", cover: "https://p4.music.126.net/RfUHXkanpxImcaGqFNWBeA==/109951163598901405.jpg", id: "1303027499" },

    { name: "吻你吻上太空", artist: "曾舜晞", url: "https://music.163.com/song/media/outer/url?id=2707033683.mp3", cover: "https://p4.music.126.net/p4U0-Y5rtkKfDmQegHXpVQ==/109951172068954764.jpg", id: "2707033683" },
    { name: "走马", artist: "陈粒", url: "https://music.163.com/song/media/outer/url?id=2749430417.mp3", cover: "https://p1.music.126.net/jeWHIkiTkBglJKxte7p6JA==/109951172059186762.jpg", id: "2749430417" },
    { name: "吹灭小山河", artist: "国风堂/司南", url: "https://music.163.com/song/media/outer/url?id=1412559986.mp3", cover: "https://p4.music.126.net/taWBQliW8wLh_pqXElAeww==/109951164923015271.jpg", id: "1412559986" },
    { name: "五百二十赫兹", artist: "Capper", url: "https://music.163.com/song/media/outer/url?id=1948572170.mp3", cover: "https://p4.music.126.net/peHjsnZRas_ETuici04LwQ==/109951167437121908.jpg", id: "1948572170" },
    { name: "带我走", artist: "杨丞琳", url: "https://music.163.com/song/media/outer/url?id=5243408.mp3", cover: "https://p4.music.126.net/fGzZNQ6q5kfTqmIuSmr4UQ==/91259465122682.jpg", id: "5243408" },
    { name: "今生戴花 世世漂亮", artist: "浅影阿", url: "https://music.163.com/song/media/outer/url?id=2144073361.mp3", cover: "https://p3.music.126.net/eTK0Mq_t-UGp19YtklTfmg==/109951171898301750.jpg", id: "2144073361" },
    { name: "黄昏", artist: "周传雄", url: "https://music.163.com/song/media/outer/url?id=5255640.mp3", cover: "https://p1.music.126.net/mFM2Ii6Kxktb_87b4q3TYQ==/109951167366664357.jpg", id: "5255640" },
    { name: "青花", artist: "周传雄", url: "https://music.163.com/song/media/outer/url?id=2659346317.mp3", cover: "https://p1.music.126.net/prDyYpF9EsrLA4O13Tf5hw==/109951169874952327.jpg", id: "2659346317" },
    { name: "关不上的窗", artist: "周传雄", url: "https://music.163.com/song/media/outer/url?id=530451320.mp3", cover: "https://p1.music.126.net/54xL9lTM0vG67qOShp7D3A==/109951169522460284.jpg", id: "530451320" },
    { name: "荒漠上行走", artist: "亚森", url: "https://music.163.com/song/media/outer/url?id=2041212293.mp3", cover: "https://p3.music.126.net/oGRDfE2efqQPGCVFM9J__w==/109951168599981287.jpg", id: "2041212293" },
    { name: "浪漫爱", artist: "刘瑞琦", url: "https://music.163.com/song/media/outer/url?id=1475737616.mp3", cover: "https://p4.music.126.net/aVNSavZbTMw6OLzBn6lRlQ==/109951165284913239.jpg", id: "1475737616" },
    { name: "我想", artist: "余佳运", url: "https://music.163.com/song/media/outer/url?id=407435011.mp3", cover: "https://p4.music.126.net/O6d7GYY3gp2uy8zehvcOjQ==/17699938184267410.jpg", id: "407435011" },
    { name: "阿拉斯加海湾", artist: "蓝心羽", url: "https://music.163.com/song/media/outer/url?id=1500569811.mp3", cover: "https://p1.music.126.net/j9P19hOTNbYxLZDJB9bJag==/109951169385715334.jpg", id: "1500569811" },
    { name: "千纸鹤", artist: "方大同", url: "https://music.163.com/song/media/outer/url?id=1366055392.mp3", cover: "https://p2.music.126.net/EO_mrK1Hft9DpC5fr9ROIw==/109951169897875877.jpg", id: "1366055392" },
    { name: "挪威的森林", artist: "伍佰", url: "https://music.163.com/song/media/outer/url?id=5255631.mp3", cover: "https://p1.music.126.net/QoYAmdyE7FL_vc9rwNeS9w==/64871186055842.jpg", id: "5255631" },
    { name: "像我这样的人", artist: "毛不易", url: "https://music.163.com/song/media/outer/url?id=569213220.mp3", cover: "https://p1.music.126.net/vmCcDvD1H04e9gm97xsCqg==/109951163350929740.jpg", id: "569213220" },
    { name: "陪你度过漫长岁月", artist: "陈奕迅", url: "https://music.163.com/song/media/outer/url?id=35403523.mp3", cover: "https://p1.music.126.net/Nm5rwMYaH_20Zh61XhGn8Q==/109951166600775221.jpg", id: "35403523" },
    { name: "晚安", artist: "颜人中", url: "https://music.163.com/song/media/outer/url?id=1359356908.mp3", cover: "https://p1.music.126.net/-rC55JsnmEWvafJQsAZaWw==/109951170473693123.jpg", id: "1359356908" },
    { name: "谁 (Live版)", artist: "廖俊涛", url: "https://music.163.com/song/media/outer/url?id=566436427.mp3", cover: "https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg", id: "566436427" },
    { name: "过", artist: "林俊杰/王嘉尔", url: "https://music.163.com/song/media/outer/url?id=1804879213.mp3", cover: "https://p2.music.126.net/fwXShM46KdIj3hB8_lJ71g==/109951165545588869.jpg", id: "1804879213" },
    { name: "暖一杯茶", artist: "邵帅", url: "https://music.163.com/song/media/outer/url?id=1371780785.mp3", cover: "https://p1.music.126.net/dAP3RXAs9dA73zNYz_3XSg==/109951164151547523.jpg", id: "1371780785" },
    { name: "嗜好", artist: "颜人中", url: "https://music.163.com/song/media/outer/url?id=1391891631.mp3", cover: "https://p1.music.126.net/J6HaJjtgv-yVVjyUm-h-AA==/109951164373633387.jpg", id: "1391891631" },
    { name: "有些", artist: "颜人中", url: "https://music.163.com/song/media/outer/url?id=1406649619.mp3", cover: "https://p1.music.126.net/8DkTnzi7jdjWGYl4qbwLCg==/109951164517295956.jpg", id: "1406649619" },
    { name: "于是", artist: "郑润泽", url: "https://music.163.com/song/media/outer/url?id=1303464858.mp3", cover: "https://p2.music.126.net/PEGvmO3OqgGOkx4m9qxAJA==/109951163478499713.jpg", id: "1303464858" },
    { name: "Cries in a Distance", artist: "林俊杰", url: "https://music.163.com/song/media/outer/url?id=5232648.mp3", cover: "https://p2.music.126.net/6gaCOkH65zYRop_ftmUN4g==/61572651168864.jpg", id: "5232648" },
    { name: "罗生门（Follow）", artist: "梨冻紧/Wiz_H张子豪", url: "https://music.163.com/song/media/outer/url?id=1456890009.mp3", cover: "https://p2.music.126.net/yN1ke1xYMJ718FiHaDWtYQ==/109951165076380471.jpg", id: "1456890009" },
    { name: "Sacred Play Secret Place", artist: "Matryoshka", url: "https://music.163.com/song/media/outer/url?id=501468000.mp3", cover: "https://p1.music.126.net/NcB0KW6bKs83cmO-OTT1fw==/109951163013755204.jpg", id: "501468000" },
    { name: "南山南", artist: "马頔", url: "https://music.163.com/song/media/outer/url?id=29436904.mp3", cover: "https://p1.music.126.net/WkzQgHTnH1Yf4BXQVgktOg==/6648746813825382.jpg", id: "29436904" },
    { name: "他不懂", artist: "张杰", url: "https://music.163.com/song/media/outer/url?id=28059417.mp3", cover: "https://p1.music.126.net/mW53BkMgGy37I7yVrUg-aQ==/109951163117902077.jpg", id: "28059417" },
    { name: "天下", artist: "张杰", url: "https://music.163.com/song/media/outer/url?id=191254.mp3", cover: "https://p1.music.126.net/ixIs5kkukgNYMmeDsc35_g==/29686813955450.jpg", id: "191254" },
    { name: "泪桥", artist: "伍佰", url: "https://music.163.com/song/media/outer/url?id=5265278.mp3", cover: "https://p1.music.126.net/5f0GMV2lMV7lgPXvBU8QJQ==/125344325584416.jpg", id: "5265278" },
    { name: "这一生关于你的风景", artist: "隔壁老樊", url: "https://music.163.com/song/media/outer/url?id=1383927243.mp3", cover: "https://p2.music.126.net/72pkxsrTN_zUscdzMk5mMA==/109951164289743850.jpg", id: "1383927243" },
    { name: "致你", artist: "yihuik苡慧", url: "https://music.163.com/song/media/outer/url?id=1867217766.mp3", cover: "https://p2.music.126.net/VDmN2dNpIFu4gTv4bZe6KQ==/109951166254691365.jpg", id: "1867217766" },
    { name: "精卫", artist: "30年前，50年后", url: "https://music.163.com/song/media/outer/url?id=1951069525.mp3", cover: "https://p1.music.126.net/jSH_ikeooxveWl0BTc3Xkg==/109951166786983190.jpg", id: "1951069525" },
    { name: "往后余生", artist: "马良", url: "https://music.163.com/song/media/outer/url?id=557584888.mp3", cover: "https://p2.music.126.net/_QqIAZgDGKEimPQgzTCKGQ==/109951165325675186.jpg", id: "557584888" },
    { name: "你是人间四月天", artist: "邵帅", url: "https://music.163.com/song/media/outer/url?id=1344897943.mp3", cover: "https://p2.music.126.net/kQJQD58WkmQneTneOYe22A==/109951164252455813.jpg", id: "1344897943" },
    { name: "The truth that you leave", artist: "Pianoboy高至豪", url: "https://music.163.com/song/media/outer/url?id=139774.mp3", cover: "https://p2.music.126.net/9idkdzbel_-lYBP7Dv_dVQ==/102254581395289.jpg", id: "139774" },
    { name: "世间美好与你环环相扣", artist: "柏松", url: "https://music.163.com/song/media/outer/url?id=1363948882.mp3", cover: "https://p2.music.126.net/DK1_4sP_339o5rowMdPXdw==/109951164071024476.jpg", id: "1363948882" },
    { name: "Melody(Live)", artist: "陶喆", url: "https://music.163.com/song/media/outer/url?id=150408.mp3", cover: "https://p2.music.126.net/K05FL1BmwrJXeoxctQILjA==/109951171530792491.jpg", id: "150408" },
    { name: "7%", artist: "XMASwu(吴骜)", url: "https://music.163.com/song/media/outer/url?id=1423241987.mp3", cover: "https://p1.music.126.net/YsXfYs7s2-d0lJwRtp_klQ==/109951164700110582.jpg", id: "1423241987" },
    { name: "写给黄淮", artist: "邵帅", url: "https://music.163.com/song/media/outer/url?id=1334295185.mp3", cover: "https://p1.music.126.net/CG8hLG4To_TZum0rIGk7WA==/109951163764772334.jpg", id: "1334295185" },
    { name: "Take My Hand", artist: "DAISHI DANCE/Cécile Corbel", url: "https://music.163.com/song/media/outer/url?id=2071452224.mp3", cover: "https://p2.music.126.net/q_ZSJmVQ_NlLXq7UNAYK3g==/109951168826077552.jpg", id: "2071452224" },
    { name: "诀别书", artist: "邓垚", url: "https://music.163.com/song/media/outer/url?id=2038191895.mp3", cover: "https://p2.music.126.net/wztA5smxFjIfv98u7-IrQQ==/109951168933355255.jpg", id: "2038191895" },
    { name: "Daylight", artist: "Seredris", url: "https://music.163.com/song/media/outer/url?id=1372188635.mp3", cover: "https://p1.music.126.net/OjiWGpbpC80EbQgkxEayiA==/109951164152228527.jpg", id: "1372188635" },
    { name: "Off the hook", artist: "Jeff Jarvis", url: "https://music.163.com/song/media/outer/url?id=28692785.mp3", cover: "https://p1.music.126.net/uKoKIcrfH1nEPY3304pWTg==/109951171574129543.jpg", id: "28692785" },
    { name: "爱爱爱", artist: "方大同", url: "https://music.163.com/song/media/outer/url?id=5240523.mp3", cover: "https://p1.music.126.net/N5wXEFt3Kp4HSGxfVdnQgQ==/48378511634527.jpg", id: "5240523" },
    { name: "鲜花", artist: "回春丹", url: "https://music.163.com/song/media/outer/url?id=2086327879.mp3", cover: "https://p2.music.126.net/sOVQYvAwK8rGHrwd-wM1Og==/109951173409075892.jpg", id: "2086327879" },
    { name: "Butterflies", artist: "Nohidea", url: "https://music.163.com/song/media/outer/url?id=479219481.mp3", cover: "https://p2.music.126.net/qGZA9Po96JW1F6lkPUYi2Q==/109951165239367182.jpg", id: "479219481" },
    { name: "Nothin' on Me", artist: "Leah Marie Perez", url: "https://music.163.com/song/media/outer/url?id=2051548110.mp3", cover: "https://p2.music.126.net/2H7VyqBZLfkWqL0RrWfA5g==/109951172960943082.jpg", id: "2051548110" },
    { name: "this is what winter feels like", artist: "JVKE", url: "https://music.163.com/song/media/outer/url?id=2116728806.mp3", cover: "https://p1.music.126.net/HS1ex7mUH4RIu7dpUZiOlQ==/109951173628390994.jpg", id: "2116728806" },
    { name: "golden hour", artist: "JVKE", url: "https://music.163.com/song/media/outer/url?id=1958557540.mp3", cover: "https://p2.music.126.net/Dvum_S3zEQHeeaMZVgqIeA==/109951173628349420.jpg", id: "1958557540" },
    { name: "pure imagination", artist: "Rook1e", url: "https://music.163.com/song/media/outer/url?id=494858498.mp3", cover: "https://p2.music.126.net/dDM3Emm_CXHy4NZHSdU0iQ==/19127104277054005.jpg", id: "494858498" },
    { name: "Time Machine", artist: "bluesky", url: "https://music.163.com/song/media/outer/url?id=2686657278.mp3", cover: "https://p1.music.126.net/ytIxVYe2kGeX3o68irzQWw==/109951170630317792.jpg", id: "2686657278" },
    { name: "Merry Christmas Mr. Lawrence", artist: "坂本龍一", url: "https://music.163.com/song/media/outer/url?id=492999917.mp3", cover: "https://p1.music.126.net/Jgil1KYoQG7FLZ6V8DtXcQ==/109951172071362685.jpg", id: "492999917" },
    { name: "男孩别哭", artist: "海龟先生", url: "https://music.163.com/song/media/outer/url?id=25731320.mp3", cover: "https://p1.music.126.net/2RK3M4OqTibOaqk1Ux6k6Q==/109951172945801102.jpg", id: "25731320" },
    { name: "magnolia", artist: "keshi", url: "https://music.163.com/song/media/outer/url?id=494642794.mp3", cover: "https://p1.music.126.net/51MhPlXdP3edwqML9SxbZA==/109951168789051293.jpg", id: "494642794" },
    { name: "2 soon", artist: "keshi", url: "https://music.163.com/song/media/outer/url?id=1303019276.mp3", cover: "https://p2.music.126.net/xB31iMXB9XwzStrPQzcrdw==/109951168789057630.jpg", id: "1303019276" },
    { name: "My Heart Will Go On", artist: "Céline Dion", url: "https://music.163.com/song/media/outer/url?id=2308549.mp3", cover: "https://p1.music.126.net/fiNTK9Jvhg0V8QBJx0cXPg==/941181953423930.jpg", id: "2308549" },
    { name: "自由的你", artist: "G.E.M.邓紫棋", url: "https://music.163.com/song/media/outer/url?id=3436855494.mp3", cover: "https://p2.music.126.net/G4Vtk4Je9Sj8zB4KGlxprw==/109951174017350276.jpg", id: "3436855494" },
    { name: "打上花火", artist: "Daoko/米津玄師", url: "https://music.163.com/song/media/outer/url?id=496869422.mp3", cover: "https://p1.music.126.net/ZUCE_1Tl_hkbtamKmSNXEg==/109951163009282836.jpg", id: "496869422" },
    { name: "夜的钢琴曲五", artist: "石进", url: "https://music.163.com/song/media/outer/url?id=149297.mp3", cover: "https://p1.music.126.net/BUGjlj2O8qY0mmHmVuer6Q==/109951168892676402.jpg", id: "149297" },
    { name: "Paris in the Rain", artist: "LAUV", url: "https://music.163.com/song/media/outer/url?id=518904648.mp3", cover: "https://p1.music.126.net/4Xf4fRbDc2N30rShLT_irQ==/18251893021647481.jpg", id: "518904648" },
    { name: "你走", artist: "松紧先生 李宗锦", url: "https://music.163.com/song/media/outer/url?id=558071673.mp3", cover: "https://p1.music.126.net/efp91OQkuZdbCJlKIwbIXw==/109951163285806937.jpg", id: "558071673" },
    { name: "隔岸", artist: "姚六一", url: "https://music.163.com/song/media/outer/url?id=1456443773.mp3", cover: "https://p1.music.126.net/5Dc4JMRNzyteRVsEGGZYiA==/109951165071456067.jpg", id: "1456443773" },
    { name: "丢了你", artist: "井胧", url: "https://music.163.com/song/media/outer/url?id=1442508316.mp3", cover: "https://p1.music.126.net/zYIadX_Prawn3nMTRA9tOQ==/109951164928052888.jpg", id: "1442508316" },
    { name: "删了吧", artist: "烟(许佳豪)", url: "https://music.163.com/song/media/outer/url?id=1891469546.mp3", cover: "https://p1.music.126.net/nNg4YjkcK1AwCX1FrN8VOQ==/109951166578333625.jpg", id: "1891469546" },
    { name: "Say You Love Me feat. Tamala", artist: "西原健一郎", url: "https://music.163.com/song/media/outer/url?id=22778415.mp3", cover: "https://p1.music.126.net/YsuVlolkDq0gG7lYMFtvjQ==/109951170067997046.jpg", id: "22778415" },
    { name: "熄灭", artist: "TC", url: "https://music.163.com/song/media/outer/url?id=2040015902.mp3", cover: "https://p2.music.126.net/sNOy5UAdfk_OYumV4qF-0g==/109951168551205771.jpg", id: "2040015902" },
    { name: "Leave Me Alone（寂寞作伴）", artist: "TC", url: "https://music.163.com/song/media/outer/url?id=1806634682.mp3", cover: "https://p1.music.126.net/ut3ej8hjxACnIzanHch1AQ==/109951165562501951.jpg", id: "1806634682" },
    { name: "Dehors（中法合唱版）", artist: "曾舜晞", url: "https://music.163.com/song/media/outer/url?id=2607303573.mp3", cover: "https://p2.music.126.net/PwwgQoOeILQbWi4O2kqhJg==/109951169775041084.jpg", id: "2607303573" },
    { name: "断线", artist: "Shang", url: "https://music.163.com/song/media/outer/url?id=496370620.mp3", cover: "https://p2.music.126.net/W-4b64hCb_s8OAGROQXgig==/109951162995598984.jpg", id: "496370620" },    { name: "Hong Kong (feat. 王菲季候风)", artist: "The Weeknd", url: "https://music.163.com/song/media/outer/url?id=3456047164.mp3", cover: "https://p1.music.126.net/12-Tl1d-BT-_AwXMl7-MzQ==/109951174206326909.jpg", id: "3456047164" },

    { name: "I don't wanna see u anymore", artist: "NINEONE#乃万", url: "https://music.163.com/song/media/outer/url?id=528326686.mp3", cover: "https://p1.music.126.net/a_gJIqhD4ICAC30UttQIGg==/109951163100083686.jpg", id: "528326686" },
    { name: "But U", artist: "NINEONE#乃万", url: "https://music.163.com/song/media/outer/url?id=1459232593.mp3", cover: "https://p2.music.126.net/li19i75jz6GGOT79IyAjYA==/109951165100592039.jpg", id: "1459232593" },
    { name: "向云端", artist: "小霞/海洋Bo", url: "https://music.163.com/song/media/outer/url?id=2049512697.mp3", cover: "https://p1.music.126.net/TmOHxaGnFNlwNX8aPz66oA==/109951168638913915.jpg", id: "2049512697" },
    { name: "浪漫主义", artist: "姜云升", url: "https://music.163.com/song/media/outer/url?id=1887917182.mp3", cover: "https://p1.music.126.net/lFFiY-jvO1ENHtK2bZ6eUw==/109951166531420475.jpg", id: "1887917182" },
    { name: "My Heart Will Go On", artist: "满舒克", url: "https://music.163.com/song/media/outer/url?id=26524701.mp3", cover: "https://p1.music.126.net/vjmBbza1Msi3CSowzI9zhw==/4404643580873409.jpg", id: "26524701" },
    { name: "如果呢", artist: "郑润泽", url: "https://music.163.com/song/media/outer/url?id=1842728629.mp3", cover: "https://p1.music.126.net/-xMsNLpquZTmMZlIztTgHg==/109951165953469081.jpg", id: "1842728629" },
    { name: "再也没有", artist: "永彬Ryan.B/AY楊佬叁", url: "https://music.163.com/song/media/outer/url?id=480580003.mp3", cover: "https://p1.music.126.net/B7MRU9cieODaInnwzyLwYQ==/18771962022944662.jpg", id: "480580003" },
    { name: "泡沫", artist: "Swang多雷", url: "https://music.163.com/song/media/outer/url?id=518682659.mp3", cover: "https://p1.music.126.net/IFk1HJuPAMkksz5FwgW5lA==/109951169294652175.jpg", id: "518682659" },
    { name: "两难", artist: "加木", url: "https://music.163.com/song/media/outer/url?id=2163210456.mp3", cover: "https://p1.music.126.net/Qvenb5t_hL37b7hRfscjaw==/109951169686160429.jpg", id: "2163210456" },
    { name: "一半一半", artist: "Top Barry", url: "https://music.163.com/song/media/outer/url?id=3333988321.mp3", cover: "https://p1.music.126.net/EgbPD3CwVQojZ4OWse4YrA==/109951172511748152.jpg", id: "3333988321" },
    { name: "城南花已开", artist: "三亩地", url: "https://music.163.com/song/media/outer/url?id=468176711.mp3", cover: "https://p1.music.126.net/i-7ktILRPImJ0NwiH8DABg==/109951162885959979.jpg", id: "468176711" },
    { name: "漠河舞厅·2022", artist: "柳爽", url: "https://music.163.com/song/media/outer/url?id=1894094482.mp3", cover: "https://p1.music.126.net/m8BMzRWR53lMu2uaMYV2mA==/109951166609630672.jpg", id: "1894094482" },
    { name: "所念皆星河", artist: "CMJ", url: "https://music.163.com/song/media/outer/url?id=1384026889.mp3", cover: "https://p2.music.126.net/M34HFzLO2xhDLuX_zEALKA==/109951164291347934.jpg", id: "1384026889" },
    { name: "飞", artist: "王恩信Est/二胖u（王訫）", url: "https://music.163.com/song/media/outer/url?id=1386259535.mp3", cover: "https://p4.music.126.net/_5I2VNMes4k4lh5RyKI50A==/109951164532205791.jpg", id: "1386259535" },
    { name: "下雨天", artist: "与少年他/芝麻Mochi", url: "https://music.163.com/song/media/outer/url?id=1426112587.mp3", cover: "https://p3.music.126.net/qRfggLX2Va3Wslqjr7FxSg==/109951164742550320.jpg", id: "1426112587" },
    { name: "空", artist: "徐海俏", url: "https://music.163.com/song/media/outer/url?id=1372060183.mp3", cover: "https://p3.music.126.net/loPUgrajdDnixh2Jemk2EQ==/109951164150451518.jpg", id: "1372060183" },
    { name: "烟袋斜街", artist: "接个吻，开一枪/SaMZIng", url: "https://music.163.com/song/media/outer/url?id=464863017.mp3", cover: "https://p4.music.126.net/tTRaVql9l0ZwQ2Y3oSZ9pQ==/109951162874838750.jpg", id: "464863017" },
    { name: "Mine (Illenium Remix)", artist: "ILLENIUM/Phoebe Ryan", url: "https://music.163.com/song/media/outer/url?id=30780496.mp3", cover: "https://p3.music.126.net/94Zjhb6ibXN9jpIjRQDbUw==/7762552092459017.jpg", id: "30780496" },
    { name: "Best of 2012: Payphone/Call Me Maybe/Wide Awake/Starship/We Are Young", artist: "Anthem Lights", url: "https://music.163.com/song/media/outer/url?id=33418570.mp3", cover: "https://p3.music.126.net/1IzMedyRibuL0f4aH3B13Q==/109951164855810320.jpg", id: "33418570" },
    { name: "心动一半", artist: "Gareth.T", url: "https://music.163.com/song/media/outer/url?id=3465201773.mp3", cover: "https://p4.music.126.net/UlJ-JVVBZAgTICKFaQMnXw==/109951174340876814.jpg", id: "3465201773" },

  ];

var HARDCODED_LYRICS = {
    '2650136893': `[00:00.00] 原唱 : EXO（엑소）
[00:00.06] 作词Lyrics by : 长友美知惠/刘源
[00:00.12] 作曲Composition by : Don Spike/Andreas Stone/Ricky Hanley
[00:00.18] 改编词曲 : 罗言
[00:00.24] 人声编辑Vocal Editor : 罗言
[00:00.30] 和声Backing Vocals by : 罗言
[00:00.36] 编曲Arrangement : LusciousBB
[00:00.42] 制作人Produced by : 罗言/ADE陶兴轩
[00:00.48] 吉他Guitar : 雷十一
[00:00.54] 录音Recorded by : 罗言
[00:00.61] 录音室Recorded at : Moonbaby Studio
[00:00.67] 混音 : ADE陶兴轩
[00:00.73] 母带Mastered by : 张步若@rss
[00:00.80]我望眼欲穿 看我看不到的你
[00:08.67]我侧耳倾听 听我听不到的你
[00:13.96]
[00:32.73]我望眼欲穿 看我看不到的你
[00:40.59]我侧耳倾听 听我听不到的你
[00:48.87]看到曾看不见的画面
[00:52.74]听到听不见的声线
[00:56.57]你给了我超能力
[00:59.60]在你离开了我以后
[01:01.94]
[01:04.55]曾经的我 太过自私 只照顾我自己
[01:12.68]曾经的我 太傻不懂珍惜你的心
[01:20.71]现在的我 一天天在改变
[01:24.86]明明你不在我身边
[01:28.49]却因为你而改变 因为你给的爱
[01:34.53]
[01:36.30]把时间冻结
[01:40.62]回到你身边
[01:44.54]那回忆的书
[01:48.39]翻回过去那一页
[01:52.79]那一页的你我
[01:55.36]
[02:00.81]明明我 不再拥有你了
[02:08.54]可我在飘满雪的十二月里
[02:12.63]等一个奇迹
[02:14.08]
[02:16.91]如果时间可以冻结
[02:20.82]请回到我看到你眼睛之前
[02:24.62]我睁开眼 接受这宿命的重演
[02:28.67]一遍一遍
[02:30.20]
[02:32.68]曾经的我 太过自私 只照顾我自己
[02:40.59]曾经的我 太傻不懂珍惜你的心
[02:48.50]现在的我 一天天在改变
[02:52.71]明明你不在我身边
[02:56.27]却因为你而改变 因为你给的爱
[03:04.68]把时间冻结
[03:08.54]回到你身边
[03:12.53]那回忆的书
[03:16.53]翻回过去那一页
[03:20.84]那一页的你我
[03:23.12]
[03:32.53]明明我 不再拥有你了
[03:40.54]可我在飘满雪的十二月里
[03:45.59]等一个奇迹
[03:47.24]
[03:48.24] 出品人 : 喜剧哥老关 @WhichwayMusic
[03:48.84] 出品 : WhichwayMusic/深声不息@SS MUSIC/索尼音乐
[03:49.45] OP : DWB Music Ltd.
[03:50.06] SP : Universal Music Publishing CHINA
[03:50.67] OP: RoastingHouse Music / Soundgraphics Inc. admin by Music Cube, Inc.
[03:51.28] SP: 北京石刻欣乐文化有限公司
[03:51.88] 【本音乐作品已获得版权方正版授权，任何人不得擅自翻唱或商用，违者将追究法律责任】
`,
    '30780496': `[00:00.000] 作词 : Phoebe Ryan
[00:01.000] 作曲 : ILLENIUM
[00:02.000] 编曲 : ILLENIUM
[00:21.300]When it went down
[00:23.570]It was so hard to breathe
[00:26.280]I gave up everything
[00:28.700]In the slow fall down to the floor
[00:33.420]Life was escaping me
[00:35.760]I couldn’t find myself
[00:38.200]Till it was all lost
[00:40.860]Not anymore
[00:42.740]I’m holding on to all the pieces of my heart’s debris
[00:47.670]Till it’s time
[00:50.670]I’ll… I’ll pull it together and fix myself eventually
[00:57.200]I know it’s mine
[00:59.720]I found gold in the wreckage
[01:01.920]Put it on a necklace
[01:04.320]Keepin’ it cause I-I-I, I know that it’s mine
[01:09.100]I wear it like a message
[01:11.670]So I don’t forget it
[01:14.140]Keepin’ it cause I-I-I, I know that it’s mine
[01:19.700]I know that it's mine mine mine
[01:24.480]I know that it's mine mine mine
[01:29.280]I know that it's mine mine mine
[01:34.170]I know that it's mine mine mine
[01:41.500]I know that it's mine
[01:51.230]I know that it's mine
[01:56.160]I know that it's mine
[02:02.970]Facing the change
[02:05.320]But it’s still tough to see
[02:07.900]At first I fought it all
[02:10.900]I was so mean
[02:12.900]I’m still unsure
[02:15.100]How it’s supposed to be
[02:17.470]But digging everyday now by the skin of my teeth
[02:22.070]Until I learn
[02:24.620]I’m holding on to all the pieces of my heart’s debris
[02:29.330]Till it’s time
[02:32.480]I’ll… I’ll pull it together and fix myself eventually
[02:39.010]I know it’s mine
[02:41.420]I found gold in the wreckage
[02:43.720]Put it on a necklace
[02:46.200]Keepin’ it cause I-I-I, I know that it’s mine
[02:50.970]I wear it like a message
[02:53.400]So I don’t forget it
[02:55.960]Keepin’ it cause I-I-I, I know that it’s mine
[03:03.960]I know that it’s mine
[03:13.610]I know that it’s mine
[03:23.330]I know that it’s mine
[03:33.070]I know that it’s mine
`,
    '33418570': `[00:00.00] 作曲 : Anthem Lights
[00:00.67]I’m at a payphone
[00:02.70]I threw a wish in the well
[00:04.51]Don’t ask me I’ll never tell
[00:06.75]I looked to you as it fell
[00:08.81]And now you’re in my way
[00:11.62]I trade my soul for a wish
[00:13.97]Pennies and dimes for a kiss
[00:16.29]I wasn't looking for this
[00:18.55]But now you’re in my way
[00:21.80]I've wasted my nights
[00:23.79]You turned out the lights
[00:26.22]Now I’m paralyzed
[00:28.38]Still stuck in that time when we called it love
[00:33.22]But even the sun sets in paradise
[00:38.38]I’m at a payphone
[00:40.34]Hey I just met you
[00:42.14]And this is crazy
[00:44.63]But here’s my number
[00:47.10]So call me maybe
[00:49.33]It’s hard to look right
[00:51.54]At you baby
[00:54.91]Here’s my number
[00:57.55]I’m at a payphone trying to call home
[01:01.85]All of my change I spent on you
[01:06.78]Where have the times gone
[01:09.80]Baby it’s all wrong
[01:11.46]Where are the plans we made for two
[01:15.82]If happy ever after did exist
[01:20.41]I would still be holding you like this
[01:25.40]All those fairy tales are full of it
[01:29.91]One more stupid love song I’ll be sick
[01:35.86]Yeah falling from cloud nine
[01:42.44]Crashing from the high
[01:48.69]Letting go tonight
[01:54.79]Falling from cloud nine
[02:00.41]Star-ships are meant to fly
[02:04.20]Hands up and touch the sky
[02:08.20]Let’s do this one last time
[02:12.30]Let’s do this one more time
[02:16.20]One more time
[02:18.16]One more time
[02:23.60]Tonight
[02:27.64]We are young
[02:31.50]So let’s set the world on fire
[02:37.30]We can burn brighter
[02:39.87]Than the sun
[02:45.76]Tonight
[02:50.31]We are young
[02:55.43]So let’s set the world on fire
[02:59.70]We can burn brighter
[03:02.46]Than the sun
[03:08.35]Tonight
[03:12.53]Call me maybe at a payphone
[03:14.38]wide awake and standing on
[03:16.10]a star-ship waiting while
[03:17.43]we’re young
[03:18.53]tonight
`,
    '3465201773': `[00:00.00] 作词 : 易家扬
[00:01.00] 作曲 : Gareth.T/Nic Tsui
[00:02.00] 编曲 : Devlin Chen/Gareth.T/曹玮/Nic Tsui/叶崇恩
[00:14.95]绝无仅有的晚安
[00:18.63]月光在万物之上
[00:22.19]我要牵手却没胆量
[00:25.63]没取名字的海滩
[00:29.95]春天被冬天喜欢
[00:33.71]孤独的瞧着远方
[00:37.19]别独自把未来写完
[00:40.59]或许可以说早安
[00:44.35]不敢说从此这两个字 梦里没有倒影
[00:52.15]那半糖的相遇 那微酸的别离
[00:59.07]我们把心动一半 两个人同行的傍晚
[01:06.59]怕只用星光 无法填满
[01:10.59]都别辜负这种喜欢
[01:14.39]于是心动一半
[01:17.79]我这次真的想大喊
[01:21.55]回忆的降落伞 落在手掌上
[01:25.67]没有之一 你是唯一的亮
[01:45.03]时间比蜗牛还慢
[01:48.79]胡扯些昨日勇敢
[01:52.23]不相信我这男子汉
[01:55.59]告白可以那么烂
[01:59.83]爱是个疯字还是疯子 答案沉入海里
[02:07.19]那笑脸的谜语 那哭脸的无题
[02:14.03]我们把心动一半 两个人同行的傍晚
[02:21.59]怕只用星光 无法填满
[02:25.63]都别辜负这种喜欢
[02:29.35]于是心动一半
[02:32.79]我这次真的想大喊
[02:36.55]回忆的降落伞 落在手掌上
[02:40.67]没有之一 你是唯一的亮
[02:47.83]心跳很慢 不想从你的回眸中看到遗忘
[02:59.07]我不怕心动一半 把想你变成新习惯
[03:06.63]拿无声暮光 交换夕阳
[03:10.67]给我一天说出喜欢
[03:14.39]那天心动一半
[03:17.79]哪怕说未来可能困难
[03:22.47]去 等看天亮
[03:25.67]两人一心 牵手心跳沙滩
[03:48.37] 音频工程师 : Chen Chia Ying
[03:48.82] 吉他 : Nic Tsui
[03:49.28] 鼓 : Devlin Chen
[03:49.73] 钢琴 : 叶崇恩
[03:50.19] 人声 : Gareth.T
[03:50.64] 贝斯 : 曹玮
[03:51.09] 母带工程师 : Randy Merrill
[03:51.55] 艺人制作统筹 : Nicholas Cheung
[03:52.00] 吉他录音 : Chen Chia Ying/Shang Po Lin
[03:52.46] 人声录音工程师 : Chen Chia Ying/Shang Po Lin
[03:52.91] 混音师 : Heidi Wang
`,
    '3460493895': `[00:00.000] 作词Lyrics by : 罗言
[00:01.000] 作曲Composition by : 罗言
[00:02.000] 人声编辑Vocal Editor : 罗言
[00:03.000] 和声Backing Vocals by : 罗言
[00:04.000] 编曲Arrangement : LusciousBB/stonesoway
[00:05.000] 制作人Produced by : 罗言
[00:06.000] 录音Recorded by : 罗言
[00:07.000] 录音室Recorded at : Moonbaby Studio
[00:08.000] 混音Mix : ADE陶兴轩
[00:09.000] 母带Mastered : ADE陶兴轩
[00:15.600] 已经习惯有你在我的周围帮我擦掉那颗眼角的泪
[00:23.002] 已经习惯你喜欢的口味竟然我也爱上了辣椒味
[00:30.237] 今年当雪花再来临的时候在你右手边的会是谁
[00:37.606] 已经做好所有该做的准备却还是这样的方式结尾
[00:44.322] 当冷气爬上玻璃窗的瞬间
[00:48.179] 我才发现冬天又来临
[00:51.654] 只不过在一模一样的房间
[00:55.514] 你已经不在我的怀里
[01:14.601] 已经过去了好多个冬天
[01:17.318] 才懂你不在乎我的眼泪
[01:21.730] 我总以为我能掌握好一切
[01:24.795] 到头来全都是我自以为
[01:29.306] 今年当雪花再来临的时候在你右手边的会是谁
[01:36.667] 已经做好所有该做的准备却还是这样的方式结尾
[01:43.367] 当冷气爬上玻璃窗的瞬间
[01:47.345] 我才发现冬天又来临
[01:50.705] 只不过在一模一样的房间
[01:54.460] 你已经不在我的怀里
[02:00.128] 我害怕冬天又来临
[02:03.327] 雪花降落覆盖了过去
[02:07.436] 你身上的味道在过期
[02:10.915] 把你从我的世界抹去
[02:14.804] 我想你握着我的手
[02:18.765] 叫我别怕冬天来临
[02:22.602] 当这首歌又再响起
[02:26.369] 明年冬天我还是唱给你听
[02:44.384] 出品人 : 喜剧哥老关@WhichwayMusic
[02:45.384] 出品 : WhichwayMusic
`,
    '1386259535': `[00:00.000] 作词 : 王恩信Est/二胖u（王訫）
[00:01.000] 作曲 : 王恩信Est/二胖u（王訫）
[00:02.000] 编曲 : TanX
[00:03.000] 混音 : TanX
[00:20.425]hook：
[00:20.675]风浪没平息 我宣告奔跑的意义
[00:25.184]这不是叛逆 我只是淋了一场雨
[00:31.196]没怀疑 燃烧的梦都飞哪去
[00:36.457]问自己 这次我不会放弃
[00:41.217]verse1：
[00:41.969]你是否也和我一样渴望有双翅膀
[00:44.475]但是却一次又一次把自己弄的遍体鳞伤
[00:47.231]你说想要得到你想要的就要飞翔
[00:49.736]却发现自己还没有拥有那种力量
[00:52.491]于是你开始选择与现实做对抗
[00:55.247]开始不断提高歌词的含金量
[00:57.753]每天把想到的韵脚还有flow缠心上
[01:00.007]却发现成功跟努力根本不能同类放
[01:02.764]于是你自暴自弃开始怀疑自己的能力
[01:05.270]每天把自己锁在冰冷的房间里封闭
[01:07.776]躺在床上望着天花板回忆自己的经历
[01:10.532]说自己也能做出让父母骄傲的成绩
[01:13.037]而现在你却不知道应该如何继续
[01:15.543]一个人孤军奋战到底怎么坚持下去
[01:18.048]向往的生活和现实总是有着差距
[01:20.804]难道真的不适合自己应该选择放弃
[01:23.298]你麻木的点上烟放下了一直写歌词的笔
[01:26.054]想着曾经那个桀骜不驯意气风发的自己
[01:28.560]为什么现在开始怀疑选择自暴自弃
[01:31.066]难道你就该这样下去束手自毙
[01:33.573]没有目标的你现在已经厌倦了一切
[01:36.078]仿佛没有了血肉之躯就像一堆冰冷的机械
[01:38.835]你问自己难道这样下去吗 自生自灭
[01:41.590]不我要坚持哪怕在生命最后一行一列
[01:43.594]hook：
[01:43.845]风浪没平息 我宣告奔跑的意义
[01:48.103]这不是叛逆 我只是淋了一场雨
[01:54.117]没怀疑 燃烧的梦都飞哪去
[01:58.626]追着我自己 这次我不会放弃
[02:04.641]verse2
[02:05.142]就这样向前跑吧别去管别人什么样的目光
[02:07.647]自己的命运自己主宰扫平前方一切的路障
[02:10.153]做到听众为你鼓掌有天骄傲的回到故乡
[02:12.157]直到有一天所有人都在模仿看你演出的录像
[02:15.170]你为了说唱已经付出了你的全部
[02:17.425]用自己全部的精力做到百分百的融入
[02:19.930]即使你知道这条路上究竟有多残酷
[02:22.436]但是这就是你想要的即使被别人说成顽固
[02:25.443]你顽强的向前不会再向命运低下头
[02:27.948]做真实的自己不当被现实捆绑的阶下囚
[02:30.810]你说要张开翅膀追寻自己想要的自由
[02:33.315]哪怕只能靠双手每天混迹在街头
[02:35.822]你说自己除了说唱已经一无所有
[02:38.077]只有一套攒下来的设备和桌上的几瓶啤酒
[02:41.084]别人问你这样下去有没有想过以后
[02:43.340]你说迟早一天我会靠说唱将无做有
[02:45.844]你说你就要这样下去没有退路不停继续
[02:48.349]用青春养梦想哪怕花光自己所有的积蓄
[02:51.606]如果准备好就一直向前别留任何疑虑
[02:54.112]证明给所有人看这部电影结局一定是喜剧
[02:56.366]就这样向前飞吧黑暗的最后迎来黎明的曙光
[02:59.373]坚持你要做的就别害怕跌倒和受伤
[03:01.881]现在道路多泥泞未来道路两旁就有多幽香
[03:04.635]总有一天骄傲的告诉所有人老子来自黑龙江
[03:08.893]hook：
[03:09.144]风浪没平息 我宣告奔跑的意义
[03:13.654]这不是叛逆 我只是淋了一场雨
[03:19.669]没怀疑 燃烧的梦都飞哪去
[03:24.931]问自己 这次我不会放弃
`,
    '1426112587': `[00:00.000] 作曲 : AJ张杰
[00:01.000] 作词 : 梁心颐
[00:06.960]编曲：李咏恩
[00:10.673]
[00:13.284]下雨天了怎么办 我好想你
[00:21.164]不敢打给你 我找不到原因
[00:28.469]为什么失眠的声音
[00:32.774]变得好熟悉
[00:35.618]沉默的场景 做你的代替
[00:39.191]陪我等雨停
[00:43.780]期待让人越来越沉溺
[00:50.625]谁和我一样
[00:52.853]等不到他的谁
[00:57.963]爱上你我总在学会
[01:02.203]寂寞的滋味
[01:05.046]一个人撑伞 一个人擦泪
[01:08.772]一个人好累
[01:12.013]怎样的雨 怎样的夜
[01:15.756]怎样的我能让你更想念
[01:19.412]雨要多大
[01:21.302]天要多黑 才能够有你的体贴
[01:27.019]其实 没有我你分不清那些
[01:30.780]差别 结局还能多明显
[01:34.315]别说你会难过
[01:36.935]别说你想改变
[01:41.961]被爱的人不用道歉
[01:46.715]
[02:18.149]期待让人越来越疲惫
[02:24.877]谁和我一样
[02:27.069]等不到他的谁
[02:32.079]爱上你我总在学会
[02:36.389]寂寞的滋味
[02:39.214]一个人撑伞 一个人擦泪
[02:42.926]一个人好累
[02:46.176]怎样的雨 怎样的夜
[02:49.917]怎样的我能让你更想念
[02:53.550]雨要多大
[02:55.460]天要多黑 才能够有你的体贴
[03:01.308]其实 没有我你分不清那些
[03:05.078]差别 结局还能多明显
[03:08.944]别说你会难过
[03:11.125]别说你想改变
[03:16.164]被爱的人不用道歉
[03:21.345]怎样的雨 怎样的夜
[03:24.971]怎样的我能让你更想念
[03:28.637]雨要多大
[03:30.441]天要多黑 才能够有你的体贴
[03:36.389]其实 没有我你分不清那些
[03:39.997]差别 结局还能多明显
[03:43.878]别说你会难过
[03:46.215]别说你想改变
[03:51.176]被爱的人不用道歉
[03:56.003]
[03:57.895]Op：JVR Music Int’l Ltd.
[03:59.181]Op：Alfa Music International Co., Ltd.
[04:00.448]钢琴：李咏恩
[04:01.640]电吉他：陈逸宏、黄正安
[04:02.808]弦乐编写：卢思蒨
[04:03.907]录音工作室：荒原录音室
[04:05.032]人声编辑：Evalia
[04:06.078]混音/母带：Kinshi
[04:07.233]制作统筹：刘子衡
[04:08.254]制作公司：恒星制造所 HX Production
[04:09.294]监制：闫卡夫
[04:10.466]联合监制：叶 震声
[04:11.488]出品：周 家磊  闫卡夫
[04:12.753]经纪公司：纳吉音 Negia Entertainment
[04:13.775]发行公司：纳吉音 Negia Entertainment
[98:59.710]本歌曲来自〖云上工作室〗
[98:59.720]10亿现金激励，千亿流量扶持！
[98:59.729]业务联系：yunmusic_2013@163.com
`,
    '1372060183': `[00:00.00] 作词 : 徐海俏/王勺子
[00:01.00] 作曲 : 徐海俏
[00:10.57]你每天都强求自己挤出
[00:14.57]一个灿烂的笑容
[00:18.57]多少次你受了委屈
[00:21.57]也不敢出声
[00:26.57]让所有流下的眼泪
[00:29.57]都藏进晚风迷人眼的借口
[00:34.57]而你的悲伤正浓
[00:38.57]又有谁懂
[00:42.57]不过是大梦一场空
[00:46.27]不过是孤影照惊鸿
[00:50.57]不过是白驹之过一场梦
[00:54.57]梦里有一些相逢
[00:58.57]有道是万物皆虚空
[01:02.57]有道是苦海最无穷
[01:06.57]有道是人生得意须尽欢
[01:10.57]难得最是心从容
[01:50.57]你每天都要求自己拒绝
[01:54.57]碌碌生活的平庸
[01:58.57]人潮挤散你的孤勇
[02:01.57]只留满夜星空
[02:05.57]让所有月色的朦胧
[02:09.57]都遮住现实里破碎的美梦
[02:14.57]而你的快乐正浓
[02:17.57]坠落在晚风
[02:22.57]不过是大梦一场空
[02:26.27]不过是孤影照惊鸿
[02:30.57]不过是白驹之过一场梦
[02:34.57]梦里有一些相逢
[02:38.57]有道是万物皆虚空
[02:42.57]有道是苦海最无穷
[02:46.57]有道是人生得意须尽欢
[02:50.57]难得最是心从容
[03:26.57]不过是大梦一场空
[03:30.57]不过是孤影照惊鸿
[03:34.57]不过是白驹之过一场梦
[03:38.57]梦里有一些相逢
[03:42.57]有道是万物皆虚空
[03:46.57]有道是苦海最无穷
[03:50.57]有道是人生得意须尽欢
[03:54.57]难得最是心从容
[04:02.382]不过是大梦一场空
[04:06.263]不过是孤影照惊鸿
[04:10.288]不过是白驹之过一场梦
[04:14.188]梦里有一些相逢
[04:18.288]有道是万物皆虚空
[04:22.235]有道是苦海最无穷
[04:26.266]有道是人生得意须尽欢
[04:30.295]难得最是心从容
`,
    '464863017': `[00:00.00] 作曲 : 接个吻，开一枪
[00:01.00] 编曲 : 接个吻，开一枪/SaMZIng
[00:02.00] 制作人 : 接个吻，开一枪
[00:05.00]纯音乐，请欣赏
`,
    '186021': `[00:00.00] 作词 : 方文山
[00:01.00] 作曲 : 周杰伦
[00:02.00] 编曲 : 周杰伦
[00:19.51]亲爱的总有些事没办法教
[00:23.07]表错情的感觉有一点糟
[00:26.41]赖着不走会让人很感冒
[00:29.39]以上这道理我全都了
[00:32.53]我将不该犯的错都默背好
[00:35.86]仔细观察她的喜好
[00:39.26]而我紧绷的外表
[00:40.75]像上紧后的发条
[00:42.33]等她的答案揭晓
[00:45.32]她的睫毛 弯的嘴角
[00:48.49]无预警地对我笑
[00:51.67]没有预兆出乎预料
[00:54.83]竟然先对我示好
[00:57.94]她的睫毛 弯的嘴角
[01:01.16]用眼神对我拍照
[01:04.31]我戒不掉她的微笑
[01:07.42]洋溢着幸福的味道
[01:35.84]她粉嫩清秀的外表
[01:38.37]像是多汁的水蜜桃谁都想咬
[01:42.20]她嘴上亮丽的唇膏
[01:44.74]有一股自信的骄傲我看得到
[01:48.52]她粉嫩清秀的外表
[01:51.20]像是多汁的水蜜桃谁都想咬
[01:54.86]她嘴上亮丽的唇膏
[01:57.41]有一股自信的骄傲我看得到
[02:51.58]她的睫毛 弯的嘴角
[02:54.75]无预警地对我笑
[02:57.88]没有预兆出乎预料
[03:01.07]竟然先对我示好
[03:04.21]她的睫毛 弯的嘴角
[03:07.35]用眼神对我拍照
[03:10.51]我戒不掉她的微笑
[03:13.64]洋溢着幸福的味道
[03:16.79]她的睫毛 弯的嘴角
[03:18.49]无预警地对我笑
[03:19.87]没有预兆出乎预料
[03:21.31]竟然先对我示好
[03:22.97]她的睫毛 弯的嘴角
[03:24.75]用眼神对我拍照
[03:26.16]我戒不掉她的微笑
[03:27.75]洋溢着幸福的味道`,

        '108298': `[00:00.00] 作词 : 林怡凤
[00:00.74] 作曲 : 林俊杰
[00:36.19]话总说不清楚
[00:39.75]该怎么明了
[00:43.62]一字一句像圈套
[00:51.17]旧帐总翻不完
[00:54.98]谁无理取闹
[00:58.34]你的双手甩开
[01:00.71]刚好的微妙
[01:04.10]然后战火再燃烧
[01:11.22]我们背对背拥抱
[01:14.83]滥用沉默在咆哮
[01:18.62]爱情来不及变老
[01:21.65]葬送在烽火的玩笑
[01:26.25]我们背对背拥抱
[01:29.72]真话兜着圈子乱乱绕
[01:34.08]只是想让我知道
[01:37.80]只是想让你知道
[01:41.41]爱的警告
[01:45.71]
[02:04.62]话总说不清楚
[02:49.00]去我的心里走一走在多年以后
[02:53.21]世间对错就好聚难收
[02:57.78]我难过就听歌
[02:59.39]醉着放烟火
[03:01.24]没有人追究我
[03:04.13]去我的心里走一走
[03:07.14]在多年以后
[03:09.22]虚构了一爱人一朋友
[03:13.18]相投的定居了不合则散了
[03:17.42]轰轰烈烈路过三三两两停停走走
`,
    '5257138': `[00:00.00] 作曲 : 周杰伦
[00:01.00] 作词 : 周杰伦
[00:02.00] 编曲 : 屠颖
[00:23.97]半夜睡不着觉把心情哼成歌
[00:29.23]只好到屋顶找另一个梦境
[00:39.99]睡梦中被敲醒我还是不确定
[00:45.53]怎会有动人旋律在对面的屋顶
[00:51.00]我悄悄关上门带着希望上去
[00:56.43]原来是我梦里常出现的那个人
[01:00.60]那个人不就是我梦里
[01:03.67]那模糊的人
[01:05.97]我们有同样的默契
[01:11.56]用天线
[01:12.86]用天线排成爱你的形状hoho
[01:21.20]在屋顶唱着你的歌
[01:23.95]在屋顶和我爱的人
[01:26.56]让星星点缀成最浪漫的夜晚
[01:32.55]拥抱这时刻这一分一秒全都停止
[01:40.74]爱开始纠结
[01:42.88]在屋顶唱着你的歌
[01:45.67]在屋顶和我爱的人
[01:48.40]将泛黄的夜献给最孤独的月
[01:54.44]拥抱这时刻这一分一秒全都停止
[02:02.50]爱开始纠结
[02:05.00]梦有你而美
[02:42.79]半夜睡不着觉把心情哼成歌
[02:48.41]只好到屋顶找另一个梦境
[02:59.21]睡梦中被敲醒我还是不确定
[03:04.73]怎会有动人旋律在对面的屋顶
[03:10.21]我悄悄关上门带着希望上去
[03:15.65]原来是我梦里常出现的那个人
[03:19.79]那个人不就是我梦里
[03:23.15]那模糊的人
[03:25.90]我们有同样的默契
[03:30.59]用天线
[03:31.99]用天线排成爱你的形状hoho
[03:40.50]在屋顶唱着你的歌
[03:42.97]在屋顶和我爱的人
[03:45.67]让星星点缀成最浪漫的夜晚
[03:51.70]拥抱这时刻这一分一秒全都停止
[03:59.90]爱开始纠结
[04:01.88]在屋顶唱着你的歌
[04:04.77]在屋顶和我爱的人
[04:07.51]将泛黄的夜献给最孤独的月
[04:13.56]拥抱这时刻这一分一秒全都停止
[04:21.83]爱开始纠结
[04:24.15]梦有你而美
[04:37.50]让我爱你是谁（是我）
[04:40.20]让你爱我是谁（ 是你）
[04:42.43]怎会有动人旋律环绕在我俩的身边
[04:48.37]让我爱你是谁（是我）
[04:51.15]让你爱我是谁（是你）
[04:53.91]原来是这屋顶有美丽的邂逅
[05:03.79]在屋顶唱着你的歌
[05:07.10]在屋顶和我爱的人
`,
    '399353368': `[00:00.00] 作词 : 林秋离
[00:01.00] 作曲 : 林俊杰
[00:06.76]原谅我这一首
[00:10.50]不为谁而作的歌
[00:13.75]感觉上仿佛窗外的夜色
[00:20.45]曾经有那一刻
[00:23.71]回头竟然认不得
[00:27.42]需要从记忆再摸索的人
[00:34.48]和他们关心的 的地方
[00:40.90]和那些走过的请等一等
[00:50.09]梦为努力浇了水
[00:53.58]爱在背后往前推
[00:56.94]当我抬起头才发觉
[01:00.78]我是不是忘了谁
[01:03.23]累到整夜不能睡
[01:06.76]夜色哪里都是美
[01:10.24]一定有个人
[01:12.08]她躲过避过闪过
[01:15.05]她是谁
[01:21.22]她是谁
[01:29.99]原谅我这一首
[01:33.31]不为谁而作的歌
[01:36.78]感觉上仿佛窗外的夜色
[01:43.16]曾经有那一刻回头
[01:47.13]竟然认不得
[01:50.34]需要从记忆再摸索的人
[01:57.07]和他们关心的 的地方
[02:03.77]和那些走过的
[02:09.60]梦为努力浇了水
[02:13.00]爱在背后往前推
[02:16.31]当我抬起头才发觉
[02:20.13]我是不是忘了谁
[02:22.73]累到整夜不能睡
[02:26.15]夜色哪里都是美
[02:29.65]一定有个人她
[02:31.89]躲过避过闪过瞒过
[02:34.49]她是谁
[02:40.56]她是谁
[02:49.07]也许在真实面对自己才不顾一切
[02:55.69]去探究当初我害怕面对
[03:03.96]梦为努力浇了水
[03:07.69]爱在背后往前推
[03:10.91]当我抬起头才发觉
[03:14.89]我是不是忘了谁
[03:17.60]累到整夜不能睡
[03:20.92]夜色哪里都是美
[03:24.17]一定有个她
[03:26.49]躲过避过闪过瞒过
[03:29.09]她是谁
[03:35.45]她是谁
`,
    '2751381348': `[00:00.24]黑夜问白天 (Live) - 林俊杰/胡彦斌
[00:02.12]词：易家扬
[00:02.87]曲：林俊杰
[00:16.35]半天上的秃鹰那张脸
[00:23.30]半生中的记忆在盘旋
[00:30.48]第五十三天后的日夜线
[00:40.35]等黑夜问白天
[00:42.32]能不能赦免 灰色的人间
[00:47.44]别交换吧日夜
[00:49.42]冰封的眼泪 一滴就很咸
[00:54.66]来自暮光的 明信片
[00:58.86]它无声无色无言
[01:02.71]翻过山巅跟我扮鬼脸
[01:09.00]但黑夜恨白天
[01:10.90]拼命的往前 听不到救援
[01:16.61]命运太疯癫 每一眨眼 都很玄
[01:23.79]那对逆光中的黑雁
[01:27.35]也飞过去老远
[01:31.37]等再见不如说一次再见 挑一天
[02:09.00]皮肤之下的瘀青渗着血
[02:16.00]细胞之中的绝望在喊冤
[02:23.16]被五十三天的孤单抽一鞭
[02:29.60]等黑夜问白天
[02:31.38]能不能赦免 灰色的人间
[02:36.50]别交换吧日夜
[02:38.40]冰封的眼泪 一滴就很咸
[02:43.75]来自暮光的 明信片
[02:47.73]它无声无色无言
[02:51.61]翻过山巅跟我扮鬼脸
[02:57.85]喊黑夜吻白天
[02:59.71]谢谢了时间 弄红了双眼
[03:05.49]往事的光圈 每一瞬间 都很绝
[03:12.60]那跑过去的昼夜 是孤独的修炼
[03:19.80]说再见不如忘掉能再见
[03:26.28]在半空中真好 不会吵 人少
[03:33.50]却看得到那些近在天边的风暴
[03:40.69]黑夜吻白天
[03:42.52]谢谢了时间 弄红了双眼
[03:48.21]往事的光圈 每一瞬间 都很绝
[03:55.34]那跑过去的昼夜 是孤独的修炼
[04:02.53]说再见不如忘掉能再见
[04:17.40]今天
`,
    '26305536': `[00:00.00] 作词 : 林秋离
[00:01.00] 作曲 : 林俊杰
[00:02.00] 编曲 : 蔡政勋/陈建玮
[00:03.00] 制作人 : 林俊杰/许环良
[00:29.09]阳光越过窗沿 我在阴影里面
[00:38.46]才过正午十三点 就漆黑一片
[00:43.63]没有人看得见
[00:48.65]我心深处的阴暗面
[00:54.60]只能眺望东边 你的世界太远
[01:03.79]撑到想象的极限 幸福有多甜
[01:08.97]可黑夜已吞噬我
[01:13.97]就是拉不到你的手
[01:21.13]因为我活在西边
[01:23.55]只拥有半个白天
[01:26.77]一到午后夜色就蔓延
[01:31.44]虽然和你面对面
[01:34.12]却看不到我的脸
[01:37.22]感觉到你不安的视线
[01:41.44]在西界的那一边
[01:44.02]只能有半个白天
[01:47.25]暗自祈祷上天的垂怜
[01:51.79]在长夜的边缘
[01:54.44]给我一丝光线
[01:57.38]让你能多看我一眼
[02:00.03]
[02:23.93]
[02:26.34]只能眺望东边 你的世界太远
[02:35.68]撑到想象的极限 幸福有多甜
[02:40.97]可黑夜已吞噬我
[02:45.94]就是拉不到你的手
[02:52.94]因为我活在西边
[02:55.65]只拥有半个白天
[02:58.74]一到午后夜色就蔓延
[03:03.43]虽然和你面对面
[03:06.06]却看不到我的脸
[03:09.10]感觉到你不安的视线
[03:13.36]在西界的那一边
[03:15.97]只能有半个白天
[03:19.07]暗自祈祷上天的垂怜
[03:23.81]在长夜的边缘
[03:26.36]给我一丝光线
[03:29.36]让你能多看我一眼
[03:37.67]哦~哦~
[03:41.68]因为我活在西边
[03:43.94]只拥有半个白天
[03:47.28]一到午后夜色就蔓延
[03:51.85]虽然和你面对面
[03:54.80]看不到我的脸
[03:57.66]感觉到你不安的视线
[04:03.00]哦~~哦~~
[04:07.88]暗自祈祷上天的垂怜
[04:12.43]在长夜的边缘
[04:14.84]给我一丝光线
[04:17.83]让你能多看我一眼
[04:26.40]`,
    '5254815': `[00:00.000] 编曲 : 彭程
[00:00.346] 作词 : 薛之谦
[00:00.692] 作曲 : 薛之谦
[00:01.040]雪下地那么深 下得那么认真
[00:06.290]倒映出我躺在雪中的伤痕
[00:10.240]
[00:23.750]夜深人静 那是爱情
[00:33.040]偷偷地控制着我的心
[00:36.020]提醒我 爱你要随时待命
[00:40.010]
[00:42.220]音乐安静 还是爱情啊
[00:51.160]一步一步吞噬着我的心
[00:54.500]爱上你 我失去了我自己
[00:58.920]
[01:00.170]爱得那么认真 爱得那么认真
[01:05.600]可还是听见了你说不可能
[01:09.610]已经十几年没下雪的上海
[01:13.010]突然飘雪
[01:14.810]就在你说了分手的瞬间
[01:18.510]雪下得那么深 下得那么认真
[01:23.880]倒映出我躺在雪中的伤痕
[01:28.460]我并不在乎自己
[01:30.380]究竟多伤痕累累
[01:33.070]可我在乎今后你有谁陪
[01:37.840]
[02:04.490]音乐安静 还是爱情啊
[02:13.370]一步一步吞噬着我的心
[02:16.660]爱上你 我失去了我自己
[02:21.330]
[02:22.440]爱得那么认真 爱得那么认真
[02:27.860]可还是听见了你说不可能
[02:31.880]已经十几年没下雪的上海
[02:35.290]突然飘雪
[02:37.060]就在你说了分手的瞬间
[02:40.770]雪下得那么深 下得那么认真
[02:46.160]倒映出我躺在雪中的伤痕
[02:50.740]我并不在乎自己
[02:52.610]究竟多伤痕累累
[02:55.390]可我在乎今后你有谁陪
[03:00.440]
[03:01.490]爱得那么深 爱得那么认真
[03:06.780]可还是听见了你说不可能
[03:10.730]已经十几年没下雪的上海
[03:14.100]突然飘雪
[03:15.930]就在你说了分手的瞬间
[03:19.480]雪下得那么深 下得那么认真
[03:25.000]倒映出我躺在雪中的伤痕
[03:29.590]我并不在乎自己
[03:31.490]究竟多伤痕累累
[03:34.210]可我在乎今后你有谁陪
[03:39.080]
[03:40.540]爱得那么深 比谁都认真
[03:45.480]可最后还是只剩我一个人
[03:50.110]漫天风雪请别再把我的眼泪擦去
[03:54.850]毕竟那是我最爱的女人
[04:00.130]毕竟我曾是她深爱的人
[04:10.260]`,
    '1468114204': `[00:00.00] 作词 : 李荣浩
[00:01.00] 作曲 : 李荣浩
[00:30.15]电视一直闪
[00:33.66]联络方式都还没删
[00:37.65]你待我的好
[00:41.20]我却错手毁掉
[00:44.66]也曾一起想
[00:48.31]有个地方睡觉吃饭
[00:52.40]可怎么去熬 日夜颠倒连头款也凑不到
[00:59.66]墙板 被我砸烂 到现在还没修
[01:06.50]一碗热的粥 你怕我没够 都留一半带走
[01:13.24]给你形容 美好今后你常常眼睛会红
[01:21.23]原来心疼我 我那时候不懂
[01:27.67]假如我年少有为不自卑
[01:32.15]懂得什么是珍贵
[01:34.65]那些美梦
[01:38.33]没给你 我一生有愧
[01:42.31]假如我年少有为 知进退
[01:46.00]才不会让你替我受罪
[01:50.15]婚礼上 多喝几杯
[01:53.65]和你现在那位
[02:00.17]
[02:27.20]也曾一起想
[02:30.33]有个地方睡觉吃饭
[02:33.68]可怎么去熬 日夜颠倒连头款也凑不到
[02:41.32]墙板 被我砸烂 到现在还没修
[02:48.32]一碗热的粥 你怕我没够 都留一半带走
[02:54.66]给你形容 美好今后你常常眼睛会红
[03:02.66]原来心疼我 我那时候不懂
[03:09.17]假如我年少有为不自卑
[03:13.87]懂得什么是珍贵
[03:16.20]那些美梦
[03:20.24]没给你 我一生有愧
[03:24.31]假如我年少有为 知进退
[03:28.14]才不会让你替我受罪
[03:32.42]婚礼上 多喝几杯
[03:35.44]和你现在那位
[03:42.31]假如我年少有为不自卑
[03:46.77]尝过后悔的滋味
[03:49.11]金钱地位
[03:52.68]搏到了却好想退回
[03:56.66]假如我年少有为 知进退
[04:01.09]才不会让你替我受罪
[04:04.69]婚礼上 多喝几杯
[04:08.23]和你现在那位
[04:15.10]在婚礼上 多喝几杯
[04:19.00]祝我年少 有为
[04:28.33]
[04:34.19] 人声 : Ronghao Li`,
    '3404238777': `[00:00.00] 作词 : 王以太/艾热 AIR
[00:01.00] 作曲 : 王以太/艾热 AIR
[00:02.00] 制作人 : 王以太/艾热 AIR/卡斯/LusciousBB
[00:21.87]诚实会让我讨厌你的话诚实的像是胶片
[00:25.89]爱你像不停发烧你用行动在为我的炎症消炎
[00:29.67]消磨了很多力气但我的青春已不值一提
[00:33.63]我只想在你欠我的账本上再狠狠的记上一笔
[00:37.50]你是我情话的由来
[00:39.36]而我是你情话的韭菜
[00:41.43]自愿暴露给你的答案早已经经不起任何的修改
[00:45.27]陷入了泥潭我心里面明白也斗争过
[00:49.17]失衡的棋盘我也只能参考你修正我
[00:53.10]参考你修正我
[00:54.57]比自己找出口有用的多
[00:56.55]但是你关上灯一盏一盏
[00:58.53]演绎的剧情是《一半一半》
[01:00.66]一半是憧憬一半是回忆
[01:02.55]继续下去也是差不多
[01:04.41]最后也没有圆满的段落
[01:06.36]直到连电话也打不通
[01:08.37]每朵黎明的乌云
[01:09.75]都像在对我不停的提醒
[01:11.73]他们说如果你再不放手
[01:13.62]身边的笑脸都变成泥泞
[01:15.60]我说心碎的揣测
[01:17.58]快乐过廉价的快乐
[01:19.53]假装能凝视你眼睛
[01:21.30]你善意的谎言我相信
[01:26.58]但你是一个 heartbreaker sundowner
[01:28.14]多希望是你周旋着我妥协着
[01:34.47]但最后却是言语刺骨手冰冷
[01:38.82]我无法感谢你嘴里的同情
[01:42.24]多希望你是 gold digger mindseeker
[01:46.05]是你对我在索取着罗列着
[01:50.07]但现实却是我无法让你兴奋
[01:54.57]你连被追求都难以配合 是谁的错
[02:18.00]可能吧恍若一场短暂又绚烂的烟花
[02:23.88]过客是注定陌路像宿命有偏差
[02:27.69]倾尽一切还被戏谑我不强求
[02:31.23]挽留无效感受不到手心残余温柔
[02:34.83]幻觉是相濡以沫却都耐不住磕碰
[02:38.07]目光所及都隐着痛困于过往不醒的梦
[02:42.00]爱若要被命运捉弄 又何必让心波动
[02:46.56]终究还是落空下一个又会是谁
[02:50.19]往昔的点点滴滴永久于彼此的影子里留下了烙印
[02:54.60]承诺它奄奄一息重演着相似的剧情变泡影
[02:58.53]以为海面在暴风雨还有你理解
[03:02.40]回忆无声肆虐侵略虚无的每一夜
[03:07.38]一眼万年只是我以为
[03:11.04]自卑蔓延着早将我击退
[03:14.73]所以不再问原因不奢求怜悯
[03:17.22]凝视你眼睛
[03:18.45]善意的谎言也终将尽
[03:23.70]但你是一个 heartbreaker sundowner
[03:24.90]多希望是你
[03:28.86]周旋着妥协着
[03:31.47]但最后却是言语刺骨
[03:34.26]手冰冷
[03:35.85]我无法感谢你嘴里的同情
[03:39.21]多希望你是 gold digger mindseeker
[03:43.08]是你对我在索取着罗列着
[03:47.04]但现实却是
[03:48.36]我无法让你兴奋
[03:51.69]你连被追求都难以配合 是谁的错
[03:55.77]像灰色的天空还没下雨
[03:59.85]我远远看着你暂时还没靠近
[04:03.72]期待我吐的烟能够将你抱紧
[04:07.65]你还没成为我生命里的教训
[04:11.46]但雨总会落下
[04:13.68]一滴一滴
[04:15.57]湖面涟漪让我看不清了倒影
[04:19.56]我的心里话终究让你扫兴
[04:23.19]你是我永远唱不上去的高音
[04:45.73] 编曲 : LusciousBB/卡斯
[04:46.35] 吉他 : 毕研财
[04:46.98] 录音 : LusciousBB
[04:47.60] 混音 : 小武
[04:48.23] 母带 : 小武
[04:48.85] 发行统筹 : 王子/pshone/舒丽园
[04:49.48] 营销 : 戴欣怡/ayu阿油
[04:50.10] 监制 : 王璟`,
    '1927693793': `[00:00.00] 作词 : h3R3
[00:01.00] 作曲 : h3R3
[00:02.00] 制作人 : h3R3
[00:03.00] 编曲 : DiESi
[00:15.65]让我捡起散落的片段
[00:17.53]那些在我脑海错乱的片段
[00:19.30]你出现的那刻时间在变慢
[00:21.51]我承认我还是会因为你而心动
[00:23.96]我输的太彻底
[00:25.26]像是迷宫逃不出的Memories
[00:27.13]没人教我怎么才能忘了你
[00:29.19]你的每句抱歉都能将我彻底打碎
[00:33.59]我和陌生人还有着什么差别
[00:37.56]将我困住的全都是你的画面
[00:41.65]谁又能代替你来将我麻醉
[00:47.17]你给的思念在悄悄作痛
[00:50.73]仅剩的执念在偷偷陨落
[00:54.77]可笑的誓言还剩下什么
[00:58.70]别让我那么狼狈
[01:03.63]撕碎那些你给的Memory
[01:05.70]将我彻底困住的Memory
[01:07.64]那些让我上瘾的Memory
[01:11.56]撕碎那些你给的Memory
[01:13.71]将我彻底困住的Memory
[01:15.65]那些让我上瘾的Memory
[01:21.25]就当作是我把这段美好破坏
[01:24.09]是我忽略掉你的依赖
[01:25.96]是我以为你可以被替代
[01:28.17]是我以为你还对我抱有期待
[01:30.15]你转身离开留下的背影
[01:32.07]是我最想删除的场景
[01:34.04]用尽全力挽留不住的你
[01:36.72]可明明最曾爱你的是我
[01:40.70]明明最曾在意的是我
[01:44.76]明明被遗落的是我
[01:48.73]可是我偏又不舍得
[01:57.30]明明我却又不舍得
[02:01.59]可是我偏又不舍得
[02:05.58]我却又不舍得
[02:09.69]撕碎那些你给的Memory
[02:11.72]将我彻底困住的Memory
[02:13.64]那些让我上瘾的Memory
[02:17.73]撕碎那些你给的Memory
[02:19.67]将我彻底困住的Memory
[02:21.67]那些让我上瘾的Memory
[02:25.64]撕碎那些你给的Memory
[02:27.65]将我彻底困住的Memory
[02:29.65]那些让我上瘾的Memory
[02:33.63]撕碎那些你给的Memory
[02:35.69]将我彻底困住的Memory
[02:37.71]那些让我上瘾的Memory
[02:41.39]监制：h3R3刘清云
[02:41.73]弦乐编写：胡静成/h3R3刘清云
[02:42.20]弦乐监制：胡静成
[02:42.55]弦乐：国际首席爱乐乐团
[02:42.96]弦乐录音：王小四@金田录音棚
[02:43.30]人声录音：Tim姜皓天@Studio21A
[02:43.64]音乐制作助理：谭玉堂
[02:43.98]和声编写：h3R3刘清云
[02:44.30]和声：h3R3刘清云
[02:44.66]音频编辑：h3R3刘清云
[02:44.97]混音师：h3R3刘清云
[02:45.29]母带工程师：h3R3刘清云
[02:45.58]混音工作室：1337MUSIC
[02:45.92]母带工作室：1337MUSIC`,
    '2712645752': `[00:00.00] 作词/作曲 : 彭磊
[00:01.00] 制作人/编曲 : 彭磊/旅行团乐队
[00:02.00] 主唱 : 彭磊/孔一蝉
[00:03.00] 吉他/贝斯 : 黄子君
[00:04.00] 鼓 : 徐彪
[00:05.00] 键盘 : 韦伟
[00:06.00] 录音 : 李越/祝薇
[00:07.00] 混音/母带 : 小武
[00:08.00] 录音棚 : 野火春风
[00:09.00] 混音棚 : Sync Studio
[00:10.00] OP : 硬地加速（北京）文化科技有限公司
[00:11.00] SP : 硬地加速（北京）文化科技有限公司
[00:22.43]年轻的你 还在叹息 为何不向荒野走去
[00:30.15]空空行囊 空的心灵 空时光怕无人同行
[00:37.91]像一只郊外的狐狸 孤独中欢愉
[00:44.78]走入深深 山谷 忽然下起 空山的灵雨
[00:52.92]打湿的外衣 又开始想你
[01:00.99]回想和你 在这城中陋室 倾听着风雨
[01:08.46]人间在下雨 迷乱的诗意
[01:34.83]年轻的你 还在叹息 为何不向荒野走去
[01:41.86]空空行囊 空的心灵 空时光怕无人同行
[01:49.81]像一只郊外的狐狸 孤独中欢愉
[01:56.83]走入深深 山谷 忽然下起 空山的灵雨
[02:04.61]打湿的外衣 又开始想你
[02:12.59]回想和你 在这城中陋室 倾听着风雨
[02:20.75]人间在下雨 迷乱的诗意
[02:28.42]一直在下雨
[02:37.24]一直在想你
[02:41.00]不停的想你
`,
    '1918576268': `[00:00.00] 作词 : 罗言
[00:01.00] 作曲 : 罗言
[00:15.63] 出品：网易飓风
[00:15.63] 营销：网易飓风
[00:15.63] OP：唯迹文化
[00:15.63] 爱上了一个人眼睛不说谎
[00:18.89] 眼泪总偷偷的躲在眼眶
[00:22.90] 感情是珍惜 其实名为互相
[00:26.40] 中途离场就会独自悲伤
[00:29.66] 我好像做到了我想要的样子
[00:35.67] 但却不能够再为你唱一首歌
[00:39.17] 唉 无休止的黄昏
[00:46.18] 想起我的时候你总会说
[00:49.93] 我们一起去海边走走
[00:54.43] 粉色的天配软绵绵的云朵
[00:57.68] 几千公里也不算太颠簸
[01:01.18] For tonight
[01:03.95] 你也想我了但是你不说
[01:09.20] 悲伤海
[01:12.71] 就像颗流星从这夜空划过
[01:16.47] just for tonight
[01:20.73] 我不懂你的心思不想去猜
[01:24.23] 而现在
[01:28.50] 我做的一切好像都是应该
[01:32.51] 破镜如果不能被重圆治好
[01:36.77] 感情就会从裂缝中溜掉
[01:40.27] 分开时用最恶毒的话争吵
[01:45.53] 爱她下雪也宁愿光着脚
[02:03.65] 在这座城市里 我们的记忆
[02:07.67] 不停变换扮演不同角色
[02:11.43] 那些猛烈的情绪 盘踞在我心底
[02:15.43] 在我脑海上演不同坎坷
[02:20.19] just for tonight
[02:22.95] 我不懂你的心思不想去猜
[02:26.95] Just for tonight
[02:31.21] 我做的一切好像都是应该
`,
    '2026224214': `[00:00.00] 作词 : Capper/罗言
[00:01.00] 作曲 : Capper/罗言
[00:02.00] 编曲 : IOF
[00:03.00] 混音 : 刘城函
[00:04.00] 母带 : 张步若 @RSS
[00:11.21]
[00:18.63]你说我自以为是
[00:20.84]可怜像扑火飞蛾
[00:23.18]任凭无用的勇敢将我淹没
[00:27.96]这漩涡深不见底
[00:30.33]蜕去勉强的外壳
[00:32.83]你充满防备的样子不像我
[00:36.81]
[00:37.30]会不会太久
[00:39.38]久到这结果
[00:41.55]明明我想要却不敢对你说
[00:46.92]我好想放手
[00:49.00]却幻想太多
[00:51.57]悲叹你不是世上另一个我
[00:57.24]
[00:57.57]我愿把胸膛解剖
[00:59.33]公开脆弱的结构
[01:01.55]有在跳动的血肉
[01:03.93]别再只丢我骨头
[01:06.36]
[01:09.08]在这么冷的天
[01:11.21]别离我那么远
[01:13.90]再靠近我一点
[01:15.65]
[01:16.44]可是雪啊 飘进双眼
[01:19.23]看不见你皎白的谎言
[01:21.56]心甘情愿囚禁在深渊
[01:24.06]舔舐着伤口和刀尖
[01:26.18]
[01:26.49]可是雪啊 飘进双眼
[01:28.73]看不见你皎白的谎言
[01:31.35]心甘情愿囚禁在深渊
[01:33.55]烧一捧雪花做硝烟
[01:35.67]
[01:36.03]为什么抿下嘴唇尝起来像铁锈
[01:39.94]神经的恐慌和不安哪个会先走
[01:44.75]我怕这沼泽死水就要将我淹没
[01:49.66]求你能拉住我 就算只有几分钟
[01:54.08]
[01:54.59]快要变成玩偶
[01:56.71]可以随意玩弄
[01:59.25]别管我感受
[02:01.71]想要和你联手
[02:04.22]
[02:04.56]我愿把胸膛解剖
[02:06.53]公开脆弱的结构
[02:08.63]有在跳动的血肉
[02:11.34]别再只丢我骨头
[02:13.47]
[02:15.86]在这么冷的天
[02:18.67]别离我那么远
[02:20.94]再靠近我一点
[02:23.04]
[02:23.56]可是雪啊 飘进双眼
[02:26.25]看不见你皎白的谎言
[02:28.76]心甘情愿囚禁在深渊
[02:31.04]舔舐着伤口和刀尖
[02:33.23]
[02:33.67]可是雪啊 飘进双眼
[02:35.90]看不见你皎白的谎言
[02:38.38]心甘情愿囚禁在深渊
[02:40.79]烧一捧雪花做硝烟
`,
    '865632948': `[00:00.000] 作词 : Kirsty刘瑾睿
[00:01.000] 作曲 : Kirsty刘瑾睿
[00:06.840]出品：网易音乐人 X 网易青云LAB
[00:18.840]落叶无归根 单丝不成线
[00:27.710]无所寄托 亦无心流浪
[00:36.570]你把红豆赠我不如写我一首歌
[00:44.240]落款你的名字 工整又好看
[00:52.470]若把你比作歌
[00:57.530]你便是那高山流水
[01:02.150]佳人伴舞 天地伴舞
[01:07.150]绝弦的美
[01:10.190]若把你比作歌
[01:15.280]歌写的我缠绵悱恻
[01:19.920]恒顺众生 迁走我魂
[01:24.770]绝弦的美
[01:47.660]落叶无归根 单丝不成线
[01:56.540]有嘴无心 亦有才无命
[02:05.410]不一起看星星 星星它亮有什么用
[02:13.240]你我矢志不渝 举案又齐眉
[02:21.360]若把你比作歌
[02:26.420]你便是那高山流水
[02:31.000]佳人伴舞 天地伴舞
[02:35.990]绝弦的美
[02:39.210]若把你比作歌
[02:43.960]歌写的我缠绵悱恻
[02:48.700]恒顺众生 迁走我魂
[02:53.820]绝弦的美
[02:57.740]恒顺众生 迁走我魂
[03:02.700]绝弦的美
[03:05.500]编曲:周成
[03:05.900]吉他:周成
[03:06.300]录音/混音:周成@1019Studio
[03:06.700]统筹：陈莹
[03:07.100]营销推广：牛雪吟/罗旭/黄嘉慧
[03:07.500]推广协力：朱烨琳/郭莹/黄清钦
[03:07.900]出品人：唐晶晶
`,
    '386844': `[00:00.000] 编曲 : 万能青年旅店
[00:01.000] 作词 : 姬赓
[00:02.000] 作曲 : 董亚千/万能青年旅店
[00:03.000] 制作人 : 董亚千
[00:46.290]傍晚6点下班 换掉药厂的衣裳
[00:55.880]妻子在熬粥 我去喝几瓶啤酒
[01:05.698]如此生活30年 直到大厦崩塌
[01:15.988]云层深处的黑暗啊 淹没心底的景观
[01:26.280]
[01:50.390]在八角柜台 疯狂的人民商场
[01:58.590]用一张假钞 买一把假枪
[02:08.400]保卫她的生活 直到大厦崩塌
[02:19.590]夜幕覆盖华北平原 忧伤浸透她的脸
[02:28.590]
[02:51.999]河北师大附中 乒乓少年背向我
[02:59.528]沉默的注视 无法离开的教室
[03:10.990]生活在经验里 直到大厦崩塌
[03:20.600]一万匹脱缰的马 在他脑海中奔跑
[03:30.800]
[04:13.190]如此生活30年 直到大厦崩塌
[04:22.590]一万匹脱缰的马 在他脑海中奔跑
[04:32.969]如此生活30年 直到大厦崩塌
[04:42.958]云层深处的黑暗啊 淹没心底的景观
[04:52.899]`,
    '1303027499': `[00:00.00] 编曲 : 高原/陈恒冠
[00:00.70] 作词 : 高原/陈恒冠
[00:01.40] 作曲 : 陈恒冠
[00:02.10]编曲：陈恒冠
[00:06.97]
[00:13.58]从前我的另一边
[00:18.14]通往凌晨的街
[00:21.44]空无一人的世界
[00:26.89]行影匆匆这些年
[00:31.23]期望从未破灭
[00:34.69]默不作响的时间
[00:40.73]最好的人注定会到身边
[00:47.23]孤注一掷的执念
[00:53.84]我终将看到你身影逆光 出现
[01:06.64]等这一切 都被你了解 十指错落相牵
[01:20.29]跨越时间 再没有分别 携手走过明天
[01:45.78]雨后路人化鱼鲔
[01:50.29]欢愉游跃摇曳
[01:52.89]灿烂一抱的世界
[01:59.62]光芒捧起你的脸
[02:03.33]我飞在云层间
[02:06.63]狂奔向你不停歇
[02:12.78]你说最好的人会到身边
[02:19.33]此刻我也这样想
[02:25.94]你终将看到我最美模样 出现
[02:38.89]等这一切 都被你了解 十指错落相牵
[02:52.19]跨越时间 再没有分别 携手走过明天
[03:05.35]总会有些 幸运会出现 我等待这一天
[03:18.59]总有艰险 哪怕是谎言 我等待你出现
[03:31.73]等这一切 都被你了解 十指错落相牵
[03:44.88]跨越时间 再没有分别 携手走过明天
[03:57.70]等这一切 都被你了解 十指错落相牵
[04:11.25]跨越时间 总会有一天 你出现我身边
[04:12.25]
[04:13.25]混音：陈恒家
[04:14.25]封面：水吉
[04:15.25]监制：1991与她
`,
    '2707033683': `[00:00.00] 作曲 : Hayden Robert Hubers/Micah Premnath
[00:01.00] 作词 : 林月花/陈羽章
[00:02.00] 制作 : Joker Liu
[00:03.00] 制作人 : 夫耶 by Foye the Second
[00:04.00] 配唱制作人 : 刘天鸿
[00:13.38]回忆美好 怀念昨天虚耗
[00:17.70]浪漫 能漠视命运衰老
[00:24.05]放心拥抱
[00:25.77]太空仿佛心太空 未懂苦恼
[00:30.05]坠入良夜 极漫长轨道
[00:35.25]恒星再未碰到
[00:42.41]于对岸共舞 单人舞
[00:46.02]航海家说 风浪爱得浮躁
[00:50.45]转转角度
[00:52.95]我吻你吻上太空
[00:56.83]逃离人间的黑洞
[01:01.52]摇摇头 别说话
[01:03.81]抬头望 十字星 发个梦
[01:09.18]陪你再放弃太空
[01:13.36]迎沿途风吹草动
[01:17.59]来寻回落单的心
[01:19.96]和幻想声音
[01:21.42]随回忆再动容
[01:25.82]凭回忆治剧痛
[01:32.06]谁都知 年月日在出错
[01:35.30]但至少你也讲
[01:37.28]从未遗憾这趟
[01:44.45]来讲 只要讲 在想我
[01:47.41]便能将最初记忆
[01:49.77]尽情地释放
[01:53.85]童话世界撞破
[02:01.18]于对岸共舞 单人舞
[02:04.48]航海家说 风浪爱得浮躁
[02:08.86]转转角度
[02:11.52]我吻你吻上太空
[02:15.41]逃离人间的黑洞
[02:20.03]摇摇头 别说话
[02:22.48]抬头望 十字星 发个梦
[02:27.83]陪你再放弃太空
[02:32.01]迎沿途风吹草动
[02:36.11]来寻回落单的心
[02:38.73]和幻想声音
[02:40.23]随回忆再动容
[02:44.39]凭回忆治剧痛
[02:46.62]灯塔上 共你双人舞
[02:54.21]航海家说 风浪眷恋怀抱
[03:02.24] 编曲 : 陈宸江
[03:02.55] 人声编辑 : 刘天鸿
[03:02.86] 混音/母带 : 刘天鸿
[03:03.17] 音乐企划 : 王梦菲
[03:03.48] 制作统筹 : 魏昊然
[03:03.80] 版权统筹 : M MATHEW DANIEL/马骏/顾史远
[03:04.11] 文案 : 泓溪
[03:04.42] 音乐营销 : 欧阳慧琳/廖铭彤
[03:04.73] 宣发团队 : 栗子/咖喱/60
[03:05.04] 出品人 : 夫耶 by Foye the Second
[03:05.36] 总监制 : 黄俊
[03:05.67] 总策划 : 曾舜晞
[03:05.98] 监制 : 镜子
[03:06.29] 特别企划 : Studio JOSEPH x Foye the Second x 网易·云上工作室
[03:06.60] 制作&宣发公司 : 嬉耳恭听 x 网易·云上工作室
[03:06.92] 联合出品 : 嬉耳恭听 x 网易·云上工作室
`,
    '2749430424': `[00:16.92]让我占有你
[00:18.93]让我占有你在你最好的年纪
[00:22.59]趁一切还崭新
[00:25.17]让我占有你占有你干净的心
[00:29.25]温柔的声音
[00:30.78]和完美柔软你的身体
[00:35.58]身体里我全部的曾经
[00:41.07]曾经
[00:50.28]让我占有你
[00:52.23]撕碎你然后像风握在我手里
[00:56.10]抱着我像空气
[00:58.56]想把你收集
[01:00.48]泡你在福尔马林盯着你意淫
[01:04.23]下半生的每个夜里
[01:09.00]夜里你湿润赤裸
[01:11.67]你眼睛吞了我
[01:23.52]山海的浩瀚
[01:25.47]宇宙的浪漫
[01:27.15]都在我内心翻腾
[01:29.46]在推着我前进
[01:31.74]移动的森林
[01:33.60]伴着我行
[01:34.98]对我眨眼睛
[01:40.02]要陪你上岸
[01:41.94]别的都不管
[01:43.86]我要逆世界而行
[01:46.11]我要化成灰烬
[01:48.18]把你的路铺平
[02:30.48]我只属于你
[02:32.46]我只属于你在这短暂的生命
[02:36.09]随你自由来去
[02:38.79]我只属于你
[02:40.80]我大脑我的身体都要你住进
[02:44.37]要你把我灵魂榨取
[02:49.17]我的浪漫和极端都拿去
[02:54.72]慢慢品
[03:03.87]我只属于你
[03:05.85]赞美你包容你都是我的使命
[03:09.69]用一生去执行
[03:12.12]想现在死去
[03:14.19]时光记住我此刻坚决和笃定
[03:17.94]让你永远觉得安心
[03:22.50]世界纵然不会为此而停
[03:28.14]但增添你美丽
[03:36.84]山海的浩瀚
[03:38.79]宇宙的浪漫
[03:40.68]都在我内心翻腾
[03:43.11]在推着我前进
[03:45.30]移动的森林
[03:47.13]伴着我行
[03:48.48]对我眨眼睛
[03:53.46]要陪你上岸
[03:55.50]别的都不管
[03:57.39]我要逆世界而行
[03:59.73]我要化成灰烬
[04:01.77]把你的路铺平
[04:44.66] 作词Lyrics by : 陈粒
[04:44.97] 作曲Composed by : 陈粒
[04:45.29] 制作人Produced &Music Arranged by：the band
[04:45.60] 统筹制作人Coordinating Producer：黄子健
[04:45.91] 鼓Drums by：景帅
[04:46.22] 吉他Guitars by：Nick曾令伟
[04:46.53] 贝斯Bass by：花椰菜
[04:46.85] 键盘Keyboard by：段柏翥 
[04:47.16] 人声录音Vocals Recorded by：陈粒@A26录音棚
[04:47.47] 器乐录音Instruments Recorded by：刘芒/马艺珊@DBZ1987.BEIJING 
[04:47.78] 音频编辑Audio Edited by：刘璋/马艺珊
[04:48.09] 混音制作Mixed by：杨尚衡/刘璋
[04:48.41] 母带工程Mastered by：刘明生@Miaosound Studio
[04:48.72] OP/SP/出品：北京有此山文化传媒有限公司
[04:49.03] 出品人/总策划：奚韬
[04:49.34] © 版权所有，未经许可请勿使用
`,
    '1412559986': `[00:00.00] 作词 : 季知拙
[00:01.00] 作曲 : WH宇恒
[00:02.00] 编曲 : WH宇恒
[00:05.78]幼年时，贺今朝和黎复照约法三章，逢春便到云深处，夏聚秋游，冬令则整日不出。如今已是第十四个年头。
[00:09.78]——【竹马篇】
[00:15.28]曾羡慕闲云野鹤 作客人间
[00:18.28]寄情于天地有灵 草木无邪
[00:22.28]此生不做万人杰
[00:24.88]赴一株水仙白头约
[00:28.28]当如愿往来山川 出入云烟
[00:32.28]萦怀却朝寡夕淡 悲欢难辨
[00:35.88]贪过了新鲜 便无聊
[00:38.28]倒头梦大千
[00:42.08]始忆 依稀烂醉间
[00:44.28]想开怀抱明月
[00:46.28]却潦倒他一身缠绵
[00:49.08]少年 轻狂都散尽
[00:51.28]笑敢与他换名姓 发誓言
[00:57.28]这天下 风情千万般
[00:59.78]值得觊觎一眼
[01:01.78]桃花醒自然
[01:03.18]星斗睡河汉
[01:04.78]不必再舍近求远
[01:06.58]就在他山眉海目间 寻风月
[01:11.08]何须问生平长短
[01:13.58]应问何人相伴
[01:15.38]千万人赴宴
[01:16.78]千万人退却
[01:18.78]独他极力上前
[01:20.28]争得你一席并肩
[01:25.78]
[01:26.78]编曲：WH宇恒
[01:27.78]和声：司南
[01:28.78]和声编写：WH宇恒/司南
[01:29.78]二胡：辰小弦
[01:30.78]混音：幺唠
[01:31.78]策划：上河Lin/顾如愿/小扯扯
[01:31.98]统筹：李喆渊
[01:32.78]监制：妖扬
[01:33.78]制作人：WH宇恒
[01:34.78]故事/设计：顾如愿
[01:35.78]出品：观风月
[01:36.78]
[01:38.78]待重逢秉烛游夜 一种悠闲
[01:41.78]人间是万象横看 竖成诗篇
[01:45.58]好风比酒还讨人醉
[01:48.58]欠它两碗钱
[01:51.78]手上正挈的灯盏
[01:54.58]他绘海纳百川
[01:56.28]随烛火苗乍明乍现
[01:58.78]任你挑灯看河山
[02:01.58]随手指得哪一座 改日看
[02:06.58]这天下 风情千万般
[02:09.58]值得觊觎一眼
[02:11.58]桃花醒自然
[02:12.78]星斗睡河汉
[02:14.58]不必再舍近求远
[02:16.58]就在他山眉海目间 寻风月
[02:20.78]何须问生平长短
[02:23.00]应问何人相伴
[02:25.38]千万人赴宴
[02:26.38]千万人退却
[02:28.38]独他极力上前
[02:30.38]争得你一席并肩
[02:33.78]此心也曾渴慕千山
[02:36.88]如今爱等风闲
[02:38.88]临窗听雨夜
[02:39.88]笔忆话梦谈
[02:41.58]当年万里觅风月 夜航船
[02:44.58]如今江南也不眼馋
[02:47.88]在他山眉海目间
[02:50.38]寻到风花雪月
[02:52.38]温柔而凛冽
[02:53.58]在心上撒野
[02:54.88]覆盖了所有的
[02:57.58]山河岁月天地远
[03:03.58]
[03:04.58]- “观风月”·竹马篇系列作品 -
`,
    '1948572170': `[00:00.00] 作词 : Capper
[00:01.00] 作曲 : Capper
[00:02.00] 编曲 : DiESi
[00:03.00] 制作人 : 刘俊坚
[00:14.38]出品：网易·云上
[00:21.47]喜欢和她见面
[00:23.53]可距离给的感觉
[00:24.71]是忽明又忽灭
[00:26.53]她谜底总是留着悬念
[00:27.94]我甚至感到厌倦
[00:29.09]被掐灭的香烟
[00:30.87]雾锁云埋
[00:32.60]总是在答案边徘徊
[00:35.27]不想醒来
[00:36.88]像一杯美式没冰块
[00:39.42]好奇她的房间
[00:40.93]坐在她的窗边
[00:41.95]等她眼睛睁开
[00:43.81]下雨还是晴天
[00:45.07]依偎在我身边
[00:46.24]调昏暗的光线
[00:48.22]别再怀念 有些人不值得 没必要留恋
[00:52.35]别再冬眠 去热烈的夏天
[00:55.89]Shawty like melody in my head
[00:58.07]Replay iffy in my head
[01:00.40]我想留住的画面
[01:02.47]把心动拍成胶片
[01:04.49]Shawty like melody in my head
[01:06.87]Replay iffy in my head
[01:09.02]是最熟悉的音乐
[01:11.26]我却不熟练表演
[01:13.55]Ouu-ouuu-ouu-ou
[01:17.07]猜不透你的活动心理
[01:19.51]软禁在你发的短信
[01:21.77]like youu-ouu-ouu
[01:25.62]读不懂你的所有神情
[01:28.14]会牵动我神经
[01:29.85]沉浸在落日晚风中的意外
[01:32.69]树莓般的晚霞对你透着溺爱
[01:35.94]在提醒我小心
[01:36.88]因为一不小心我就会爱上你
[01:40.40]Maybe we should link
[01:41.40]我录下你的声音放进采样集
[01:44.62]伴随着我的心跳 在扑通扑通
[01:46.76]扑到海浪里
[01:48.72]这动人的情节 就像收到幸运的请帖
[01:53.01]浓度很高 倒杯不流的DQ暴风雪
[01:57.67]其他我看不见 一起走到终点
[02:01.65]数一年又一年 用音乐装时间
[02:05.97]像关了禁闭
[02:07.27]心动的感觉总在掩饰下藏匿
[02:09.46]像是深海里的宝箱里面装满金币
[02:11.61]骇浪也因此骤停 可你却不求名利
[02:14.97]短暂的心悸
[02:16.06]我还没看到你笑我怎么放弃
[02:17.93]你要相信这段感情一定百无禁忌
[02:20.20]下次见到你 我想要
[02:22.63]hold you body like this
[02:25.06]hold you body like this
[02:26.67]这部言情电影
[02:29.21]还没公映
[02:30.48]I wanna
[02:31.14]hold you body like this
[02:33.64]hold you body like this
[02:35.50]这部言情电影
[02:37.98]还没公映
[02:39.86]Shawty like melody in my head
[02:41.84]Replay iffy in my head
[02:44.09]我想留住的画面
[02:46.27]把心动拍成胶片
[02:48.21]Shawty like melody in my head
[02:50.47]Replay iffy in my head
[02:52.91]是最熟悉的音乐
[02:55.16]我却不熟练表演
[03:01.07] 和音：Capper
[03:01.63] 制作助理：晨晨 马明烨
[03:02.18] 混音工程师：刘城函
[03:02.74] 母带工程师：刘城函
[03:03.29] 策划：史洪乙/牛睿婷
[03:03.85] 企划：回凤超/王梦菲
[03:04.40] A&R：王梦菲
[03:04.96] 推广：李彤/高鹏霞
[03:05.51] 统筹：孙源
`,
    '5243408': `[00:00.000] 编曲 : 于京延
[00:01.000] 制作人 : 薛忠铭
[00:02.000] 作词 : 吴青峰
[00:03.000] 作曲 : 吴青峰
[00:17.000]
[00:17.180]每次我总 一个人走
[00:22.630]交叉路口 自己生活
[00:30.960]这次你却 说带我走
[00:36.130]某个角落 就你和我
[00:42.700]
[00:44.230]像土壤抓紧花的迷惑
[00:50.770]像天空缠绵雨的汹涌
[00:56.080]在你的身后 计算的步伐
[01:00.150]每个背影 每个场景
[01:03.700]都有发过的梦
[01:10.370]
[01:10.810]带我走 到遥远的以后
[01:17.040]带走我 一个人自转的寂寞
[01:24.010]带我走 就算我的爱 你的自由 都将成为泡沫
[01:32.650]我不怕 带我走
[01:37.300]
[01:49.440]每次我总 独自远走
[01:54.170]保持缄默 不皱眉头
[02:01.690]这次你却 说一起走
[02:07.640]彼此温柔 从此以后
[02:13.560]
[02:15.190]像土壤抓紧花的迷惑
[02:22.140]像天空缠绵雨的汹涌
[02:27.440]在你的身后 计算的步伐
[02:31.400]每个背影 每个场景
[02:35.150]都有发过的梦
[02:41.170]
[02:42.130]带我走 到遥远的以后
[02:48.720]带走我 一个人自转的寂寞
[02:55.290]带我走 就算我的爱 你的自由 都将成为泡沫
[03:03.520]我不怕 带我走
[03:08.630]
[03:10.420]白马溜过漆黑尽头
[03:13.730]潮汐袭来浪花颤动
[03:17.220]凝在海岸结成了墨
[03:22.250]
[03:23.400]蔷薇朝向草原气球
[03:27.390]邮差传来一地彩虹
[03:30.510]刻在心中拍打着脉搏
[03:38.720]
[03:39.440]带我走 到遥远的以后
[03:46.050]带走我 一个人自转的寂寞
[03:52.690]带我走 就算我的爱 你的自由 都将成为泡沫
[04:00.910]我不怕 带我走
[04:06.390]带我走 就算我的爱 你的自由 都将成为泡沫
[04:19.670]带我走
[04:23.550]
[04:45.960] 吉他 : 小威(动静音乐)
[04:46.414] 弦乐编写 : 阿滚(动静音乐)
[04:46.868] 小提琴 : 阿滚(动静音乐)
[04:47.322] 合声编写 : 马毓芬
[04:47.776] 合声 : 马毓芬
[04:48.230] 录音工程师 : 林世龙/阿滚/小威
[04:48.684] 录音工程室 : PUSH STUDIO/动静音乐录音室
[04:49.138] 混音工程师 : 林世龙
[04:49.592] 混音工程室 : PUSH STUDIO
[04:50.046] OP : 林暐哲音乐社
[04:50.500] SP : Universal Ms Publ Ltd Taiwan
`,
    '2144073361': `[00:00.00] 作词 : 向羽
[00:00.42] 作曲 : 李哲
[00:00.84] 制作人 : G.I.R
[00:01.26] 出品 : 网易子弹
[00:01.68]今生戴花世世漂亮
[00:04.80]你簪一朵春天一世无忧伤
[00:08.40]马面裙花衬衣
[00:11.58]永远清澈模样
[00:16.86]倒挂的福字还残留着墨香
[00:23.28]尝过春卷就走进下个春天
[00:31.17]在风筝上写下我们的愿望
[00:37.62]放得高高的给天上神仙看
[00:45.48]妈祖庙的香火弥漫过弄堂
[00:52.26]簪花阿婆坐着板凳晒太阳
[00:59.76]巧手串起一缕白兰花清香
[01:06.60]将这芬芳戴在你发上
[01:12.27]我为你唱
[01:14.28]今生戴花世世漂亮
[01:18.18]你簪一朵春天一世无忧伤
[01:21.87]马面裙花衬衣
[01:24.96]永远清澈模样
[01:28.53]今生戴花世世漂亮
[01:32.49]我铭记在心上你微笑脸庞
[01:36.15]把相思藏进送你的香囊
[01:58.92]妈祖庙的香火弥漫过弄堂
[02:05.67]簪花阿婆坐着板凳晒太阳
[02:13.23]巧手串起一缕白兰花清香
[02:20.01]将这芬芳戴在你发上
[02:24.06]我为你唱
[02:26.40]今生戴花世世漂亮
[02:29.82]你簪一朵春天一世无忧伤
[02:33.45]马面裙花衬衣
[02:36.63]永远清澈模样
[02:40.17]今生戴花世世漂亮
[02:44.16]我铭记在心上你微笑脸庞
[02:47.76]把相思藏进送你的香囊
[03:03.50] 编曲 : 骆亚新
[03:04.06] 企划 : 向羽
[03:04.61] 词曲统筹 : 江珂/镜千/陈亦心
[03:05.17] 推广 : 叶增辉/梦圆
[03:05.72] 监制 : 于山川
[03:06.28] 吉他 : 徐楠
[03:06.83] 和声 : 白荼
[03:07.39] 混音 : 赵卓鹏
[03:07.94] 出品人 : 如风
`,
    '2041212293': `[00:00.00] 作词 : John刘江
[00:01.00] 作曲 : John刘江
[00:02.00] 编曲 : 闫泽欢
[00:03.00] 制作人 : 闫泽欢
[00:04.00] 出品人 : 徐怀超/周启武
[00:15.57]
[00:16.48]松开你的手了
[00:18.40]在下个路口
[00:19.79]你向左我向右
[00:22.22]破碎了的梦谁也别想逗留
[00:25.97]谁也别回头
[00:31.65]就一无所有
[00:33.57]就一无所求
[00:34.85]就算挤破了头
[00:37.44]就算我还是没有
[00:46.46]我猜你连哭泣都在骗自己
[00:51.71]哪怕有一次去珍惜
[00:57.25]又一次去逃避
[01:01.09]荒漠上行走
[01:03.10]我被现实撞得快头破血流
[01:09.60]想一个人一支烟一直走到夕阳落在我的身后
[01:16.20]松开你的手
[01:18.28]这次我绝不说亲爱的别走
[01:25.01]这是我
[01:25.88]这是我
[01:26.88]能选择的自由
[01:47.83]就一无所有
[01:49.80]就一无所求
[01:51.16]就算挤破了头
[01:53.64]就算我还是没有
[02:02.62]我猜你连哭泣都在骗自己
[02:07.88]哪怕有一次去珍惜
[02:13.43]又一次去逃避
[02:17.24]荒漠上行走
[02:19.29]我被现实撞得快头破血流
[02:25.84]想一个人一支烟一直走到夕阳落在我的身后
[02:32.42]松开你的手
[02:34.53]这次我绝不说亲爱的别走
[02:41.17]这是我
[02:42.07]这是我
[02:43.05]能选择的自由
[02:59.18]荒漠上行走
[03:01.17]我被现实撞得快头破血流
[03:07.66]想一个人一支烟一直走到夕阳落在我的身后
[03:14.29]松开你的手
[03:16.47]这次我绝不说亲爱的别走
[03:23.10]这是我
[03:24.01]这是我
[03:24.95]能选择的自由
[03:48.47] 合成器 : 闫泽欢
[03:48.76] 钢琴 : 闫泽欢
[03:49.06] 木吉他 : 闫泽欢
[03:49.35] 吉他 : 刘磊
[03:49.65] 贝斯 : 闫津浩
[03:49.94] 鼓 : 闫津浩
[03:50.23] 和声 : 任菲菲@DPS
[03:50.53] 混音 : 张锦亮
[03:50.82] 母带 : 张锦亮
[03:51.12] 配唱制作人 : 闫泽欢
[03:51.41] 制作团队 : DPS
[03:51.70] 人声编辑 : 洪士诚
[03:52.00] 录音室 : 录顶技
[03:52.29] 录音师 : 洪士诚
[03:52.59] 监制 : 徐怀超
[03:52.88] 宣传发行 : 老虎
[03:53.17] OP/SP : 潮音悦动
`,
    '1475737616': `[00:00.00] 作词 : 潘玮柏
[00:00.61] 作曲 : 周杰伦
[00:01.22] 编曲 : 张少波
[00:01.83] 制作人 : 张少波
[00:02.45]原唱：江语晨
[00:03.48]
[00:06.10]耳机里的情歌装听不懂
[00:10.31]知道你会一直为我点播
[00:14.95]任性的要求你从没烦过
[00:19.51]谢谢你我一直说不出口
[00:23.90]请太阳就停在这片草地
[00:28.39]让我的幸福发芽到云里
[00:32.98]要长久就不能腻在一起
[00:37.58]这是谁说的鬼道理
[00:41.39]
[00:41.74]就爱这样的你
[00:43.69]不用太多道理
[00:45.94]牵着我的手一起到黎明
[00:50.42]傻傻的看着我
[00:53.68]说你有多爱我
[00:55.13]这感觉已足够
[00:59.70]
[00:59.88]牵我的手
[01:01.77]我知道你会带着我向前走
[01:06.34]我不需要天长地久的承诺
[01:09.07]只要你每天都想着我
[01:14.16]一遍两遍三遍四遍
[01:16.50]不嫌太多
[01:17.87]
[01:18.12]跟着我走
[01:19.73]双脚踩在沙滩上迎着感动
[01:22.66]我不需要海枯石烂的温柔
[01:27.24]只要你每天都属于我
[01:32.22]顺心呵护我保护着爱你的我
[01:38.16]
[01:54.35]请太阳就停在这片草地
[01:59.01]让我的幸福发芽到云里
[02:03.48]要长久就不能腻在一起
[02:07.86]这是谁说的鬼道理
[02:11.52]
[02:11.89]就爱这样的你
[02:14.04]不用太多道理
[02:16.41]牵着我的手一起到黎明
[02:20.83]傻傻的看着我
[02:23.17]说你有多爱我
[02:25.57]这感觉已足够
[02:29.58]
[02:30.24]牵我的手
[02:32.03]我知道你会带着我向前走
[02:36.59]我不需要天长地久的承诺
[02:41.03]只要你每天都想着我
[02:44.56]一遍两遍三遍四遍
[02:47.04]不嫌太多
[02:48.20]
[02:48.44]跟着我走
[02:50.14]双脚踩在沙滩上迎着感动
[02:54.72]我不需要海枯石烂的温柔
[02:59.20]只要你每天都属于我
[03:02.72]顺心呵护我保护着爱你的我
[03:07.87]
[03:08.28]就爱这样的你
[03:09.31]不用太多道理
[03:09.94]牵着我的手一起到黎明
[03:11.71]傻傻看着我
[03:12.94]说你有多爱我
[03:13.58]这感觉已足够
[03:14.58]牵我的手
[03:16.20]我知道你会带着我向前走
[03:18.37]我不需要天长地久的承诺
[03:20.73]只要你每天都想着我
[03:22.16]一遍两遍三遍四遍
[03:23.44]不嫌太多
[03:24.29]
[03:24.80]跟着我
[03:25.83]跟着我走
[03:27.48]双脚踩在沙滩上迎着感动
[03:32.00]我不需要海枯石烂的温柔
[03:35.15]只要你每天都属于我
[03:40.34]顺心呵护我保护着爱你的我
[03:46.35]
[03:48.71]监制：唐晶晶
[03:48.96]特别企划：网易云音乐「复刻」
[03:50.00]OP：Huang Ban Yia Ent. Co. Ltd. / JVR Music Int. Ltd.
[03:50.14]SP：环球音乐版权
[03:51.14] 吉他 : 牛子健
[03:52.14] 和声编写 : 张少波/刘瑞琦
[03:53.14] 和声 : 刘瑞琦
[03:54.14] 录音 : 张少波 @ A HIDDEN STUDIO
[03:55.14] 混音 : 赵靖
[03:56.14] 母带 : 赵靖
[03:57.14] 企划 : 陈尚禔/潘俊
[03:58.14] 封面 : tintindesign 汀町设计
[03:59.14] 策划 : 陈莹
`,
    '407435011': `[00:00.00] 作词 : 余佳运
[00:00.00] 作曲 : 余佳运
[00:00.00] 编曲 : 余佳运
[00:00.00]我想要带你去所有的地方
[00:06.72]把全部幸福都藏在你身上
[00:13.18]我想你能就这样靠在我身旁
[00:26.21]我想要带你去所有的地方
[00:32.47]把所有美好都撒在你脸上
[00:39.09]我想把你的世界全部都照亮
[00:45.75]填满在你最灿烂美好的时光
[00:52.22]Leo Style
[01:19.54]一生总会遇到许多过客
[01:25.96]错过一次就真的错过了（错过一次就错过了）
[01:32.58]曾经你也是那人海之中的一个
[01:39.37]我想我做了最好的选择
[01:45.84]写过许多关于爱情的歌
[01:52.30]谢谢你尊重了我的选择
[01:58.77]我想着你就写了这首歌 简单的 oh no..
[02:05.24]想着想着就这样睡着了
[02:10.15]我想要带你去所有的地方
[02:16.12]把全部幸福都藏在你身上
[02:22.59]我想你能就这样靠在我身旁
[02:29.80]看着那太阳东起西落又天亮
[02:35.78]我想要带你去所有的地方
[02:41.95]把所有美好都撒在你脸上
[02:48.40]我想把你的世界全部都照亮
[02:55.37]填满在你最灿烂美好的时光
[03:01.68]
[03:31.08]我想要带你去所有的地方
[03:37.50]把全部幸福都藏在你身上
[03:44.07]我想你能就这样靠在我身旁
[03:54.15]看着那太阳东起西落又天亮
`,
    '2749430417': `[00:16.65]窗外雨都停了
[00:18.42]屋里灯还黑着
[00:20.25]数着你的冷漠
[00:22.11]把玩着寂寞
[00:24.06]电话还没拨已经口渴
[00:27.30]为你熬的夜都冷了
[00:29.40]数的羊都跑了
[00:31.50]一个两个
[00:33.09]嘲笑我
[00:34.56]笑我耳朵失灵的
[00:37.56]笑我放你走了走了走了
[00:42.00]走了
[00:46.11]路人穿街过河
[00:47.91]好景只有片刻
[00:49.86]森林都会凋落
[00:51.63]风吹走云朵
[00:53.64]你留给我的迷离扑朔
[00:56.79]岁月风干我的执着
[00:58.86]我还是把回忆紧握
[01:01.89]太多都散落
[01:04.08]散落太多好难过
[01:07.44]难过时你走了走了走了
[01:11.55]走了
[01:15.75]过了很久终于我愿抬头看
[01:19.23]你就在对岸走得好慢
[01:22.65]任由我独自在假寐与现实之间两难
[01:30.48]过了很久终于我愿抬头看
[01:33.93]你就在对岸等我勇敢
[01:37.23]你还是我的我的我的
[01:41.04]你看
[02:14.70]浪漫无处消磨
[02:16.53]无聊伴着生活
[02:18.51]空荡荡的自我
[02:20.22]莫名地焦灼
[02:22.17]世界孤立我
[02:23.58]任它奚落
[02:25.62]我只保持我的沉默
[02:27.51]明白什么才是好的坏的
[02:31.50]都散了
[02:32.70]散了太多无关的
[02:35.76]散了后我醒了醒了醒了
[02:40.11]醒了
[02:44.40]过了很久终于我愿抬头看
[02:47.82]你就在对岸走得好慢
[02:51.30]任由我独自在假寐与现实之间两难
[02:59.19]过了很久终于我愿抬头看
[03:02.58]你就在对岸等我勇敢
[03:05.88]你还是我的我的我的
[03:09.66]你看
[03:13.92]过了很久终于我愿抬头看
[03:17.28]你就在对岸走得好慢
[03:20.85]任由我独自在假寐与现实之间两难
[03:28.68]过了很久终于我愿抬头看
[03:32.10]你就在对岸等我勇敢
[03:35.40]你还是我的我的我的
[03:39.27]你看
[03:58.08]浪漫无处消磨
[03:59.94]无聊伴着生活
[04:01.86]空荡荡的自我
[04:03.63]莫名地焦灼
[04:05.52]世界孤立我
[04:06.96]任它奚落
[04:08.91]我只保持我的沉默
[04:10.89]明白什么才是好的坏的
[04:14.79]都散了
[04:16.08]散了太多无关的
[04:19.44]散了后我醒了醒了醒了
[04:24.48]醒了
[04:36.25] 作词Lyrics by : 陈粒
[04:36.56] 作曲Composed by : 陈粒
[04:36.87] 制作人Produced by : 于杨悠然
[04:37.19] 统筹制作人Coordinating Producer : 黄子健
[04:37.50] 编曲Music Arranged by : 于杨悠然/杨猛
[04:37.81] 鼓Drums by : 景帅
[04:38.12] 吉他Guitars by : 杨奕
[04:38.43] 贝斯Bass by : 王晨淮
[04:38.75] 人声录音Vocals Recorded by : 陈粒@A26录音棚
[04:39.06] 器乐录音Instruments Recorded by : 刘芒/马艺珊@DBZ1987.BEIJING
[04:39.37] 音频编辑Audio Edited by : 陈挚航/马艺珊
[04:39.68] 混音制作Mixed by : 陈挚航@Mielody Studio咩声唱片
[04:39.99] 母带工程 Mastered by : 刘明生@Miaosound Studio
[04:40.31] OP/SP/出品 : 北京有此山文化传媒有限公司
[04:40.62] 出品人/总策划 : 奚韬
[04:40.93] © 版权所有，未经许可请勿使用
`,
    '5255640': `[00:00.00] 作词 : 陈信荣
[00:01.00] 作曲 : 周传雄
[00:02.00] 编曲 : 周传雄
[00:03.00] 制作人 : 周传雄
[00:31.86]
[00:35.19]过完整个夏天忧伤并没有好一些
[00:38.43]
[00:41.29]开车行驶在公路无际无边
[00:47.38]有离开自己的感觉
[00:50.91]
[00:53.64]唱不完一首歌
[00:57.07]
[00:59.75]疲倦还剩下黑眼圈
[01:03.12]
[01:05.92]感情的世界伤害在所难免
[01:12.03]黄昏再美终要黑夜
[01:15.65]
[01:18.64]依然记得从你口中
[01:21.69]说出再见坚决如铁
[01:25.16]昏暗中有种烈日灼身的错觉
[01:30.48]黄昏的地平线
[01:33.53]划出一句离别
[01:36.65]爱情进入永夜
[01:40.30]
[01:43.23]依然记得从你眼中
[01:46.22]滑落的泪伤心欲绝
[01:49.67]混乱中有种热泪烧伤的错觉
[01:55.10]黄昏的地平线
[01:58.17]割断幸福喜悦
[02:01.34]相爱已经幻灭
[02:05.48]
[02:19.87]唱不完一首歌
[02:22.96]
[02:25.89]疲倦还剩下黑眼圈
[02:29.39]
[02:32.11]感情的世界伤害在所难免
[02:38.14]黄昏再美终要黑夜
[02:42.39]
[02:44.73]依然记得从你口中
[02:47.79]说出再见坚决如铁
[02:51.26]昏暗中有种烈日灼身的错觉
[02:56.65]黄昏的地平线
[02:59.72]划出一句离别
[03:02.79]爱情进入永夜
[03:06.38]
[03:09.46]依然记得从你眼中
[03:12.38]滑落的泪伤心欲绝
[03:15.83]混乱中有种热泪烧伤的错觉
[03:21.26]黄昏的地平线
[03:24.34]割断幸福喜悦
[03:27.42]相爱已经幻灭
[03:31.49]
[03:58.73]依然记得从你口中
[04:01.60]说出再见坚决如铁
[04:05.18]昏暗中有种烈日灼身的错觉
[04:10.49]黄昏的地平线
[04:13.56]划出一句离别
[04:16.64]爱情进入永夜
[04:20.10]
[04:23.44]依然记得从你眼中
[04:26.26]滑落的泪伤心欲绝
[04:29.71]混乱中有种热泪烧伤的错觉
[04:35.10]黄昏的地平线
[04:38.17]割断幸福喜悦
[04:41.23]相爱已经幻灭
[05:39.20] 钢琴 : 周传雄
[05:39.53] OP : Sony/ATV Music Publishing Taiwan/哈萨雅琪有限公司
[05:39.86] 弦乐 : 孔朝晖/顾文丽/隋晶晶/梁中枢/尹淑占/王言/关旗
[05:40.19] 贝斯 : Andy Peterson
[05:40.53] 混音师 : 王晋溢
[05:40.86] 吉他 : 许华强
[05:41.19] 混音室 : 白金
[05:41.53] 和声编写 : 周传雄
[05:41.86] 和声 : 周传雄
[05:42.19] 录音师 : 林世龙/沈文钏/Geoffrey Lee
[05:42.53] 鼓 : Gary Gideon
[05:42.86] 弦乐编写 : 吴庆隆
[05:43.19] 配唱编写 : 吴佳明
[05:43.52] SP : Sony/ATV Music Publishing Taiwan
[05:43.86] 录音室 : 强力/HASAYAKE/Atomic & Audioplex (Singapore)
`,
    '2659346317': `[00:00.00] 作词 : 陈信荣
[00:01.00] 作曲 : 周传雄
[00:02.00] 编曲 : 周传雄
[00:03.00] 制作人 : 周传雄
[00:01.50]青花
[00:05.50]演唱：周传雄
[00:19.50]
[00:28.86]三月走过 柳絮散落 恋人们匆匆
[00:35.13]我的爱情 闻风不动
[00:41.21]翻阅昨日 仍有温度 蒙尘的心事
[00:48.12]恍恍惚惚 已经隔世
[00:52.49]
[00:54.13]遗憾无法说 惊觉心一缩
[01:06.49]
[01:06.90]紧紧握着 青花信物 信守着承诺
[01:13.02]离别总在 失意中度过
[01:19.26]记忆油膏 反复涂抹 无法愈合的伤口
[01:25.66]你的回头 划伤了沉默
[01:30.61]
[01:44.71]那夜重逢 停止漂泊 你曾回来过
[01:50.96]相濡相忘 都是疼痛
[01:57.18]只因昨日 善良固执 委屈着彼此
[02:03.68]打碎信物 取消来世
[02:08.46]
[02:09.86]遗憾无法说 惊觉心一缩
[02:22.01]
[02:22.58]紧紧握着 青花信物 信守着承诺
[02:28.82]离别总在 失意中度过
[02:35.05]记忆油膏 反复涂抹 无法愈合的伤口
[02:41.41]你的回头 划伤了沉默
[02:46.42]
[02:47.82]紧紧握着 青花信物 雕刻着寂寞
[02:54.01]就好像我 无主的魂魄
[03:00.37]纠缠过往 无端神伤 摔碎谁也带不走
[03:06.73]你我一场 唤不醒的梦
[03:38.40]紧紧握着 青花信物 信守着承诺
[03:44.56]离别总在 失意中度过
[03:50.89]记忆油膏 反复涂抹 无法愈合的伤口
[03:57.24]你的回头 划伤了沉默
[04:02.03]
[04:03.55]紧紧握着 青花信物 雕刻着寂寞
[04:09.88]就好像我 无主的魂魄
[04:16.15]纠缠过往 无端神伤 摔碎谁也带不走
[04:22.52]你我一场 唤不醒的梦
[04:27.76]
[04:30.00] 钢琴 : 周传雄
[04:30.33] 弦乐 : 温奕哲
[04:30.66] 吉他 : 倪方来
[04:30.99] 贝斯 : Andy Peterson
[04:31.33] 鼓 : Gary Gideon
[04:31.66] 和声 : 周传雄
[04:31.99] OP : HMC
[04:32.33] SP : Sony/ATV Music Publishing Taiwan
    `,
    '421423808': `[00:15.11]固执押韵的排比
[00:18.86]固执幼稚的押韵
[00:22.15]零零散散凑齐了阵营
[00:29.66]固执美丽的意义
[00:33.54]固执空洞的美丽
[00:37.08]飘飘然然空中遇见你
[00:43.83]你是我未曾拥有无法捕捉的亲昵
[00:47.59]我却有你的吻你的魂你的心
[00:51.34]载着我飞呀飞呀飞 越过了意义
[00:58.59]你是我朝夕相伴触手可及的虚拟
[01:02.34]陪着我像纸笔像自己像雨滴
[01:06.09]看着我坠啊坠啊坠落到云里
[01:21.63]固执有趣的零星
[01:24.87]固执无聊的有趣
[01:28.88]平平淡淡管住了情绪
[01:36.14]固执声音的意义
[01:39.89]固执空洞的声音
[01:43.38]摇摇晃晃情绪却满溢
[01:50.43]你是我未曾拥有无法捕捉的亲昵
[01:54.18]我却有你的吻你的魂你的心
[01:57.94]载着我飞呀飞呀飞 越过了意义
[02:05.25]你是我朝夕相伴触手可及的虚拟
[02:08.74]陪着我像纸笔像自己像雨滴
[02:12.49]看着我坠啊坠啊坠落到云里
[02:56.98]你是我未曾拥有无法捕捉的亲昵
[03:00.52]我却有你的吻你的魂你的心
[03:04.02]载着我飞呀飞呀飞 越过了意义
[03:11.28]你是我朝夕相伴触手可及的虚拟
[03:15.29]陪着我像纸笔像自己像雨滴
[03:18.79]看着我坠啊坠啊坠落到云里
`,
    '530451320': `[00:00.000] 作词 : 陈信荣
[00:01.000] 作曲 : 周传雄
[00:19.947] 我听见寒风扰乱了叶落
[00:54.949] 在寂寞阴暗长居住的巷弄
[01:04.189] 我听见孤单在隐忍的夜晚
[01:13.202] 是被爱刺痛哭泣着的胸膛
[01:22.441] 我是心门上了锁的一扇窗
[01:26.940] 任寒风来来去去关不上
[01:31.444] 这些年无法修补的风霜
[01:35.691] 看来格外的凄凉
[01:40.701] 风来时撩拨过往的忧伤
[01:45.200] 像整个季节廉价的狂欢
[01:49.886] 让我们从头来吧如梦如花
[01:58.888] 我听见拒绝又嘲笑了黑夜
[02:08.139] 我只是寒冬向着西北的窗
[02:36.142] 我听见孤单在隐忍的夜晚
[02:47.136] 是被爱刺痛哭泣着的胸膛
[02:55.891] 我是心门上了锁的一扇窗
[03:00.387] 任寒风来来去去关不上
[03:05.132] 这些年无法修补的风霜
[03:09.148] 看来格外的凄凉
[03:14.383] 风来时撩拨过往的忧伤
[03:18.890] 像整个季节廉价的狂欢
[03:23.392] 让我们从头来吧如梦如花
[03:32.144] 我是心门上了锁的一扇窗
[03:36.896] 任寒风来来去去关不上
[03:41.642] 这些年无法修补的风霜
[03:45.647] 看来格外的凄凉
[03:50.631] 风来时撩拨过往的忧伤
[03:55.150] 像整个季节廉价的狂欢
[03:59.649] 让我们从头来吧如梦如花
[04:09.097] 我听见拒绝又嘲笑了黑夜
[04:17.863] 我只是寒冬向着西北的窗
[04:26.858] 我只是寒冬向着西北的窗
`,
    '1500569811': `[00:00.00] 作词 : 菲道尔/李康宁
[00:00.00] 作曲 : 菲道尔
[00:00.00] 编曲 : 于山川
[00:22.05]上天啊
[00:25.20]难道你看不出我很爱她
[00:29.31]怎么明明相爱的两个人
[00:32.73]你要拆散他们啊
[00:38.82]上天啊
[00:41.85]你千万不要偷偷告诉她
[00:46.05]在无数夜深人静的夜晚
[00:49.68]有个人在想她
[00:54.90]以后的日子你要好好照顾她
[01:03.24]我不在她身旁你不能欺负她
[01:11.61]别再让人走进她心里
[01:15.72]最后却又离开她
[01:20.76]因为我不愿再看她流泪啦
[01:41.55]上天啊
[01:44.46]你是不是在偷偷看笑话
[01:48.66]明知我还没能力保护她
[01:52.26]让我们相遇啊
[01:58.17]上天啊
[02:01.17]她最近是否不再失眠啦
[02:05.37]愿世间温情化作一缕风
[02:09.03]代替我拥抱她
[02:14.28]以后的日子你要好好照顾她
[02:22.56]我不在她身旁你不能欺负她
[02:30.93]别再让人走进她心里
[02:35.01]最后却又离开她
[02:40.08]因为我不愿再看她流泪啦
[02:47.73]希望我的努力能够赶上她
[02:55.98]有天我能给她完整的一个家
[03:04.35]可若你安排了别人给她
[03:09.24]我会祝福她
[03:13.17]上天你别管我先让她幸福吧
[03:21.57]上天啊
[03:24.63]这些晚上我对你说的话
[03:28.80]你别不小心漏嘴告诉她
[03:32.43]我怕会吵醒她
[03:38.58]上天啊
[03:41.55]你千万不要偷偷告诉她
[03:45.72]在无数夜深人静的夜晚
[03:49.44]我依旧在想她
`,
    '1366055392': `[00:00.00] 作词 : 方文山
[00:00.00] 作曲 : 方大同
[00:00.00] 编曲 : 方大同
[00:13.92]咖啡 再续杯
[00:16.99]回想 这一切
[00:20.35]好多 的细节
[00:23.55]譬如你嘟嘴
[00:25.78]微笑的离别
[00:27.41]窗外 的世界
[00:30.39]霓虹 在交汇
[00:33.96]缤纷 整条街
[00:36.97]我安静了解
[00:39.02]没你的感觉
[00:40.79]纸鹤 你温柔对折
[00:43.98]如爵士乐般随性的快乐
[00:47.34]此刻 水清澈
[00:50.45]远方的麦田金 黄色
[00:53.54]千纸鹤 故事还温热
[00:56.76]随性的 我们唱起歌
[00:59.81]我走过 牧笛声吹着
[01:03.49]那爱情走到这 微笑不见了
[01:07.28]OH 山水 泼墨的感觉
[01:10.44]一页 彩蝶 前世的感觉
[01:13.39]一页 红尘 今世的轮回
[01:16.57]在写 今生 缘分还是倾斜
[01:21.43]时间 若倒退
[01:24.59]再次 给机会
[01:27.91]理由 怎么给
[01:31.30]你一句不爱了
[01:33.21]以为就解决
[01:34.92]空了 的香水
[01:38.02]干掉 的玫瑰
[01:41.35]问了 一整夜
[01:44.79]你慵懒撒野
[01:46.58]说解释很累
[01:48.43]纸鹤 你温柔对折
[01:51.74]如爵士乐般随性的快乐
[01:55.09]或许让你离去
[01:58.13]只是换个方式爱你
[02:01.08]千纸鹤 故事还温热
[02:04.40]随性的 我们唱起歌
[02:07.67]我走过 牧笛声吹着
[02:11.14]那爱情走到这 微笑不见了
[02:14.80]OH 山水 泼墨的感觉
[02:17.04]一页 彩蝶 前世的感觉
[02:20.85]一页 红尘 今世的轮回
[02:24.19]在写 今生 缘分还是倾斜
[02:29.75]你的美又走在 两个世代
[02:31.68]两个不同美学那种年代 在不在
[02:35.12]两种不同期待 我终于明白
[02:38.49]你爱不爱都意外
[02:40.18]不应该等待 等你不爱
[02:42.32]就是离开 就是不回来
[02:44.63]台阶上整遍青苔蔓延到了斑驳的古墙
[02:48.66]太阳西晒 你在等水面上的芙蓉花开
[02:51.87]而我偏爱我们就处在这安静的状态
[02:56.93]千纸鹤 故事还温热
[03:01.08]千纸鹤 是你给的
[03:04.37]你做了选择 爱情停格
[03:07.60]我也决定割舍
[03:09.90]千纸鹤 故事还温热
[03:11.96]随性的 我们唱起歌
[03:15.36]我走过 牧笛声轻吹着
[03:18.87]那爱情走到这 微笑不见了
[03:22.62]OH 山水 泼墨的感觉
[03:24.99]一页 彩蝶 前世的感觉
[03:28.23]一页 红尘 今世的轮回
[03:31.27]在写 今生 缘分还是倾斜
`,
    '5255631': `[00:00.00] 作词 : 伍佰
[00:00.00] 作曲 : 伍佰
[00:00.00] 编曲 : 伍佰 & China Blue
[00:35.30]让我将你心儿摘下
[00:38.30]试着将它慢慢溶化
[00:42.30]看我在你心中是否仍完美无瑕
[00:48.30]是否依然为我丝丝牵挂
[00:52.30]依然爱我无法自拔
[00:55.30]心中是否有我未曾到过的地方啊
[01:02.30]那里湖面总是澄清
[01:05.30]那里空气充满宁静
[01:09.30]雪白明月照在大地
[01:12.30]藏着你不愿提起的回忆
[01:18.30]你说真心总是可以从头
[01:22.30]真爱总是可以长久
[01:26.30]为何你的眼神还有孤独时的落寞
[01:32.30]是否我只是你一种寄托
[01:36.30]填满你感情的缺口
[01:40.30]心中那片森林何时能让我停留
[01:46.30]那里湖面总是澄清
[01:49.30]那里空气充满宁静
[01:53.30]雪白明月照在大地
[01:57.30]藏着你最深处的秘密
[02:01.30]或许我 不该问
[02:05.30]让你平静的心再起涟漪
[02:09.30]只是爱你的心超出了界限
[02:12.30]我想拥有你所有一切
[02:16.30]应该是 我不该问
[02:19.30]不该让你再将往事重提
[02:23.30]只是心中枷锁该如何才能解脱
[02:28.30]
[03:03.30]让我将你心儿摘下
[03:07.30]试着将它慢慢溶化
[03:11.30]看我在你心中是否仍完美无瑕
[03:17.30]是否依然为我丝丝牵挂
[03:21.30]依然爱我无法自拔
[03:25.30]心中是否有我未曾到过的地方啊
[03:31.30]那里湖面总是澄清
[03:35.30]那里空气充满宁静
[03:38.30]雪白明月照在大地
[03:42.30]藏着你最深处的秘密
[03:46.30]
[03:57.30]或许我 不该问
[04:01.30]让你平静的心再起涟漪
[04:05.30]只是爱你的心超出了界限
[04:08.30]我想拥有你所有一切
[04:12.30]应该是 我不该问
[04:15.30]不该让你再将往事重提
[04:19.30]只是心中枷锁该如何才能解脱
[04:24.30]或许我 不该问
[04:29.30]让你平静的心再起涟漪
[04:33.30]只是爱你的心超出了界限
[04:37.30]我想拥有你所有一切
[04:40.30]应该是 我不该问
[04:43.30]不该让你再将往事重提
[04:47.30]只是心中枷锁该如何才能解脱
`,
    '569213220': `[00:00.00] 作词 : 毛不易
[00:00.00] 作曲 : 毛不易
[00:00.00] 编曲 : 赵兆/宋涛
[00:15.00]像我这样优秀的人
[00:18.77]本该灿烂过一生
[00:22.62]怎么二十多年到头来
[00:26.70]还在人海里浮沉
[00:30.35]像我这样聪明的人
[00:34.50]早就告别了单纯
[00:38.38]怎么还是用了一段情
[00:42.36]去换一身伤痕
[00:46.15]像我这样迷茫的人
[00:49.84]像我这样寻找的人
[00:53.80]像我这样碌碌无为的人
[00:57.59]你还见过多少人
[01:18.64]像我这样庸俗的人
[01:22.83]从不喜欢装深沉
[01:26.54]怎么偶尔听到老歌时
[01:30.62]忽然也晃了神
[01:34.38]像我这样懦弱的人
[01:38.24]凡事都要留几分
[01:42.20]怎么曾经也会为了谁
[01:45.95]想过奋不顾身
[01:49.87]像我这样迷茫的人
[01:53.77]像我这样寻找的人
[01:57.49]像我这样碌碌无为的人
[02:01.45]你还见过多少人
[02:05.46]像我这样孤单的人
[02:09.20]像我这样傻的人
[02:13.26]像我这样不甘平凡的人
[02:16.99]世界上有多少人
[02:26.76]像我这样迷茫的人
[02:30.51]像我这样寻找的人
[02:34.37]像我这样碌碌无为的人
[02:38.23]你还见过多少人
[02:42.00]像我这样孤单的人
[02:46.10]像我这样傻的人
[02:49.97]像我这样不甘平凡的人
[02:53.65]世界上有多少人
[02:59.63]像我这样莫名其妙的人
[03:05.43]会不会有人心疼
`,
    '35403523': `[00:00.00] 作词 : 葛大为
[00:00.00] 作曲 : 谢国维/黎晓阳
[00:10.61]走过了人来人往
[00:15.31]不喜欢也得欣赏
[00:20.00]我是沉默的存在
[00:25.15]不当你的世界 只作你肩膀
[00:29.68]拒绝成长到成长
[00:34.53]变成想要的模样
[00:39.34]在举手投降以前
[00:42.85]让我再陪你一段
[00:49.02]陪你把沿路感想活出了答案
[00:53.65]陪你把独自孤单变成了勇敢
[00:59.04]一次次失去又重来 我没离开
[01:03.92]陪伴是 最长情的告白
[01:08.17]陪你把想念的酸 拥抱成温暖
[01:12.83]陪你把彷徨 写出情节来
[01:18.10]未来多漫长 再漫长 还有期待
[01:23.10]陪伴你 一直到 故事给说完
[01:46.77]让我们静静分享
[01:51.36]此刻难得的坦白
[01:56.11]只是无声地交谈
[01:59.51]感觉幸福 感觉不孤单
[02:05.63]陪你把沿路感想 活出了答案
[02:10.51]陪你把独自孤单 变成了勇敢
[02:15.71]一次次失去 又重来 我没离开
[02:20.93]陪伴是 最长情的告白
[02:25.06]陪你把想念的酸 拥抱成温暖
[02:29.67]陪你把彷徨 写出情节来
[02:34.91]未来多漫长 再漫长 还有期待
[02:39.87]陪伴你 一直到 故事给说完
[03:03.54]陪你把沿路感想 活出了答案
[03:08.07]陪你把独自孤单 变成了勇敢
[03:13.26]一次次失去 又重来 我没离开
[03:18.39]陪伴是 最长情的告白
[03:22.51]陪你把想念的酸 拥抱成温暖
[03:27.35]陪你把彷徨 写出情节来
[03:32.51]未来多漫长 再漫长 还有期待
[03:37.42]陪伴你 一直到 这故事说完
`,
    '1359356908': `[00:00.00] 作词 : 陈志杰
[00:00.00] 作曲 : 陈志杰
[00:00.00] 编曲 : 关天天
[00:21.45]窗挡住月色 贪恋的交集
[00:25.93]在浮语虚词中交映
[00:30.35]忙碌的身影 慢慢的长夜
[00:34.89]去匆匆地留下感情
[00:39.45]声色太慌张 你眼神逃避
[00:43.70]却如此地令人着迷
[00:48.11]为何总留恋这种 暧昧的迷离
[00:57.00]曾经多少个牵肠拉扯不舍夜晚
[01:01.30]到现在热情褪成陌路的感叹
[01:06.38]何必拿真心与寂寞去纠缠
[01:14.26]几人份的畅谈 道三两句晚安
[01:18.54]惹多情的遐想 却轻易地走散
[01:23.77]情意绵绵总与见异思迁为难
[01:31.93]总是不能抵抗你信手的晚安
[01:36.31]执迷与你忽远忽近烂桥段
[01:41.07]迂回一句晚安 多情人却自找难堪
[02:08.40]声色太慌张 你眼神逃避
[02:12.62]却如此地令人着迷
[02:16.88]为何总留恋这种 暧昧的迷离
[02:25.76]曾经多少个牵肠拉扯不舍夜晚
[02:30.15]到现在热情褪成陌路的感叹
[02:35.28]何必拿真心与寂寞去纠缠
[02:43.11]几人份的畅谈 道三两句晚安
[02:47.40]惹多情的遐想 却轻易地走散
[02:52.79]情意绵绵总与见异思迁为难
[03:00.87]总是不能抵抗你信手的晚安
[03:05.16]执迷与你忽远忽近烂桥段
[03:09.81]迂回一句晚安 多情人却自找难堪
[03:36.49]几人份的畅谈 道三两句晚安
[03:40.72]惹多情的遐想 却轻易地走散
[03:46.12]情意绵绵总与见异思迁为难
[03:54.21]总是不能抵抗你信手的晚安
[03:58.53]执迷与你忽远忽近烂桥段
[04:03.20]迂回一句晚安 多情人却自找难堪
[04:12.36]迂回一句晚安 多情的人始终难堪
`,
    '566436427': `[00:00.00] 作词 : 廖俊涛
[00:01.00] 作曲 : 廖俊涛
[00:02.00] 编曲 : 廖俊涛/黄竣琮
[00:03.00] 制作人 : 谭伊哲
[00:04.00] 混音 : 杜一超
[00:05.00] 音乐总监 : 谭伊哲
[00:06.00] 乐队总监 : 黄竣琮
[00:07.00] 乐队 : TYZ乐队
[00:08.00] 贝斯 : 王瀚一
[00:09.00] 键盘 : 王迦奕
[00:10.00] 鼓 : 龙江浩
[00:11.00] 吉他 : 黄竣琮
[00:12.00] 电脑工程 : 黄竣琮
[00:13.00] 制作发行 : 哇唧唧哇
[00:14.88]并没要求有谁能体会
[00:18.48]更别善做慈悲
[00:21.77]同情才不会给我安慰
[00:24.72]反而让我流泪
[00:28.39]走得越近心越像刺猬
[00:32.05]从未卸下防备
[00:34.95]不如早就把我向外推
[00:38.77]彻底粉碎
[00:45.24]在你眼中我是谁
[00:51.46]你想我代替谁
[00:57.87]彼此交换喜悲
[01:04.62]爱的多的人总先掉眼泪
[01:11.24]在我眼中你是谁
[01:18.56]霸占被爱的滋味
[01:24.53]拥抱让你好累
[01:31.16]爱的多的人总先变虚伪
[02:05.04]在你眼中我是谁
[02:11.96]你想我代替谁
[02:18.71]彼此交换喜悲
[02:24.66]爱的多的人总先掉眼泪
[02:31.93]在我眼中你是谁
[02:38.43]霸占被爱的滋味
[02:45.08]拥抱让你好累
[02:51.38]爱的多的人总先变虚伪
[02:58.65]在我眼中你是谁
[03:04.84]霸占被爱的滋味
[03:11.45]拥抱让你好累
[03:17.92]爱的多的人总先变虚伪
[03:25.16]在我眼中你是谁
[03:31.79]霸占被爱的滋味
[03:38.28]拥抱让你好累
[03:44.65]爱的多的人总先变虚伪
[03:51.43]爱的多的人总先变虚伪
[03:58.53]爱总让我掉虚伪的眼泪
`,
    '1804879213': `[00:00.000] 作词 : 林怡凤
[00:01.000] 作曲 : 林俊杰/王嘉尔
[00:02.000] 编曲 : Boytoy/林俊杰/王嘉尔
[00:03.000] 制作人 : 林俊杰/王嘉尔/Boytoy
[00:15.527]回不去的路口 Oh Oh
[00:19.041]像过敏扎了根 Oh Oh
[00:22.547]我想起某个人 Oh Oh
[00:26.102]在我心中被淡化的人 Oh
[00:30.443]我也有某个人逗留 Oh Oh
[00:33.908]是无法根治的疼痛 Oh Oh
[00:37.556]我以为只能这样了 Oh Oh
[00:41.022]但回忆发作 思念难以负荷
[00:45.132]爱情自带寂寞 Yeah
[00:48.760]爱情各种错过 Oh Oh
[00:52.471]却在多年以后
[00:55.411]还想回头
[00:59.009]Should've let go Mmm
[01:03.890]不见天日的伤口
[01:07.507]残留的快乐是无底漩涡
[01:10.998]快把我淹没
[01:13.965]Should've let go Hey
[01:18.864]没有如果的结果
[01:22.415]我来不及说的话在永远里沉没
[01:29.911]Without you
[01:32.781]I fall apart
[01:36.596]Ooh I fall apart
[01:41.366]Woah I fall apart
[01:49.072]付出过 所以我念旧 Oh Oh
[01:52.599]在遗憾里没有对错 Oh Oh
[01:56.614]怎么我心还有点痛 Oh Oh
[01:59.912]在这一刻 我想起某个人
[02:03.644]不得不习惯来去匆匆
[02:07.177]不得不隐藏心事重重
[02:11.063]当世界越来越多不得不做的选择
[02:14.951]能放手才能再次拥有
[02:17.729]Should've let go Mmm
[02:22.567]不见天日的伤口
[02:26.012]残留的快乐是无底漩涡
[02:29.497]早已经把我淹没
[02:32.702]Should've let go Hey
[02:37.544]没有如果的结果
[02:41.143]我来不及说的话在永远里沉没
[02:48.664]Without you
[02:51.566]I fall apart
[02:52.842]Mmm I fall apart
[02:59.018]Fall apart
[03:02.750]Fall apart
[03:07.129]Mmm I fall apart
[03:14.046]Fall apart
[03:17.580]Fall apart
`,
    '1371780785': `[00:00.000] 作词 : 邵帅
[00:01.000] 作曲 : 邵帅
[00:02.000] 制作人 : 姜北生@S.A.G
[00:03.000] 监制 : 王晨雨@S.A.G
[00:04.000] 编曲 : 赵永庆
[00:05.000] 吉他 : 赵永庆
[00:06.000] 贝斯 : 张雯
[00:07.000] 键盘 : 李天雄
[00:08.000] 鼓 : 魏星
[00:09.000] 录音师 : 姜北生@S.A.G/郭子敬
[00:10.000] 混音师 : 姜北生@S.A.G
[00:11.000] 母带工程师 : 姜北生@S.A.G
[00:12.000] 录音棚 : 北京S.A.G录音棚/南京沁音坊录音棚
[00:33.660]我陪你度过了几个的春夏
[00:40.212]曾跃然纸上的多少个情话
[00:47.076]为了她偷偷的学会了吉他
[00:53.916]想把她最喜欢的情话弹给她
[01:01.068]我为你暖了一杯茶
[01:04.188]天黑了以后别忘记回家
[01:07.548]风再大夜再黑总会有我啊
[01:14.556]时间会验证我多爱你呀
[01:17.868]就这样静静地陪着你长大
[01:21.300]我的温柔是你的专属啊
[01:42.084]我以前也很害怕走夜路啊
[01:48.684]她让我杀死了我所有的害怕
[01:55.716]我也是个普通的很普通的人呐
[02:02.436]可我也想变成英雄保护她
[02:09.636]我为你暖了一杯茶
[02:12.564]天黑了以后别忘记回家
[02:16.068]风再大夜再黑总会有我啊
[02:23.028]时间会验证我多爱你呀
[02:26.340]就这样静静地陪着你长大
[02:29.820]我的温柔是你的专属啊
[03:04.572]我为你暖了一杯茶
[03:07.356]天黑了以后别忘记回家
[03:11.028]风再大夜再黑总会有我啊
[03:17.844]时间会验证我多爱你呀
[03:21.132]就这样静静地陪着你长大
[03:24.684]我的温柔是你的专属啊
[03:31.764]我的温柔是你的专属啊
`,
    '1391891631': `[00:00.000] 作词 : 张鹏鹏
[00:01.000] 作曲 : 郑国锋
[00:02.000] 编曲 : 关天天
[00:03.000] 制作人 : 关天天/姚政
[00:04.000] 总策划 : 唐晶晶
[00:05.000] 监制 : 姚政/余竑龍
[00:06.000] 企划 : 牛雪吟/罗旭
[00:07.000] 混音 : 刘城函
[00:08.000] 伴唱 : 俞建明
[00:09.000] 弦乐 : 国际首席爱乐乐团
[00:10.000] 封面设计 : 武中奇
[00:25.390]我以为 能戒掉 不让回忆 打扰
[00:33.706]谁知越努力抗拒 你越是喧闹
[00:40.494]街道上人来人往 我手心里的空荡
[00:48.825]以后会有 谁会前来造访
[00:57.942]在拥挤 的人潮 寂寞一旦猖狂
[01:05.944]心就立刻被丢到 旷野里流浪
[01:13.129]当世界荒凉如岛 只有你能做停靠
[01:20.813]也难免我 拉着过去不放
[01:28.254]治不好 想念你的嗜好
[01:33.141]再多时光 都徒劳
[01:37.129]有谁能替代 你给的怀抱
[01:44.355]忘不掉 想念你的嗜好
[01:49.259]像囚禁人的监牢
[01:53.296]我要关多久 才能够释放
[02:18.437]在拥挤 的人潮 寂寞一旦猖狂
[02:26.756]心就立刻被丢到 旷野里流浪
[02:33.490]当世界荒凉如岛 只有你能做停靠
[02:41.705]也难免我 拉着过去不放
[02:48.985]治不好 想念你的嗜好
[02:53.756]再多时光 都徒劳
[02:57.774]有谁能替代 你给的怀抱
[03:04.953]忘不掉 想念你的嗜好
[03:09.836]像囚禁人的监牢
[03:14.156]我要关多久 才能够释放
[03:35.206]治不好 想念你的嗜好
[03:40.169]再多时光 都徒劳
[03:44.224]有谁能替代 你给的怀抱
[03:51.456]忘不掉 想念你的嗜好
[03:56.190]像囚禁人的监牢
[04:00.437]我要关多久 才能够释放
[04:08.338]这嗜好多久 才能戒得掉
`,
    '1406649619': `[00:00.000] 作词 : 李天阳
[00:01.000] 作曲 : 郑国锋
[00:02.000] 编曲 : 余竑龙
[00:03.647]房间还是乱糟糟
[00:07.296]外套还丢在一角
[00:11.644]你搬走之后 我也没改变多少
[00:18.711]藏着关心的打扰
[00:22.678]简讯平静的语调
[00:27.111]你说还好 抱着枕头也能睡着
[00:33.129]Oh 好像是我的错
[00:38.528]再多一个拥抱
[00:42.462]我不再放掉
[00:47.112]难过夹带陌生 的感觉 有一些
[00:51.011]已模糊的镜头 拉不回 那从前
[00:54.832]明明不是下雨天
[00:57.479]却淋湿双眼
[00:59.245]与你有关的泪点
[01:02.695]又闪回到昨天 的错觉 有一些
[01:06.179]你占据我世界 却不在 身边
[01:10.512]我试着把抱歉 再说一遍
[01:16.612]你 还是说了再见
[01:23.798]房间还是乱糟糟
[01:27.195]外套还丢在一角
[01:31.913]你搬走之后 我也没改变多少
[01:38.746]藏着关心的打扰
[01:42.429]简讯平静的语调
[01:47.047]你说还好 抱着枕头也能睡着
[01:53.178]Oh 好像是我的错
[01:58.530]再多一个拥抱
[02:02.346]我不再放掉
[02:07.378]难过夹带陌生 的感觉 有一些
[02:10.945]已模糊的镜头 拉不回 那从前
[02:14.821]明明不是下雨天
[02:17.496]却淋湿双眼
[02:19.581]与你有关的泪点
[02:22.613]又闪回到昨天 的错觉 有一些
[02:26.212]你占据我世界 却不在 身边
[02:30.506]我试着把抱歉 再说一遍
[02:36.564]你 还是说了再见
[02:41.015]和你的照片还留着
[02:44.281]笑中带泪是我输了
[02:48.331]剩下弃权的选择
[02:53.030]难过夹带陌生 的感觉 有一些
[02:56.664]已模糊的镜头 拉不回 那从前
[03:00.582]明明不是下雨天
[03:03.097]却淋湿双眼
[03:05.448]与你有关的泪点
[03:08.331]又闪回到昨天 的错觉 有一些
[03:11.947]你占据我世界 却不在 身边
[03:18.497]我试着把抱歉 再说一遍
[03:24.465]你 还是说了再见
`,
    '1303464858': `[00:00.000] 制作人 : 郑润泽
[00:00.000] 作词 : 郑润泽
[00:00.000] 作曲 : JD_Kwan/郑润泽
[00:16.490]窗外下着雨 房间里依然很冷清
[00:24.080]等着你出现 从来没改变
[00:31.660]昨晚想到你 被寂寞包裹的恐惧
[00:39.270]等待黎明 等待深爱的你
[00:46.740]能不能留下来再陪着我数次星星
[00:54.340]能不能别提起念念不忘的他
[01:01.940]能不能告诉我你这次离开的各种原因
[01:09.500]只能和孤独亲密 像小孩想要星星
[01:17.090]忘不了你我互相的甜蜜
[01:20.870]是你给我的最后的记忆
[01:24.660]松开的手再抓不紧
[01:28.450]等雨后等天晴
[01:32.240]一起走的路都泥泞
[01:36.020]沉睡向往的梦境
[01:39.810]说来又说去还放不下你
[01:43.590]最后再求你求你别离去
[01:47.380]即便现实都已看清
[01:51.170]镜子两面我破碎又织起
[01:54.950]倔强的我最后过回了沉溺
[01:58.730]渐渐两路模糊我视线
[02:02.520]有一瞬间就将我冻结
[02:06.310]重新连接的爱却又只能够妥协
[02:10.100]于是我们又错过了时间
[02:13.880]乌云密布了整个蓝天
[02:17.660]忘不了你我互相的甜蜜
[02:21.450]是你给我的最后的记忆
[02:25.240]松开的手再抓不紧
[02:29.020]等雨后等天晴
[02:32.810]一起走的路都泥泞
[02:36.590]沉睡向往的梦境
[02:40.380]说来又说去还放不下你
[02:44.170]最后再求你求你别离去
[02:47.950]即便现实都已看清
[02:51.740]镜子两面我破碎又织起
[02:55.520]最后我会承认无法改变结局
`,
    '5232648': `[00:00.00] 作词 : 林俊杰
[00:01.00] 作曲 : 林俊杰
[00:02.00] 编曲 : 陈建玮/蔡政勋
[00:03.00] 制作人 : 林俊杰
[00:16.940]Cries in a distance
[00:19.050]Can't stop the tremble
[00:20.970]I'm just awaiting my turn
[00:24.930]Hiding will never
[00:26.980]Save me forever
[00:28.830]The guns gonna get me for sure
[00:33.000]Dear God I pray why won't you be my friend
[00:37.030]Come to me and take my hand
[00:41.020]Like mama would say
[00:42.980]Everything will be okay
[00:47.830]All I hear is 3 2 1
[00:50.830]The scream from the guns
[00:52.490]And then 1by1
[00:54.610]No one gets to run
[00:56.610]Someone's dad or mom
[00:58.680]Sister, brother and son
[01:01.480]No…no…
[01:04.040]All I feel is 1 2 3
[01:06.590]My tears start to bleed
[01:08.600]Smell of roses on my feet
[01:12.420]I feel sore…
[01:14.380]I fall…
[01:15.320]I call…
[01:16.350]
[01:21.040]Cries in a distance
[01:23.060]Can't stop the tremble
[01:24.970]I'm just awaiting my turn
[01:28.990]Hiding will never
[01:31.110]Save me forever
[01:32.990]The guns gonna get me for sure
[01:36.960]Dear God I pray why won't you be my friend
[01:41.040]Come to me and take my hand
[01:45.000]Like mama would say
[01:46.930]Everything will be okay
[01:51.910]All I hear is 3 2 1
[01:54.850]The scream from the guns
[01:56.640]And then 1by1
[01:58.630]No one gets to run
[02:00.630]Someone's dad or mom
[02:02.610]Sister, brother and son
[02:05.440]No…no…
[02:07.420]
[02:08.090]All I feel is 1 2 3
[02:10.630]My tears start to bleed
[02:12.650]Smell of roses on my feet
[02:17.340]I feel sore…
[02:18.370]I fall…
[02:19.330]I call…
[02:20.290]
[02:22.540]
[02:42.490]All I hear is 3 2 1
[02:45.190]The scream from the guns
[02:47.020]And then 1by1
[02:49.010]No one gets to run
[02:51.040]Someone's dad or mom
[02:53.070]
[02:56.810]
[02:58.160]All I feel is 1 2 3
[03:00.830]My tears start to bleed
[03:02.710]Smell of roses on my feet
[03:07.550]I feel sore…
[03:08.570]I fall…
[03:09.450]I call…
[03:10.540]
[03:12.610]
[03:15.350]I feel sore…
[03:16.360]I fall…
[03:17.350]I call…
[03:18.490]
[03:21.320]
`,
    '1456890009': `[00:00.00] 作词 : 梨冻紧/Wiz_H张子豪
[00:01.00] 作曲 : 梨冻紧/Wiz_H张子豪
[00:02.00] 编曲 : Wiz_H张子豪
[00:03.00] 钢琴 : 梨冻紧
[00:04.00] 封面 : 蓝明初
[00:05.00] 混音 : 官硕
[00:06.00] 母带 : Mai" No Label Crew"
[00:07.00] 监制 : Mai" No Label Crew"
[00:08.00] 发行 : No Label Crew
[00:09.00] 企划 : 苏文嫒 张琛
[00:10.00] 制作人 : Wiz_H张子豪
[00:30.60]我没转身
[00:31.71]一直走一直梦
[00:33.69]一直疯一直没停留
[00:37.83]那些美好的
[00:39.27]越靠近越沉溺
[00:41.22]越来越不想放手
[00:45.99] Wherever you go
[00:53.13] Wherever you go
[01:01.26] Follow
[01:02.04]每到晚上理智变得感性
[01:04.44]我编了这条短信
[01:05.67]说不在乎不过是我嘴硬
[01:07.65]总是期待你有什么反应
[01:09.48]对你没法保持那份冷静
[01:11.22]偷偷想着我们之间关系的远近
[01:13.23]我的心里没有任何的侥幸
[01:14.85]我知道我的爱对你来说就好像软禁
[01:16.74]我们都闭口不提
[01:18.42]这跨不过的距离
[01:20.04]我们不停的一再复习着
[01:22.02]那些感情里俗套的剧情
[01:23.76]你那里是怎么样的天气
[01:25.74]夜空是否还是那么透明
[01:27.51]我说的又开始不着了边际
[01:29.52]可是没有你我真的不行
[01:31.14]就请你
[01:32.19]把我当成贪得无厌
[01:34.11]把我当作得寸进尺
[01:35.79]每当难过表情在你脸上浮现
[01:37.65]我也难过得像照着一面镜子
[01:39.51]多么希望和你在一起的时间
[01:41.46]那些快乐可以突然静止
[01:43.26]多么希望时间可以快点
[01:44.97]带我和你一起体验生老和病死
[01:46.77]我想过下次会更好
[01:48.15]也开始更加了解你的脾气
[01:50.31]可是下次我们还是争吵
[01:52.02]下次可能还是不留余地
[01:54.00]我爱你不遗余力
[01:55.59]在爱里不停期待奇迹
[01:57.57]不忍看你这么痛苦
[01:59.25]又不愿离去
[02:00.69] and i will
[02:01.29] Follow
[02:01.83]一直走一直梦
[02:03.66]一直疯一直没停留
[02:07.83]那些美好的
[02:09.27]越靠近越沉溺
[02:11.19]越来越不想放手
[02:15.60] Wherever you go
[02:23.13] Wherever you go
[02:32.61] Wherever you go
[02:34.44] Wherever you go
[02:36.48]一直都搞不定自己的情绪在你走后
[02:40.05] Wherever you go
[02:41.88] just want you to know
[02:43.95]你知道我的心一直都在原地为你等候
[02:46.65]其实对天气不感兴趣
[02:48.15]想知道你会不会太冷
[02:50.28]没法完成那份陪伴
[02:51.78]孤独你会不会在忍
[02:53.79]不知道想念你的痛苦
[02:55.50]来的到底会不会太准
[02:57.36]只知道当你不在床上
[02:59.25]我总是睡得不会太稳
[03:01.53]我们看惯了世间的罗生门
[03:03.45]变得好像陌生人
[03:05.28]两颗同样不安的心脏被塞进了同一个摩天轮
[03:09.03]每次拥抱停留在清晨
[03:10.98]窗外大雨在倾盆
[03:12.75]我们好像巨大城市里面两个相爱的外星人
[03:16.53]可我不想生活在套路里
[03:18.45]想把心事都告诉你
[03:19.86]我想要一直照顾你
[03:21.72]又总害怕你耗不起
[03:24.54]滴答的秒针又在
[03:26.16]提醒我爱你几分
[03:28.23]只要听到你的声音
[03:29.73]我一定会为你转身
[03:31.74]一直走一直梦
[03:33.66]一直疯一直没停留
[03:37.86]那些美好的
[03:39.27]越靠近越沉溺
[03:41.22]越来越不想放手
[03:45.66] Wherever you go
[03:46.17] Wherever you go
`,
    '501468000': `[00:00.00] 作曲 : SEN
[00:30.00]Gracefully sneaking up on me
[00:35.99]They just want to tear my feathers
[00:44.33]The golden light of the setting sun
[00:50.64]Let me be a hypocrite again
[00:57.43]I will be gone before long
[01:01.60]I know I'm wrong
[01:05.16]No matter how far I go, they find me out
[01:13.98]I wish the gusts took away my gloom
[01:20.20]I can't help this vague feeling
[01:26.90]I feel so good, but I'm worn out
[01:34.00]We'll be all right, don't look so sad
[01:41.49]Confess my sin, conceal them all
[01:49.10]Night will come soon and swallow everything
[01:58.52]
[02:13.56]Quietly hiding in the grass
[02:19.31]Hearing the leaves rustling
[02:27.99]They're singing with a burning piano
[02:34.01]It gives me cheap relief
[02:40.69]I will be gone before long
[02:45.00]I know I'm wrong
[02:48.66]No matter how far I go, they find me out
[02:57.98]I wish the gusts took away my gloom
[03:03.73]I can't help this vague feeling
[03:10.16]I feel so good, but I'm worn out
[03:17.34]We'll be all right, don't look so sad
[03:24.91]Confess my sin, conceal them all
[03:32.73]Night will come soon and swallow everything
[03:41.57]
[04:09.29]I feel so good, but I'm worn out
[04:16.61]We'll be all right, don't look so sad
[04:24.09]Confess my sin, conceal them all
[04:31.44]Night will come soon and swallow everything
[04:39.17]I feel so good
[04:46.00]We'll be all right
[04:53.58]Then, I give all up
`,
    '29436904': `[00:00.00]南山南
[00:00.00]作词：马頔
[00:00.00]作曲：马頔
[00:00.00]演唱：马頔
[00:00.00]
[00:00.60]你在南方的艳阳里大雪纷飞
[00:08.31]我在北方的寒夜里四季如春
[00:14.74]如果天黑之前来得及
[00:18.38]我要忘了你的眼睛
[00:22.19]穷极一生做不完一场梦
[00:29.02]
[00:29.90]他不再和谁谈论相逢的孤岛
[00:36.94]因为心里早已荒芜人烟
[00:44.40]他的心里再装不下一个家
[00:51.60]做一个只对自己说谎的哑巴
[00:58.64]他说
[00:59.17]你任何为人称道的美丽
[01:02.60]不及他第一次遇见你
[01:07.32]时光苟延残喘无可奈何
[01:13.80]如果所有土地连在一起
[01:17.39]走上一生只为去拥抱你
[01:21.17]喝醉了他的梦，晚安
[01:27.78]
[02:13.31]他听见有人唱着古老的歌
[02:20.27]唱着今天还在远方发生的
[02:27.99]像在她眼睛里看到的孤岛
[02:35.15]没有悲伤但也没有花朵
[02:41.43]
[02:43.03]你在南方的艳阳里大雪纷飞
[02:50.72]我在北方的寒夜里四季如春
[02:57.36]如果天黑之前来得及
[03:00.79]我要忘了你的眼睛
[03:04.42]穷极一生做不完一场梦
[03:09.89]
[03:12.30]你在南方的艳阳里大雪纷飞
[03:20.12]我在北方的寒夜里四季如春
[03:26.81]如果天黑之前来得及
[03:30.31]我要忘了你的眼睛
[03:34.00]穷极一生做不完一场梦
[03:40.04]
[03:41.72]大梦初醒荒唐了这一生
[03:47.35]
[03:49.45]南山南，北秋悲
[03:56.62]南山有谷堆
[04:04.07]南风喃，北海北
[04:11.45]北海有墓碑
[04:18.48]
[04:19.04]南山南，北秋悲
[04:26.01]南山有谷堆
[04:33.74]南风喃，北海北
[04:41.03]北海有墓碑
[04:48.48]
[04:48.75]北海有墓碑
[04:54.87]`,
    '28059417': `[00:02.00]他不懂
[00:04.00]作曲：唐湘智
[00:06.00]作词：周振霆，代岳东
[00:08.00]演唱：张杰
[00:14.00]
[00:20.01]他留给你是背影
[00:25.66]关于爱情只字不提
[00:30.45]害你哭红了眼睛
[00:35.38]他把谎言说的竟然那么动听
[00:41.35]他不止一次骗了你
[00:45.31]不值得你再为他伤心
[00:49.58]他不懂你的心假装冷静
[00:53.48]他不懂爱情把它当游戏
[00:57.37]他不懂表明相爱这件事
[01:01.26]除了对不起就只剩叹息
[01:05.26]他不懂你的心为何哭泣
[01:09.25]窒息到快要不能呼吸
[01:17.30]喔喔
[01:19.78]他不懂你的心
[01:28.03]
[01:38.65]他把回忆留给你
[01:44.24]连同忧伤强加给你
[01:49.20]对你说来不公平
[01:54.31]他的谎言句句说的那么动听
[01:59.95]他不止一次骗了你
[02:03.94]不值得你再为他伤心
[02:08.28]他不懂你的心假装冷静
[02:12.18]他不懂爱情把它当游戏
[02:16.02]他不懂表明相爱这件事
[02:19.93]除了对不起就只剩叹息
[02:23.96]他不懂你的心为何哭泣
[02:27.97]窒息到快要不能呼吸
[02:36.07]喔喔
[02:38.33]他不懂你的心
[02:47.87]
[02:55.65]他不懂你的心假装冷静
[02:59.39]他不懂爱情把它当游戏
[03:03.26]他不懂表明相爱这件事
[03:07.12]除了对不起就只剩叹息
[03:10.97]他不懂你的心为何哭泣
[03:15.04]窒息到快要不能呼吸
[03:23.20]喔喔
[03:25.72]他不懂你的心
[03:42.02]
`,
    '191254': `[00:00.00]天下 - 张杰
[00:00.00]作词：周毅
[00:00.00]作曲：刘吉宁
[00:00.00]
[00:28.90]烽烟起寻爱似浪淘沙
[00:35.80]遇见她如春水映梨花
[00:42.50]挥剑断天涯相思轻放下
[00:49.00]梦中我痴痴牵挂
[00:56.00]顾不顾将相王侯
[00:57.90]管不管万世千秋
[00:59.90]求只求爱化解
[01:01.00]这万丈红尘纷乱永无休
[01:03.50]爱更爱天长地久
[01:04.90]要更要似水温柔
[01:06.90]谁在乎谁主春秋
[01:09.00]一生有爱何惧风飞沙
[01:12.20]悲白发留不住芳华
[01:16.00]抛去江山如画换她笑面如花
[01:19.20]抵过这一生空牵挂
[01:22.20]心若无怨爱恨也随他
[01:25.40]天地大情路永无涯
[01:29.20]只为她袖手天下
[01:35.00]
[02:03.00]顾不顾将相王侯
[02:04.80]管不管万世千秋
[02:06.00]求只求爱化解
[02:07.90]这万丈红尘纷乱永无休
[02:10.00]爱更爱天长地久
[02:12.00]要更要似水温柔
[02:13.90]谁在乎谁主春秋
[02:15.50]一生有爱何惧风飞沙
[02:18.80]悲白发留不住芳华
[02:23.00]抛去江山如画换她笑面如花
[02:26.70]抵过这一生空牵挂
[02:29.00]心若无怨爱恨也随他
[02:32.80]天地大情路永无涯
[02:36.00]只为她袖手天下
[02:42.00]
[02:42.40]一生有爱何惧风飞沙
[02:45.80]悲白发留不住芳华
[02:49.50]抛去江山如画换她笑面如花
[02:53.00]抵过这一生空牵挂
[02:56.00]心若无怨爱恨也随他
[02:59.00]天地大情路永无涯
[03:02.00]只为她袖手天下
[03:08.00]
[03:09.00]烽烟起寻爱似浪淘沙
[03:15.40]遇见她如春水映梨花
[03:22.20]挥剑断天涯相思轻放下
[03:29.00]梦中我痴痴牵挂
[03:30.00]
`,
    '5265278': `[00:00.00] 作词 : 伍佰
[00:01.00] 作曲 : 伍佰
[00:02.00] 编曲 : 伍佰 & China Blue
[00:03.00] 制作人 : 伍佰
[00:14.64] 无心过问你的心里我的吻
[00:21.45] 厌倦 我的亏欠 代替你所爱的人
[00:28.80] 这个时候 我心落花一样飘落下来
[00:35.25] 顿时 我的视线 失去了色彩
[00:43.88] 知道你也一样不善于表白
[00:50.68] 想象 你的相爱 编织的谎言懈怠
[00:57.98] 甜美镜头 竟也落花一样飘落下来
[01:04.37] 从此 我的生命 变成了尘埃
[01:11.72] 寂寞的人 总是习惯寂寞的安稳
[01:18.14] 至少 我们直线 曾经交叉过
[01:25.30] 就像站在烈日骄阳大桥上
[01:31.94] 眼泪狂奔滴落在我的脸庞
[02:16.64] 知道你也一样不善于表白
[02:23.42] 想象 你的相爱 编织的谎言懈怠
[02:30.75] 甜美镜头 竟也落花一样飘落下来
[02:37.15] 从此 我的生命 变成了尘埃
[02:44.49] 寂寞的人 总是习惯寂寞的安稳
[02:50.92] 至少 我们直线 曾经交叉过
[03:03.50] 就像站在烈日骄阳大桥上
[03:09.83] 眼泪狂奔滴落在我的脸庞
[03:16.65] La...
[03:23.37] La...
`,
    '1383927243': `[00:00.00] 作词 : 枯木逢春
[00:01.00] 作曲 : 枯木逢春
[00:24.55] 远方灯火闪亮着光
[00:30.34] 你一人低头在路上
[00:36.46] 这城市越大越让人心慌
[00:41.26] 多向往多漫长
[00:48.53] 这一路经历太多伤
[00:54.23] 把最初笑容都淡忘
[01:00.13] 时光让我们变得
[01:02.82] 脆弱且坚强
[01:04.94] 让我再来轻轻对你唱
[01:11.12] 我多想能多陪你一场
[01:16.66] 把前半生的风景对你讲
[01:22.61] 在每个寂静的夜里我会想
[01:28.93] 那些关于你的爱恨情长
[01:34.98] 我也想能够把你照亮
[01:40.66] 在你的生命中留下阳光
[01:47.18] 陪你走过那山高水长
[01:53.03] 陪你一起生长
[02:24.22] 远方灯火闪亮着光
[02:30.00] 你一人低头在路上
[02:36.14] 这城市越大越让人心慌
[02:41.04] 多向往多漫长
[02:48.24] 这一路经历太多伤
[02:54.21] 把最初笑容都淡忘
[03:00.14] 时光让我们变得
[03:02.91] 脆弱且坚强
[03:04.96] 让我再来轻轻对你唱
[03:10.90] 我多想能多陪你一场
[03:16.63] 把前半生的风景对你讲
[03:22.75] 在每个寂静的夜里我会想
[03:29.29] 那些关于你的爱恨情长
[03:34.73] 我也想能够把你照亮
[03:40.70] 在你的生命中留下阳光
[03:47.11] 陪你走过那山高水长
[03:53.00] 陪你一起生长
[03:59.46] 这一生在你的风景里
[04:05.25] 我是谁
`,
        '1867217766': `[00:00.000] 作词 : 周萌  作曲 : 郭子阳  编曲 : 周智旭  制作人 : 关天天
[00:18.540]恋恋不舍又念念不忘
[00:22.140]被汹涌浪潮淹没
[00:25.890]覆盖了属于我
[00:28.170]最孤独的海洋
[00:30.420]迷茫的游荡
[00:34.020]不知去往何方
[00:35.970]支离破碎
[00:37.860]或遍体鳞伤
[00:39.930]研磨成匆匆过往
[00:43.740]一幕幕的相逢
[00:46.050]都不甘于平庸
[00:48.270]原谅我此番
[00:51.810]不经意的设防
[00:53.550]跌跌宕宕
[00:55.770]你占据我的遐想
[00:57.990]封上你路过的窗
[01:01.290]你的声音
[01:03.480]来来往往
[01:05.610]穿梭在无人演出的剧场
[01:10.080]若想念是凋谢的云
[01:12.720]乘着风也飘向你
[01:14.910]降落在你耳边低语
[01:18.960]像沉默的打字机
[01:21.780]满怀热烈情绪
[01:23.940]写不出会别离太爱你
[01:27.330]到最后
[01:28.260]我只好小心翼翼
[01:30.630]尝试着偷偷靠近
[01:32.760]触碰你那透明的心
[01:36.810]猜你启封的表情
[01:39.360]只敢写下开篇的
[01:42.270]致你
[02:05.010]恋恋不舍又念念不忘
[02:08.820]被汹涌浪潮淹没
[02:12.570]覆盖了属于我
[02:14.880]最孤独的海洋
[02:17.130]迷茫的游荡
[02:20.730]不知去往何方
[02:22.620]支离破碎
[02:24.570]或遍体鳞伤
[02:26.550]研磨成匆匆过往
[02:30.390]一幕幕的相逢
[02:32.700]都不甘于平庸
[02:34.890]原谅我此番
[02:38.460]不经意的设防
[02:40.200]跌跌宕宕
[02:42.390]你占据我的遐想
[02:44.640]封上你路过的窗
[02:47.910]你的声音
[02:50.130]来来往往
[02:52.350]穿梭在无人演出的剧场
[02:56.820]若想念是凋谢的云
[02:59.400]乘着风也飘向你
[03:01.530]降落在你耳边低语
[03:05.610]像沉默的打字机
[03:08.310]满怀热烈情绪
[03:10.620]写不出会别离太爱你
[03:14.040]到最后
[03:14.880]我只好小心翼翼
[03:17.160]尝试着偷偷靠近
[03:19.380]触碰你那透明的心
[03:23.460]猜你启封的表情
[03:26.010]只敢写下开篇的
[03:28.230]致你
[03:32.340]若想念是凋谢的云
[03:34.890]乘着风也飘向你
[03:37.110]降落在你耳边低语
[03:41.220]像沉默的打字机
[03:43.830]满怀热烈情绪
[03:46.110]写不出会别离太爱你
[03:49.590]到最后
[03:50.460]我只好小心翼翼
[03:52.710]尝试着偷偷靠近
[03:54.900]触碰你那透明的心
[03:59.040]猜你启封的表情
[04:01.560]只敢写下开篇的
[04:03.210]致你
`,
    '1951069525': `[00:00.000] 作词 : 30年前，50年后
[00:01.000] 作曲 : 30年前，50年后
[00:02.000] 编曲 : GAXILLIC
[00:12.150]（每个身体，情不自禁）
[00:16.440] 是现在我所有期待
[00:19.680] 所有的爱
[00:21.720] 为什么不明白
[00:25.200] 说的话为什么不记得
[00:28.500] 为什么不记得
[00:32.550]（愿生命绽放再盛开）
[00:34.020] 你与我
[00:34.710] 先谈养心殿
[00:36.600] 后拜瀑淋身
[00:39.120] 闲暇闻几页
[00:41.010] 臭读几篇书
[00:42.930] 也罢
[00:46.500] 至填没在大海
[00:50.280]（似我的哀）
[01:00.180] 可它为什么不记得
[01:03.480] 为什么不记得
[01:08.910] 它到底用什么灌溉
[01:11.670] 用什么来爱
[01:12.180] 用什么方式
[01:15.720] 用什么去对待
[01:26.370] 春华是秋实模特
[01:29.340] 掩饰过的
[01:30.870] 延伸向海
[01:33.090] 她们总是过客
[01:35.820] 我猜我猜想
[01:37.410] 周围有伴侣生长
[01:40.230] 无法放弃
[01:42.450] 无法兑奖
[01:44.310] 可是她的对象
[01:46.320] 想给我一巴掌
[01:48.720] 反正我没劝退
[01:50.790] 梦里都是假象
[01:52.830] 我只是太想要份爱
[01:55.650] 想要份爱
[01:56.880] 我只是太想被好好对待
[02:01.290] 但是呢我心中的意义
[02:05.910] 难道我身上贴着过去过去
[02:10.050] 可是呢
[02:10.830] 我心中的海
[02:12.870] 填满不回来
[02:14.550] 回来
[02:19.290]（流文弄我琉璃百盏死得一归相信一回）劝你相信一回
[02:25.230]（用我们中国话来说是你不对（是我不对）
[02:37.530] 啦啦啦啦啦啦
`,
    '557584888': `[00:00.000] 作词 : 马良
[00:01.000] 作曲 : 马良
[00:09.970] 编曲：郭扬、周成
[00:16.500] 在没风的地方找太阳
[00:23.670] 在你冷的地方做暖阳
[00:31.420] 人事纷纷
[00:34.420] 你总太天真
[00:38.410] 往后的余生
[00:40.730] 我只要你
[00:44.190] 往后余生
[00:47.600] 风雪是你
[00:51.190] 平淡是你
[00:54.790] 清贫也是你
[00:58.690] 荣华是你
[01:02.080] 心底温柔是你
[01:06.360] 目光所至
[01:09.060] 也是你
[01:28.810] 想带你去看晴空万里
[01:36.600] 想大声告诉你我为你着迷
[01:44.350] 往事匆匆
[01:47.230] 你总会被感动
[01:51.300] 往后的余生
[01:53.480] 我只要你
[01:56.640] 往后余生
[02:00.380] 冬雪是你
[02:04.010] 春华是你
[02:07.360] 夏雨也是你
[02:11.080] 秋黄是你
[02:14.660] 四季冷暖是你
[02:18.940] 目光所至
[02:22.000] 也是你
[02:26.140] 往后余生
[02:29.320] 风雪是你
[02:33.040] 平淡是你
[02:36.670] 清贫也是你
[02:40.340] 荣华是你
[02:43.730] 心底温柔是你
[02:47.730] 目光所至
[02:50.750] 也是你
`,
    '1344897943': `[00:00.00] 作词 : 邵帅
[00:01.00] 作曲 : 邵帅
[00:02.00] 编曲 : 唐显程
[00:24.14] 跨越山河去拥抱你 多大风浪都在一起
[00:32.31] 听到最美的记忆 关于你所有的消息
[00:40.37] 盼望每天都看到你 雨天也风和日丽
[00:48.28] 花花绿绿的世界里 我只会喜欢你
[00:56.15] 愿你在我看不到的地方安然无恙
[01:00.09] 愿你的冬天永远不缺暖阳
[01:03.99] 愿你的明天不再经历雨打风霜
[01:08.06] 愿你的未来永远热泪盈眶
[01:28.33] 最美好的年纪里 柴米油盐酱醋你
[01:36.59] 春风把我带给你 四月润湿了空气
[01:44.40] 不温柔的世界里 你是我的运气
[01:52.77] 我全部的好脾气 因为我爱你
[02:00.15] 愿我在六十岁的时候陪你看看夕阳
[02:04.12] 愿我在想起你嘴角微微上扬
[02:08.03] 愿我在北方的冬天为你披件衣裳
[02:12.05] 愿我在一贫如洗能有你在身旁
[02:48.04] 愿你在我看不到的地方安然无恙
[02:52.06] 愿你的冬天永远不缺暖阳
[02:56.11] 愿你的明天不再经历雨打风霜
[03:00.03] 愿你的未来永远热泪盈眶
[03:04.11] 愿我在六十岁的时候陪你看看夕阳
[03:08.02] 愿我在想起你嘴角微微上扬
[03:12.03] 愿我在北方的冬天为你披件衣裳
[03:16.18] 愿我在一贫如洗能有你在身旁
`,
    '1363948882': `[00:00.000] 作词 : 尹初七
[00:01.000] 作曲 : 柏松
[00:02.000] 编曲 : 彭圣杰
[00:15.554]
[00:28.054]偏偏秉烛夜游
[00:31.054]午夜星辰 似奔走之友
[00:34.554]爱你每个结痂伤口
[00:37.554]酿成的陈年烈酒
[00:40.804]
[00:41.804]入喉尚算可口
[00:44.803]怎么泪水 还偶尔失守
[00:48.553]邀你细看心中缺口
[00:51.053]裂缝中留存 温柔
[00:55.804]
[00:57.553]此时已莺飞草长 爱的人正在路上
[01:01.802]我知他风雨兼程 途经日暮不赏
[01:05.552]穿越人海 只为与你相拥
[01:11.552]此刻已皓月当空 爱的人手捧星光
[01:15.302]我知他乘风破浪 去了黑暗一趟
[01:19.052]感同身受 给你救赎热望
[01:25.302]
[01:26.052]知道你不能 还要你感受
[01:29.802]让星光加了一点彩虹
[01:32.802]让樱花偷偷 吻你额头
[01:36.553]让世间美好 与你环环相扣
[01:41.303]
[01:42.052]此时已莺飞草长 爱的人正在路上
[01:46.302]我知他风雨兼程 途经日暮不赏
[01:50.302]穿越人海 只为与你相拥
[01:55.802]此刻已皓月当空 爱的人手捧星光
[01:59.802]我知他乘风破浪 去了黑暗一趟
[02:04.052]感同身受 给你救赎热望
[02:09.051]
[02:09.551]此时已莺飞草长 爱的人正在路上
[02:13.550]我知他风雨兼程 途经日暮不赏
[02:17.801]穿越人海 只为与你相拥
[02:23.301]此刻已皓月当空 爱的人手捧星光
[02:27.550]我知他乘风破浪 去了黑暗一趟
[02:31.551]感同身受 给你救赎热望
[02:37.051]
[02:38.300]知道你不能 还要你感受
[02:41.300]让星光加了一点彩虹
[02:44.800]当樱花开的纷纷扬扬
[02:48.301]当世间美好 与你环环相扣
`,
    '150408': `[00:00.000] 作词 : 娃娃/陶喆
[00:01.000] 作曲 : 陶喆
[00:02.000] 编曲 : 陶喆
[00:22.649]终于明白你已变成回忆
[00:26.777]没有言语能够说明当别人问起
[00:31.319]谱了一段旋律没有句点
[00:35.097]也无法再继续
[00:40.000]像埋伏在街头的某种气息
[00:44.393]无意间经过把往日笑与泪勾起
[00:48.777]忽然心痛的无法再压抑
[00:52.647]原来从未忘记
[00:59.345]Melody
[01:03.184]脑海中的旋律转个不停
[01:07.823]爱过你
[01:11.944]有太多话忘了要告诉你
[01:16.593]Melody
[01:20.600]无数动人音符在我生命
[01:25.201]爱过你
[01:29.409]失去你我才知道要珍惜
[01:44.201]oh Melody oh yeah
[01:52.569]当时无法为你写的那首歌
[01:56.903]却是我永远的遗憾
[01:59.312]当爱逝去
[02:01.383]如果所有的错重来一次
[02:05.303]能否改变结局
[02:10.392]终于落下休止符的那首歌
[02:14.824]我听着每一个音符流过的回忆
[02:19.201]为什么在那么多年以后
[02:23.249]还不能说再见
[02:30.159]Melody
[02:33.969]脑海中的旋律如此熟悉
[02:38.888]爱过你
[02:43.111]在我心里只能轻轻叹息
[02:47.965]Melody
[02:52.137]无数动人音符在我生命
[02:56.784]爱过你
[03:01.031]失去你我才知道要珍惜
[03:05.967]Melody oh Melody
[03:07.967]我永远不能忘记
[03:10.152]你是多么的美丽
[03:12.401]让这音乐一直不停响起
[03:14.793]Melody oh Melody
[03:16.801]我舍不得去忘记
[03:19.072]我们快乐的过去
[03:21.159]请别让我从这梦境清醒
[03:23.561]Melody
[03:25.704]我永远不能忘记
[03:27.711]你是多么的美丽
[03:29.895]让这音乐一直不停响起
[03:32.193]Melody oh Melody
[03:34.215]我舍不得去忘记
[03:36.416]我们快乐的过去
[03:38.609]请别让我从这梦境清醒
[03:40.985]Melody
[03:44.769]脑海中的旋律如此熟悉
[03:49.487]爱着你
[03:53.569]求你听我唱完这一段旋律
[03:58.609]请不要离去
[04:02.904]Melody
[04:06.721]你是在我脑海不停的旋律
[04:11.505]爱过你
[04:15.553]我的心里只能无言叹息
[04:20.392]Melody
[04:24.256]无数动人音符在我生命
[04:29.055]爱过你
[04:33.223]失去后我才知道要珍惜你
`,
    '1423241987': `[00:00.000] 作词 : XMASwu(吴骜)
[00:01.000] 作曲 : XMASwu(吴骜)
[00:02.000] 编曲 : source music
[00:03.000] 制作人 : XMASwu(吴骜)
[00:04.000] 混音 : 圣雨轻纱
[00:12.399]My baby my treasure I swear my forever
[00:18.409]My baby my treasure I love you forever
[00:23.782]My baby my treasure I really don't wanna leave 想和你在一起
[00:29.543]Oh, gonna Forever be with you I'm here waiting for you
[00:36.558]他们都说我还能谈几年
[00:39.315]我尽量放手不去看以前
[00:42.320]19年错过的画面 想每天陪在你身边
[00:45.077]Toronto pure white snow
[00:46.331]I know this road is gonna to be tough and strenuous
[00:49.086]but I'm not afraid of it  cuz I want you baby
[00:52.097]I wanna travel along the sea with you , to eat all the meat
[00:55.854]Sunshine on the beach and let me feed you a piece of sweet
[00:58.110]My baby my treasure I swear my forever
[01:03.624]My baby my treasure I love you forever
[01:09.641]My baby my treasure I really don't wanna leave 想和你在一起
[01:16.407]Oh, gonna Forever be with you I'm here waiting for you
[01:20.917]到底是吩咐还是丰富
[01:23.423]前后鼻音是你没掌握的声部
[01:26.178]搞不清红参 亦或是浑身
[01:28.933]小孩子都知道的东西你不会区分
[01:31.690]只知道缠着我 坚信我不会躲
[01:36.452]摘下桃花结你说爱情终于轮到我
[01:37.454]我说 上天的安排 命中就注定
[01:40.464]你说 头发到斑白 爱我到任性
[01:43.471]I need you happy every second
[01:46.477]Never my Baby see you cry
[01:49.234]我不会再让你流泪
[01:52.238]我会和你遇见的 会遇见的
[01:55.495]My baby my treasure I swear my forever
[02:01.008]My baby my treasure I love you forever
[02:06.523]My baby my treasure I really don't wanna leave 想和你在一起
[02:12.536]Oh, gonna Forever be with you I'm here waiting for you
[02:17.296]蓝紫色的天空 冰岛南极梦
[02:20.553]780分钟      每天都心动
[02:23.308]电话还能接通 对我就足够
[02:26.316]你操纵我的时空 扑入我怀中
[02:29.075]蓝紫色的天空 冰岛南极梦  my baby
[02:32.085]780分钟      每天都心动  my treasure
[02:34.844]电话还能接通 对我就足够 forever be with you
[02:37.601]你操纵我的时空 扑入我怀中 I'm here waiting for you
`,
    '1334295185': `[00:00.00] 作词 : 邵帅
[00:01.00] 作曲 : 邵帅
[00:19.07]十九岁的那一天 我来到黄淮的面前
[00:27.36]为了能和你在这儿遇见 我支付了我的四年
[00:35.44]二十岁的那一天 吉他在我身边
[00:43.54]张开了笨拙的手 对你的爱涌上了心头
[00:50.93]你是我患得患失的梦 我是你可有可无的人
[00:58.75]毕竟这穿越山河的箭 刺的都是用情致疾的人
[01:07.09]你是我辗转反侧的梦 我是你如梦山河的故人
[01:15.59]就让这牵肠挂肚的酒 硫酸一样刺激在你我的心头
[01:41.82]第一次见你的时候 闽南姑娘总那么温柔
[01:49.54]当我羞涩地拉起你的手 以为你会陪我走到最后
[01:57.81]而你离开我了以后 我开始在人世间漂流
[02:05.23]选择过大大小小的梦想 谢谢你不再让我彷徨
[02:12.76]你是我情深似海的依赖 我是你早已过时的旧爱
[02:20.74]反正这不三不四的年纪 谁也不会只为谁而着迷
[02:28.97]你是我甘心瞑目的遗憾 我用那无悔时光来填满
[02:36.84]就让这无怨无悔的双手 收拾出我想有的以后
[02:44.82]一首歌深夜写给黄淮 你是我无法言语诉说的爱
[02:52.88]当我在原地无助徘徊 你告诉我理想必须热爱
[03:00.62]你要我坚持我的执着 你让我明白为谁而活
[03:09.04]永恒不只是那一瞬间 我的未来谢谢你让我看见
`,
    '2071452224': `[00:00.000] 作词 : Corbel Cecile Marie Helene
[00:01.000] 作曲 : DAISHI DANCE
[00:02.000] 编曲 : DAISHI DANCE
[00:59.905]In my dreams
[01:01.646]I feel your light
[01:03.610]I feel love is born again
[01:07.278]Fireflies
[01:09.234]In the moonlight
[01:10.996]Rising stars
[01:14.991]Remember
[01:17.096]The day
[01:18.637]I fell in love with you
[01:22.281]Darling won't you break
[01:26.466]My heart
[01:30.280]Take my hand now
[01:32.140]Stay close to me
[01:33.969]Be my lover
[01:35.855]Won't you let me go
[01:37.720]Close your eyes now
[01:39.646]And you will see
[01:41.608]There's a rainbow
[01:43.409]For you and me
[02:00.126]As I wake up
[02:01.702]I see your face
[02:03.876]I feel love is born again
[02:07.459]Cherry blossom
[02:09.435]Flying birds
[02:11.271]In the sky
[02:15.110]Can't you see
[02:17.319]The sun
[02:18.754]That is shining on the fields
[02:22.530]Is it shining in
[02:26.825]Your heart
[02:30.441]Take my hand now
[02:32.353]Stay close to me
[02:34.491]Be my lover
[02:36.375]Won't you let me go
[02:38.063]Close your eyes now
[02:39.712]And you will see
[02:41.554]There's a rainbow
[02:43.281]For you and me
[03:00.226]And I dream of you
[03:03.837]Every night
[03:07.425]Cause there's only you
[03:11.025]In my mind
[03:14.867]Will you be
[03:17.282]A stranger or a friend in my life
[03:22.384]Darling won't you break
[03:26.326]My heart
[03:30.251]Take my hand now
[03:32.020]Stay close to me
[03:33.801]Be my lover
[03:35.808]Won't you let me go
[03:37.727]Close your eyes now
[03:39.692]And you will see
[03:41.555]There's a rainbow
[03:43.346]For you and me
[03:45.514]Take my hand now
[03:47.395]Stay close to me
[03:49.104]Be my lover
[03:51.044]Won't you let me go
[03:52.729]Close your eyes now
[03:54.561]And you will see
[03:56.530]There's a rainbow
[03:58.284]For you and me`,
    '1372188635': `[00:00.00] 作曲 : Seredris
[00:01.00] 编曲 : Seredris
[00:02.00] 制作人 : Seredris
[02:13.61]Knowing that I was going to get better
[02:15.96]And looking forward to a time that I would feel good again
[02:18.90]Helped me to keep moving forward
[02:21.30]And sometimes I had to be brave
[02:23.95]And it wasn't always easy
[02:25.90]Sometimes I faltered
[02:27.57]I had bad days
[02:29.3]But I realized that being brave isn't supposed to be easy
[02:32.77]As for me
[02:34.1]I feel it's the key way to keep moving forward
[02:37.74] 出品：网易音乐人 X 网易青云LAB`,
    '28692785': `[00:00.000] 作词 : Jeff Jarvis
[00:01.000] 作曲 : Jeff Jarvis
[00:02.000] 制作人 : Jeff Jarvis
[00:08.600]Would you be my girl
[00:10.060]Would you be my girl
[00:12.460]The ring upon your finger's worths a fortune
[00:13.330]But it doesn't matter
[00:15.420]He don't love you
[00:16.940]He don't love you
[00:18.290]And I know you went to paris
[00:19.730]When he asked for your hand but
[00:21.470]He don't love you
[00:23.020]He don't love you
[00:24.750]I will give you something that no other man could
[00:27.700]When love is for real you know it feels so good
[00:30.940]It's hard to walk away now
[00:32.330]But it's gonna get worse
[00:34.160]Just cancel the wedding and come with me
[00:37.730]Sweet baby
[00:39.480]Understand me
[00:40.960]I feel the pressure to
[00:42.390]Let the man marry me
[00:44.010]But deep down in my heart
[00:46.600]It's you I want
[00:48.580]It's you I want
[00:50.390]You keep on driving me crazy
[00:53.580]Girl let me off the hook tell me
[00:56.830]Said you need time
[00:58.160]But I wanna know now
[00:59.800]Would you be my girl
[01:01.270]Would you be my girl
[01:02.520]I am so mad about you boy
[01:05.290]It's hard to be your friend when I want more
[01:08.520]I think about it seven and twenty-four
[01:11.600]It's what I want
[01:12.970]Would you be my girl
[01:14.370]Would you be my girl
[01:18.070]Yeah Come on
[01:28.460]I fell in love the second that I laid my hands on you I said
[01:32.340]Let me love you
[01:33.810]Let me love you
[01:34.880]But everybody told me I was wasting my time that
[01:38.470]I shouldn't love you
[01:40.060]I shouldn't love you
[01:41.610]But I will give you something that no other man could
[01:44.450]When love is for real you know it feels so good
[01:48.160]It's hard to walk away now
[01:49.200]But it's gonna get worse
[01:51.030]Just cancel the wedding and come with me
[01:54.500]Sweet baby
[01:56.270]Understand me
[01:57.760]I feel the pressure to
[01:59.130]Let the man marry me
[02:00.800]But deep down in my heart
[02:03.740]It's you that I want
[02:05.590]It's you that I want
[02:07.110]You keep on driving me crazy
[02:10.300]Girl let me off the hook tell me
[02:13.470]Said you need time
[02:15.190]But I wanna know now
[02:16.040]Would you be my girl
[02:18.400]Would you be my girl
[02:19.390]I am so mad about you boy
[02:22.130]It's hard to be your friend when I want more
[02:25.320]I think about it seven and twenty-four
[02:28.320]It's what I want
[02:30.210]Would you be my girl
[02:31.350]Would you be my girl
[02:32.910]It's hard to be in between
[02:35.980]Love can hurt so easily
[02:39.440]You're all I want
[02:40.540]And all I need
[02:42.140]Girl I need you to be mine
[02:45.690]You keep on driving me crazy
[02:48.780]Girl let me off the hook tell me
[02:51.830]Said you need time
[02:53.300]But I wanna know now
[02:54.960]Would you be my girl
[02:56.440]Would you be my girl
[02:57.700]I am so mad about you boy
[03:00.400]It's hard to be your friend when I want more
[03:03.630]I think about it seven and twenty-four
[03:06.850]It's what I want
[03:08.110]Would you be my girl
[03:09.360]Would you be my girl
[03:11.180]You keep on driving me crazy
[03:14.230]Girl let me off the hook tell me
[03:17.450]Said you need time
[03:18.800]But I wanna know now
[03:20.510]Would you be my girl
[03:22.050]Would you be my girl
[03:23.250]I am so mad about you boy
[03:26.060]It's hard to be your friend when I want more
[03:29.300]I think about it seven and twenty-four
[03:32.450]It's what I want
[03:33.730]Would you be my girl
[03:35.130]Would you be my girl`,
    '5240523': `[00:00.00] 作词 : 周耀辉
[00:01.00] 作曲 : 方大同
[00:02.00] 制作人 : Charles Lee/Edward Chan/方大同
[00:13.00]
[00:16.98]在 哪里记载 第一个桃花贼
[00:23.09]谁在 哪里典卖 第一支紫玉钗
[00:30.32]我在 这里见怪更怪
[00:36.64]见过电影里面人家的海
[00:39.90]更想去看海
[00:41.76]唱过人家的爱更想找爱
[00:44.53]
[00:44.83]你哭起来 我笑起来 都为了爱爱爱
[00:51.67]有一天翻开辞海 找不到爱
[00:56.78]花不开 树不摆 还是更畅快
[01:00.42]爱 还是会期待
[01:02.76]还是觉得孤单太失败
[01:07.90]我爱故我在
[01:24.92]
[01:28.70]找到爱 幸福的人肯不肯躲起来
[01:35.65]正在 寂寞的人能不能站起来
[01:42.89]我在 这里陪你无奈
[01:49.31]看过小说里面人家等待
[01:52.31]更习惯等待
[01:54.24]唱过人家的爱更想找爱
[01:57.20]
[01:57.57]你喊出来 我静下来 都为了爱爱爱
[02:04.36]有一天翻开辞海 找不到爱
[02:09.28]花不开 树不摆 还是更畅快
[02:12.99]爱 还是会期待
[02:15.20]还是觉得孤单太失败
[02:20.21]我爱故我在
[02:24.58]
[02:25.30]挥不去满天满地的尘埃
[02:28.71]买不起满街口袋的品牌
[02:32.61]你闷起来 我傻起来 可以爱
[02:37.59]会不会整个时代只有一个告白
[02:41.15]谁不爱过不存在
[02:44.52]
[02:46.11]不明不白 不分好歹 都为了爱爱爱
[02:53.19]有一天翻开辞海 找不到爱
[02:58.09]花不开 树不摆 还是更畅快
[03:01.75]爱 还是会期待
[03:04.32]还是觉得孤单太失败
[03:09.01]我爱故我在
[03:16.20]`,
    '2086327879': `[00:00.00] 作词 : 回春丹
[00:00.36] 作曲 : 回春丹
[00:00.72] 编曲 : 回春丹
[00:01.08] 制作人 : 回春丹
[00:01.44]作曲：刘西蒙
[00:01.85]作词：刘西蒙
[00:01.90]编曲：回春丹
[00:02.10]
[00:02.20]（童声）
[00:03.81]我的心我的心
[00:06.31]整栋出租
[00:09.00]处处都给你
[00:15.19]永远开满
[00:18.07]永远开满
[00:20.50]永远开满
[00:25.65]
[01:03.77]彩虹里面的人
[01:07.62]你们好吗
[01:11.96]你那快乐吗
[01:14.36]我期待的吗
[01:16.67]还记得歌唱
[01:18.23]记得啦啦啦吗
[01:22.37]
[01:22.92]躲在屋檐的人
[01:26.81]你们害怕吗
[01:31.22]还记得笑吗
[01:33.54]还记得我吗
[01:35.89]还记得保持好奇的傻瓜
[01:41.55]
[01:42.05]我去到那里会不会一无所知
[01:46.91]去到那里会不会一无所知
[01:51.77]车子经过了桥
[01:54.49]我记得在那便利店买的酒
[01:58.64]可是我不敢一个人喝
[02:04.07]车子又经过了山
[02:08.87]我妄想开着我的烂摩托
[02:13.25]去转一转
[02:14.89]可是我可是我
[02:17.29]可惜我把车卖了
[02:19.89]
[02:20.49]我的心我的心
[02:25.28]整栋出租
[02:28.23]处处都给你
[02:34.96]种好的鲜花
[02:40.84]
[02:41.37]治愈你的白发
[02:44.38]别害怕别害怕
[02:47.13]有我在的地方
[02:53.90]永远开满了鲜花
[03:00.28]
[03:02.45]治愈你的白发
[03:07.40]别害怕
[03:13.54]永远开满了鲜花
[03:21.89]
[03:22.26]治愈你的白发
[03:27.73]永远开满
[03:30.00]永远开满
[03:32.58]永远开满
[03:37.32]
[04:15.93]我的心我的心
[04:20.66]整栋出租
[04:23.26]处处都给你
[04:30.19]种好的鲜花
[04:34.69]
[04:36.56]治愈你的白发
[04:39.60]别害怕别害怕
[04:42.45]有我在的地方
[04:49.39]永远开满了鲜花
[04:55.61]
[04:57.62]治愈你的白发
[05:02.41]别害怕
[05:08.52]永远开满了鲜花
[05:15.77]
[05:16.86]治愈你的白发
[05:22.98]永远开满
[05:25.11]永远开满
[05:27.77]永远开满
[05:33.85]
[05:34.52]鲜花
[05:36.40]主唱：刘西蒙
[05:36.85]吉他：刘西蒙 / 韦高飞
[05:37.22]贝斯：郭泽群
[05:37.52]鼓：简丹
[05:37.77]键盘：韦伟
[05:38.01]和声：刘禹彤 / 简丹 / 韦高飞 / 张炜 / 莫皓
[05:38.28]制作人：回春丹 / 韦伟
[05:38.52]监制：杜文清
[05:38.75]录音：张炜@33AW Recording studio
[05:38.97]混音：王大治@时音唱片
[05:39.21]母带：时俊峰
[05:39.42]经纪人：杜文清
[05:39.64]厂牌：池沼Chizhao
[05:39.86]统筹：杜文清
[05:40.05]统筹协力：吴海荣
[05:40.26]宣传发行：盛柔嘉 / 牛佳钰 / 侯莹
[05:40.48]助理：黎原子
[05:40.89]OP/SP：瓦兹妙赞
[05:41.08]封面设计：刘西蒙
[05:41.26]童声录音棚：龙猫音乐录音棚
[05:41.30]录音：王大治
[05:41.38]童声监制：时萌
[05:41.45]童声合唱：刘源溪 王瀚霆 张皓玮 王宇昊 许俊赫 李佳妍 李雨宸 刘思铄 赵星妍`,
    '2051548110': `[00:00.000] 作词 : Leah Marie Perez
[00:00.297] 作曲 : Leah Marie Perez
[00:00.594]Nothing on you baby
[00:05.353]They might say hi, and I might say hey
[00:09.561]But you shouldn't worry about what they say
[00:13.832]Cuz they got nothing on you baby
[00:19.785]Nothing on you baby
[00:24.488]Everybody's asking how we doing say we good
[00:28.862]Don't need no one to tell me how to live just like they would
[00:33.874]It ain't their business but they're in it
[00:36.435]I don't know why
[00:38.440]Revolved around my life after I found another guy
[00:43.230]People get so caught up thinking
[00:45.905]They know everything
[00:48.057]But little do they know you wasn't just a summer fling
[00:52.979]I really got them thinking this was all just fun and games
[00:57.595]So caught up in the past
[00:59.663]They're acting like a bunch of lames
[01:02.580]Ain't got nothing on me
[01:04.858]These people do not face me
[01:07.407]Enjoying every moment
[01:09.317]Ain't worry about who's in it
[01:12.171]I'm growing everyday
[01:14.008]Everything 's gon' be okay
[01:16.895]As long I got my shit together
[01:19.439]They gon' see me doing better
[01:22.143]Ain't got nothing on me, on me, on me
[01:26.688]Ain't got nothing on me, on me, on me
[01:31.425]Ain't got nothing on me, on me, on me
[01:36.514]Ain't got nothing
[01:41.366]Beautiful girls all over the world
[01:45.803]I could be chasing,
[01:47.767]But my time would be wasted
[01:50.153]They got nothing on you baby（they got nothing on me)
[01:55.772]Nothing on you baby (they got nothing on me)
[02:00.470]What's that saying
[02:01.586]"Right person found at the wrong time"
[02:04.914]In this case, glad I found you
[02:07.089]Cuz I know that you were mine
[02:09.667]I know it ain't official
[02:11.664]But it's about to be soon
[02:14.432]Show everyone we don't care
[02:16.757]What they think about it too
[02:19.377]I never thought that we would make it this far，
[02:24.129]We were just vibing
[02:25.766]Now look at where we are
[02:28.880]Got so much potential
[02:30.918]We got something so special
[02:33.681]Like where this is going
[02:36.331]Keep this thing flowing
[02:38.669]Ain't got nothing on me
[02:40.779]These people do not face me
[02:43.399]Enjoying every moment
[02:45.697]Ain't worry about who's in it
[02:48.102]I'm growing everyday
[02:50.128]Everything 's gon' be okay
[02:52.898]As long I got my shit together
[02:55.482]They gon' see me doing better
[02:58.091]Ain't got nothing on me
[02:59.979]These people do not face me
[03:02.424]Enjoying every moment
[03:04.927]Ain't worry about who's in it
[03:07.356]I'm growing everyday
[03:09.264]Everything 's gon' be okay
[03:12.025]As long I got my shit together
[03:14.637]They gon' see me doing better
[03:17.258]Ain't got nothing on me, on me, on me
[03:19.577]（beautiful girls all over the world)
[03:21.946]Ain't got nothing on me, on me, on me
[03:25.154](I could be chasing but my time would be wasted)
[03:26.719]Ain't got nothing on me, on me, on me
[03:29.998](they got nothing on you baby)
[03:31.539]Nothing on me baby`,
    '2116728806': `[00:00.00] Lyrics by : JVKE/ZVC
[00:01.00] Composed by : ZVC/Jake Lawson
[00:17.18]I hope you leave and don't come back
[00:21.09]Cuz I’m cold
[00:29.70]Baby I'm cold
[00:37.69]Baby I’m
[00:40.05]Still cold
[00:42.14]Cold like I’m seeing my breath
[00:44.37]After the season you left
[00:46.33]Baby I'm stuck in my ways
[00:47.96]They say the coldest hearts are hardest to break
[00:50.19]Thats probably how I ended up in this place
[00:52.12]With no emotion left to process the pain
[00:54.22]It's better this way
[00:56.86]Too numb to feel the burn
[01:00.93]Too numb to let it hurt
[01:05.07]I stare at my reflection I don’t recognize myself
[01:13.48]Too numb to feel the pain
[01:17.66]Too numb to feel a thing
[01:21.86]You watched me bleed
[01:24.25]I hope you leave
[01:26.19]And don’t come back
[01:27.74]Cuz I’m cold
[01:36.57]Baby I'm cold
[01:40.71]I hope you leave
[01:42.97]And don’t come back
[01:44.64]Cuz I’m
[01:47.91]Call me on the phone but I’m outta range
[01:49.61]When I'm all up in the mountain ranges
[01:50.89]And I know you won't put this on your playlist
[01:53.38]Show your friends all mad I’m keeping you nameless
[01:55.46]I was down bad for you from the jump
[01:57.33]Thought you the one
[01:58.38]Now I gotta regain my trust
[01:59.90]Matter fact I don’t trust no one
[02:01.68]Left me in the dust
[02:02.87]Got me outta touch with emotions, yeah
[02:05.89]Too numb to feel the pain
[02:09.84]Too numb to feel a thing
[02:14.04]You watched me bleed
[02:16.34]I hope you leave
[02:18.43]And don’t come back
[02:20.08]Cuz I’m cold
[02:24.44]I hope you leave
[02:26.89]And don’t come back
[02:28.46]Cuz I’m cold
[02:32.86]You watched me freeze you turned your back on me
[02:38.15]So don’t hit my line
[02:40.37]Don't waste your time
[02:42.52]I’m too far gone
[02:45.04]Yeah I swear that I'm cold
[02:49.58]I hope you leave
[02:51.87]And don’t come back
[02:53.52]Cuz I’m cold`,
    '1958557540': `[00:00.000] 作曲 : ZVC/Jake Lawson
[00:01.000] 编曲 : Zach Sekaran/Rykeyz Williamson
[00:02.000] 制作人 : Zach Sekaran/Chris Gehringer
[00:03.000] 作词 : JVKE
[00:15.435]It was just two lovers
[00:16.936]Sittin' in the car, listening to Blonde, fallin' for each other
[00:20.974]Pink and orange skies, feelin' super childish, no Donald Glover
[00:24.904]Missed call from my mother
[00:26.738]Like, "Where you at tonight?"
[00:27.873]Got no alibi, I was all alone
[00:29.426]
[00:30.132]With the love of my life
[00:33.805]She's got glitter for skin
[00:35.941]My radiant beam in the night
[00:40.943]I don't need no light to see you
[00:44.507]
[00:45.957]Shine
[00:50.213]It's your golden hour
[00:58.521]You slow down time
[01:04.745]In your golden hour
[01:09.953]
[01:15.910]We were just two lovers
[01:18.086]Feet up on the dash, drivin' nowhere fast, burnin' through the summer
[01:21.901]Radio on blast, make the moment last, she got solar power
[01:25.958]Minutes feel like hours
[01:27.982]She knew she was the baddest
[01:28.930]Can you even imagine fallin' like I did?
[01:30.115]
[01:31.232]For the love of my life
[01:34.666]She's got glow on her face
[01:37.071]A glorious look in her eyes
[01:42.112]My angel of light
[01:44.105]
[01:44.940]I was all alone with the love of my life
[01:49.957]She's got glitter for skin
[01:52.339]My radiant beam in the night
[01:57.252]I don't need no light to see you
[02:00.799]
[02:02.157]Shine
[02:05.811]It's your golden hour
[02:14.499]You slow down time
[02:21.298]In your golden hour`,
    '2686657278': `[00:00.000] 作词 : bluesky
[00:01.000] 作曲 : bluesky
[00:11.878]Staring at stars，
[00:15.127]Watching the moon，
[00:17.937]Hoping that one day they'll lead me to you，
[00:23.856]Wait every night，
[00:26.173]Cause if a star falls，
[00:29.684]I'll wish to go back to the times that I loved，
[00:36.104]Why do the stars shine so bright in the sky?
[00:41.284]If most of the people are sleeping at night，
[00:47.807]Why do we only have one chance at life?
[00:53.710]I wish I could go back in time，
[01:11.966]Pictures remind me of things I forgot，
[01:17.594]But also of all of the things that I've lost，
[01:23.370]Can't get them back they won't fall from above，
[01:29.516]So I try to forget all the times that I loved，
[01:35.979]Why do we remember beautiful lies?
[01:41.629]We end up regretting them most of our lives，
[01:48.088]Why do we only have one chance to try?
[01:53.230]I wish I could go back in time，
[01:57.733]Each time I fall asleep，
[02:02.744]I always see you there in my dreams，
[02:08.214]It's like going back in a time machine，
[02:14.457]I know when I wake up your time with me will end，
[02:22.277]So don't let me fall asleep，
[02:26.591]I don't wanna meet you there in my dreams，
[02:32.487]I know that we'll never build a time machine，
[02:38.490]It's time for me to try and wake up again，
[02:47.856]I fall asleep，
[02:51.074]But honestly，
[02:53.739]I wanna see you in my dreams，
[03:05.971]I'm trying to wake up again，`,
    '25731320': `[00:00.000] 作词 : 海龟先生
[00:01.000] 作曲 : 海龟先生
[00:02.900]我跟你描述一个灵魂
[00:05.940]它拥有不谢的青春
[00:08.910]每当夜色降临
[00:11.130]就会轻轻歌唱
[00:13.540]它唱着一个新鲜的故事
[00:16.360]里面的人们相互微笑
[00:19.130]是不是每个夜晚都要这样
[00:21.500]为了爱
[00:23.070]去用清醒交换
[00:25.030]男孩别哭
[00:27.060]美丽世界的孤儿
[00:29.800]可我的心
[00:31.280]我的家
[00:32.930]在哪里
[00:34.380]在哪里呢我的朋友
[00:36.470]静静地听
[00:38.650]有个声音在说爱你
[00:41.570]闭上眼
[00:43.110]跟随她
[00:44.530]跟随她 就像跟着希望
[00:47.920]那些城市上空飘着一颗颗不安的心
[00:50.930]她一定也曾在这儿跳过欢快的舞蹈
[00:54.050]清风吹来让我感到一阵迷醉
[00:56.400]那婆娑的身影
[00:57.720]太阳般光洁
[00:59.340]那些男孩一次次地叫着寂寞妈妈
[01:02.060]爱是否能抚平他们内心的内心的伤痕
[01:06.330]孤独的人呐
[01:08.810]我带上你走
[01:10.600]boy boy boy isolation
[01:13.460]bye bye bye bye bye a one night stand
[01:16.900]Dance dance in nowhere
[01:18.940]Don't don't don't don't don't be afraid again
[01:21.860]boy boy boy isolation
[01:24.570]bye bye bye bye bye On night stand
[01:27.330]Dance dance in nowhere
[01:30.150]Don't don't don't don't you don't don't don't be afraid
[01:33.030]
[01:55.810]我跟你描述一个灵魂
[01:58.540]它拥有不谢的青春
[02:01.450]每当夜色降临
[02:04.260]就会轻轻歌唱
[02:06.970]它唱着一个新鲜的故事
[02:10.020]里面的人们相互微笑
[02:12.950]是不是每个夜晚都要这样
[02:15.230]为了爱
[02:16.540]去用清醒交换
[02:18.400]男孩别哭
[02:20.580]美丽世界的孤儿
[02:23.190]可我的心
[02:24.560]我的家
[02:26.060]在哪里
[02:27.500]在哪里呢我的朋友
[02:29.600]静静地听
[02:31.720]有个声音在说爱你
[02:34.580]闭上眼
[02:35.920]跟随她
[02:37.330]跟随她 就像跟着希望
[02:40.980]那些城市上空飘着一颗颗不安的心
[02:44.020]她一定也曾在这儿跳过欢快的舞蹈
[02:46.730]清风吹来让我感到一阵迷醉
[02:49.240]那婆娑的身影
[02:50.480]太阳般光洁
[02:52.360]那些男孩一次次地叫着寂寞妈妈
[02:54.900]爱是否能抚平他们内心的内心的伤痕
[02:59.320]孤独的人啊
[03:01.990]我带上你走
[03:03.550]boy boy boy isolation
[03:06.310]bye bye bye bye bye On night stand
[03:09.140]Dance dance in nowhere
[03:11.680]Don't don't don't don't don't be afraid again
[03:14.630]boy boy boy isolation
[03:17.750]bye bye bye bye bye On night stand
[03:20.180]Dance dance  in nowhere
[03:23.150]Don't don't don't don't you don't don't don't be afraid
[03:48.890]这是一个放肆狂妄的年代
[03:51.350]我们的身体
[03:52.880]怎能时刻拥抱在一起
[03:55.300]去见证这样的爱情
[03:58.210]早已筋疲力尽
[04:00.210]你脸上尽管挂着深深的泪痕
[04:02.640]我的心 我的爱
[04:04.220]还是跟着梦想远走
[04:06.520]去寻找另一个生命
[04:09.550]它会带上我走
[04:11.320]boy boy boy isolation
[04:14.100]bye bye bye bye bye On night stand
[04:17.350]Dance dance  in nowhere
[04:19.770]Don't don't don't don't don't be afraid again
[04:22.440]boy boy boy isolation
[04:25.450]bye bye bye bye bye On night stand
[04:29.530]Dance dance  in nowhere
[04:31.040]Don't don't don't don't you don't don't don't be afraid
[04:35.020]`,
    '494642794': `[00:00.000] 作词 : Casey Thai Luong
[00:01.000] 作曲 : Casey Thai Luong
[00:39.390]You're so beautiful
[00:44.430]Beautiful
[00:47.250]Beautiful
[00:51.480]Beautiful
[00:54.140]You're so beautiful
[00:58.380]Beautiful
[01:00.909]Beautiful
[01:05.150]Beautiful
[01:07.790]You're so
[01:34.260]You're so beautiful
[01:39.510]Beautiful
[01:42.090]Beautiful
[01:46.319]Beautiful
[01:48.900]You're so beautiful
[01:53.150]Beautiful
[01:55.670]Beautiful
[02:00.049]Beautiful
[02:02.590]You're so`,
    '1303019276': `[00:00.000] 作词 : Casey Luong
[00:01.000] 作曲 : Casey Luong
[00:24.950]Drank too much
[00:26.400]Got the sickness
[00:27.860]Pray to god and his son for forgiveness
[00:30.540]Same crew but
[00:31.880]Another mistress
[00:33.260]Every day every night getting wasted
[00:36.100]But i miss you
[00:37.270]What did i do
[00:38.880]**** it up, laugh it off and i lost you
[00:41.620]If i pull through
[00:42.850]Is it too soon
[00:44.400]Turn it up, close my eyes, and i'm with you
[00:47.240]Yo Marvin
[00:48.320]Stop calling
[00:49.810]Sad Iverson is ballin
[00:52.460]In the corner of a room by himself
[00:55.450]You are nothing but an empty shell
[00:58.030]Every night he going down to hell
[01:00.820]Fake love in a **** hotel
[01:03.610]Can't believe how far he fell
[01:06.340]You weak on the floor so you call her cell
[01:09.130]“How you been”
[01:10.460]“How you doing”
[01:11.940]You been good
[01:13.340]I been drinking
[01:14.530]Way too much
[01:15.820]You think that i'd be
[01:17.450]Over you over you over you
[01:20.370]8 calls, all you
[01:23.010]But i think about it everyday
[01:25.810]Yeah i never missed her anyways
[01:28.380]Yeah i never missed her anyways
[01:31.250]Drank too much
[01:32.710]Got the sickness
[01:34.010]Pray to god and his son for forgiveness
[01:36.720]Same crew but
[01:38.100]Another mistress
[01:39.500]Every day every night getting wasted
[01:42.340]But i miss you
[01:43.650]What did i do
[01:45.010]**** it up, laugh it off and i lost you
[01:47.790]If i pull through
[01:49.260]Is it too soon
[01:50.480]Turn it up, close my eyes, and i'm with you
[01:53.140]Call me up
[01:56.870]Stay over and we’ll call it love
[02:02.210]Don’t matter if it ***** me up
[02:07.760]The alcohol is not enough
[02:15.330]**** pride
[02:16.750]And the other guy
[02:18.190]I cried
[02:19.530]I don't remember why
[02:20.910]Tonight
[02:22.400]I'm try to hide
[02:23.660]No slide
[02:25.020]Get frostbite
[02:26.390]8 calls, all you
[02:29.230]8 ball, all you
[02:31.980]Yeah i never missed her anyways
[02:34.680]Yeah i never missed her anyways
[02:37.470]Drank too much
[02:38.820]Got the sickness
[02:40.220]Pray to god and his son for forgiveness
[02:42.970]Same crew but
[02:44.250]Another mistress
[02:45.650]Every day every night getting wasted
[02:48.260]But i miss you
[02:49.830]What did i do
[02:51.220]**** it up, laugh it off and i lost you
[02:54.000]If i pull through
[02:55.350]Is it too soon
[02:56.770]Turn it up, close my eyes, and i'm with you
[02:59.570]Drank too much
[03:00.910]Got the sickness
[03:02.320]Pray to god and his son for forgiveness
[03:05.040]Same crew but
[03:06.330]Another mistress
[03:07.790]Every day every night getting wasted
[03:10.480]But i miss you
[03:11.870]What did i do
[03:13.270]**** it up, laugh it off and i lost you
[03:16.110]If i pull through
[03:17.370]Is it too soon
[03:18.840]Turn it up, close my eyes, and i'm with you`,
    '2308549': `[00:00.000] 作词 : Will Jennings
[00:01.000] 作曲 : James Horner
[00:20.000]Every night in my dreams
[00:24.000]I see you, I feel you
[00:29.000]That is how I know you go on.
[00:39.000]Far across the distance
[00:43.000]and spaces between us
[00:49.000]You have come to show you go on.
[00:58.000]Near, far, wherever you are
[01:07.000]I believe that the heart does go on
[01:18.000]Once more, you opened the door
[01:26.000]And you're here in my heart,
[01:31.000]and my heart will go on and on.
[01:47.000]Love can touch us one time
[01:52.000]and last for a lifetime
[01:56.000]And never let go till we're gone
[02:07.000]Love was when I loved you,
[02:11.400]One true time I hold to
[02:16.500]In my life we'll always go on.
[03:07.000]music
[03:25.000]You're here, there's nothing I fear
[03:33.000]And I know that my heart will go on.
[03:44.000]We'll stay, forever this way
[03:52.600]You are safe in my heart
[03:58.000]and my heart will go on and on.`,
    '3436855494': `[00:00.00] 作词 : G.E.M.邓紫棋
[00:01.00] 作曲 : G.E.M.邓紫棋
[00:02.00] 制作 : 李荣浩
[00:03.00] 编曲 : 李荣浩
[00:30.53]当眼泪模糊了生活
[00:36.07]当自我磨平了轮廓
[00:41.83]当荒唐也只能幽默 笑不由我
[00:53.65]当烟火变成了枷锁
[00:59.09]当笑语以外都沉默
[01:04.70]世界是绚烂的沙漠 蚕食花朵
[01:14.80]自由是逃离着全世界 到你身边
[01:20.79]自由得放掉整个世界 一路荒野
[01:26.44]你是我的地平线 我只为你 放眼
[01:37.82]自由是与你浪迹的天 无惧危险
[01:43.41]自由得对世俗的愚见 不再执念
[01:49.07]四季日月的更迭  都只在你  一眼之间
[02:13.33]而妆容只有你看破
[02:18.76]而伤口只有你抚摸
[02:25.04]而结果只有你淡泊 笑怒由我
[02:36.06]你是我仅有的绳索
[02:41.65]拉住我不让我沉没
[02:47.31]我身在绚烂的沙漠 而你是挣脱
[02:57.92]自由是逃离着全世界 到你身边
[03:03.34]自由得放掉整个世界 一路荒野
[03:09.09]你是我的地平线 我只为你 放眼
[03:20.69]自由是与你浪迹的天 无惧危险
[03:26.22]自由得对世俗的愚见 不再执念
[03:31.51]四季日月的更迭  都只在你  一眼之间
[03:49.90] 一眼之间
[04:00.54]自由是与你浪迹的天 无惧危险
[04:06.10]自由得对世俗的愚见 不再执念
[04:11.95]四季日月的更迭  都只在你  一眼之间
[04:51.90] 混音 : 李荣浩
[04:52.90] 母带 : 周天澈
[04:53.90] 版权所有，翻版必究。本专辑涉及的任何作品，包括但不限于词曲、录音、录像、视听、文字、摄影和美术等作品，未经权利人授权不得使用。未经著作权人许可，不得翻唱翻录重制或任何形式的使用，禁止用于任何人工智能（AI）的训练、模仿、学习、生成等相关活动。`,
    '496869422': `[00:00.00] 作词 : 米津玄師
[00:01.00] 作曲 : 米津玄師
[00:02.00] 编曲 : 米津玄師/田中隼人
[00:03.00] 制作人 : 米津玄師
[00:19.64]あの日見渡した渚を
[00:24.50]今も思い出すんだ
[00:29.50]砂の上に刻んだ言葉
[00:34.60]君の後ろ姿
[00:39.64]寄り返す波が
[00:42.86]足元をよぎり何かを攫う
[00:49.58]夕凪の中
[00:53.00]日暮れだけが通り過ぎて行く
[00:59.33]パッと光って咲いた
[01:02.30]花火を見ていた
[01:04.54]きっとまだ 終わらない夏が
[01:09.56]曖昧な心を 解かして繋いだ
[01:14.50]この夜が 続いて欲しかった
[01:19.86]
[01:30.10]「あと何度君と同じ花火を
[01:32.95]見られるかな」って
[01:34.62]笑う顔に何ができるだろうか
[01:39.89]傷つくこと 喜ぶこと
[01:42.47]繰り返す波と情動
[01:44.70]焦燥 最終列車の音
[01:50.19]何度でも 言葉にして君を呼ぶよ
[01:54.71]波間を選び もう一度...
[02:00.26]もう二度と悲しまずに済むように
[02:08.74]
[02:17.17]はっと息を飲めば
[02:19.43]消えちゃいそうな光が
[02:22.10]きっとまだ 胸に住んでいた
[02:27.30]手を伸ばせば触れた
[02:29.47]あったかい未来は
[02:31.99]ひそかに二人を見ていた
[02:38.12]パッと花火が（パッと花火が）
[02:40.56]夜に咲いた（夜に咲いた）
[02:43.11]夜に咲いて（夜に咲いて）
[02:45.62]静かに消えた（静かに消えた）
[02:48.15]離さないで（離れないで）
[02:50.70]もう少しだけ（もう少しだけ）
[02:53.18]もう少しだけ
[02:54.48]このままで
[02:57.45]
[03:07.18]あの日見渡した渚を
[03:11.99]今も思い出すんだ
[03:17.40]砂の上に刻んだ言葉
[03:21.98]君の後ろ姿
[03:27.15]パッと光って咲いた
[03:29.43]花火を見ていた
[03:32.27]きっとまだ 終わらない夏が
[03:37.30]曖昧な心を 解かして繋いだ
[03:41.94]この夜が 続いて欲しかった`,
    '518904648': `[00:00.000] 作词 : Ari Leff/Michael Ross Pollack/Michael Matosic
[00:01.000] 作曲 : hye sung lim
[00:13.347]All I know is (ooh ooh ooh)
[00:16.388]We could go anywhere we could do
[00:18.945]Anything girl whatever the mood we're in
[00:24.112]All I know is (ooh ooh ooh)
[00:26.984]Getting lost late at night under stars
[00:29.731]Finding love standing right where we are your lips
[00:34.013]They pull me in the moment
[00:37.094]You and I alone and
[00:39.694]People may be watching I don't mind ‘cause
[00:46.478]Anywhere with you feels right
[00:49.163]Anywhere with you feels like
[00:51.952]Paris in the rain
[00:54.469]Paris in the rain
[00:57.295]We don't need a fancy town
[00:59.744]Or bottles that we can't pronounce
[01:02.403]Cause anywhere babe
[01:04.766]Is like Paris in the rain
[01:07.846]When I’m with you
[01:10.515]When I’m with you
[01:13.730]Paris in the rain
[01:16.274]Paris in the rain
[01:19.326]I look at you now and I want this forever
[01:22.040]I might not deserve it but there's nothing better
[01:24.154]Don't know how I ever did it all without you
[01:27.532]My heart is about to about to jump out of my chest
[01:30.865]Feelings they come and they go that they do
[01:33.589]Feelings they come and they go not with you
[01:36.198]The late nights
[01:36.887]And the street lights
[01:37.365]And the people
[01:38.355]Look at me girl
[01:39.156]And the whole world could stop
[01:41.080]Anywhere with you feels right
[01:43.637]Anywhere with you feels like
[01:46.330]Paris in the rain
[01:49.015]Paris in the rain
[01:51.849]We don't need a fancy town
[01:54.235]Or bottles that we can't pronounce
[01:57.013]Cause anywhere babe
[01:59.700]Is like Paris in the rain
[02:02.132]When I'm with you
[02:04.893]When I’m with you
[02:08.275]Paris in the rain
[02:10.847]Paris in the rain
[02:19.262]Girl when I'm not with you
[02:21.992]All I do is miss you
[02:30.199]Come and set the mood right
[02:32.903]Underneath the moonlight
[02:36.336](Days in Paris
[02:38.977]Nights in Paris)
[02:41.143]Paint you with my eyes closed
[02:43.803]Wonder where the time goes
[02:47.777](Yeah, Isn't it obvious
[02:51.264]Isn't it obvious)
[02:52.078]Come and set the mood right
[02:54.661]Underneath the moonlight
[02:57.429]Anywhere with you feels right
[03:00.227]Anywhere with you feels like
[03:03.093]Paris in the rain
[03:05.713]Paris in the rain
[03:08.936]Walking down an empty street
[03:11.837]Puddles underneath our feet`,
    '558071673': `[00:00.000] 作词 : 松紧先生 李宗锦
[00:00.300] 作曲 : 松紧先生 李宗锦
[00:00.600]
[00:02.980]编曲 李宗锦
[00:23.140]你要远走
[00:27.600]我牵住你的手
[00:33.780]你回过头
[00:37.560]问我有什么理由
[00:44.100]我说出口
[00:48.160]连我自己都 摇头
[00:55.240]你对我说
[00:58.610]你受够了
[01:01.868]你够了
[01:06.168]我无法挽留
[01:08.438]我无法回头
[01:11.058]我无法接受
[01:12.897]你说你即将离开我
[01:16.108]我没有理由
[01:18.938]我只剩愧疚
[01:21.599]这时候你说 你说你还是爱我
[01:27.218]恩
[01:33.578]我说
[01:34.688]我说我开不了口
[01:37.587]恩
[01:43.879]你说
[01:44.977]你说你一直爱我
[01:48.500]恩
[01:54.468]我说
[01:55.629]我说我不再拥有
[01:59.000]恩
[02:04.787]你说
[02:06.388]你说你还是爱我
[02:13.668]哦
[02:16.179]你说
[02:16.988]你说你还是爱我
[02:24.128]哦
[02:26.388]我说
[02:27.598]我说我有点愧疚
[02:31.018]我无法挽留
[02:32.818]我无法回头
[02:35.679]我无法接受
[02:37.798]你说你即将离开我
[02:41.217]我没有理由
[02:43.660]我只剩愧疚
[02:46.559]这时候你说 你说你还是爱我
[02:52.089]恩
[02:57.758]我说
[02:59.217]我说我开不了口
[03:02.728]恩
[03:07.918]你说
[03:09.878]你说你一直爱我
[03:14.807]恩
[03:20.287]我说
[03:21.247]我说我不再拥有
[03:24.518]恩
[03:29.429]你说
[03:32.037]你说你还是爱我
[03:39.318]哦
[03:41.378]你说
[03:42.687]你说你还是爱我
[03:49.277]哦
[03:52.038]你说
[03:53.649]你说你还是爱我`,
    '1456443773': `[00:00.00] 作词 : 姚六一
[00:01.00] 作曲 : 姚六一
[00:05.00]出品方：网易音乐人x飓风工作室
[00:06.00]10亿现金激励，千亿流量扶持！
[00:07.00]网易音乐人合作：st399@vip.163.com
[00:08.00]飓风计划商务合作：jf399@vip.163.com
[00:10.41]编曲：季志豪
[00:12.08]录音混音：Morerare studio/季志豪
[00:14.12]音乐制作发行：猪豆苗音乐工作室
[00:16.12]出品人：小星星Aurora
[00:24.10]监制：小星星Aurora
[00:35.05]那一幕怎忘记
[00:39.31]初次相遇的你
[00:43.05]路人闹挺挺看我滑稽
[00:47.06]为你一笑我愿做猴戏
[00:51.04]一生能有几序
[00:55.37]牵肠挂肚情义
[00:59.14]你大可不必猜忌寻觅
[01:02.88]我愿意一生为你追寻
[01:06.89]就这般望着你 难免我愁愁
[01:18.07]除你我禽鸟连花草 成双荡悠悠
[01:26.08]你呀你冻我心房酸我眼眶一生的伤
[01:33.67]你呀你彼岸观望置身一旁一生两望
[01:59.04]也有春花秋月
[02:02.87]也望相守不渝
[02:06.73]雨打荷叶吵吵了几滴
[02:10.80]又怎能熄灭心中柔情
[02:14.87]谈笑中提起你
[02:19.00]疼痛这般熟悉
[02:22.81]如今的你在何处飘零
[02:26.89]一片片破碎的心难拾起
[02:30.97]你我为何沦落这步田地
[02:35.64]就这般望着你 难免我愁愁
[02:42.23]除你我禽鸟连花草 成双荡悠悠
[02:50.45]你呀你冻我心房酸我眼眶一生的伤
[02:57.08]你呀你彼岸观望置身一旁一生两望
[03:06.95]穷极一生又何惧
[03:13.48]也许只是一个背影
[03:15.44]天亮之后就出行
[03:20.53]你又会在何处伫立
[03:28.93]是否也在等我的你
[03:39.41]回顾皆如草木 唯你是青山
[03:46.10]嘲笑世间 情难两得  天作隔两岸
[03:53.88]你呀你冻我心房酸我眼眶一生的伤
[04:01.94]你呀你彼岸观望置身一旁一生两望
[04:11.46]穷极一生又何惧
[04:16.05]也许只是一个背影
[04:19.62]天亮之后就出行
[04:25.25]在隔对岸等你
[99:00.01]出品方：网易音乐人x飓风工作室
[99:00.01]10亿现金激励，千亿流量扶持！
[99:00.01]网易音乐人合作：st399@vip.163.com
[99:00.01]飓风计划商务合作：jf399@vip.163.com`,
    '1442508316': `[00:00.000] 作词 : 崔辰
[00:01.000] 作曲 : 闫骁男
[00:02.000] 编曲 : 巩一凡
[00:30.370]
[00:34.370]空气中只剩呼吸
[00:38.200]眼泪已落地成泥
[00:42.120]我的视线里
[00:44.160]没有了你的轨迹
[00:48.080]
[00:49.960]要试着忘了过去
[00:53.740]只是记忆太过锋利
[00:57.740]爱过的痕迹
[00:59.779]终究还是抹不去
[01:03.881]
[01:05.825]冷风中吹来回音
[01:09.494]让人听了如此沉溺
[01:13.456]喊你的姓名
[01:15.465]该如何歇斯底里
[01:19.554]
[01:21.465]怪自己举棋不定
[01:25.024]鼓起勇气却又放弃
[01:29.375]慌乱了思绪
[01:31.334]闭上眼一再逃避
[01:35.295]
[01:36.399]我总在每一个黑夜想你
[01:40.988]嘲笑自己傻得可以
[01:44.908]没懂得珍惜
[01:47.045]那么轻易丢了你
[01:51.075]
[01:52.119]我会在下一个路口等你
[01:56.369]杳无音讯也没关系
[02:00.685]再次遇见你
[02:02.584]再次用力把你抱紧
[02:06.944]
[02:20.605]冷风中吹来回音
[02:24.425]让人听了如此沉溺
[02:28.195]喊你的姓名
[02:30.306]该如何歇斯底里
[02:34.235]
[02:36.185]怪自己举棋不定
[02:40.226]鼓起勇气却又放弃
[02:43.976]慌乱了思绪
[02:45.875]闭上眼一再逃避
[02:50.056]
[02:51.216]我总在每一个黑夜想你
[02:55.985]嘲笑自己傻得可以
[02:59.746]没懂得珍惜
[03:01.724]那么轻易丢了你
[03:05.965]
[03:06.903]我会在下一个路口等你
[03:11.294]杳无音讯也没关系
[03:15.616]再次遇见你
[03:17.605]再次用力把你抱紧
[03:23.905]
[03:34.476]我总在每一个黑夜想你
[03:38.747]嘲笑自己傻得可以
[03:42.925]没懂得珍惜
[03:45.065]那么轻易的丢了你
[03:50.175]我会在下一个路口等你
[03:54.526]杳无音讯也没关系
[03:58.966]再次遇见你
[04:00.866]再次用力把你抱紧
[04:04.195]
[04:05.274]网易云音乐人 X 不知名工作室 出品
[04:06.235]总策划：唐晶晶
[04:07.195]制作人：闫骁男@骁Studio
[04:08.274]企划：罗旭
[04:09.224]宣传统筹：苏琦惠/袁晓童
[04:10.425]宣传策划：徐思灵/胡圣羽/陈悦心/曹知青
[04:12.616]Midi program：姚瀚霄@骁Studio
[04:13.665]吉他：劳国贤
[04:14.925]和声：顾雄
[04:15.945]音乐统筹：张笑菡@骁Studio
[04:17.095]录音工程师：邹天林@骁Studio
[04:18.255]混音工程师：赵靖BIG.J@SBMS Beijing
[04:19.545]母带工程师：赵靖BIG.J@SBMS Beijing
[04:20.915]封面设计：武中奇
[04:22.285]文案：黄果璇
[04:23.285]商务合作：indie@service.netease.com
[99:00.006]本歌曲来自〖网易音乐人〗
[99:00.019]10亿现金激励，千亿流量扶持！
[99:00.028]合作：st399@vip.163.com`,
    '1891469546': `[00:00.00] 作词 : 陶旧
[00:01.00] 作曲 : 楚明玉
[00:02.00] 编曲 : 曾吴秋杰
[00:03.00] 制作人 : 曾吴秋杰
[00:17.71]出品：网易·云上工作室×深声文化
[00:32.46]电话我查询过了没欠费
[00:39.96]讯息随时听着网络畅通
[00:47.46]音量的开关我反复确认几遍
[00:54.45]是极致的忘我的期待
[01:01.19]八个字的留言在对话栏
[01:04.95]我点了清除又写好几遍
[01:08.70]置顶和你标记未读的聊天
[01:11.71]以为所有声响都是你的出现
[01:15.95]要不你还是把我删了吧
[01:18.95]我咬紧牙关命令我发出这句话
[01:22.45]天黑之前再讲一句晚安吧 就这样吧
[01:27.46]往后的日子别来无恙啊
[01:30.94]多想此刻你也很遗憾吧
[01:33.70]我们的故事画上句点到此为止啦
[01:37.20]聊天与合照彼此别再收藏了
[01:40.70]所以再见亲爱的你呀
[01:57.45]八个字的留言在对话栏
[02:00.45]我点了清除又写好几遍
[02:04.20]置顶和你标记未读的聊天
[02:07.45]以为所有声响都是你的出现
[02:11.21]要不你还是把我删了吧
[02:14.20]我咬紧牙关命令我发出这句话
[02:17.96]天黑之前再讲一句晚安吧 就这样吧
[02:22.95]往后的日子别来无恙啊
[02:26.20]多想此刻你也很遗憾吧
[02:29.45]我们的故事画上句点到此为止啦
[02:32.70]聊天与合照彼此别再收藏了
[02:36.20]所以再见亲爱的你呀
[02:40.70]要不你还是把我删了吧
[02:44.20]我咬紧牙关命令我发出这句话
[02:47.21]天黑之前再讲一句晚安吧 就这样吧
[02:52.45]往后的日子别来无恙啊
[02:55.45]多想此刻你也很遗憾吧
[02:58.46]我们的故事画上句点到此为止啦
[03:02.20]聊天与合照彼此别再收藏了
[03:05.71]所以再见亲爱的你呀
[03:19.95] 吉他 : 邵钜富
[03:20.66] 混音 : 周星宇
[03:21.38] 和声 : 李坚瑜
[03:22.09] 监制 : 黄俊
[03:22.81] 企划 : 何泽镔/大灰
[03:23.52] 营销 : 余祖意/张程皓/张一乔
[03:24.23] 统筹 : 尹文/王溯`,
    '22778415': `[00:13.600]Don't you know that I want to be more than just your friend
[00:20.493]Holdin' hands is fine, but I've got better things on my mind
[00:27.333]You know it could happen, if you'd only see me in a different light
[00:32.378]Baby when we finally get together, you will see that I was right
[00:38.909]
[00:39.906]Say you love me, you know that it could be nice
[00:45.257]If you’d only say you love me, don't treat me like I was ice
[00:53.771]Please love me, I'll be yours and you'll be mine
[00:58.079]If you'd only say you love me baby, things would really work out fine
[01:05.431]
[01:05.825]Don't you know that I want to be more than just your friend
[01:12.248]Holding hands is fine, but I've got better things on my mind
[01:18.970]You know it could happen, if you'd only see me in a different light
[01:24.087]Maybe when we finally get together, you will see that I was right
[01:31.008]
[01:31.654]Say you love me, you know that it could be nice
[01:37.130]If you’d only say you love me, don't treat me like I was ice
[01:45.366]Please love me, I'll be yours and you'll be mine
[01:50.084]If you'd only say you love me baby, things would really work out fine
[01:57.364]
[01:57.779]Don't you know I love you baby?
[02:00.707]Don't you know I need you baby?
[02:03.946]Don't you know how much I really care for you, don’t you be mine?
[02:10.329]Don't you know I love you baby?
[02:13.492]Don't you know I need you baby?
[02:16.788]Don't you know how much I really care for you, don’t you be mine?
[02:23.624]
[02:23.791]Say you love me, you know that it could be nice
[02:28.954]If you’d only say you love me, don't treat me like I was ice
[02:37.287]Please love me, I'll be yours and you'll be mine
[02:41.960]If you'd only say you love me darlin', things would really work out fine
[02:49.190]
[03:13.820]Ooh baby won't you say you love me
[03:21.016]Baby won't you say that you love me
[03:28.836]Say that you love me
[03:35.383]Say that you love me, love me, love me, love me, love me, yeah
[03:41.158]
[03:41.310]Don't you know I love you baby?
[03:44.446]Don't you know I need you baby?
[03:47.659]Don't you know how much I really care for you, don’t you be mine?
[03:54.237]Don't you know I love you baby?
[03:57.373]Don't you know I need you baby?
[04:00.558]Don't you know how much I really care for you, would you be mine?
[04:07.120]Don't you know I love you baby?
[04:10.283]Don't you know I need you baby?
[04:13.558]Don't you know how much I really care for you, don’t you be mine?
[04:20.104]Don't you know I love you baby?
[04:23.299]Don't you know I need you baby?
[04:26.549]Don't you know how much I really care for you`,
    '2040015902': `[00:00.00] 作词 : TC
[00:01.00] 作曲 : TC
[00:02.00] 编曲 : jos
[00:04.80] 混音：TC
[00:06.53] 和声：TC
[00:08.21] 封面：Ms.CANG
[00:10.71] 你总问在一起会不会感到厌倦
[00:16.25] 我说会一定是我离开世界那天
[00:23.15] 我对你的爱换来句对不起
[00:25.56] 伴随着一些伤透心的话语
[00:28.42] 哪有什么早知道
[00:29.70] 什么没想到
[00:31.22] 能不能笑一笑
[00:32.24] 把自己照顾好
[00:33.81] 为何总是我在受伤害
[00:36.66] 想过好多我们的未来
[00:39.72] 你怎么轻易置身事外
[00:42.21] 所有坏情绪扑面而来
[00:46.81] 你明明知道
[00:48.87] 我会变糟糕
[00:52.18] 还是钻进人潮
[00:55.77] 你总问在一起会不会感到厌倦
[01:01.21] 我说会一定是我离开世界那天
[01:06.96] 可不知不觉你的心已越来越远
[01:12.50] 我心中的烈火也熄灭
[01:19.30] 到最后还是得不到你的回答
[01:22.08] 要怎样才能跟你一样潇洒
[01:24.63] 只是狠心不下
[01:25.89] 没戳穿你的谎话
[01:27.70] 忍着痛 我放弃挣扎
[01:30.63] 为何总是我在受伤害
[01:33.10] 想过好多我们的未来
[01:36.22] 你怎么轻易置身事外
[01:38.70] 所有坏情绪扑面而来
[01:42.69] 你明明知道
[01:45.10] 我会变糟糕
[01:48.71] 还是钻进人潮
[01:52.39] 你总问在一起会不会感到厌倦
[01:57.83] 我说会一定是我离开世界那天
[02:03.35] 可不知不觉你的心已越来越远
[02:09.49] 我心中的烈火也熄灭`,
    '1806634682': `[00:00.000] 作词 : TC
[00:01.000] 作曲 : TC
[00:04.700]编曲：MRZ
[00:08.201]混音：TC
[00:11.203]
[00:12.203]黑夜里孤单肆意扩散
[00:15.205]关掉手机和寂寞作伴
[00:18.452]关于你的回忆忘不掉怎么办
[00:23.951]
[00:24.952]争吵着说你需要陪伴
[00:27.955]说我给不了你安全感
[00:31.452]放肆的让生活剥夺只剩黑白
[00:38.955]
[00:39.705]My bad
[00:42.954]其实我早该明白
[00:46.202]从你角度这不是爱
[00:49.702]我的心冰得快要裂开
[00:52.453]
[00:52.955]My bad
[00:55.952]我后悔没有离开
[00:59.452]一切都来得太快
[01:02.451]傻傻的原地发呆
[01:04.954]
[01:05.201]你随口一句话都让我崩坏
[01:07.701]或许这一切是我活该
[01:09.952]投入的太多抽不出身来
[01:13.201]讽刺的是你转身就能轻松离开
[01:20.952]
[01:35.705]
[01:42.704]黑夜里孤单肆意扩散
[01:45.955]关掉手机和寂寞作伴
[01:49.206]关于你的回忆忘不掉怎么办
[01:55.452]
[01:55.702]争吵着说你需要陪伴
[01:58.955]说我给不了你安全感
[02:02.206]放肆的让生活剥夺只剩黑白
[02:08.456]
[02:09.206]请不要再拨我的电话
[02:15.456]我会很努力把你放下
[02:23.453]just leave me alone
[02:29.952]just leave me alone
[02:34.203]
[02:34.702]不会再无条件的对你好
[02:37.957]不会再经过有你的街道
[02:41.202]回忆大不了在梦里摧毁我大脑
[02:47.955]
[02:49.453]My bad
[02:52.707]其实我早该明白
[02:55.954]从你角度这不是爱
[02:59.205]我的心冰得快要裂开
[03:02.204]
[03:02.453]My bad
[03:05.703]我后悔没有离开
[03:08.954]一切都来得太快
[03:12.203]傻傻的原地发呆
[03:15.204]
[03:15.396]just leave me alone
[03:21.897]just leave me alone`,
    '2607303573': `[00:00.00] 作词 : Jordan Hébert/Marc-André Brunelle
[00:01.00] 作曲 : Jordan Hébert/Marc-André Brunelle
[00:02.00] 中文作词 : 林若宁
[00:03.00] 编曲 : Jordan Hébert
[00:04.00] 制作人 : Studio JOSEPH
[00:11.89]曾舜晞：
[00:13.14]全世界快乐  唯一于这一角
[00:24.49]有隔膜  无意识的感觉
[00:34.04]JORDANN：
[00:35.71]C'est l'eau de vie dans la sève, la conscience qui s'achève
[00:41.86]（这是烈酒上头的作用，是我即将终结的意识）
[00:47.09]Témoin de ta vision, auditeur de ta prison
[00:52.03]（我见证你的愿景，也倾听你的桎梏）
[00:55.04]曾舜晞：
[00:55.48]何妨如一颗星闪过
[00:58.24]忘记缤纷的灯
[01:01.11]随一本书解困
[01:03.64]逃出心中斗争
[01:05.89]JORDANN：
[01:06.67]On partira à la nage
[01:08.73]（我们会去海里游泳）
[01:09.52]On aura la mer à boire
[01:11.71]（大口喝下咸涩的海水）
[01:12.47]Tu manques pas de courage
[01:14.54]（你并不缺乏勇气）
[01:15.16]Alors viens jouer dehors
[01:17.02]（所以向外迈出那一步吧）
[01:17.86]Alors viens jouer dehors
[01:19.14]（所以向外迈出那一步吧）
[01:30.38]曾舜晞：
[01:32.12]无人发觉你寂寞
[01:34.98]无需解释沮丧
[01:43.44]无人烦扰的机舱
[01:46.25]无风高低升降
[01:53.76]JORDANN：
[01:54.82]Ça t'empêche de rire, ça t'impose le pire
[02:00.17]（它会阻止你奚落这世界，它会强迫你看到最坏的事）
[02:06.04]Témoin de ta vision, auditeur de ta prison
[02:13.23]（我见证你的愿景，也倾听你的桎梏）
[02:13.86]曾舜晞：
[02:14.34]何妨如一颗星闪过
[02:17.31]忘记缤纷的灯
[02:20.08]随一本书解困
[02:22.61]逃出心中斗争
[02:24.81]JORDANN：
[02:25.66]On partira à la nage
[02:27.79]（我们会去海里游泳）
[02:28.64]On aura la mer à boire
[02:30.51]（大口喝下咸涩的海水）
[02:31.48]Tu manques pas de courage
[02:33.76]（你并不缺乏勇气）
[02:34.13]Alors viens jouer dehors
[02:35.54]（所以向外迈出那一步吧）
[02:36.63]曾舜晞：
[02:36.91]何妨如一颗星闪过
[02:39.88]忘记缤纷的灯
[02:42.73]随一本书解困
[02:45.19]逃出心中斗争
[02:47.18]JORDANN：
[02:47.94]On partira à la nage
[02:50.29]（我们会去海里游泳）
[02:51.15]On aura la mer à boire
[02:53.23]（大口喝下咸涩的海水）
[02:54.11]Tu manques pas de courage
[02:56.18]（你并不缺乏勇气）
[02:56.61]Alors viens jouer dehors
[02:58.54]（所以向外迈出那一步吧）
[02:59.52]Alors viens jouer dehors
[03:01.22]（所以向外迈出那一步吧）
[03:11.23] 配唱制作人：张格
[03:12.06] 人声编辑：刘天鸿
[03:12.90] 混音/母带：刘天鸿
[03:13.73] 企划公司：Studio JOSEPH  x  嬉耳恭听
[03:14.56] 制作&宣发公司：Studio JOSEPH  x  网易·云上
[03:15.40] 联合出品：Studio JOSEPH  x  网易·云上`,
    '496370620': `[00:00.00] 作词 : Shang
[00:01.00] 作曲 : Jurrivh
[00:18.93]I'm feeling really bad right now and um
[00:21.66]I'm not sure if I'm gonna make it so
[00:25.11]I guess it's goodbye
[00:29.70]Baby I know I've done you wrong
[00:35.58]I can hear it in your songs
[00:38.97]I can see it on your face
[00:41.79]Won't be long for I'm replaced
[00:46.80]I'll miss the times we had
[00:50.55]And I'll miss the laughs we shared
[00:54.09]I'll miss staying up till midnight
[00:56.73]Hey um
[00:57.24]And the times when everything felt right
[00:59.67]
[01:00.15]我关于你的记忆
[01:01.77]消失了一件又一件
[01:03.90]午夜的未接来电
[01:05.55]我拨打了一遍又一遍
[01:07.65]我想要听我的脉搏心跳
[01:09.84]却又断了线
[01:11.40]睡梦中你的身影
[01:13.14]复习了一面又一面
[01:15.42]漫长的夜 开始分裂 昏暗的灯火也慢慢熄灭
[01:19.23]不想了解 我的一切
[01:21.09]酒后的真心话全都不屑
[01:23.04]我不想再去怀念
[01:24.69]走心的话我都留在心里面
[01:27.51]我学着把冷漠
[01:29.01]挂在嘴边白天到黑夜
[01:30.87]
[01:30.90]Baby I don't even need you
[01:34.65]Baby I don't even miss you
[01:38.22]Baby I don't know if it is true
[01:41.91]Baby I just want to heal myself
[01:45.36]Baby take it all away
[01:50.91]
[01:52.41]I don't wanna feel this pain
[01:56.19]I don't wanna feel this way
[02:00.39]I can see the stars in your eyes
[02:07.41]I was trying to feel OK
[02:11.34]I just wanna heal my own brain
[02:14.91]
[02:14.94]Baby I know I've done you wrong
[02:21.36]I can hear it in your songs
[02:24.75]I can see it on your face
[02:27.90]Won't be long for I'm replaced
[02:32.64]I'll miss the times we had
[02:36.36]And I'll miss the laughs we shared
[02:40.89]I'll miss staying up till midnight
[02:43.05]And the times when everything felt right
[02:45.72]
[02:45.96]我要把所有关于
[02:47.64]我们的记忆删个遍
[02:49.89]像张白纸再也不会
[02:51.90]为谁触了电
[02:53.52]卑微的生活
[02:54.69]还是毁灭全都随我便
[02:57.27]我落魄的样子
[02:58.47]谁也不能忍心看的见
[03:01.29]配不配 对不对
[03:03.18]你怎样我都无所谓
[03:04.98]睡不睡 累不累
[03:06.93]从来都不害怕浪费
[03:08.73]你可千万不要嫌弃
[03:10.32]我身上掩盖的烟酒味
[03:12.60]难过的时候谁也不会
[03:14.55]独自孤单掉着泪 Baby I don't even need you
[03:17.70]
[03:17.76]Baby I don't even miss you
[03:24.06]Baby I don't know if it is true
[03:27.75]Baby I just want to heal myself
[03:31.17]Baby take it all away
[03:36.66]
[03:38.22]I don't wanna feel this pain
[03:42.03]I don't wanna feel this way
[03:46.20]I can see the stars in your eyes
[03:53.22]I was trying to feel OK
[03:57.12]I just wanna heal my own brain
[04:00.90]I just wanna heal my own brain
[04:04.56]I just wanna heal my own brain
[04:08.34]I just wanna heal my own brain
[04:12.18]I just wanna heal my own brain
[04:15.33]Prod. happy sad/Jurrivh
[04:16.33] 发行 : 百纳娱乐`,    '3456047164': `[00:00.000] 作词 : Abel Tesfaye/杨立德/潘源良
[00:01.000] 作曲 : Abel Tesfaye/陈小霞
[00:15.332]There was something in the air
[00:21.245]I knew that in that moment I would burn the world to keep you warm
[00:29.305]But my life won't let me stay
[00:34.989]So if we never speak again
[00:38.678]At least we still have soul
[00:42.764]
[00:43.323]And only God could separate us
[00:49.070]On my skin you left your mark the night
[00:52.886]You held me close
[00:57.165]And in the morning we turned to strangers
[01:02.941]But don't you hesitate to call
[01:06.623]I'm posted in Hong Kong
[01:09.300]
[01:09.301]这次季候风 吹得格外凶
[01:16.171]仿佛世上一切 已经消失所踪
[01:23.205]你似季候风 抵挡计划全也无用
[01:30.150]然后是场空 加上不死的心痛
[01:36.934]
[01:52.829]Still remember when we met
[01:58.584]We barely knew each other but that tension never left
[02:06.706]Now you're sleeping in my bed
[02:12.578]A thing that never started already comes to an end
[02:21.057]And I know God would separate us
[02:26.804]Anytime it felt this good it ends in tragic song
[02:34.829]I'm so used to weathering changes
[02:40.286]So if you ever change your mind
[02:44.240]I'm waiting in Hong Kong
[02:47.057]
[02:47.058]这次季候风 吹得格外凶
[02:53.815]仿佛世上一切 已经消失所踪
[03:00.796]你似季候风 抵挡计划全也无用
[03:07.681]然后是场空 加上不死的心痛
`,
    '528326686': `[00:00.000] 作词 : NINEONE#乃万
[00:01.000] 作曲 : NINEONE#乃万
[00:02.000] 编曲 : Michael Skaide
[00:12.160]It's NINEONE
[00:14.745]Lazy
[00:17.776]Drinking down in the neon lights and the sidewalk
[00:22.687]yeah
[00:23.889]I'm so sure that no car came to pick me up
[00:27.259]（will you do something different）
[00:29.061]I am alone but I am not lonely
[00:30.968]Cause I never need somebody
[00:32.588]To hold me down
[00:33.920]To find me out
[00:35.095]To turn me on
[00:37.891]It feels so cool to have no worries
[00:40.320]No no no no
[00:41.600]I can take care of myself
[00:43.507]Mind your own affairs
[00:44.944]Now **** off
[00:47.268]Hang out with your b*****s
[00:49.802]Never come back
[00:51.161]Wish you never get pleasure
[00:52.911]I don't wanna see you anymore
[00:55.863]I don't wanna see you anymore
[00:57.587]I don't wanna see you anymore
[01:14.487]I don't wanna see you anymore
[01:16.487]Benz BVLGARI and money and more money
[01:19.190]Hell no
[01:19.922]你可千万别回来了~~
[01:20.078]让心休假也不收下你
[01:21.593]我可以彻夜不归交我想交的朋友
[01:23.631]把你相框移开摆满我最爱喝的红酒
[01:25.930]在家里开party night till the morning
[01:28.020]讲真的没有你生活也不会boring
[01:30.397]我再也不会优柔寡断处理关系若即若离
[01:33.113]让你成为我人生满分答卷的一道错题
[01:35.804]My life's getting better
[01:36.980]自从你走以后
[01:37.972]还赖着不肯离开的回忆gets old
[01:40.454]我只在乎我自己过的开心与否
[01:42.544]与酒与你都无关
[01:44.451]You Know That
[01:45.757]没有遗憾我总得向前走
[01:47.193]这故事中有一段 是你和我联手
[01:49.544]tell them you don't deserve me
[01:50.851]the better man I worth it
[01:52.078]just look how I live my own life perfect perfect
[01:54.377]I don't wanna see you anymore
[02:05.035]I don't wanna see you anymore
[02:28.805]Mix By YKEY
[02:30.574]Record by BLACKBOX studio`,
    '1459232593': `[00:00.000] 作词 : NINEONE#乃万
[00:01.000] 作曲 : NINEONE#乃万
[00:04.590]编曲：Rebbelbeats
[00:09.750]
[00:10.670]Verse1:
[00:11.690]Whenever I take U into my life
[00:16.190]It’s never too late to give U all my passion
[00:21.100]We call it something different something wrong and something right
[00:27.040]Woo
[00:31.720]你不惧以前
[00:33.530]意外难料难避免
[00:36.150]我许不了你承诺但许你做我底线
[00:40.810]
[00:41.730]傍晚落日的泛红柔焦在
[00:44.550]瞳孔躺的陶白
[00:46.650]一切都靠你眼神猜
[00:49.210]Loewe Paula’s Ibiza 的味道like
[00:51.230]
[00:52.200]Hook：
[00:52.970]I see nobody but U
[00:55.690]I call it something right
[00:57.940]I feel nobody but U
[01:00.810]around the coastline and we run
[01:03.280]I see nobody but U
[01:06.019]I call it something wrong
[01:08.230]I feel nobody but U but U but U wooo
[01:14.860]
[01:15.769]Verse2:
[01:16.530]Things may be bad
[01:20.700]可我记得你的笑容
[01:24.189]
[01:25.840]曝光过度的胶片
[01:28.150]有你也不用挑选
[01:30.870]只想把时光都和你消遣呐
[01:35.030]
[01:35.530]I can't sleep all night
[01:36.959]Argue with U只为了交代真实想法
[01:39.310]U know I want ya
[01:42.180]距离只是当下最烂的谎话
[01:44.090]
[01:44.750]夏日限定般的告白
[01:46.599]你总怀疑我的心里是不是会超载
[01:49.129]脱口而出油腻的话不知道是被谁教坏
[01:51.980]在我身边你可以放心做一个小孩
[01:53.629]
[01:54.450]Hook:
[01:55.430]I see nobody but U
[01:58.239]I called it something right
[02:00.709]I feel nobody but U
[02:03.340]Around the coastline and we run
[02:05.810]I see nobody but U
[02:08.669]I called it something wrong
[02:11.150]I feel nobody but U but U but U wooo
[02:16.129]
[02:16.699]I see nobody but U
[02:19.090]I call it something right
[02:21.300]I feel nobody but U
[02:24.280]Around the coastline and we run
[02:26.750]I see nobody but U
[02:29.289]I call it something wrong
[02:31.810]I feel nobody but U but U but U wooo
[02:35.990]
[02:37.009]Verse3:
[02:39.699]Don’t U realize that
[02:41.590]Don’t U realize that
[02:43.069]Don’t U realize that
[02:44.520]Don’t U realize……
[02:45.849]
[02:47.080]Don’t U realize that
[02:49.500]Don’t U realize that
[02:51.560]Don’t U realize that
[02:53.960]Don’t U realize……
[02:54.629]
[02:55.240]Hook:
[02:57.759]I see nobody but U
[03:00.699]I called it something right
[03:03.000]I feel nobody but U
[03:05.819]Around the coastline and we run
[03:08.330]I see nobody but U
[03:11.139]I called it something wrong
[03:13.509]I feel nobody but U but U but U
[03:17.560]
[03:18.729]I see nobody but U
[03:27.030]I called it something right
[03:29.379]I see nobody but U
[03:32.250]I called it something wrong
[03:34.560]I feel nobody but U but U but U
[03:41.930]监制：李俊驹
[03:43.180]出品人：李宏杰
[03:44.020]出品公司：WR/OC Records（北京惟又双文化传播有限公司）`,
    '2049512697': `[00:00.00] 作词 : 海洋Bo
[00:01.00] 作曲 : 海洋Bo
[00:02.00] 编曲 : 王大夫
[00:03.00] 制作人 : 张泽宥/小贾
[00:13.47]出品：网易飓风 X索尼音乐
[00:28.68]向云端
[00:35.34]山那边
[00:42.24]海里面
[00:49.14]真实的我应该走向哪边
[00:56.04]日落前
[01:02.79]风来临
[01:09.57]石墩下我在盘腿坐着
[01:15.33]人到底靠什么来定义丑恶
[01:23.76]神啊你在哪
[01:30.60]山啊我害怕
[01:37.56]海啊也带不走
[01:44.40]尽头到底有没有
[01:54.81]如果你很难过
[01:56.13]不如先收拾你的房间
[01:58.17]别再辗转反侧
[01:59.55]等会儿阳光会照在你的旁边
[02:01.44]没洗的别再攒着
[02:03.06]换个新的发型买个好看的包
[02:05.31]压抑焦虑心情忐忑
[02:06.72]就去养只爱你的猫
[02:11.88]不是不如意
[02:13.08]也许你并没围着自己的赛道走
[02:15.21]你真的很美丽
[02:16.38]为什么常说自己的外貌丑
[02:18.72]或许你像我一样很胖
[02:20.40]生活让你感到卑贱
[02:22.14]那么当你听到这首歌的时候
[02:24.36]选择与我共同蜕变
[02:25.74]也许你现在很难过
[02:27.27]也许正躺在被窝
[02:28.92]也许你现在很迷茫
[02:30.72]正在酒吧里坐着
[02:32.34]也许你在工作
[02:33.96]或者刚刚分手了
[02:35.64]也许你在山脚下
[02:37.02]会情不自禁的哼出这首歌
[02:38.97]向云端
[02:45.60]山那边
[02:52.53]海里面
[02:59.40]真实的你在于怎么选择
[03:06.60]神啊你在哪
[03:12.03]山啊我害怕
[03:20.40]海啊带走哀愁
[03:27.24]就像带走每条河流
[03:32.31]吉他：王大夫
[03:33.27]混音工程师：何世渝
[03:33.87]母带工程师：何世渝
[03:39.15]和声：小手鹅
[03:39.45]口琴：张德斌
[03:39.78]人声录音：吴身宝@Soundhub Studios
[03:39.78]人声录音：沈锦天@ROOM 4A
[03:43.95]营销：网易飓风
[03:44.34]企划：徐思灵
[03:44.67]项目统筹：宋旭辉 Shawn Song/李若嫣 Ruoyan Li
[03:52.38]制作统筹：赵楚峰 Chufeng Zhao
[03:53.01]艺人统筹：汪立宪 Vincent Wang
[03:53.76]监制：许雯静 Vivian Xu/刘嘉雄 Charles Liu/小贾
[04:02.28]总监制：陈国威 Andrew Chan/谢奇笛
[04:06.57]出品人：陈国威 Andrew Chan/谢奇笛
[04:07.57] 制作协力 : 李彦泽`,
    '1887917182': `[00:00.00] 编曲 : NORIA
[00:01.00] 作词 : 姜云升
[00:02.00] 作曲 : 姜云升
[00:13.64]出品：网易云音乐 x 云上工作室
[00:19.11]我看过流星坠落地面 Eh
[00:21.54]我见过最阴暗的欲念 Eh
[00:23.96]我受过背后刺的利剑 Eh
[00:26.40]我遭过数不清的历练 Eh
[00:28.76]我经过猛然间的剧变 Eh
[00:31.12]明白了生命是个剧院 Eh
[00:33.59]大概我承受过的一切 Eh
[00:35.97]都是为如今和你遇见 Eh
[00:38.41]你肯定能懂我的意思都不用我怎么说
[00:40.69]想给你写一百首情歌每天换着给你播
[00:43.13]我对你 比我任何一任都要爱得多
[00:45.54]你就像这个世界上还存在另外一个我
[00:47.86]如果说没有你 我估计还在借酒消愁
[00:50.63]在高楼和大厦的孤城间独自漂流
[00:52.98]除了不放你走 对你没任何要求
[00:55.41]在一切能想到的地点和你不断交流
[00:58.15]该怎么形容你在我心中的地位
[01:00.51]大概是我们都习惯被当作异类
[01:02.71]只有和你相处什么事都不用忌讳
[01:04.90]在第二天你走后身上都是你的气味
[01:07.37]你让我彻夜难眠 爱和你喝酒谈天
[01:10.14]每当你在我房间 能写一万本长篇
[01:12.58]不需要任何寒暄 也不用过海瞒天
[01:15.03]我是说从今往后 我都会在你旁边
[01:17.22]我看过流星坠落地面 （流星坠落地面）
[01:19.22]我见过最阴暗的欲念 （最阴暗的欲念）
[01:21.57]我受过背后刺的利剑 （背后刺的利剑）
[01:24.00]我遭过数不清的历练 （数不清的历练）
[01:26.34]我经过猛然间的剧变 （猛然间的剧变）
[01:28.69]明白了生命是个剧院 （生命是个剧院）
[01:31.17]大概我承受过的一切 （承受过的一切）
[01:33.58]都是为如今和你遇见 （如今和你遇见）
[01:56.07]我在夜幕下的原野四处张望
[01:57.89]第一万次跌倒后 我起身和你相撞
[02:00.65]于是迷茫的脚步有了方向
[02:02.61]后来看世间一切美好都觉和你相像
[02:05.37]站在不见底的深渊旁边窥探
[02:07.51]回忆被吹散 我听见恨意还有悲叹
[02:10.24]你是光 即便此时如此微暗
[02:12.15]可再微弱也能够驱散这万年的黑暗
[02:15.20]曾经满心绝望 对这世界抱有抵触
[02:17.47]是你把我拉起 从那深渊的最底部
[02:19.78]你是上天赐给我最棒的礼物
[02:22.13]我没有在哭 只是眼睛有些起雾
[02:24.46]从来不开玩笑 态度特别严肃
[02:26.35]我希望我的生活里面充满你的元素
[02:28.73]不是说我真可以完全喜欢你的全部
[02:31.12]可我能活下去 大概是因为你的缘故
[02:33.50]我看过流星坠落地面 （流星坠落地面）
[02:35.89]我见过最阴暗的欲念 （最阴暗的欲念）
[02:38.28]我受过背后刺的利剑 （背后刺的利剑）
[02:40.68]我遭过数不清的历练 （数不清的历练）
[02:43.06]我经过猛然间的剧变 （猛然间的剧变）
[02:45.49]明白了生命是个剧院 （生命是个剧院）
[02:47.90]大概我承受过的一切 （承受过的一切）
[02:50.26]都是为如今和你遇见 （如今和你遇见）
[02:53.16]编曲：NORIA
[03:18.12]混音：刘韧@Ready Steady Sound!
[03:19.12]母带处理：张步若/刘韧@Ready Steady Sound!
[03:22.12]监制：丁博/黄俊
[03:26.12]企划：王政典/大萄
[03:30.12]宣传：王政典/大萄
[03:32.64]本歌曲来自〖云上工作室〗
[03:34.40]10亿现金激励，千亿流量扶持！
[03:35.35]业务联系：yunmusic_2013@163.com`,
    '26524701': `[00:00.00] 作词 : 满舒克/MuSik I
[00:01.00] 作曲 : 满舒克/MuSik I
[00:02.60]It's Real Like A Dream
[00:03.65]My Heart Will Go On
[00:05.26]My Baby Let Me Know
[00:06.64]My Heart Will Go On
[00:07.64]Only You Know My Meaning
[00:09.07]My Heart Will Go On
[00:10.64]Your Mind Never Go
[00:11.78]My Heart Will Go On
[00:13.08]It's Real Like A Dream
[00:14.61]My Heart Will Go On
[00:16.01]My Baby Let Me Know
[00:17.07]My Heart Will Go On
[00:18.36]Only You Know My Meaning
[00:19.80]My Heart Will Go On
[00:21.25]Your Mind Never Go
[00:22.30]My Heart Will Go On
[00:24.60]I'm Watching you
[00:25.69]You Are Watching Me
[00:26.98]我试过多少方式假装已经忘记
[00:29.52]My Baby
[00:29.89]Let It Go
[00:30.88]我们去过的每个角落像寄托
[00:32.81]那我们也笑过
[00:34.02]那逝去的生活的每个片段叫我如何删减
[00:36.88]我根本想不到我们最后只能对生活做到叛变
[00:40.02]是因为你才让我Down
[00:41.74]因为你才让我Run
[00:43.08]因为你才让我变得更加强壮
[00:45.48]可为什么现在的你比我还懦弱
[00:47.90]当初是因为你的坚强才让我没错过
[00:50.60]当我拿到我的第一笔演出费你说没错
[00:53.25]只有站在舞台上的我才最有气魄
[00:56.16]I Never Give Up
[00:57.27]自从你开始Far Away
[00:58.98]我内心变大也让我能够不后退
[01:01.52]我找到一个最佳的角色但很受累
[01:03.75]但希望你看到我的时候不算是Too Late
[01:06.79]我像是一匹迷途的千里马遇到你像伯乐一样给我力量
[01:10.65]让我重新认识自己
[01:12.16]就像是当初割破手腕热血四溅后突然觉得生活充满意义
[01:16.16]Never Forgot I Feel It
[01:17.20]It's Real Like A Dream
[01:17.83]My Heart Will Go On
[01:19.82]My Baby Let Me Know
[01:21.01]My Heart Will Go On
[01:22.38]Only You Know My Meaning
[01:24.07]My Heart Will Go On
[01:25.04]Your Mind Never Go
[01:26.44]My Heart Will Go On
[01:38.72]Near, Far, Wherever You Are
[01:48.07]I Believe That The Heart Does Go On
[02:00.24]Once More You Open The Door
[02:09.33]And You're Here In My Heart
[02:15.92]And My Heart Will Go On And On
[02:21.25]Wherever I Go
[02:22.32]You'll Be Follow
[02:23.68]我早已不习惯了没有你的时候
[02:26.82]每当我千疮百孔 你轻柔的填补在每一个裂缝
[02:32.23]这感觉 像是好朋友
[02:34.97]但感觉 不像爱
[02:37.43]你又为何总在我迷茫时出现
[02:42.08]只有你 Even My Days Turning Grey
[02:46.11]Everybody Went Away Yeah
[02:48.41]你让我渐渐学会
[02:51.39]飞越All My Darkness Day
[02:53.81]You Know我们仍在顽抗着
[02:56.06]手刃导致中国音乐堕落的Loser
[02:59.01]你一直在Together
[03:01.33]有你 My Heart Will Go On And On Forever
[03:04.32]Near, Far, Wherever You Are
[03:13.09]I Believe That The Heart Does Go On
[03:25.50]Once More You Open The Door
[03:34.56]And You're Here In My Heart
[03:41.28]And My Heart Will Go On And On
[03:46.62]It's Real Like A Dream
[03:47.65]My Heart Will Go On
[03:49.36]My Baby Let Me Know
[03:50.41]My Heart Will Go On
[03:51.76]Only You Know My Meaning
[03:53.52]My Heart Will Go On
[03:54.73]Your Mind Never Go
[03:55.73]My Heart Will Go On
[03:57.47]
[04:07.20]`,
    '1842728629': `[00:00.00] 作词 : 郑润泽
[00:01.00] 作曲 : 郑润泽
[00:02.00] 编曲 : 赵建飞
[00:03.00] 制作人 : 李淘/赵建飞
[00:09.07]出品：网易音乐人 x 青桔音乐
[00:12.51]
[00:13.75]
[00:21.84]
[00:34.10]看
[00:35.74]幻想中的行星
[00:38.06]平行与天际
[00:41.83]听
[00:43.44]你说过的话语
[00:45.61]是那么平静
[00:48.62]
[00:49.43]能记得我的好
[00:52.83]也能够忘掉我
[00:55.61]迟早
[00:56.70]我的心里仍屹立着座城堡
[01:02.39]
[01:04.07]不知为何
[01:06.33]无法感受得到
[01:09.93]你的不舍
[01:12.54]你是如何能够
[01:14.81]轻易做得到
[01:18.91]
[01:20.72]如果说是真的爱我
[01:24.37]那为何都说不出口
[01:27.26]一大堆的所以然呢
[01:32.10]我脑海只剩为什么
[01:34.66]就让我
[01:36.02]放下所有回忆
[01:38.93]所有事情不那么清晰
[01:43.48]也许
[01:45.46]会好
[01:47.51]比较
[01:50.07]
[02:14.91]看
[02:16.53]幻想中的行星
[02:18.71]平行与天际
[02:22.46]听
[02:23.93]你说过的话语
[02:26.30]是那么平静
[02:29.53]
[02:30.07]说记得我的好
[02:33.58]也能够忘掉我
[02:35.55]迟早
[02:37.35]数不清这是第几次
[02:40.53]我也不知道
[02:43.08]
[02:44.13]如果说是真的爱我
[02:49.34]那为何都说不出口
[02:53.33]一大堆的所以然呢
[02:57.32]我脑海只剩为什么
[02:59.88]就让我
[03:01.13]放下所有回忆
[03:04.02]所有事情不那么清晰
[03:08.59]也许
[03:10.04]会好
[03:12.53]比较
[03:15.30]
[03:17.08]如果说是真的爱我
[03:20.48]那为何都说不出口
[03:24.29]一大堆的所以然呢
[03:28.15]我脑海只剩为什么
[03:30.62]就让我
[03:32.22]放下所有回忆
[03:35.18]所有事情不那么清晰
[03:39.60]也许
[03:41.03]会好
[03:43.69]比较
[03:47.48]也许
[03:49.27]会好
[03:52.80]比较
[03:58.62]编曲 : 赵建飞
[03:59.36]吉他：周少伟
[03:59.46]和声编写：曾婕Joey.Z
[04:01.18]和声演唱：曾婕Joey.Z
[04:02.04]人声录音师：赵野
[04:03.14]人声录音棚：3RD Harmonic Music
[04:03.67]弦乐编写：赵建飞
[04:04.26]弦乐监制：李朋
[04:05.55]弦乐：国际首席爱乐乐团
[04:06.51]弦乐录音棚：金田录音棚
[04:07.56]混音师：钟泽鑫
[04:08.48]企划：潘俊
[04:09.45]营销企划：罗旭 牛雪吟
[04:10.40]营销推广：吴铮/郭润泽
[04:10.41]总营销：施沛洋/欧阳慧琳
[04:12.53] 出品人：赵宗 唐晶晶
[04:13.53] 网易云音乐特别企划“星辰集”出品`,
    '480580003': `[00:00.00] 作词 : 永彬Ryan.B/AY楊佬叁/应无所住
[00:01.00] 作曲 : 永彬Ryan.B
[00:02.00] 编曲 : Ryan.B
[00:03.00] 制作 : Ryan.B
[00:04.00] 混音 : BraveX
[00:05.00] 母带 : Hyoyoung/Choi@SUONOMastering
[00:06.00] 出品 : 独壹不贰ONO
[00:20.81]每天都没有着存在
[00:25.90]不知道要做些什么
[00:30.94]曾经的像流沙滑去
[00:35.64]点点滴滴我舍不得还你
[00:39.68]我在走着
[00:41.30]凌晨的半夜里
[00:45.52]幽静的月光照着我的身影
[00:49.82]就像个找不到家的baby
[00:55.47]手机里再没有的你
[00:59.06]
[00:59.40]Hook
[00:59.50]我再也没有对你生气
[01:04.65]我再也没有对你的秘密
[01:09.60]我决定我再也不会爱你
[01:15.62]因为你心已不在这里
[01:29.45]已不在这里
[01:39.05]
[01:40.42]
[01:40.66]每天都没有着存在
[01:45.71]不知道要做些什么
[01:50.77]曾经的像流沙滑去
[01:55.64]点点滴滴我舍不得还你
[01:59.20]
[01:59.58]Hook
[01:59.60]我再也没有对你生情
[02:04.56]我再也没有对你的秘密
[02:09.57]我决定我再也不会爱你
[02:15.59]因为你心已不在这里
[02:18.73]
[02:20.75]Rap：AY楊佬叁
[02:20.82]偶尔还是会想起 说是不得而已
[02:25.78]才发现早已看不见你
[02:28.30]停驻的阴影冲散在狂风暴雨里
[02:30.56]对我给你的宽容总是有恃无恐
[02:32.85]我宁愿选择 放过自己
[02:34.70]同时放过你
[02:35.75]I'm sorry
[02:36.45]even though I still love you
[02:38.66]but I can't anymore
[02:40.17]
[02:59.50]Hook
[02:59.53]我再也没有对你生情
[03:04.61]我再也没有对你的秘密
[03:09.55]我决定我再也不会爱你
[03:15.68]因为你心已不在这里
[03:19.72]`,
    '518682659': `[00:00.00] 制作人 : Swang多雷
[00:01.00] 作词 : Swang多雷
[00:02.00] 作曲 : G.E.M.
[00:10.32]作词: Swang多雷
[00:10.68]作曲: Swang多雷
[00:11.04]采样： G. E. M.邓紫棋
[00:12.15]采样片段词曲： G. E. M.邓紫棋
[00:20.40]编曲：黎小赖
[00:20.76]VERSE1
[00:21.42]开始想念你的口红
[00:22.95]温度留在我手中
[00:24.27]我听够了受够了那些争吵让我哑了喉咙
[00:26.94]我只是觉得我们之间欠个道歉
[00:29.40]我真的希望你能对我的错误别再抱怨
[00:32.37]你的香水味道总会让我变得冲动
[00:35.04]在我周围我的大脑会渐渐地失控
[00:37.83]就像命运捉弄你的话被我默诵
[00:40.32]你慢慢地走远我竟然不忍心道一句珍重
[00:43.14]你的语音我期待出现在屏幕中
[00:45.75]恍恍惚惚就像掉进了那无底洞
[00:48.45]有你躺在我身边我会渐渐地放松
[00:51.15]整个世界都会慢慢变得不同
[00:53.67]我不想再去在乎那些乱七八糟的事
[00:56.34]最凶狠的争吵却总是发生在纪念日
[00:59.07]泛黄的日志荒诞的世事
[01:01.05]我记忆中模糊了脸却爱你手心的痣
[01:06.21]G. E. M.
[01:06.36]美丽的泡沫虽然一刹花火
[01:07.92]你所有承诺虽然都太脆弱
[01:13.23]爱本是泡沫如果能够看破
[01:18.60]有什么难过
[01:23.88]再美的花朵盛开过就凋落
[01:29.25]再亮眼的星一闪过就坠落
[01:34.62]爱本是泡沫如果能够看破
[01:39.90]有什么难过
[01:41.28]VERSE2
[01:41.94]凌晨的两点半我还在你家门口
[01:44.46]地铁的终点站我不敢再去回首
[01:47.13]有时候享受一个人幻想的纯粹
[01:49.56]也学着享受费洛蒙不断飘荡的滋味
[01:52.47]酒总会让我疲惫却永远难以入睡
[01:55.20]记忆中的香味让我在黑暗中下坠
[01:57.87]当两个人在一开始就注定都是刺猬
[02:00.54]一切的罪魁祸首都是自尊心在作祟
[02:03.24]Everyday自己的决定自己去 Pay
[02:05.58]没什么出路最初的默契早就异位 no delay
[02:08.52]我以为也许时间足够准备
[02:10.71]最后的侥幸不想被击溃到支离破碎
[02:13.35]所以最后回忆都不留痕迹的 Gone
[02:16.11]可不可以不要留我一个人游荡
[02:18.72]你的内心是我没办法进入的 Town
[02:21.30]我只好把烧过的灰烬拼成无奈的 Song
[02:23.70]G. E. M.
[02:23.85]全都是泡沫只一刹的花火
[02:28.08]你所有承诺全部都太脆弱
[02:33.48]而你的轮廓怪我没有看破
[02:38.76]才如此难过
[02:44.10]相爱的把握要如何再搜索
[02:49.32]相拥着寂寞难道就不寂寞
[02:54.87]爱本是泡沫怪我没有看破
[03:00.15]才如此难过`,
    '2163210456': `[00:00.00] 作词 : 加木
[00:01.00] 作曲 : 加木
[00:02.00] 混音母带 : 谭玉堂
[00:03.00] 编曲 : WEI/Mestie@鸣声在野/青莓文化
[00:19.29]你到底在为谁等待
[00:22.05]无人为你心潮澎湃
[00:24.15]期待会慢慢慢来
[00:27.00]慢慢错付一切了断
[00:29.46]你到底在为谁等待
[00:32.04]无人为你心潮澎湃
[00:34.20]期待会慢慢慢来
[00:37.05]慢慢错付一切了断
[00:40.23]我算同龄人里不算勇敢甚至最胆小的
[00:42.66]害怕爱会夺走我的命
[00:44.37]我隐藏我的目光与冲动心脏彭彭跳动的声音我不听信因此选择逃避
[00:49.65]偶尔也会害怕会失去
[00:51.99]偶尔也会害怕被觊觎
[00:54.51]偶尔也会发莫名而来的脾气
[00:56.70]憎恶感的源头明明是自己
[00:59.76]我明明什么都知道有一万个字在嘴边
[01:02.67]欲言又止心不在焉不知亏欠
[01:05.19]犹豫了一辈子的承诺也无法兑现
[01:07.65]荒诞无稽的回忆慢慢碎成碎片
[01:10.11]漆黑的夜由火点亮
[01:12.48]喜悲的乐由我演唱
[01:14.79]我不甘心带进坟墓的爱留在遗言
[01:17.64]时光倒流来不及最后问自己一遍
[01:19.95]你到底在为谁等待
[01:22.05]无人为你心潮澎湃
[01:24.12]期待会慢慢慢来
[01:27.03]慢慢错付一切了断
[01:29.46]你到底在为谁等待
[01:32.04]无人为你心潮澎湃
[01:34.17]期待会慢慢慢来
[01:37.05]慢慢错付一切了断
[01:40.11]惩罚我承受我无所不能承受的重量
[01:42.81]我不关心的回应也变成无关的痛痒
[01:45.33]不深不浅的步伐从未如此沉重过
[01:47.61]我不在意毫无保留无所谓疼痛过
[01:49.89]留下一句告别告诉我自己他们不在回忆里面别在自己骗自己
[01:54.87]所有想象的强加的深不见的底
[01:57.39]根本不值得来同情
[01:58.86]彻彻底底
[02:00.12]想走还是想留
[02:02.52]向左还是向右
[02:05.13]借口编理由
[02:07.29]再次疑问着祈求
[02:09.63]你到底在为谁等待
[02:12.06]无人为你内心潮澎湃
[02:14.19]期待会慢慢慢来
[02:17.07]慢慢错付一切了断
[02:19.44]你到底在为谁等待
[02:22.05]无人为你内心潮澎湃
[02:23.25]期待会慢慢慢来
[02:27.06]慢慢错付一切了断
[02:45.00] 出品 : 网易电波×网易云上
[02:46.00] 监制 : 沈子恂/史明喆/王政典
[02:47.00] 营销推广：林焓
[02:48.00] 总营销：施沛洋/欧阳慧琳
[02:49.00] 出品人 : Dylan刘勇/黄俊`,
    '3333988321': `[00:00.00] 作词 : Top Barry
[00:01.00] 作曲 : Top Barry
[00:02.00] 制作人 : INDEcompany/LusciousBB
[00:03.00] OP : INDEcompany
[00:14.61]无力感在把眼泪一点一点吞噬
[00:17.99]空旷的街道早没了一点声
[00:21.60]那天回到我们俩熟悉的城市
[00:24.38]马路上关闭的灯有一半熟悉一半生
[00:28.46]酒精让我一半温热一半冷
[00:31.60]可你扮演着成熟
[00:32.47]我一半没感觉一半疼
[00:34.97]就最后变成一半猜忌 一半问
[00:38.22]我可能是自己一半爱你 一半恨
[00:41.95]这离别是我灵感的秤砣
[00:44.99]我内心的痛是
[00:46.26]不对等的沉默
[00:48.93]思念是困住我俩的绳索
[00:51.51]就算血肉模糊
[00:53.10]我也没办法挣脱
[00:56.19]完美的你终于接受
[00:58.11]放过剩下的我走
[01:01.39]我接受这结果
[01:03.36]你画的杰作
[01:04.99]我找不到线索
[01:06.37]像被牵着走
[01:07.81]但是我不想要一半一半
[01:10.17]一半一半
[01:11.39]可我们俩这一段一段
[01:13.51]已断已断
[01:14.78]街上的路灯一盏一盏
[01:16.89]一闪一闪
[01:18.17]眼泪滴在路上一瓣一瓣
[01:20.31]一瓣一瓣
[01:21.56]可是我不想要一半一半
[01:23.73]一半一半
[01:24.96]我深陷在一边喜欢一边离开
[01:28.65]他们问我丢掉了太多遗不遗憾
[01:35.11]一半一半
[01:50.56]在浪漫还有现实之间作斗争
[01:53.79]我是脆弱的 可面对你我不敢疼
[01:57.41]我思来想去谁的对错有可能
[02:00.22]在不完整的马拉松里也只有时间获胜
[02:03.92]一半包扎 一半被留下伤疤
[02:07.13]一半在冷言相对 另一半在不断讲话
[02:10.81]我知道这些矛盾都是爱在拱火
[02:14.12]我想要找到平衡于是对着麦克风说
[02:17.39]Marry
[02:18.22]我知道你在
[02:19.51]我已经习惯了平淡
[02:20.85]我感受不到你的脉络
[02:22.80]可能这是我最大遗憾
[02:24.20]我知道除了痛以外
[02:25.85]以前经历过的幸福那也算
[02:27.55]这个世界没纯粹的恨与爱
[02:29.83]更多的是一半一半
[02:31.12]没机会重来一遍
[02:32.81]没机会让我能多看一眼
[02:34.90]没机会能和你讨论
[02:36.44]如果我们再勇敢一点
[02:38.16]我想要克服懦弱是我的超能力
[02:41.64]下决心不能回头我是我最大的矛盾体
[02:44.79]后来我继续rap and rap
[02:46.66]我告诉我心不疼
[02:48.39]越来越多的back to back
[02:49.83]你身边也换了位新的人
[02:51.94]思念 断又不断
[02:53.42]我感受到变两半的身体
[02:55.60]一半在恨在念旧
[02:56.85]另一半走向了新的路程
[02:58.87]夜里的眼泪太苦了
[03:00.37]对我来说有点不下酒
[03:01.94]我把上个我放原地
[03:03.74]继续自己往下走
[03:05.46]我问自己
[03:06.62]你给的爱是不是我不想要的那种
[03:08.76]So please don’t calling my phone
[03:10.63]我想要完整的我because i know
[03:12.16]但是我不想要一半一半
[03:13.61]一半一半
[03:14.79]可我们俩这一段一段
[03:16.80]已断已断
[03:18.20]街上的路灯一盏一盏
[03:20.27]一闪一闪
[03:21.65]眼泪滴在路上一瓣一瓣
[03:23.69]一瓣一瓣
[03:24.93]可是我不想要一半一半
[03:27.12]一半一半
[03:28.49]我深陷在一边喜欢一边离开
[03:31.95]他们问我丢掉了太多遗不遗憾
[03:38.98]一半一半
[03:50.28] 编曲 : LusciousBB
[03:50.91]  混音：LeeHX李鸿翔
[03:51.53]  母带：LeeHX李鸿翔
[03:52.16]  和声：罗陈鹤子Heazy
[03:52.78]  音乐营销：乐象新息Y3XMUSIC
[03:53.41]  视觉设计：杰克波
[03:54.03]  统筹：费曼/嘟嘟
[03:54.66]  出品人：车澈 / Terry`,
    '1894094482': `[00:00.00] 作词 : 柳爽
[00:01.00] 作曲 : 柳爽
[00:02.53]编曲：王子豪
[00:03.42]制作人：柳爽 徐林 唐森
[00:04.36]出品：网易青云LAB
[00:10.25]
[00:28.73]我从没有见过极光出现的村落
[00:35.29]也没有见过有人 在深夜放烟火
[00:42.07]晚星就像你的眼睛杀人又放火
[00:48.43]你什么都没有说 野风惊扰我
[00:55.49]三千里，偶然见过你
[01:02.31]花园里，有裙翩舞起
[01:08.77]灯光底，抖落了晨曦
[01:15.26]在1980的漠河舞厅
[01:22.30]如果有时间
[01:24.18]你会来看一看我吧
[01:27.82]看大雪如何衰老的
[01:31.08]我的眼睛如何融化
[01:34.65]如果你看见我的话
[01:37.71]请转过身去再惊讶
[01:41.99]我怕我的眼泪我的白发像羞耻的笑话
[01:50.74]
[02:18.06]我从没有见过极光出现的村落
[02:24.21]也没有见过有人 在深夜放烟火
[02:30.99]晚星就像你的眼睛杀人又放火
[02:37.43]你什么都不必说 野风惊扰我
[02:44.46]可是你 惹怒了神明
[02:50.89]让你去 还那么年轻
[02:57.87]都怪你 远山冷冰冰
[03:04.20]在一个人的漠河舞厅
[03:11.36]如果有时间
[03:13.33]你会来看一看我吧
[03:16.98]看大雪如何衰老的
[03:20.16]我的眼睛如何融化
[03:23.58]如果你看见我的话
[03:26.85]请转过身去再惊讶
[03:31.00]我怕我的眼泪我的白发像羞耻的笑话
[03:38.49]如果有一天
[03:40.39]我的信念忽然倒塌
[03:43.72]城市的花园没有花
[03:47.08]广播里的声音嘶哑
[03:50.53]如果真有这天的话
[03:53.80]你会不会奔向我啊
[03:57.98]尘封入海吧
[04:04.68]尘封入海吧
[04:11.68]
[04:14.46]制作管理：魏新全
[04:15.99]监制：车笑逸
[04:17.35]配唱制作人：徐林
[04:18.72]弦乐/小号编写：唐森
[04:19.92]弦乐演奏：国际首席爱乐乐团
[04:21.45]小号：Noah Hocker
[04:23.00]和声：陈聆子
[04:24.23]合唱：徐林 戴林港 张悦 辛雯 黄宛露 李甜甜 车笑逸
[04:25.42]木吉他：王子豪
[04:26.51]电吉他：陈逸伦
[04:27.49]电吉他Solo：颜鑫
[04:28.54]Bass：郭力玮
[04:29.69]鼓：舒坤泉
[04:30.47]音频编辑：丁晨泽
[04:31.56]混音/母带：王路遥
[04:32.59]录音师：丁晨泽 Philip Au 戴林港
[04:33.65]录音棚：2496 Top Music
[04:34.59]企划：郭佳怡
[04:35.40]制作协力：李甜甜`,
  };

// ---- CSS ----
  var css = [
    /* 右侧固定定位（偏下） */
    '#gmeek-player{position:fixed;right:24px;top:60%;transform:translateY(-50%);z-index:10004;font-family:Arial,Helvetica,sans-serif;}',

    /* 播放器主体 */
    '#gmp-body{width:320px;background:#fff;border-radius:12px;box-shadow:0 8px 32px rgba(0,0,0,0.18);overflow:hidden;transition:all 0.3s ease;display:none;}',
    '#gmp-body.show{display:block;}',

    /* 顶部信息区 */
    '#gmp-header{position:relative;padding:14px 14px 10px;background:#fff;cursor:pointer;}',

    /* 封面图 */
    '#gmp-cover{position:absolute;left:14px;top:14px;width:46px;height:46px;background:linear-gradient(135deg,#8fb3a9,#7a9e96);border-radius:6px;display:flex;align-items:center;justify-content:center;overflow:hidden;}',
    '#gmp-cover.playing{animation:ap-cover-rotate 20s linear infinite;}',
    '@keyframes ap-cover-rotate{from{transform:rotate(0deg);}to{transform:rotate(360deg);}}',
    '#gmp-cover svg{width:20px;height:20px;color:#fff;}',
    '#gmp-cover img{width:100%;height:100%;object-fit:cover;}',

    /* 歌曲信息 */
    '#gmp-info{margin-left:60px;min-height:46px;display:flex;flex-direction:column;justify-content:center;}',
    '#gmp-title{color:#333;font-size:14px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.4;}',
    '#gmp-artist{color:#999;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.4;margin-top:2px;}',

    /* 歌词按钮 */
    '#gmp-list-btn,#gmp-lyrics-btn{position:absolute;top:4px;transform:none;background:none;border:none;cursor:pointer;color:#999;padding:4px;transition:color 0.2s;}',
    '#gmp-list-btn:hover,#gmp-lyrics-btn:hover{color:#8fb3a9;}',
    '#gmp-list-btn svg,#gmp-lyrics-btn svg{width:16px;height:16px;}',
    '#gmp-list-btn.active,#gmp-lyrics-btn.active{color:#8fb3a9;}',
    '#gmp-list-btn{right:90px;}',
    '#gmp-lyrics-btn{right:52px;}',
    '#gmp-close-btn{position:absolute;top:4px;right:14px;background:none;border:none;cursor:pointer;color:#999;padding:4px;transition:color 0.2s;}',
    '#gmp-close-btn:hover{color:#666;}',
    '#gmp-close-btn svg{width:16px;height:16px;}',

    /* 悬浮歌词面板 */
    '#gmp-lyrics-float{position:absolute;bottom:100%;left:0;right:0;margin-bottom:8px;background:rgba(255,255,255,0.97);border-radius:12px;box-shadow:0 -4px 20px rgba(0,0,0,0.12);max-height:240px;overflow-y:auto;display:none;backdrop-filter:blur(8px);}',
    '#gmp-lyrics-float.show{display:block;}',
    '#gmp-lyrics-float::-webkit-scrollbar{width:4px;}',
    '#gmp-lyrics-float::-webkit-scrollbar-thumb{background:#ddd;border-radius:2px;}',
    '#gmp-lyrics-inner{padding:12px 14px;text-align:center;font-size:13px;line-height:2;}',
    '.gmp-lrc{color:#666;cursor:pointer;transition:all 0.2s;padding:2px 0;}',
    '.gmp-lrc:hover{color:#333;}',
    '.gmp-lrc.active{color:#8fb3a9;font-weight:500;font-size:14px;}',
    '.gmp-lrc.passive{color:#ccc;}',

    /* 进度条区域 */
    '#gmp-progress{padding:0 14px 8px;}',
    '#gmp-bar-wrap{height:2px;background:#eee;border-radius:1px;cursor:pointer;position:relative;}',
    '#gmp-bar{height:100%;background:#8fb3a9;border-radius:1px;width:0%;position:relative;}',
    '#gmp-bar::after{content:"";position:absolute;right:-6px;top:-5px;width:12px;height:12px;background:#8fb3a9;border-radius:50%;opacity:0;transition:opacity 0.2s;box-shadow:0 0 4px rgba(143,179,169,0.4);}',
    '#gmp-bar-wrap:hover #gmp-bar::after{opacity:1;}',

    /* 控制区 */
    '#gmp-controls{display:flex;align-items:center;padding:0 14px 10px;background:#fff;}',
    '#gmp-time{color:#999;font-size:11px;font-variant-numeric:tabular-nums;min-width:40px;}',
    '#gmp-btns{display:flex;align-items:center;gap:8px;flex:1;justify-content:center;}',
    '.gmp-btn{background:none;border:none;cursor:pointer;padding:6px;color:#666;transition:color 0.2s;border-radius:50%;}',
    '.gmp-btn:hover{color:#8fb3a9;}',
    '.gmp-btn svg{width:18px;height:18px;display:block;}',
    '.gmp-btn.play-btn svg{width:22px;height:22px;}',

    /* 音量 */
    '#gmp-vol{display:flex;align-items:center;margin-left:auto;}',
    '#gmp-vol-icon{cursor:pointer;color:#999;transition:color 0.2s;}',
    '#gmp-vol-icon:hover{color:#8fb3a9;}',
    '#gmp-vol-icon svg{width:16px;height:16px;}',
    '#gmp-vol-bar-wrap{width:60px;height:2px;background:#eee;border-radius:1px;margin-left:6px;cursor:pointer;}',
    '#gmp-vol-bar{height:100%;background:#8fb3a9;border-radius:1px;width:70%;}',

    /* 歌单列表 */
    '#gmp-list{max-height:0;overflow-y:auto;transition:max-height 0.3s ease;background:#fafafa;border-radius:0 0 12px 12px;}',
    '#gmp-list.open{max-height:320px;border-top:1px solid #eee;}',
    '#gmp-list::-webkit-scrollbar{width:4px;}',
    '#gmp-list::-webkit-scrollbar-thumb{background:#ddd;border-radius:2px;}',
    '.gmp-item{display:flex;align-items:center;padding:8px 14px;cursor:pointer;border-left:3px solid transparent;transition:all 0.15s;}',
    '.gmp-item:hover{background:#f0f0f0;}',
    '.gmp-item.playing{background:#f0f7f5;border-left-color:#8fb3a9;}',
    '.gmp-item-cover{width:32px;height:32px;border-radius:4px;overflow:hidden;flex-shrink:0;margin-right:10px;background:#eee;}',
    '.gmp-item-cover img{width:100%;height:100%;object-fit:cover;}',
    '.gmp-item-info{flex:1;min-width:0;}',
    '.gmp-item-name{color:#333;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
    '.gmp-item.playing .gmp-item-name{color:#8fb3a9;font-weight:500;}',
    '.gmp-item-artist{color:#999;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',

    /* Mini 切换按钮 */
    '#gmp-mini{position:absolute;right:0px;top:0px;width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#8fb3a9,#7a9e96);border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:-2px 2px 8px rgba(143,179,169,0.4);transition:all 0.2s;}',
    '#gmp-mini:hover{box-shadow:-2px 2px 12px rgba(143,179,169,0.6);transform:scale(1.05);}',
    '#gmp-mini svg{width:20px;height:20px;color:#fff;transition:transform 0.3s;}',
    '#gmp-mini.collapsed svg{transform:rotate(180deg);}',

    /* 移动端响应 */
    '@media(max-width:480px){#gmeek-player{right:8px;top:60%;transform:translateY(-50%);}#gmp-body{width:calc(100vw - 52px);}}',
  ].join('');

  // ---- Inject Styles ----
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  // ---- Build UI ----
  var container = document.createElement('div');
  container.id = 'gmeek-player';

  container.innerHTML =
    '<div id="gmp-mini" title="展开播放器">' +
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>' +
    '</div>' +
    '<div id="gmp-body">' +
      '<div id="gmp-lyrics-float"><div id="gmp-lyrics-inner"></div></div>' +
      '<div id="gmp-header">' +
        '<div id="gmp-cover"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg></div>' +
        '<div id="gmp-info">' +
          '<div id="gmp-title">旧城的歌单</div>' +
          '<div id="gmp-artist">点击播放</div>' +
        '</div>' +
        '<button id="gmp-list-btn" title="歌单">' +
          '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z"/></svg>' +
        '</button>' +
        '<button id="gmp-lyrics-btn" title="歌词">' +
          '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/></svg>' +
        '</button>' +
        '<button id="gmp-close-btn" title="收起">' +
          '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>' +
        '</button>' +
      '</div>' +
      '<div id="gmp-progress"><div id="gmp-bar-wrap"><div id="gmp-bar"></div></div></div>' +
      '<div id="gmp-controls">' +
        '<span id="gmp-time">0:00</span>' +
        '<div id="gmp-btns">' +
          '<button class="gmp-btn" id="gmp-prev" title="上一首"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6V6zm3.5 6 8.5 6V6l-8.5 6z"/></svg></button>' +
          '<button class="gmp-btn play-btn" id="gmp-play" title="播放"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7L8 5z"/></svg></button>' +
          '<button class="gmp-btn" id="gmp-next" title="下一首"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 18l8.5-6L6 6v12zm2-12v12l6.5-6L8 6zm8 0v12h2V6h-2z"/></svg></button>' +
        '</div>' +
        '<div id="gmp-vol">' +
          '<span id="gmp-vol-icon" title="静音"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg></span>' +
          '<div id="gmp-vol-bar-wrap"><div id="gmp-vol-bar"></div></div>' +
        '</div>' +
      '</div>' +
      '<div id="gmp-list"></div>' +
    '</div>';

  document.body.appendChild(container);

  // ---- DOM Refs ----
  var bodyEl = document.getElementById('gmp-body');
  var miniBtn = document.getElementById('gmp-mini');
  var titleEl = document.getElementById('gmp-title');
  var artistEl = document.getElementById('gmp-artist');
  var coverEl = document.getElementById('gmp-cover');
  var playBtn = document.getElementById('gmp-play');
  var timeEl = document.getElementById('gmp-time');
  var barEl = document.getElementById('gmp-bar');
  var barWrap = document.getElementById('gmp-bar-wrap');
  var volBar = document.getElementById('gmp-vol-bar');
  var volBarWrap = document.getElementById('gmp-vol-bar-wrap');
  var volIcon = document.getElementById('gmp-vol-icon');
  var listEl = document.getElementById('gmp-list');
  var listBtn = document.getElementById('gmp-list-btn');
  var lyricsBtn = document.getElementById('gmp-lyrics-btn');
  var lyricsFloat = document.getElementById('gmp-lyrics-float');
  var lyricsInner = document.getElementById('gmp-lyrics-inner');

  // ---- State ----
  var audio = new Audio();
  audio.volume = 0.7;
  var current = -1;
  var playing = false;
  var muted = false;
  var prevVol = 0.7;
  var songList = [];
  var lyricsData = [];
  var lyricLines = [];
  var playerOpen = false;
  var lyricsOpen = false;

  // ---- Build playlist ----
  function buildList() {
    var html = '';
    for (var i = 0; i < songList.length; i++) {
      var s = songList[i];
      html += '<div class="gmp-item" data-i="' + i + '">' +
        '<div class="gmp-item-cover"><img src="' + esc(s.cover) + '" loading="lazy" alt=""></div>' +
        '<div class="gmp-item-info">' +
          '<div class="gmp-item-name">' + esc(s.name) + '</div>' +
          '<div class="gmp-item-artist">' + esc(s.artist) + '</div>' +
        '</div>' +
      '</div>';
    }
    listEl.innerHTML = html;
    listEl.querySelectorAll('.gmp-item').forEach(function (item, idx) {
      item.addEventListener('click', function () { playSong(idx); });
    });
  }

  function esc(str) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  // ---- LRC Parser ----
  function parseLRC(text) {
    if (!text) return [];
    var lines = text.split('\n');
    var result = [];
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (!line) continue;
      var textPart = line.substring(line.lastIndexOf(']') + 1).trim();
      if (!textPart) continue;
      var re = /\[(\d+):(\d+)(?:[.\:](\d+))?\]/g;
      var m;
      while ((m = re.exec(line)) !== null) {
        var time = parseInt(m[1]) * 60 + parseInt(m[2]) + (m[3] ? parseInt(m[3].substring(0, 2)) / 100 : 0);
        result.push({ time: time, text: textPart });
      }
    }
    return result.sort(function (a, b) { return a.time - b.time; });
  }

  function buildLyrics(text) {
    lyricsData = parseLRC(text);
    if (!lyricsData.length) {
      lyricsInner.innerHTML = '<div class="gmp-lrc" style="color:#999;">暂无歌词</div>';
      return;
    }
    var html = '';
    for (var i = 0; i < lyricsData.length; i++) {
      html += '<div class="gmp-lrc" data-i="' + i + '">' + esc(lyricsData[i].text) + '</div>';
    }
    lyricsInner.innerHTML = html;
    lyricLines = lyricsInner.querySelectorAll('.gmp-lrc');
    lyricLines.forEach(function (el, idx) {
      el.addEventListener('click', function () {
        if (audio.duration && lyricsData[idx]) {
          audio.currentTime = lyricsData[idx].time;
        }
      });
    });
  }

  function updateLyrics() {
    if (!lyricsData.length || !lyricsOpen) return;
    var t = audio.currentTime || 0;
    var active = -1;
    for (var i = lyricsData.length - 1; i >= 0; i--) {
      if (t >= lyricsData[i].time) { active = i; break; }
    }
    for (var j = 0; j < lyricLines.length; j++) {
      lyricLines[j].classList.remove('active', 'passive');
      if (j === active) {
        lyricLines[j].classList.add('active');
        var st = lyricLines[j].offsetTop - lyricsFloat.clientHeight / 2 + lyricLines[j].clientHeight / 2;
        lyricsFloat.scrollTop = st;
      } else if (j < active) {
        lyricLines[j].classList.add('passive');
      }
    }
  }

  // ---- Play song ----
  function playSong(idx) {
    if (idx < 0 || idx >= songList.length) return;
    current = idx;
    var s = songList[idx];
    audio.src = s.url;
    audio.load();
    titleEl.textContent = s.name;
    artistEl.textContent = s.artist;
    barEl.style.width = '0%';
    timeEl.textContent = '0:00';

    // Update cover image
    if (s.cover) {
      coverEl.innerHTML = '<img src="' + esc(s.cover) + '" alt="">';
    } else {
      coverEl.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>';
    }

    // Update list highlight
    listEl.querySelectorAll('.gmp-item').forEach(function (item, i) {
      item.classList.toggle('playing', i === idx);
    });

    // Load lyrics from HARDCODED_LYRICS
    var lrc = HARDCODED_LYRICS[s.id];
    if (lrc) {
      buildLyrics(lrc);
    } else {
      lyricsInner.innerHTML = '<div class="gmp-lrc" style="color:#999;">暂无歌词</div>';
      lyricsData = [];
    }

    // Play
    audio.play().catch(function () { });
    playing = true;
    updatePlayIcon();
  }

  function updatePlayIcon() {
    playBtn.innerHTML = playing
      ? '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7L8 5z"/></svg>';
    coverEl.classList.toggle('playing', playing);
  }

  // ---- Controls ----
  playBtn.addEventListener('click', function () {
    if (current === -1) { playSong(0); return; }
    if (playing) { audio.pause(); playing = false; }
    else { audio.play().catch(function () { }); playing = true; }
    updatePlayIcon();
  });

  document.getElementById('gmp-prev').addEventListener('click', function () {
    playSong((current - 1 + songList.length) % songList.length);
  });

  document.getElementById('gmp-next').addEventListener('click', function () {
    playSong((current + 1) % songList.length);
  });

  // ---- Progress ----
  audio.addEventListener('timeupdate', function () {
    if (!audio.duration) return;
    barEl.style.width = (audio.currentTime / audio.duration * 100) + '%';
    var m = Math.floor(audio.currentTime / 60);
    var s = Math.floor(audio.currentTime % 60);
    timeEl.textContent = m + ':' + (s < 10 ? '0' : '') + s;
    updateLyrics();
  });

  audio.addEventListener('ended', function () {
    playSong((current + 1) % songList.length);
  });

  // ---- Seek ----
  barWrap.addEventListener('click', function (e) {
    if (!audio.duration) return;
    var rect = barWrap.getBoundingClientRect();
    var pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audio.currentTime = pct * audio.duration;
  });

  // ---- Volume ----
  volIcon.addEventListener('click', function () {
    if (muted) {
      audio.volume = prevVol;
      muted = false;
      volBar.style.width = (prevVol * 100) + '%';
    } else {
      prevVol = audio.volume;
      audio.volume = 0;
      muted = true;
      volBar.style.width = '0%';
    }
  });

  volBarWrap.addEventListener('click', function (e) {
    var rect = volBarWrap.getBoundingClientRect();
    var pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audio.volume = pct;
    volBar.style.width = (pct * 100) + '%';
    muted = false;
  });

  // ---- Toggle player (only open, only X button can close) ----
  miniBtn.addEventListener('click', function () {
    if (!playerOpen) {
      playerOpen = true;
      bodyEl.classList.add('show');
      miniBtn.classList.remove('collapsed');
      miniBtn.title = '收起播放器';
    }
  });

  // ---- Toggle floating lyrics ----
  lyricsBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    lyricsOpen = !lyricsOpen;
    lyricsFloat.classList.toggle('show', lyricsOpen);
    lyricsBtn.classList.toggle('active', lyricsOpen);
  });

  // ---- Toggle playlist ----
  var listOpen = false;
  listBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    listOpen = !listOpen;
    listEl.classList.toggle('open', listOpen);
    listBtn.classList.toggle('active', listOpen);
  });

  // ---- Header click removed: only X button closes player ----
  document.getElementById('gmp-close-btn').addEventListener('click', function (e) {
    e.stopPropagation();
    playerOpen = false;
    bodyEl.classList.remove('show');
    miniBtn.classList.add('collapsed');
    miniBtn.title = '展开播放器';
  });

  // ---- Init ----
  songList = HARDCODED_SONGS;
  buildList();
  console.log('[GmeekMusic] Loaded', songList.length, 'songs');

  } // end initPlayer()

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPlayer);
  } else {
    initPlayer();
  }

})();

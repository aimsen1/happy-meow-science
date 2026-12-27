import type { LessonPhoto } from '../../types/curriculum'
import { chemistryGallery } from '../chemistry/gallery'
import type { HistoryEvent } from './types'

// The local WebP copies are resized from the credited originals.
const archives: Record<string, Omit<LessonPhoto, 'alt' | 'caption'>> = {
  celadon: {
    file: 'history/celadon.webp', width: 1240, height: 930, author: 'The Metropolitan Museum of Art', sourceName: '大都会艺术博物馆',
    source: 'https://www.metmuseum.org/art/collection/search/48487', license: '公有领域（CC0）', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  xushou: {
    file: 'history/xushou.webp', width: 1360, height: 1131, author: '傅兰雅口译、徐寿笔述 · 中国国家图书馆藏（裁切）',
    source: 'https://commons.wikimedia.org/wiki/File:NLC892-312001045525-404553_化學鑒原_六卷_第1冊.pdf#page=24', license: '公有领域',
  },
  zhangheng: {
    file: 'history/zhangheng.webp', width: 858, height: 1300, author: 'Cyborian（缩放转码）',
    source: 'https://commons.wikimedia.org/wiki/File:Antique_Chinese_seismograph.jpg', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  shenkua: {
    file: 'history/shenkua.webp', width: 975, height: 1300, author: 'Daeva Trạc（缩放转码）',
    source: 'https://commons.wikimedia.org/wiki/File:A_magnetic_needle_compass_(artifact_in_Royal_Ontario_Museum).jpg', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  bronze: {"file":"history/bronze.webp","width":768,"height":1000,"author":"Mlogic","source":"https://commons.wikimedia.org/wiki/File:HouMuWuDingFullView.jpg","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0"},
  boyle: {"file":"history/boyle.webp","width":633,"height":1000,"author":"Robert Boyle","source":"https://commons.wikimedia.org/wiki/File:Boyle_air_pump.jpg","license":"公有领域"},
  lavoisier: {"source": "https://commons.wikimedia.org/wiki/File:Scientific_apparatus_used_by_Lavoisier_in_studying_chemical_reactions_in_combustion_of_substances%2C_including_mercury%2C_top_right)_-_Paulze_Lavoisier%2C_sculpt_LCCN92517580.jpg", "author": "Marie-Anne Paulze Lavoisier 制版；美国国会图书馆", "license": "公有领域", "width": 1120, "height": 720, "file": "history/lavoisier.webp"},
  dalton: {"file":"history/dalton.webp","width":595,"height":1000,"author":"John Dalton 原著；haade 上传","source":"https://commons.wikimedia.org/wiki/File:A_New_System_of_Chemical_Philosophy_fp.jpg","license":"公有领域"},
  avogadro: {"file":"history/avogadro.webp","width":764,"height":925,"author":"C. Sentier 绘；Litografia Doyen 印制","source":"https://commons.wikimedia.org/wiki/File:Avogadro_Amedeo.jpg","license":"公有领域"},
  woehler: {"source": "https://archive.org/details/ueberknstliche1221828whle/page/n3/mode/1up", "sourceName": "Internet Archive", "author": "Friedrich Wöhler 原著；Smithsonian Libraries and Archives 馆藏", "license": "公有领域", "width": 544, "height": 1000, "file": "history/woehler.webp"},
  mendeleev: {"file":"history/mendeleev.webp","width":1120,"height":679,"author":"Dmitri Mendeleev","source":"https://commons.wikimedia.org/wiki/File:Mendeleev_1904_Periodic_Table.png","license":"公有领域"},
  curie: {"file":"history/curie.webp","width":564,"height":715,"author":"Henri Manuel","source":"https://commons.wikimedia.org/wiki/File:Marie_Curie_dans_son_laboratoire,_1912.jpg","license":"公有领域"},
  bakelite: {"file":"history/bakelite.webp","width":1120,"height":747,"author":"Daderot","source":"https://commons.wikimedia.org/wiki/File:Telephone,_perhaps_United_States,_1935-1945,_Bakelite,_plastic,_steel_-_Montreal_Museum_of_Fine_Arts_-_Montreal,_Canada_-DSC09042.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en"},
  tu: {"file":"history/tu.webp","width":1000,"height":1000,"author":"Bengt Nyman","source":"https://commons.wikimedia.org/wiki/File:D810_4987_Tu_Youyou,_medicine_(22945001843).jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0"},
  battery: {"file":"history/battery.webp","width":1120,"height":560,"author":"Kaga tau","source":"https://commons.wikimedia.org/wiki/File:Nokia_BL-5C_battery.jpg","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"},
  archimedes: {"file":"history/archimedes.webp","width":640,"height":427,"author":"Mechanics Magazine","source":"https://commons.wikimedia.org/wiki/File:Archimedes_lever_(Small).jpg","license":"公有领域"},
  galileo: {"file":"history/galileo.webp","width":1120,"height":536,"author":"Sailko","source":"https://commons.wikimedia.org/wiki/File:Galileo_galilei,_telescopi_del_1609-10_ca..JPG","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0"},
  torricelli: {"file":"history/torricelli.webp","width":731,"height":1000,"author":"佚名","source":"https://commons.wikimedia.org/wiki/File:Evangelista_Torricelli.jpg","license":"公有领域"},
  prisms: {"file":"history/prisms.webp","width":667,"height":1000,"author":"Isaac Newton 原稿；美国国会图书馆","source":"https://commons.wikimedia.org/wiki/File:Diagram_of_experiment_with_prisms_that_led_Newton_to_conclude_light_is_a_mixture_of_differently_refrangible_rays%3B_with_surrounding_text_LCCN92518608.jpg","license":"公有领域"},
  principia: {"file":"history/principia.webp","width":722,"height":1000,"author":"Isaac Newton 原著；Zhaladshar 上传","source":"https://commons.wikimedia.org/wiki/File:Newton's_Principia_title_page.png","license":"公有领域"},
  faraday: {"source": "https://commons.wikimedia.org/wiki/File:Faraday_ring_transformer.jpg", "author": "1922 年技术期刊；摄影者佚名", "license": "公有领域", "width": 553, "height": 536, "file": "history/faraday.webp"},
  joule: {"file":"history/joule.webp","width":632,"height":956,"author":"Gaius Cornelius","source":"https://commons.wikimedia.org/wiki/File:Joule's_heat_apparatus.JPG","license":"公有领域"},
  hertz: {"file":"history/hertz.webp","width":594,"height":241,"author":"佚名","source":"https://commons.wikimedia.org/wiki/File:Hertzian_spark_gap_transmitter_and_receiver.png","license":"公有领域"},
  xray: {"file":"history/xray.webp","width":695,"height":1000,"author":"Wilhelm Röntgen","source":"https://commons.wikimedia.org/wiki/File:First_medical_X-ray_by_Wilhelm_R%C3%B6ntgen_of_his_wife_Anna_Bertha_Ludwig's_hand_-_18951222.jpg","license":"公有领域"},
  einstein: {"file":"history/einstein.webp","width":762,"height":1000,"author":"Ferdinand Schmutzer","source":"https://commons.wikimedia.org/wiki/File:Einstein_1921_by_F_Schmutzer.jpg","license":"公有领域"},
  wu: {"file":"history/wu.webp","width":788,"height":1000,"author":"史密森学会","source":"https://commons.wikimedia.org/wiki/File:Chien-Shiung_Wu_(1912-1997)_in_1958.jpg","license":"无已知版权限制","licenseUrl":"https://www.flickr.com/commons/usage/"},
  ligo: {"file":"history/ligo.webp","width":1120,"height":747,"author":"LIGO Laboratory","source":"https://commons.wikimedia.org/wiki/File:LIGO_Hanford_aerial_05.jpg","license":"公有领域"},
  oxygen: {"source":"https://commons.wikimedia.org/wiki/File:Priestly-3.jpg","author":"Joseph Priestley","license":"公有领域","width":1120,"height":939,"file":"history/oxygen.webp"},
  rutherford: {"source":"https://commons.wikimedia.org/wiki/File:Ernest_Rutherford_1908.jpg","author":"Bain News Service；美国国会图书馆","license":"公有领域","width":753,"height":1000,"file":"history/rutherford.webp"},
  hou: {"source":"https://commons.wikimedia.org/wiki/File:Yongli_Soda_Plant_1928.jpg","author":"摄影者佚名；南开大学档案图片","license":"公有领域","width":500,"height":300,"file":"history/hou.webp"},
  incline: {"source":"https://commons.wikimedia.org/wiki/File:Piano_inclinato%2C_Museo_Galileo%2C_Florence%2C_Inv._104%2C_224108.jpg","author":"Zde","license":"CC BY-SA 4.0","width":1120,"height":745,"file":"history/incline.webp","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0"},
  volta: {"source":"https://commons.wikimedia.org/wiki/File:Voltaic_pile.jpg","author":"Johnnyb11","license":"CC BY-SA 3.0","width":750,"height":1000,"file":"history/volta.webp","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0"},
  mozi: {"file": "history/mozi.webp", "width": 960, "height": 681, "source": "https://commons.wikimedia.org/wiki/File:NCL-06924_%E5%A2%A8%E5%AD%90.pdf#page=2", "author": "《墨子》明嘉靖刊本；国立中央图书馆藏书数字化档案", "license": "公有领域"},
  soda: { file: 'history/soda.webp', width: 1250, height: 1250, author: 'W.carter', source: 'https://commons.wikimedia.org/wiki/File:Blue_glass_with_carbonated_water.jpg', license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' },
  ammonia: { file: 'history/ammonia.webp', width: 1250, height: 1224, author: '佚名 · Chemiker-Zeitung (1910)', source: 'https://commons.wikimedia.org/wiki/File:HaberSetup1910.jpg', license: '公有领域' },
  nylon: { file: 'history/nylon.webp', width: 800, height: 600, author: 'Superplus · 德语维基百科', source: 'https://commons.wikimedia.org/wiki/File:Nylon.jpg', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  euclid: { file:'history/euclid.webp',width:1500,height:1096,author:'欧几里得著，Erhard Ratdolt 印行 · Folger Shakespeare Library',source:'https://commons.wikimedia.org/wiki/File:Euclid%27s_Elements%2C_1482.jpg',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/' },
  bounds: { file:'history/bounds.webp',width:1128,height:1600,author:'阿基米德著，Paulus Manutius 与 Aldi F. 刊印',source:'https://commons.wikimedia.org/wiki/File:A_page_from_Archimedes%27_Measurement_of_a_Circle.jpg',license:'公有领域' },
  zhao: { file:'history/zhao.webp',width:400,height:400,author:'Blutrex · 2014 年重绘',source:'https://commons.wikimedia.org/wiki/File:Zhao_Shuang%27s_diagram_of_the_Gougu_Theorem_from_the_Han_era_Zhoubi_Suanjing.png',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/' },
  survey: { file:'history/survey.webp',width:1078,height:1600,author:'据刘徽测望法绘制 · 1726 年刊图',source:'https://commons.wikimedia.org/wiki/File:Sea_island_survey.jpg',license:'公有领域' },
  yang: { file:'history/yang.webp',width:704,height:1095,author:'《四元玉鉴》数表 · Noe 上传',source:'https://commons.wikimedia.org/wiki/File:Yanghui_triangle.gif',license:'公有领域' },
  xu: { file:'history/xu.webp',width:1200,height:1600,author:'徐光启题字 · Mountain 摄于光启公园',source:'https://commons.wikimedia.org/wiki/File:Preface_of_Euclid%27s_Elements_by_Xu_Guangqi.jpg',license:'公有领域' },
  geometry: { file:'history/geometry.webp',width:432,height:599,author:'René Descartes · 1637 年刊本',source:'https://commons.wikimedia.org/wiki/File:Page9-Descartes_La_G%C3%A9om%C3%A9trie.jpg',license:'公有领域' },
  roemer: { file:'history/roemer.webp', width:521, height:925, author:'佚名 · 据罗默的研究绘制，1676 年', source:'https://commons.wikimedia.org/wiki/File:R%C3%B8mer_original.jpg', license:'公有领域' },
  oersted: { file:'history/oersted.webp', width:736, height:452, author:'A. Privat-Deschanel 著，1876 年版教材插图', source:'https://commons.wikimedia.org/wiki/File:Oersted_experiment.png', license:'公有领域' },
  foucault: { file:'history/foucault.webp', width:1350, height:1013, author:'Rsk6400 · 2006', source:'https://commons.wikimedia.org/wiki/File:Foucault_pendulum_pantheon_paris_2006.jpg', license:'CC BY-SA 3.0', licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/' },
  fullerene: chemistryGallery.graphite,
}

export function historyPhoto({ id, photo: [description, observation] }: HistoryEvent): LessonPhoto {
  return { ...archives[id], alt: description, caption: description + '。' + observation }
}

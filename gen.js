// leakrash 假数据生成器：全部记录均为虚构，不含任何真实个人信息。
// 设计：按种子确定性生成；每个种子 = 一次“下载”，可在数据中埋入水印 ID 追踪流向。

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SURNAMES = ["王","李","张","刘","陈","杨","黄","周","吴","徐","孙","胡","朱","高","林","何","郭","马","罗","梁","宋","郑","谢","韩","唐","冯","于","董","萧","程","曹","袁","邓","许","傅","沈","曾","彭","吕","苏","卢","蒋","蔡","贾","丁","魏","薛","叶","阎","余","潘","杜","戴","夏","钟","汪","田","任","姜","范","方","石","姚","谭","廖","邹","熊","金","陆","郝","孔","白","崔","康","毛","邱","秦","江","史","顾","侯","邵","孟","龙","万","段","漕","钱","汤","尹","黎","易","常","武","莫","贺","赖","龚","文"];
const GIVEN_M = ["伟","强","磊","军","洋","勇","杰","涛","明","超","刚","峰","建国","文博","子涵","浩然","一鸣","天宇","子轩","宇航","俊杰","博文","思远","嘉懿","煜城","懿轩","烨华","煜祺","智宸","正豪","昊然","明杰","立诚","立轩","立辉","鹏飞","凯泽","鑫磊","天磊","子健","子豪"];
const GIVEN_F = ["芳","娜","敏","静","丽","艳","娟","玲","霞","婷","雪","颖","洁","琳","慧","萍","红","梅","莉","蓉","子涵","雨泽","欣怡","梓涵","一诺","依诺","欣妍","可欣","语汐","雨桐","梦瑶","安然","若溪","舒窈","清婉","婉婷","雅琴","秀英","桂兰","玉珍","凤英"];
const CITIES = [
  ["北京市","北京市","朝阳区","三里屯街道"],["北京市","北京市","海淀区","中关村街道"],["上海市","上海市","浦东新区","陆家嘴街道"],
  ["广东省","广州市","天河区","石牌街道"],["广东省","深圳市","南山区","粤海街道"],["浙江省","杭州市","西湖区","文新街道"],
  ["江苏省","南京市","鼓楼区","宁海路街道"],["四川省","成都市","武侯区","玉林街道"],["湖北省","武汉市","江汉区","万松街道"],
  ["陕西省","西安市","雁塔区","小寨路街道"],["河南省","郑州市","金水区","花园路街道"],["山东省","济南市","历下区","泉城路街道"],
  ["辽宁省","沈阳市","和平区","南湖街道"],["福建省","厦门市","思明区","厦港街道"],["湖南省","长沙市","岳麓区","岳麓街道"],
  ["安徽省","合肥市","蜀山区","三里庵街道"],["江西省","南昌市","东湖区","公园街道"],["云南省","昆明市","五华区","华山街道"],
];
const ROADS = ["中山路","解放路","人民路","建设路","和平街","幸福路","光明路","新华街","文化路","学府大道","创业街","滨河路","梧桐街","桂花巷","迎宾大道","长江路","黄河路","长安街","南京路","北京路"];
const EMPLOYERS = ["科技有限公司","网络科技有限公司","电子商务有限公司","商贸有限公司","物流有限公司","餐饮管理有限公司","教育咨询有限公司","医疗器械有限公司","建筑工程有限公司","文化传媒有限公司","信息技术有限公司","新能源科技有限公司","生物科技有限公司","房地产开发有限公司","汽车销售服务有限公司","食品有限公司","制药有限公司","电子有限公司","机械制造有限公司","纺织有限公司"];
const EMP_PREFIX = ["华信","恒达","天宇","宏图","金桥","瑞丰","鑫源","永盛","昌隆","德润","博远","启明","星辉","云杉","青禾","澜沧","望舒","栖迟","归朴","简白"];
const MAIL_DOMAINS = ["qq.com","163.com","126.com","gmail.com","outlook.com","sina.com","sohu.com","139.com","189.cn","foxmail.com"];
// 虚构发卡行 BIN（不在现行发卡 BIN 段内分配给真实银行的常见组合，仅格式与 Luhn 校验通过）
const CARD_BINS = ["622202","622848","621700","622588","622609","621226","622908","621661"];

function pick(rng, arr) { return arr[Math.floor(rng() * arr.length)]; }
function ri(rng, lo, hi) { return lo + Math.floor(rng() * (hi - lo + 1)); }

function luhnComplete(rng, bin) {
  let num = bin;
  while (num.length < 15) num += Math.floor(rng() * 10);
  let sum = 0;
  for (let i = 0; i < 15; i++) {
    let d = Number(num[i]);
    if ((15 - i) % 2 === 1) { d *= 2; if (d > 9) d -= 9; }
    sum += d;
  }
  return num + String((10 - (sum % 10)) % 10);
}

function makeRecord(rng, id) {
  const female = rng() < 0.48;
  const surname = pick(rng, SURNAMES);
  const given = pick(rng, female ? GIVEN_F : GIVEN_M);
  const name = surname + given;
  const by = ri(rng, 1958, 2007), bm = ri(rng, 1, 12), bd = ri(rng, 1, 28);
  const birthday = `${by}-${String(bm).padStart(2, "0")}-${String(bd).padStart(2, "0")}`;
  const [prov, city, dist, street] = pick(rng, CITIES);
  const place = prov === city ? city : prov + city;
  const address = `${place}${dist}${street}${pick(rng, ROADS)}${ri(rng, 1, 288)}号${ri(rng, 1, 40)}栋${ri(rng, 1, 33)}${String(ri(rng, 1, 4)).padStart(2, "0")}室`;
  const phoneSeg = pick(rng, ["133","135","136","137","138","139","150","151","152","157","158","159","182","183","185","186","187","188","189","130","131","132","155","156","175","176","177","178"]);
  const phone = phoneSeg + String(ri(rng, 10000000, 99999999));
  const pinyin = "u" + ri(rng, 100000, 999999999);
  const email = `${pinyin}@${pick(rng, MAIL_DOMAINS)}`;
  const employer = pick(rng, EMP_PREFIX) + pick(rng, EMPLOYERS);
  const bankCard = luhnComplete(rng, pick(rng, CARD_BINS));
  const regYear = ri(rng, 2015, 2026), regMonth = ri(rng, 1, 12);
  const registered = `${regYear}-${String(regMonth).padStart(2, "0")}-${String(ri(rng, 1, 28)).padStart(2, "0")}`;
  return { id, name, gender: female ? "F" : "M", birthday, phone, email, address, employer, bankCard, registered };
}

function generateBatch(seed, count, watermark) {
  const rng = mulberry32(seed);
  const rows = [];
  for (let i = 0; i < count; i++) rows.push(makeRecord(rng, i + 1));
  // 水印：在固定位置埋一条带批次标记的记录，数据若流入黑市可据此溯源
  if (watermark) {
    const pos = ri(rng, 0, count - 1);
    rows[pos] = { ...rows[pos], email: `wm.${watermark}@foxmail.com` };
  }
  return rows;
}

// 流式生成：逐条 yield，内存恒定，可一次吐出千万级记录。
function* streamBatch(seed, count, watermark) {
  const rng = mulberry32(seed);
  const wmPos = watermark ? ri(rng, 0, count - 1) : -1;
  for (let i = 0; i < count; i++) {
    const rec = makeRecord(rng, i + 1);
    if (i === wmPos) rec.email = `wm.${watermark}@foxmail.com`;
    yield rec;
  }
}

if (typeof module !== "undefined") module.exports = { generateBatch, streamBatch, mulberry32 };

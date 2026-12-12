'use strict';
// Authored Vietnamese curriculum. Run after editing this source, then run the content/export tests.
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const reference=JSON.parse(fs.readFileSync(path.join(root,'data/hsk3-reference.json'),'utf8'));
const units=[];
function u(title,words,pattern,explanation,dialogue,lq,lo,rq,ro,character,reading){
  const d=dialogue.trim().split('\n').map(line=>{const [zh,py,vi]=line.split('|');return {zh,py,vi};});
  if(d.length!==4||d.some(x=>!x.zh||!x.py||!x.vi))throw Error('Bad dialogue: '+title);
  units.push({title,words:words.split(' '),pattern,explanation,d,lq,lo:lo.split('|'),rq,ro:ro.split('|'),character,reading});
}

// Week 1: people, relationships and describing oneself.
u('Làm quen trong lớp mới','来自 留学生 语言 外语 欢迎 班级 名单 同意 愿意','来自 + nơi chốn','来自 giới thiệu nguồn gốc; nơi chốn theo sau động từ. Phân biệt 来自 với 正在 + động từ chỉ việc đang diễn ra.',`
你是新来的同学吗？|Nǐ shì xīn lái de tóngxué ma?|Bạn là bạn học mới đến phải không?
是的，我来自越南，正在学习汉语。|Shì de, wǒ láizì Yuènán, zhèngzài xuéxí Hànyǔ.|Đúng vậy, tôi đến từ Việt Nam, đang học tiếng Trung.
欢迎你！我们下课以后一起练习吧。|Huānyíng nǐ! Wǒmen xiàkè yǐhòu yìqǐ liànxí ba.|Chào mừng bạn! Tan học chúng ta cùng luyện tập nhé.
好，我愿意跟你一块儿练习。|Hǎo, wǒ yuànyì gēn nǐ yíkuàir liànxí.|Được, tôi sẵn lòng luyện tập cùng bạn.`, 'Người mới đến từ đâu?','越南|中国|日本','他们打算什么时候练习？','下课以后|上课以前|明天早上','来','lái');
u('Ngoại hình và so sánh','身高 矮 胖 瘦 年轻 男人 女人 头发 脸','比较 + tính từ','比较 diễn tả mức độ khá hoặc tương đối. Không bắt buộc phải nêu đối tượng so sánh cụ thể như câu có 比.',`
你的姐姐长什么样？|Nǐ de jiějie zhǎng shénme yàng?|Chị gái bạn trông như thế nào?
她比较高，头发很短。|Tā bǐjiào gāo, tóufa hěn duǎn.|Chị ấy khá cao, tóc rất ngắn.
照片里穿蓝衣服的是她吗？|Zhàopiàn lǐ chuān lán yīfu de shì tā ma?|Người mặc đồ xanh trong ảnh là chị ấy à?
对，她比我大三岁。|Duì, tā bǐ wǒ dà sān suì.|Đúng, chị ấy lớn hơn tôi ba tuổi.`, 'Tóc của người chị như thế nào?','很短|很长|是黄色的','照片里，姐姐穿什么颜色的衣服？','蓝色|红色|白色','高','gāo');
u('Gia đình và sự quan tâm','阿姨 叔叔 爱人 夫妻 姐妹 大人 老人 关心 照顾','为 + người + hành động','为 đứng trước người hưởng lợi hoặc đối tượng phục vụ. Cả cụm 为… đứng trước động từ chính.',`
你今天为什么这么早回家？|Nǐ jīntiān wèishénme zhème zǎo huí jiā?|Sao hôm nay bạn về nhà sớm vậy?
我要为妈妈做晚饭，她今天很累。|Wǒ yào wèi māma zuò wǎnfàn, tā jīntiān hěn lèi.|Tôi muốn nấu bữa tối cho mẹ, hôm nay mẹ rất mệt.
你爸爸在家吗？|Nǐ bàba zài jiā ma?|Bố bạn có ở nhà không?
不在，他去医院照顾爷爷了。|Bú zài, tā qù yīyuàn zhàogù yéye le.|Không, bố đến bệnh viện chăm ông rồi.`, 'Ai sẽ nấu bữa tối?','说话的人|妈妈|爷爷','爸爸去医院做什么？','照顾爷爷|看朋友|买晚饭','为','wèi');
u('Thói quen hằng ngày','习惯 平时 常常 总是 一般 生活 洗澡 刷 牙','总是 + động từ','总是 diễn tả việc lặp lại thường xuyên, đôi khi kèm cảm xúc của người nói; 不总是 nghĩa là không phải lúc nào cũng.',`
你怎么每天都这么有精神？|Nǐ zěnme měitiān dōu zhème yǒu jīngshén?|Sao ngày nào bạn cũng đầy sức sống thế?
我总是早睡早起，晚上十点就睡觉。|Wǒ zǒngshì zǎo shuì zǎo qǐ, wǎnshang shí diǎn jiù shuìjiào.|Tôi luôn ngủ sớm dậy sớm, tối mười giờ đã đi ngủ.
周末你也六点起床吗？|Zhōumò nǐ yě liù diǎn qǐchuáng ma?|Cuối tuần bạn cũng dậy lúc sáu giờ à?
周末一般七点起，然后去公园。|Zhōumò yìbān qī diǎn qǐ, ránhòu qù gōngyuán.|Cuối tuần thường dậy lúc bảy giờ, sau đó đến công viên.`, 'Người nói thường đi ngủ lúc mấy giờ?','十点|十一点|十二点','周末他起床以后打算去哪儿？','公园|学校|医院','总','zǒng');
u('Năng lực và mục tiêu mới','水平 提高 努力 坚持 容易 难 聪明 相信 得到','只要…就…','只要 nêu điều kiện đủ, 就 mở đầu kết quả. Đặt chủ ngữ sau 只要 khi hai vế khác chủ ngữ.',`
汉字太难了，我能学好吗？|Hànzì tài nán le, wǒ néng xué hǎo ma?|Chữ Hán khó quá, tôi có thể học tốt không?
只要你每天练习，就能慢慢提高。|Zhǐyào nǐ měitiān liànxí, jiù néng mànmàn tígāo.|Chỉ cần bạn luyện mỗi ngày thì có thể dần tiến bộ.
那我先每天记八个新词。|Nà wǒ xiān měitiān jì bā ge xīn cí.|Vậy trước tiên mỗi ngày tôi nhớ tám từ mới.
别忘了复习以前学过的词。|Bié wàng le fùxí yǐqián xué guo de cí.|Đừng quên ôn các từ đã học trước đây.`, 'Mỗi ngày người học định nhớ bao nhiêu từ mới?','八个|三个|十八个','朋友除了建议学新词，还提醒他做什么？','复习旧词|换一本书|停止学习','要','yào');

// Week 2: home and the neighbourhood.
u('Tìm căn nhà phù hợp','房子 屋子 小区 环境 附近 方便 安静 合适 大小','除了…以外，还…','除了…以外 giới thiệu yếu tố thứ nhất; 还 bổ sung một yếu tố nữa. Giữ cùng chủ thể khi liệt kê đặc điểm.',`
你为什么选这套房子？|Nǐ wèishénme xuǎn zhè tào fángzi?|Vì sao bạn chọn căn nhà này?
除了安静以外，附近还有一个公园。|Chúle ānjìng yǐwài, fùjìn hái yǒu yí ge gōngyuán.|Ngoài yên tĩnh ra, gần đây còn có một công viên.
去公司方便吗？|Qù gōngsī fāngbiàn ma?|Đến công ty có tiện không?
很方便，走十分钟就到了。|Hěn fāngbiàn, zǒu shí fēnzhōng jiù dào le.|Rất tiện, đi bộ mười phút là tới.`, 'Gần nhà có gì?','公园|机场|大海','从新家去公司需要走多长时间？','十分钟|半个小时|一个小时','除','chú');
u('Chuyển nhà và sắp đồ','搬家 搬 箱子 放 沙发 冰箱 洗衣机 空调 灯','把 + đồ vật + động từ + vị trí','把 đưa vật đã xác định lên trước động từ, sau động từ cần nói kết quả, vị trí hoặc thay đổi. Không dùng câu chỉ có 把 + vật + động từ đơn.',`
这个箱子放在哪儿？|Zhège xiāngzi fàng zài nǎr?|Cái thùng này để ở đâu?
请把箱子放在沙发旁边。|Qǐng bǎ xiāngzi fàng zài shāfā pángbiān.|Xin hãy đặt thùng cạnh ghế sofa.
里面是什么？很重吗？|Lǐmiàn shì shénme? Hěn zhòng ma?|Bên trong có gì? Nặng lắm không?
都是书，我们两个人一起搬吧。|Dōu shì shū, wǒmen liǎng ge rén yìqǐ bān ba.|Toàn là sách, hai chúng ta cùng chuyển nhé.`, 'Bên trong thùng là gì?','书|衣服|水果','箱子应该放在哪里？','沙发旁边|冰箱上面|门外','把','bǎ');
u('Dọn dẹp và kết quả','打扫 扫 干净 脏 关 电 卫生间 纸 层','động từ + 干净','Bổ ngữ kết quả cho biết hành động đã đạt kết quả gì. 没 + động từ + bổ ngữ phủ định kết quả đã đạt.',`
客人下午来，客厅打扫好了吗？|Kèrén xiàwǔ lái, kètīng dǎsǎo hǎo le ma?|Chiều khách đến, phòng khách dọn xong chưa?
我已经把地扫干净了。|Wǒ yǐjīng bǎ dì sǎo gānjìng le.|Tôi đã quét sạch sàn rồi.
太好了，我去洗杯子。|Tài hǎo le, wǒ qù xǐ bēizi.|Tốt quá, tôi đi rửa cốc.
洗完以后，请放在桌子上。|Xǐ wán yǐhòu, qǐng fàng zài zhuōzi shang.|Rửa xong xin hãy đặt lên bàn.`, 'Người trả lời đã làm xong việc gì?','扫地|洗杯子|做饭','杯子洗好以后应该放在哪里？','桌子上|门旁边|椅子下','净','jìng');
u('Hàng xóm và phép lịch sự','邻居 客人 做客 热情 接 收 礼物 欢迎 聊天儿','不用 + động từ','不用 nói một việc không cần làm. Phân biệt với 不能 (không được/không thể) và 不会 (không biết làm).',`
第一次来你家，我带了一点儿水果。|Dì yī cì lái nǐ jiā, wǒ dài le yìdiǎnr shuǐguǒ.|Lần đầu đến nhà bạn, tôi mang chút hoa quả.
你太客气了，下次不用带礼物。|Nǐ tài kèqi le, xià cì búyòng dài lǐwù.|Bạn khách sáo quá, lần sau không cần mang quà.
你们小区的环境真不错。|Nǐmen xiǎoqū de huánjìng zhēn búcuò.|Môi trường khu nhà các bạn thật tốt.
是啊，邻居也很热情。|Shì a, línjū yě hěn rèqíng.|Đúng vậy, hàng xóm cũng rất nhiệt tình.`, 'Khách đã mang theo gì?','水果|一本书|一件大衣','主人对下次带礼物有什么看法？','不需要带|必须带|只能带花','用','yòng');
u('Đồ bị thất lạc','丢 不见 找到 发现 钥匙 着急 怎么办 办法 记','chủ thể chịu tác động + 被 + người + động từ + kết quả','Chủ thể chịu tác động đứng trước 被; 被 có thể giới thiệu người thực hiện hành động. Có thể bỏ người thực hiện khi không cần nêu. Câu tập trung vào việc đã xảy ra với đồ vật.',`
我的书怎么不见了？|Wǒ de shū zěnme bújiàn le?|Sao sách của tôi biến mất rồi?
你的书被小王拿走了。|Nǐ de shū bèi Xiǎo Wáng ná zǒu le.|Sách của bạn bị Tiểu Vương mang đi rồi.
他为什么拿我的书？|Tā wèishénme ná wǒ de shū?|Sao cậu ấy lấy sách của tôi?
他以为是自己的，下午就还给你。|Tā yǐwéi shì zìjǐ de, xiàwǔ jiù huán gěi nǐ.|Cậu ấy tưởng là sách của mình, chiều sẽ trả bạn.`, 'Ai mang sách đi?','小王|老师|妈妈','小王为什么拿走了书？','以为是自己的|准备扔掉|要送给别人','被','bèi');

// Week 3: school and study skills.
u('Lớp học và năm học','年级 学期 初中 校园 校长 男生 女生 教室 黑板','从…起','从…起 đánh dấu mốc bắt đầu. Có thể đi với ngày, thời gian hoặc một giai đoạn học tập.',`
新学期有什么变化？|Xīn xuéqī yǒu shénme biànhuà?|Học kỳ mới có gì thay đổi?
从下周起，我们在三楼上课。|Cóng xià zhōu qǐ, wǒmen zài sān lóu shàngkè.|Từ tuần sau, chúng tôi học trên tầng ba.
还是原来的老师吗？|Háishi yuánlái de lǎoshī ma?|Vẫn là giáo viên cũ phải không?
是的，不过班里多了两位新同学。|Shì de, búguò bān lǐ duō le liǎng wèi xīn tóngxué.|Đúng, nhưng trong lớp có thêm hai bạn mới.`, 'Từ tuần sau lớp học ở tầng mấy?','三楼|二楼|五楼','新学期班里有什么变化？','多了两位新同学|换了所有老师|少了三位学生','起','qǐ');
u('Ghi chép và tra từ','课本 课文 笔记 笔记本 铅笔 词典 字典 查 页','先…再…','先 nêu bước trước, 再 nêu bước tiếp theo có chủ ý. Khi kể chuỗi sự việc đã xảy ra có thể dùng 然后.',`
这篇课文有几个词我不懂。|Zhè piān kèwén yǒu jǐ ge cí wǒ bù dǒng.|Bài đọc này có mấy từ tôi không hiểu.
先读一遍，再查词典。|Xiān dú yí biàn, zài chá cídiǎn.|Hãy đọc một lượt trước rồi tra từ điển.
我要把所有的词都写下来吗？|Wǒ yào bǎ suǒyǒu de cí dōu xiě xiàlai ma?|Tôi có phải ghi lại tất cả các từ không?
不用，只记常用的词和句子。|Búyòng, zhǐ jì cháng yòng de cí hé jùzi.|Không cần, chỉ ghi các từ và câu thường dùng.`, 'Người bạn khuyên làm gì trước?','读一遍|马上查词典|先写作文','哪些内容需要记在笔记本里？','常用词和句子|全部课文|每一个标点','先','xiān');
u('Nghe hiểu và hỏi lại','对话 回答 清楚 明白 懂得 句 句子 声音 耳机','động từ + 得/不 + 懂','Bổ ngữ khả năng 得/不 + 懂 nói có hiểu nổi hay không; 听懂了 nói kết quả thực tế đã nghe hiểu.',`
这段对话你听得懂吗？|Zhè duàn duìhuà nǐ tīng de dǒng ma?|Đoạn hội thoại này bạn nghe hiểu được không?
大部分听得懂，但是最后一句太快了。|Dà bùfen tīng de dǒng, dànshì zuìhòu yí jù tài kuài le.|Phần lớn nghe hiểu được, nhưng câu cuối nhanh quá.
我们用耳机再听一遍吧。|Wǒmen yòng ěrjī zài tīng yí biàn ba.|Chúng ta dùng tai nghe nghe lại một lượt nhé.
好，这次我先注意时间和地点。|Hǎo, zhè cì wǒ xiān zhùyì shíjiān hé dìdiǎn.|Được, lần này tôi chú ý thời gian và địa điểm trước.`, 'Phần nào khó nghe?','最后一句|第一句话|全部内容','他们准备怎样再听对话？','用耳机听|请老师翻译|不再听了','懂','dǒng');
u('Ôn tập trước kỳ kiểm tra','复习 练 练习 认真 成绩 作业 数学 重要 必须','为了…','为了 nêu mục đích, theo sau là cụm động từ hoặc mệnh đề ngắn. Đừng nhầm với 因为 nêu nguyên nhân đã có.',`
你最近怎么不玩游戏了？|Nǐ zuìjìn zěnme bù wán yóuxì le?|Sao gần đây bạn không chơi game nữa?
为了准备考试，我每天复习一个小时。|Wèile zhǔnbèi kǎoshì, wǒ měitiān fùxí yí ge xiǎoshí.|Để chuẩn bị kỳ thi, mỗi ngày tôi ôn một tiếng.
只是看课本吗？|Zhǐshì kàn kèběn ma?|Chỉ xem sách giáo khoa thôi à?
不是，我还做练习，改以前的错题。|Bú shì, wǒ hái zuò liànxí, gǎi yǐqián de cuòtí.|Không, tôi còn làm bài tập và sửa câu sai trước đây.`, 'Mỗi ngày người học ôn bao lâu?','一个小时|十分钟|三个小时','他除了看课本以外，还做什么？','做练习和改错题|只背答案|每天玩游戏','为','wèi');
u('Học bằng nhiều cách','方法 简单 常用 常见 比如 不同 有用 电子书 网站','不但…而且…','不但…而且… nối hai thông tin tăng tiến. Nếu cùng một chủ ngữ, thường đặt chủ ngữ trước 不但.',`
你觉得这个学习网站怎么样？|Nǐ juéde zhège xuéxí wǎngzhàn zěnmeyàng?|Bạn thấy trang học này thế nào?
它不但有课文，而且有听力练习。|Tā búdàn yǒu kèwén, érqiě yǒu tīnglì liànxí.|Nó không những có bài đọc mà còn có bài nghe.
手机上也能用吗？|Shǒujī shang yě néng yòng ma?|Trên điện thoại cũng dùng được à?
能，坐车的时候也可以复习。|Néng, zuò chē de shíhou yě kěyǐ fùxí.|Được, lúc đi xe cũng có thể ôn bài.`, 'Trang web có thêm loại bài tập nào ngoài bài đọc?','听力练习|游泳练习|做菜练习','这个网站在什么设备上也能使用？','手机|只能用电脑|只能用电视','但','dàn');

// Week 4: work and communication.
u('Một ngày ở văn phòng','办公室 同事 经理 工作日 开会 会议 会 办 完成','应该 + động từ','应该 đưa lời khuyên hoặc điều hợp lý nên làm, nhẹ hơn 必须. Phủ định là 不应该.',`
明天的会议几点开始？|Míngtiān de huìyì jǐ diǎn kāishǐ?|Cuộc họp ngày mai bắt đầu lúc mấy giờ?
九点开始，我们应该提前十分钟到。|Jiǔ diǎn kāishǐ, wǒmen yīnggāi tíqián shí fēnzhōng dào.|Chín giờ bắt đầu, chúng ta nên đến sớm mười phút.
我需要准备什么？|Wǒ xūyào zhǔnbèi shénme?|Tôi cần chuẩn bị gì?
带上笔记本，记下重要的事情。|Dài shang bǐjìběn, jì xià zhòngyào de shìqing.|Mang sổ ghi chép, ghi lại việc quan trọng.`, 'Mấy giờ cuộc họp bắt đầu?','九点|八点|十点','他们应该什么时候到会议室？','八点五十分|九点十分|十点整','该','gāi');
u('Gửi thư và nhắn tin','邮件 邮箱 信 封 发 收到 有关 关于 号码','关于 + chủ đề','关于 giới thiệu phạm vi/chủ đề, thường đứng đầu câu hoặc trước danh từ như 关于…的邮件.',`
我发给你的邮件收到了吗？|Wǒ fā gěi nǐ de yóujiàn shōudào le ma?|Bạn nhận được email tôi gửi chưa?
收到了，是关于周末活动的邮件吧？|Shōudào le, shì guānyú zhōumò huódòng de yóujiàn ba?|Nhận rồi, là email về hoạt động cuối tuần phải không?
对，请今天下午以前回答我。|Duì, qǐng jīntiān xiàwǔ yǐqián huídá wǒ.|Đúng, xin trả lời tôi trước chiều nay.
没问题，我现在就告诉你人数。|Méi wèntí, wǒ xiànzài jiù gàosu nǐ rénshù.|Không vấn đề, tôi báo số người ngay bây giờ.`, 'Email nói về việc gì?','周末活动|买新手机|明天的天气','发邮件的人希望什么时候收到回答？','今天下午以前|下个月|活动结束以后','关','guān');
u('Thời hạn và thứ tự công việc','决定 打算 先 然后 最后 结束 只能 只 只是','只有…才…','只有…才… nêu điều kiện cần. Phân biệt 只要…就… là điều kiện đủ; hoàn thành điều kiện cần chưa chắc đã đủ trong mọi tình huống.',`
今天能把这件事办完吗？|Jīntiān néng bǎ zhè jiàn shì bàn wán ma?|Hôm nay có thể xử lý xong việc này không?
只有先拿到名单，我们才能开始。|Zhǐyǒu xiān ná dào míngdān, wǒmen cái néng kāishǐ.|Chỉ khi nhận được danh sách trước, chúng ta mới có thể bắt đầu.
名单下午两点能到。|Míngdān xiàwǔ liǎng diǎn néng dào.|Hai giờ chiều có thể nhận được danh sách.
那我们先准备房间，再安排座位。|Nà wǒmen xiān zhǔnbèi fángjiān, zài ānpái zuòwèi.|Vậy chúng ta chuẩn bị phòng trước, rồi sắp chỗ ngồi.`, 'Điều gì cần có trước khi bắt đầu?','名单|菜单|地图','等名单的时候，他们先准备什么？','房间|晚饭|护照','有','yǒu');
u('Giải quyết vấn đề','解决 难题 要求 根据 选择 选 同意 意见 办法','根据 + căn cứ','根据 nêu căn cứ để nhận xét hoặc quyết định. Cụm 根据… đứng trước hành động dựa trên căn cứ đó.',`
这两个时间选哪一个好？|Zhè liǎng ge shíjiān xuǎn nǎ yí ge hǎo?|Hai thời điểm này chọn cái nào thì tốt?
根据大家的意见，我们选星期五。|Gēnjù dàjiā de yìjiàn, wǒmen xuǎn xīngqīwǔ.|Dựa theo ý kiến mọi người, chúng ta chọn thứ Sáu.
小李星期五要出差，怎么办？|Xiǎo Lǐ xīngqīwǔ yào chūchāi, zěnme bàn?|Tiểu Lý thứ Sáu đi công tác, làm thế nào?
让他用手机参加，应该没问题。|Ràng tā yòng shǒujī cānjiā, yīnggāi méi wèntí.|Để cậu ấy tham dự bằng điện thoại, chắc không vấn đề.`, 'Mọi người chọn ngày nào?','星期五|星期一|星期日','小李将用什么办法参加？','用手机|提前回来|请别人代替','据','jù');
u('Xin nghỉ và điều chỉnh lịch','请假 休假 放假 假期 后天 后年 机会 需要 得','得 + động từ (děi)','得 đọc děi, nghĩa là phải làm vì tình hình cần thiết; khác 得 dé trong 得到. Phủ định ý không cần thường dùng 不用.',`
你明天能来上班吗？|Nǐ míngtiān néng lái shàngbān ma?|Ngày mai bạn có thể đến làm không?
我得请一天假，陪孩子去医院。|Wǒ děi qǐng yì tiān jià, péi háizi qù yīyuàn.|Tôi phải xin nghỉ một ngày, đưa con đến bệnh viện.
工作交给谁呢？|Gōngzuò jiāo gěi shéi ne?|Công việc giao cho ai đây?
我已经跟同事说好了，后天回来。|Wǒ yǐjīng gēn tóngshì shuō hǎo le, hòutiān huílai.|Tôi đã bàn xong với đồng nghiệp, ngày kia quay lại.`, 'Người nói xin nghỉ bao lâu?','一天|一周|一个月','他为什么要请假？','陪孩子去医院|出去旅游|搬到外地','得','děi');

// Week 5: travel.
u('Lên kế hoạch chuyến đi','游客 出发 高铁 船 海 外地 国家 护照','或者…或者…','或者 nối các lựa chọn trong câu trần thuật. Câu hỏi lựa chọn trực tiếp thường dùng 还是.',`
周末去海边，我们怎么去？|Zhōumò qù hǎibiān, wǒmen zěnme qù?|Cuối tuần đi biển, chúng ta đi thế nào?
可以坐高铁，或者坐汽车。|Kěyǐ zuò gāotiě, huòzhě zuò qìchē.|Có thể đi tàu cao tốc hoặc ô tô.
高铁票还有吗？|Gāotiě piào hái yǒu ma?|Vé tàu cao tốc còn không?
还有，我们今天晚上就买。|Hái yǒu, wǒmen jīntiān wǎnshang jiù mǎi.|Còn, tối nay chúng ta mua luôn.`, 'Họ định đi đâu cuối tuần?','海边|动物园|学校','他们决定什么时候买票？','今天晚上|明天中午|下周一','或','huò');
u('Ở nhà ga và sân bay','检票 起飞 晚点 行李 带 卡 安全 小心','快要…了','快要…了 diễn tả một sự việc sắp xảy ra. Khi nêu mốc giờ cụ thể có thể dùng 就要…了.',`
飞机几点起飞？|Fēijī jǐ diǎn qǐfēi?|Máy bay mấy giờ cất cánh?
快要起飞了，我们马上去检票。|Kuàiyào qǐfēi le, wǒmen mǎshàng qù jiǎnpiào.|Sắp cất cánh rồi, chúng ta đi kiểm vé ngay.
等一下，我的行李还在椅子旁边。|Děng yíxià, wǒ de xíngli hái zài yǐzi pángbiān.|Chờ chút, hành lý của tôi còn cạnh ghế.
别着急，拿上行李再走。|Bié zháojí, ná shang xíngli zài zǒu.|Đừng cuống, lấy hành lý rồi đi.`, 'Hành lý đang ở đâu?','椅子旁边|飞机上|家里','他们下一步要做什么？','拿上行李去检票|回家休息|重新买票','快','kuài');
u('Đặt phòng và nhận phòng','宾馆 服务 满意 电梯 楼梯 室 关机 开机','A 比 B 更 + tính từ','更 đứng trước tính từ làm rõ mức độ cao hơn. Không đặt 很 ngay trước tính từ trong mẫu so sánh với 比.',`
这两个房间有什么不同？|Zhè liǎng ge fángjiān yǒu shénme bù tóng?|Hai phòng này có gì khác nhau?
三楼的比二楼的更安静。|Sān lóu de bǐ èr lóu de gèng ānjìng.|Phòng tầng ba yên tĩnh hơn phòng tầng hai.
那我选三楼的，有电梯吗？|Nà wǒ xuǎn sān lóu de, yǒu diàntī ma?|Vậy tôi chọn tầng ba, có thang máy không?
有，电梯就在您左边。|Yǒu, diàntī jiù zài nín zuǒbian.|Có, thang máy ngay bên trái quý khách.`, 'Tầng nào yên tĩnh hơn?','三楼|二楼|一楼','电梯在客人的哪一边？','左边|右边|后面','更','gèng');
u('Hỏi đường trong thành phố','地图 方向 北 南 东 西 路口 红绿灯','向 + hướng + động từ','向 chỉ hướng của chuyển động hoặc hướng tới người nhận hành động. Trong hỏi đường thường dùng 向左/向右/向前走.',`
请问，图书馆怎么走？|Qǐngwèn, túshūguǎn zěnme zǒu?|Xin hỏi, đến thư viện đi thế nào?
向前走，到红绿灯那儿再向右走。|Xiàng qián zǒu, dào hóng-lǜdēng nàr zài xiàng yòu zǒu.|Đi thẳng, đến đèn giao thông rồi rẽ phải.
离这里远吗？|Lí zhèlǐ yuǎn ma?|Cách đây xa không?
不远，大概五百米。|Bù yuǎn, dàgài wǔ bǎi mǐ.|Không xa, khoảng năm trăm mét.`, 'Đến đèn giao thông cần rẽ hướng nào?','右边|左边|往回走','从这里到图书馆大概有多远？','五百米|五公里|五十公里','向','xiàng');
u('Nhớ lại chuyến du lịch','拍照 相机 照片 照相 照 故事 经过 离开','…的时候','…的时候 xác định thời điểm hoặc hoàn cảnh của hành động chính. Có thể đặt cụm thời gian trước hoặc sau chủ ngữ.',`
这张照片是什么时候照的？|Zhè zhāng zhàopiàn shì shénme shíhou zhào de?|Tấm ảnh này chụp lúc nào?
离开海边的时候，我请朋友帮我照的。|Líkāi hǎibiān de shíhou, wǒ qǐng péngyou bāng wǒ zhào de.|Lúc rời bãi biển, tôi nhờ bạn chụp giúp.
后面的山真漂亮。|Hòumian de shān zhēn piàoliang.|Ngọn núi phía sau đẹp thật.
是啊，下次我还想去。|Shì a, xià cì wǒ hái xiǎng qù.|Đúng vậy, lần sau tôi còn muốn đến.`, 'Ai chụp ảnh cho người nói?','朋友|司机|老师','照片是在什么时候拍的？','离开海边的时候|到学校的时候|吃早饭的时候','离','lí');

// Week 6: weather, directions and nature.
u('Bốn mùa và thời tiết','四季 季 季节 春天 夏天 秋天 冬天 风','越来越 + tính từ','越来越 diễn tả mức độ tăng dần theo thời gian; không nêu một đối tượng làm chuẩn như câu 比.',`
你最喜欢哪个季节？|Nǐ zuì xǐhuan nǎ ge jìjié?|Bạn thích mùa nào nhất?
我喜欢春天，天气越来越暖和。|Wǒ xǐhuan chūntiān, tiānqì yuè lái yuè nuǎnhuo.|Tôi thích mùa xuân, trời ngày càng ấm.
春天你常做什么？|Chūntiān nǐ cháng zuò shénme?|Mùa xuân bạn thường làm gì?
我常跟朋友去公园看花。|Wǒ cháng gēn péngyou qù gōngyuán kàn huā.|Tôi thường cùng bạn đến công viên ngắm hoa.`, 'Người nói thích mùa nào?','春天|夏天|冬天','春天他喜欢和朋友去做什么？','去公园看花|去滑雪|在家看电影','越','yuè');
u('Chuẩn bị cho ngày mưa','刮 伞 雨衣 太阳 月亮 凉快 冰 大概','…的话，就…','…的话 nêu giả thiết hoặc điều kiện, thường kết hợp 就. Có thể dùng 如果 ở đầu để làm rõ ý nếu.',`
明天下雨，我们还去爬山吗？|Míngtiān xià yǔ, wǒmen hái qù pá shān ma?|Ngày mai mưa thì chúng ta còn đi leo núi không?
下雨的话，就改天去吧。|Xià yǔ dehuà, jiù gǎitiān qù ba.|Nếu mưa thì để hôm khác đi nhé.
天气预报说下午会刮风。|Tiānqì yùbào shuō xiàwǔ huì guā fēng.|Dự báo thời tiết nói chiều sẽ có gió.
那我们上午先去附近的公园。|Nà wǒmen shàngwǔ xiān qù fùjìn de gōngyuán.|Vậy buổi sáng chúng ta đến công viên gần đây trước.`, 'Nếu mưa họ sẽ làm gì với chuyến leo núi?','改天去|马上出发|晚上去','他们打算上午先去哪儿？','附近的公园|很远的山|机场','话','huà');
u('Các vùng và phương hướng','北方 南方 东方 西方 东北 东南 西北 西南','对…来说','对…来说 giới hạn góc nhìn hoặc đối tượng đánh giá. Mệnh đề sau nêu nhận xét từ góc nhìn đó.',`
你喜欢北方还是南方的冬天？|Nǐ xǐhuan běifāng háishi nánfāng de dōngtiān?|Bạn thích mùa đông miền Bắc hay miền Nam?
对我来说，南方的冬天更合适。|Duì wǒ lái shuō, nánfāng de dōngtiān gèng héshì.|Đối với tôi, mùa đông miền Nam phù hợp hơn.
因为你怕冷吗？|Yīnwèi nǐ pà lěng ma?|Vì bạn sợ lạnh à?
对，不过我也想去北方看一次雪。|Duì, búguò wǒ yě xiǎng qù běifāng kàn yí cì xuě.|Đúng, nhưng tôi cũng muốn ra miền Bắc ngắm tuyết một lần.`, 'Mùa đông nơi nào hợp với người nói hơn?','南方|北方|西北','他还想去北方做什么？','看雪|找工作|买房子','说','shuō');
u('Không gian xanh','草 草地 树 花园 开花 河 山 园','到处 + động từ/đều…','到处 nghĩa là khắp nơi. Có thể dùng 到处都是… để miêu tả thứ xuất hiện ở nhiều nơi.',`
公园里现在好看吗？|Gōngyuán lǐ xiànzài hǎokàn ma?|Bây giờ trong công viên có đẹp không?
好看极了，到处都是花。|Hǎokàn jí le, dàochù dōu shì huā.|Đẹp vô cùng, khắp nơi đều là hoa.
我们能坐在草地上吃东西吗？|Wǒmen néng zuò zài cǎodì shang chī dōngxi ma?|Chúng ta có được ngồi trên cỏ ăn không?
这里不行，河边有可以休息的地方。|Zhèlǐ bùxíng, hébiān yǒu kěyǐ xiūxi de dìfang.|Chỗ này không được, bờ sông có nơi có thể nghỉ.`, 'Công viên có nhiều gì?','花|汽车|冰','他们可以在哪里休息？','河边|草地中央|马路中间','极','jí');
u('Ở vườn thú','动物 动物园 大熊猫 马 牛 羊 养 可爱','一…也/都不…','一 + lượng từ + danh từ + 也/都 + 不/没 nhấn mạnh phủ định toàn bộ; 不 cho thói quen/ý muốn, 没 cho việc chưa xảy ra.',`
今天去动物园看到大熊猫了吗？|Jīntiān qù dòngwùyuán kàn dào dàxióngmāo le ma?|Hôm nay đến vườn thú thấy gấu trúc chưa?
没有，它一直在屋子里，一只也没出来。|Méiyǒu, tā yìzhí zài wūzi lǐ, yì zhī yě méi chūlai.|Chưa, nó ở mãi trong nhà, chẳng con nào ra ngoài.
那你们看了什么？|Nà nǐmen kàn le shénme?|Vậy các bạn đã xem gì?
我们看了小马和羊，小马特别可爱。|Wǒmen kàn le xiǎo mǎ hé yáng, xiǎo mǎ tèbié kě’ài.|Chúng tôi xem ngựa con và cừu, ngựa con rất đáng yêu.`, 'Họ đã thấy gấu trúc ở ngoài chưa?','没有|看到了三只|只看到一只','他们最后看了哪些动物？','小马和羊|只有大熊猫|鸡和牛','只','zhī');

// Week 7: food.
u('Gọi món ở nhà hàng','菜单 饱 饿 渴 尝 筷子 勺子 碗','有点儿 + tính từ','有点儿 thường diễn tả mức độ nhẹ của điều chưa như ý. 一点儿 chỉ lượng ít, đứng trước danh từ như 一点儿水, hoặc sau động từ như 喝一点儿; sau tính từ có thể chỉ chênh lệch nhỏ như 贵一点儿.',`
我们点些什么菜？|Wǒmen diǎn xiē shénme cài?|Chúng ta gọi món gì?
我有点儿饿，先点一碗面吧。|Wǒ yǒudiǎnr è, xiān diǎn yì wǎn miàn ba.|Tôi hơi đói, gọi một bát mì trước nhé.
还要饮料吗？|Hái yào yǐnliào ma?|Còn muốn đồ uống không?
不用了，给我一杯热水就好。|Búyòng le, gěi wǒ yì bēi rè shuǐ jiù hǎo.|Không cần, cho tôi một cốc nước nóng là được.`, 'Người nói gọi món gì trước?','一碗面|一盘水果|两个蛋糕','他想喝什么？','热水|冰饮料|啤酒','饿','è');
u('Hương vị và sở thích','甜 糖 新鲜 西瓜 香蕉 蛋糕 冰激凌 鸡','一点儿也不 + tính từ','一点儿也不… nhấn mạnh hoàn toàn không có đặc điểm đó. Với trạng thái đã thay đổi, chú ý thêm 了 theo ngữ cảnh.',`
这块蛋糕是不是很甜？|Zhè kuài dàngāo shì bu shì hěn tián?|Miếng bánh này có ngọt lắm không?
一点儿也不甜，你尝一下。|Yìdiǎnr yě bù tián, nǐ cháng yíxià.|Không ngọt chút nào, bạn thử đi.
真的，我很喜欢这个味道。|Zhēn de, wǒ hěn xǐhuan zhège wèidao.|Thật vậy, tôi thích vị này lắm.
那我下次再为你做。|Nà wǒ xià cì zài wèi nǐ zuò.|Vậy lần sau tôi lại làm cho bạn.`, 'Bánh có vị như thế nào?','不甜|太甜|很咸','做蛋糕的人准备下次做什么？','再做给朋友吃|不再做蛋糕|去买香蕉','甜','tián');
u('Đi chợ và lượng từ','公斤 斤 盘子 瓶子 饮料 矿泉水 酒 啤酒','数量 + 公斤/斤','Một 公斤 bằng hai 斤 trong cách tính ở Trung Quốc đại lục. Lượng từ đứng giữa số và danh từ; không đổi tiền hoặc đơn vị khi đề chưa yêu cầu.',`
这些苹果怎么卖？|Zhèxiē píngguǒ zěnme mài?|Táo này bán thế nào?
一公斤十二块，买两公斤二十四块。|Yì gōngjīn shí’èr kuài, mǎi liǎng gōngjīn èrshísì kuài.|Một kilôgam mười hai tệ, mua hai kilôgam hai mươi tư tệ.
那我要两公斤，再要一瓶水。|Nà wǒ yào liǎng gōngjīn, zài yào yì píng shuǐ.|Vậy tôi lấy hai kilôgam, thêm một chai nước.
水两块，一共二十六块。|Shuǐ liǎng kuài, yígòng èrshíliù kuài.|Nước hai tệ, tất cả hai mươi sáu tệ.`, 'Tổng tiền táo và nước là bao nhiêu?','二十六块|二十四块|十二块','买的人要多少苹果？','两公斤|半公斤|四公斤','公','gōng');
u('Đặt đồ ăn và tiếp khách','外卖 请客 一共 加 角 毛 其他 别的','一共 + số lượng','一共 nêu tổng số sau khi gộp các phần. Phân biệt tổng tiền với giá một món để tránh chọn đáp án chỉ xuất hiện trong bài.',`
今天午饭我请客，你想吃什么？|Jīntiān wǔfàn wǒ qǐngkè, nǐ xiǎng chī shénme?|Bữa trưa hôm nay tôi mời, bạn muốn ăn gì?
谢谢，我们一共三个人，点三份饭吧。|Xièxie, wǒmen yígòng sān ge rén, diǎn sān fèn fàn ba.|Cảm ơn, chúng ta tổng cộng ba người, gọi ba suất cơm nhé.
小张不在办公室吗？|Xiǎo Zhāng bú zài bàngōngshì ma?|Tiểu Trương không ở văn phòng à?
他已经出去吃了，不用给他点。|Tā yǐjīng chūqu chī le, búyòng gěi tā diǎn.|Cậu ấy đã ra ngoài ăn rồi, không cần gọi cho cậu ấy.`, 'Họ đặt bao nhiêu suất cơm?','三份|四份|两份','为什么不给小张点饭？','他已出去吃了|他没有钱|他不喜欢米饭','共','gòng');
u('Nấu ăn theo từng bước','方便面 厨房 用 方法 变成 变 变化 主要','一边…一边…','一边…一边… nói hai hành động có thể diễn ra đồng thời. Hai hành động phải cùng chủ thể và hợp logic.',`
你做饭的时候喜欢听音乐吗？|Nǐ zuò fàn de shíhou xǐhuan tīng yīnyuè ma?|Lúc nấu ăn bạn thích nghe nhạc không?
喜欢，我常一边做饭一边听音乐。|Xǐhuan, wǒ cháng yìbiān zuò fàn yìbiān tīng yīnyuè.|Có, tôi thường vừa nấu ăn vừa nghe nhạc.
那怎么知道水开了？|Nà zěnme zhīdào shuǐ kāi le?|Vậy làm sao biết nước sôi?
我会注意声音，不把音乐开得太大。|Wǒ huì zhùyì shēngyīn, bù bǎ yīnyuè kāi de tài dà.|Tôi chú ý âm thanh, không bật nhạc quá lớn.`, 'Người nói thường làm hai việc gì cùng lúc?','做饭和听音乐|看书和跑步|睡觉和吃饭','他为什么不把音乐开得太大？','要听到做饭的声音|不喜欢音乐|耳机坏了','边','biān');

// Week 8: shopping and services.
u('Chọn quần áo','衬衫 大衣 上衣 短裤 裙子 鞋 双 黄色','试 + 一下','Động từ + 一下 làm nhẹ yêu cầu và chỉ thử một chút. Sau 试 có thể nêu vật được thử hoặc dùng 试穿 với quần áo.',`
这件衬衫有小一点儿的吗？|Zhè jiàn chènshān yǒu xiǎo yìdiǎnr de ma?|Áo sơ mi này có cái nhỏ hơn không?
有，您先试一下这件蓝色的。|Yǒu, nín xiān shì yíxià zhè jiàn lánsè de.|Có, quý khách thử chiếc màu xanh này trước.
大小合适，有黄色的吗？|Dàxiǎo héshì, yǒu huángsè de ma?|Kích cỡ vừa, có màu vàng không?
黄色的卖完了，只剩蓝色的。|Huángsè de mài wán le, zhǐ shèng lánsè de.|Màu vàng bán hết rồi, chỉ còn màu xanh.`, 'Màu nào đã bán hết?','黄色|蓝色|黑色','客人觉得蓝色衬衫的大小怎么样？','合适|太大|太小','试','shì');
u('Ngân hàng và thanh toán','银行 银行卡 信用卡 换 还 借 旧 试','…还是…？','还是 đặt trong câu hỏi trực tiếp yêu cầu chọn một phương án. 或者 thường nối các khả năng trong câu kể.',`
您好，我想办一张银行卡。|Nín hǎo, wǒ xiǎng bàn yì zhāng yínhángkǎ.|Xin chào, tôi muốn làm một thẻ ngân hàng.
您想今天办，还是明天再来？|Nín xiǎng jīntiān bàn, háishi míngtiān zài lái?|Quý khách muốn làm hôm nay hay ngày mai quay lại?
今天办，需要带什么？|Jīntiān bàn, xūyào dài shénme?|Làm hôm nay, cần mang gì?
请先出示您的护照。|Qǐng xiān chūshì nín de hùzhào.|Xin vui lòng xuất trình hộ chiếu trước.`, 'Khách hàng muốn làm gì?','办银行卡|买机票|换衣服','这位客人决定什么时候办卡？','今天|明天|下个月','是','shì');
u('Mua hàng và đánh giá','满意 便宜 质量 比较 更 一样 种 张','跟…一样 + tính từ','跟…一样 dùng khi hai đối tượng có cùng đặc điểm/mức độ. Phủ định 不一样 không đồng nghĩa với đối tượng nào tốt hơn.',`
网上这张桌子便宜一些，质量好吗？|Wǎngshang zhè zhāng zhuōzi piányi yìxiē, zhìliàng hǎo ma?|Chiếc bàn trên mạng rẻ hơn một chút, chất lượng tốt không?
跟店里的一样好，只是颜色不同。|Gēn diàn lǐ de yíyàng hǎo, zhǐshì yánsè bù tóng.|Tốt như ở cửa hàng, chỉ khác màu.
什么时候能送到家？|Shénme shíhou néng sòng dào jiā?|Khi nào có thể giao đến nhà?
如果今天买，后天就能收到。|Rúguǒ jīntiān mǎi, hòutiān jiù néng shōudào.|Nếu mua hôm nay thì ngày kia nhận được.`, 'Bàn trên mạng khác ở điểm nào?','颜色|质量差很多|没有桌腿','今天下单，什么时候能收到桌子？','后天|今天上午|一年以后','样','yàng');
u('Nhờ giúp đỡ khi có sự cố','帮助 影响 检查 注意 急 不行 行 不用','能不能 + động từ','能不能 hỏi khả năng hoặc đề nghị lịch sự, không thêm 吗 cuối câu hỏi chính phản. Nêu vấn đề trước giúp lời nhờ rõ hơn.',`
我的手机突然不能用了。|Wǒ de shǒujī tūrán bù néng yòng le.|Điện thoại của tôi đột nhiên không dùng được.
您能不能先关机，再开机试试？|Nín néng bu néng xiān guānjī, zài kāijī shìshi?|Quý khách có thể tắt máy rồi bật lại thử không?
试过了，还是不行。|Shì guo le, háishi bùxíng.|Thử rồi, vẫn không được.
那请您明天带手机来，我们检查一下。|Nà qǐng nín míngtiān dài shǒujī lái, wǒmen jiǎnchá yíxià.|Vậy mai xin mang máy đến, chúng tôi kiểm tra.`, 'Khách đã thử cách nào?','关机再开机|换手机号|买新手机','服务人员请客人明天做什么？','带手机来检查|在家继续等|去买衣服','能','néng');
u('Lựa chọn có lý do','认为 以为 其实 当然 好像 看来 差 差不多','以为…，其实…','以为 nêu nhận định trước đây không đúng hoặc khác thực tế; 其实 đưa sự thật để đính chính, không dùng cho phỏng đoán chưa kiểm chứng.',`
你怎么走路来公司了？|Nǐ zěnme zǒu lù lái gōngsī le?|Sao bạn đi bộ đến công ty vậy?
我以为很远，其实走十分钟就到了。|Wǒ yǐwéi hěn yuǎn, qíshí zǒu shí fēnzhōng jiù dào le.|Tôi tưởng xa, thực ra đi bộ mười phút là tới.
那以后还坐公交车吗？|Nà yǐhòu hái zuò gōngjiāochē ma?|Vậy sau này còn đi xe buýt không?
天气好的时候就走路，也可以锻炼身体。|Tiānqì hǎo de shíhou jiù zǒu lù, yě kěyǐ duànliàn shēntǐ.|Khi trời đẹp tôi đi bộ, cũng có thể rèn luyện cơ thể.`, 'Thực tế đi bộ đến công ty mất bao lâu?','十分钟|一个小时|两个小时','他准备什么时候走路上班？','天气好的时候|只在下雨时|每天半夜','实','shí');

// Week 9: health and feelings.
u('Mô tả triệu chứng','感冒 发烧 病人 住院 出院 健康 身体 疼','…得很','Tính từ + 得很 nhấn mạnh mức độ cao, như 累得很. 得 ở đây đọc nhẹ de, khác 得 děi biểu thị phải làm.',`
你今天怎么没去上班？|Nǐ jīntiān zěnme méi qù shàngbān?|Sao hôm nay bạn không đi làm?
我感冒了，头疼得很。|Wǒ gǎnmào le, tóu téng de hěn.|Tôi cảm rồi, đau đầu lắm.
发烧了吗？要不要去医院？|Fāshāo le ma? Yào bu yào qù yīyuàn?|Có sốt không? Có cần đi bệnh viện không?
没有发烧，我先在家休息一下。|Méiyǒu fāshāo, wǒ xiān zài jiā xiūxi yíxià.|Không sốt, tôi nghỉ ở nhà trước.`, 'Người nói bị triệu chứng nào?','头疼|脚疼|耳朵疼','他接下来准备在哪里休息？','家里|办公室|公园','烧','shāo');
u('Lời khuyên và chăm sóc','最好 应该 需要 牙刷 嘴 耳朵 腿 脚','最好 + động từ','最好 đưa lời khuyên về lựa chọn có lợi nhất theo tình huống; không tương đương mệnh lệnh bắt buộc.',`
你最近看起来很累。|Nǐ zuìjìn kàn qǐlai hěn lèi.|Gần đây trông bạn mệt quá.
是啊，我每天晚上十二点才睡。|Shì a, wǒ měitiān wǎnshang shí’èr diǎn cái shuì.|Đúng, tối nào mười hai giờ tôi mới ngủ.
你最好少看手机，早点儿休息。|Nǐ zuìhǎo shǎo kàn shǒujī, zǎo diǎnr xiūxi.|Bạn nên xem điện thoại ít đi và nghỉ sớm hơn.
好，我今晚十点就关机。|Hǎo, wǒ jīnwǎn shí diǎn jiù guānjī.|Được, tối nay mười giờ tôi tắt máy luôn.`, 'Trước đây người nói mấy giờ mới ngủ?','十二点|九点|十点','朋友给他的建议是什么？','少看手机早点休息|多喝咖啡|晚上继续工作','最','zuì');
u('Rèn luyện có kế hoạch','锻炼 体育 体育馆 球场 运动员 运动会 比赛 参加','每 + khoảng thời gian + 都…','每…都… diễn tả sự đều đặn. Mốc thời gian đứng trước động từ, không đặt sau tân ngữ như tiếng Việt.',`
你每周都去体育馆吗？|Nǐ měi zhōu dōu qù tǐyùguǎn ma?|Tuần nào bạn cũng đến nhà thể thao à?
对，每周三次，每次四十分钟。|Duì, měi zhōu sān cì, měi cì sìshí fēnzhōng.|Đúng, mỗi tuần ba lần, mỗi lần bốn mươi phút.
下雨的时候也去吗？|Xià yǔ de shíhou yě qù ma?|Khi mưa cũng đi à?
也去，体育馆就在我家附近。|Yě qù, tǐyùguǎn jiù zài wǒ jiā fùjìn.|Cũng đi, nhà thể thao ngay gần nhà tôi.`, 'Mỗi tuần người nói luyện tập mấy lần?','三次|一次|五次','下雨时他为什么还去体育馆？','体育馆离家近|他住在体育馆|下雨免费','每','měi');
u('Cảm xúc và sự thay đổi','感到 开心 难过 生气 害怕 怕 哭 心里','…起来 (thay đổi trạng thái)','起来 sau động từ/tính từ có thể nói trạng thái bắt đầu thay đổi; không phải trường hợp nào cũng mang nghĩa đứng dậy.',`
小林刚才为什么哭了？|Xiǎo Lín gāngcái wèishénme kū le?|Vì sao vừa rồi Tiểu Lâm khóc?
她找不到自己的小狗，心里很着急。|Tā zhǎo bú dào zìjǐ de xiǎo gǒu, xīnlǐ hěn zháojí.|Cô ấy không tìm thấy chó nhỏ, trong lòng rất lo.
现在找到了吗？|Xiànzài zhǎo dào le ma?|Bây giờ tìm được chưa?
找到了，你看，她又高兴起来了。|Zhǎo dào le, nǐ kàn, tā yòu gāoxìng qǐlai le.|Tìm được rồi, bạn xem, cô ấy lại vui lên rồi.`, 'Ban đầu Tiểu Lâm lo vì việc gì?','找不到小狗|考试没考好|手机丢了','小林现在的心情怎么样？','又高兴了|更难过了|仍然生气','起','qǐ');
u('Hỗ trợ người khác','身边 放心 担心 受到 受 关系 分开 遇到','别 + động từ + 了','别…了 nhắc ngừng việc đang làm hoặc đừng tiếp tục trạng thái. So sánh 别担心了 với 不用担心 là không cần lo.',`
我第一次一个人去外地，真有点儿担心。|Wǒ dì yī cì yí ge rén qù wàidì, zhēn yǒudiǎnr dānxīn.|Lần đầu tôi một mình đi nơi khác, thật sự hơi lo.
别担心了，到了以后给我打个电话。|Bié dānxīn le, dào le yǐhòu gěi wǒ dǎ ge diànhuà.|Đừng lo nữa, đến nơi hãy gọi tôi một cuộc.
如果遇到问题呢？|Rúguǒ yùdào wèntí ne?|Nếu gặp vấn đề thì sao?
先找工作人员，有事随时联系我。|Xiān zhǎo gōngzuò rényuán, yǒu shì suíshí liánxì wǒ.|Hãy tìm nhân viên trước, có việc cứ liên hệ tôi.`, 'Đến nơi người đi xa nên làm gì?','打电话|马上睡觉|换手机','遇到问题时，朋友建议先找谁？','工作人员|陌生游客|小孩子','别','bié');

// Week 10: leisure and hobbies.
u('Sở thích và vận động','兴趣 感兴趣 喜爱 网球 羽毛球 跳 骑 自行车','对…感兴趣','对 + danh từ/cụm động từ + 感兴趣 nói quan tâm/thích một lĩnh vực. Không dùng 感兴趣 trực tiếp như ngoại động từ.',`
你对什么运动感兴趣？|Nǐ duì shénme yùndòng gǎn xìngqù?|Bạn thích môn vận động nào?
我对羽毛球感兴趣，最近每周都打。|Wǒ duì yǔmáoqiú gǎn xìngqù, zuìjìn měi zhōu dōu dǎ.|Tôi thích cầu lông, gần đây tuần nào cũng chơi.
这个周末我们一起打吧？|Zhège zhōumò wǒmen yìqǐ dǎ ba?|Cuối tuần này chúng ta cùng chơi nhé?
好，周六下午三点在体育馆见。|Hǎo, zhōuliù xiàwǔ sān diǎn zài tǐyùguǎn jiàn.|Được, ba giờ chiều thứ Bảy gặp tại nhà thể thao.`, 'Môn thể thao được nhắc đến là gì?','羽毛球|网球|足球','两个人约在什么时候见面？','周六下午三点|周五早上|周日下午五点','兴','xìng');
u('Âm nhạc và biểu diễn','音乐 表演 节目 晚会 声 声音 好听 难听','听说 + thông tin','听说 giới thiệu thông tin nghe được, chưa khẳng định đã tự chứng kiến. Có thể hỏi lại nguồn và chi tiết.',`
听说你要参加学校的晚会？|Tīngshuō nǐ yào cānjiā xuéxiào de wǎnhuì?|Nghe nói bạn sắp tham gia đêm diễn của trường?
对，我跟同学一起唱一首中文歌。|Duì, wǒ gēn tóngxué yìqǐ chàng yì shǒu Zhōngwén gē.|Đúng, tôi cùng bạn học hát một bài tiếng Trung.
节目准备好了吗？|Jiémù zhǔnbèi hǎo le ma?|Tiết mục chuẩn bị xong chưa?
还没有，我们明天下午再练一遍。|Hái méiyǒu, wǒmen míngtiān xiàwǔ zài liàn yí biàn.|Chưa, chiều mai chúng tôi luyện thêm một lượt.`, 'Người nói sẽ biểu diễn gì?','唱中文歌|跳舞|讲英语故事','他们什么时候再练习？','明天下午|今天半夜|下周末','听','tīng');
u('Đọc sách và khám phá','图书馆 报纸 新闻 历史 文化 世界 名人 有名','…以前/以后','…以前/以后 biến sự việc thành mốc thời gian. Chú ý thứ tự: 看完书以后 là sau khi đọc xong sách.',`
周日你一般做什么？|Zhōurì nǐ yìbān zuò shénme?|Chủ nhật bạn thường làm gì?
吃完早饭以后，我去图书馆看书。|Chī wán zǎofàn yǐhòu, wǒ qù túshūguǎn kàn shū.|Sau khi ăn sáng xong, tôi đến thư viện đọc sách.
你喜欢看哪种书？|Nǐ xǐhuan kàn nǎ zhǒng shū?|Bạn thích đọc loại sách nào?
关于历史和不同国家文化的书。|Guānyú lìshǐ hé bù tóng guójiā wénhuà de shū.|Sách về lịch sử và văn hóa các nước.`, 'Sau khi ăn sáng người nói đi đâu?','图书馆|银行|体育馆','他感兴趣的书主要是关于什么的？','历史和文化|做饭方法|汽车价格','后','hòu');
u('Trò chơi và cân bằng thời gian','游戏 几乎 久 好久 半天 一直 到处 不久','一直 + động từ','一直 nhấn mạnh hành động/trạng thái duy trì trong một quãng thời gian. 总是 nói lặp lại nhiều lần, không nhất thiết liên tục.',`
我给你打了两次电话，你怎么没接？|Wǒ gěi nǐ dǎ le liǎng cì diànhuà, nǐ zěnme méi jiē?|Tôi gọi hai lần, sao bạn không nghe?
对不起，我一直在图书馆，手机没有声音。|Duìbuqǐ, wǒ yìzhí zài túshūguǎn, shǒujī méiyǒu shēngyīn.|Xin lỗi, tôi ở thư viện suốt, điện thoại để im lặng.
你看了半天书吗？|Nǐ kàn le bàntiān shū ma?|Bạn đọc sách cả buổi à?
是的，现在出来了，我们聊一会儿吧。|Shì de, xiànzài chūlai le, wǒmen liáo yíhuìr ba.|Đúng, giờ ra ngoài rồi, chúng ta nói chuyện một lát nhé.`, 'Vì sao người nói không nghe điện thoại?','手机没有声音|手机丢了|正在开会','他之前一直在哪里？','图书馆|饭馆|机场','直','zhí');
u('Đi chơi và phân bổ thời gian','周末 刻 钟 不同 地点 地方 面前 中间','mốc thời gian + 才 + động từ','才 trước động từ nhấn mạnh việc xảy ra muộn hơn mong đợi; 就 thường biểu thị sớm. Mốc giờ đặt trước 才.',`
你昨天几点到公园的？|Nǐ zuótiān jǐ diǎn dào gōngyuán de?|Hôm qua mấy giờ bạn đến công viên?
我十点才到，路上等车等了很久。|Wǒ shí diǎn cái dào, lùshang děng chē děng le hěn jiǔ.|Mười giờ tôi mới đến, trên đường đợi xe lâu quá.
朋友们都走了吗？|Péngyoumen dōu zǒu le ma?|Bạn bè đã đi hết chưa?
没有，他们在门口等我。|Méiyǒu, tāmen zài ménkǒu děng wǒ.|Chưa, họ đợi tôi ở cổng.`, 'Mấy giờ người nói mới đến?','十点|八点|六点','朋友们在哪里等他？','门口|山上|河对面','才','cái');

// Week 11: relationships and culture.
u('Gặp lại bạn cũ','见面 遇见 好多 聊 了解 认得 出生 长','刚/刚刚 + động từ','刚/刚刚 chỉ sự việc mới xảy ra. 刚才 là danh từ thời gian, có thể làm chủ ngữ hoặc tân ngữ thời gian.',`
好久不见，你什么时候回来的？|Hǎojiǔ bú jiàn, nǐ shénme shíhou huílai de?|Lâu rồi không gặp, bạn về khi nào?
我刚回来，还没来得及给你打电话。|Wǒ gāng huílai, hái méi láidejí gěi nǐ dǎ diànhuà.|Tôi vừa về, còn chưa kịp gọi bạn.
明天有空吗？我们见面聊聊。|Míngtiān yǒu kòng ma? Wǒmen jiànmiàn liáoliao.|Mai có rảnh không? Chúng ta gặp nói chuyện.
有空，下午两点在老地方见吧。|Yǒu kòng, xiàwǔ liǎng diǎn zài lǎo dìfang jiàn ba.|Rảnh, hai giờ chiều gặp ở chỗ cũ nhé.`, 'Người nói đã về được lâu chưa?','刚回来|回来一年了|还没回来','他们约什么时候见面？','明天下午两点|今天上午|后天晚上','刚','gāng');
u('Ngày lễ và lời chúc','节日 节 新年 过节 结婚 夫妻 礼物 客人','该…了','该…了 nhắc thời điểm thích hợp đã đến. Có thể dùng 该 + động từ hoặc 该 + người + động từ + 了.',`
明天就是新年了，你准备好了吗？|Míngtiān jiù shì xīnnián le, nǐ zhǔnbèi hǎo le ma?|Ngày mai năm mới rồi, bạn chuẩn bị xong chưa?
差不多了，现在该给家人打电话了。|Chàbuduō le, xiànzài gāi gěi jiārén dǎ diànhuà le.|Gần xong rồi, bây giờ đến lúc gọi điện cho gia đình.
你今年不回家过节吗？|Nǐ jīnnián bù huí jiā guòjié ma?|Năm nay bạn không về nhà ăn Tết à?
不回去，等假期长一点儿再回。|Bù huíqu, děng jiàqī cháng yìdiǎnr zài huí.|Không về, chờ kỳ nghỉ dài hơn rồi về.`, 'Người nói chuẩn bị làm gì bây giờ?','给家人打电话|坐飞机回家|去上课','他为什么这次不回家？','等假期更长时再回|已经没有家人|不喜欢过节','该','gāi');
u('Văn hóa và cách ứng xử','为 咱们 一块儿 别人 热情 关心 注意 重要','不…，而是…','不…，而是… sửa một nhận định và thay bằng thông tin đúng. Hai phần nên có dạng tương ứng để câu rõ.',`
去朋友家吃饭，是不是越晚到越好？|Qù péngyou jiā chī fàn, shì bu shì yuè wǎn dào yuè hǎo?|Đến nhà bạn ăn cơm, càng đến muộn càng tốt à?
不是越晚越好，而是应该按说好的时间到。|Bú shì yuè wǎn yuè hǎo, ér shì yīnggāi àn shuō hǎo de shíjiān dào.|Không phải càng muộn càng tốt, mà nên đến giờ đã hẹn.
那我提前问一下几点合适。|Nà wǒ tíqián wèn yíxià jǐ diǎn héshì.|Vậy tôi hỏi trước mấy giờ thì phù hợp.
对，有变化也要早点儿告诉主人。|Duì, yǒu biànhuà yě yào zǎo diǎnr gàosu zhǔrén.|Đúng, nếu thay đổi cũng nên báo chủ nhà sớm.`, 'Khách nên đến lúc nào?','说好的时间|越晚越好|半夜','如果时间有变化，应该怎么做？','早点告诉主人|不告诉任何人|等饭后再说','而','ér');
u('Trải nghiệm học ở nước ngoài','留学 留学生 城市 市 发展 环境 影响 国家','越…越…','越…越… diễn tả hai mức độ thay đổi cùng nhau. Từng vế phải có thành phần miêu tả cụ thể, không thêm 很.',`
在这里生活得习惯吗？|Zài zhèlǐ shēnghuó de xíguàn ma?|Bạn đã quen cuộc sống ở đây chưa?
越来越习惯了，认识的朋友也多了。|Yuè lái yuè xíguàn le, rènshi de péngyou yě duō le.|Ngày càng quen rồi, cũng biết nhiều bạn hơn.
汉语有进步吗？|Hànyǔ yǒu jìnbù ma?|Tiếng Trung có tiến bộ không?
有，我越说越有信心。|Yǒu, wǒ yuè shuō yuè yǒu xìnxīn.|Có, tôi càng nói càng tự tin.`, 'Người nói thấy cuộc sống hiện tại thế nào?','越来越习惯|越来越不习惯|准备马上离开','他说汉语时有什么变化？','越说越有信心|完全不敢说|只会写不会说','越','yuè');
u('Chia sẻ ý kiến khác nhau','可 可是 或 而且 同意 认为 主要 其他','虽然…可是…','虽然 nêu nhượng bộ, 可是/但是 nối kết quả trái kỳ vọng. Tránh dùng 因为 thay 虽然 nếu quan hệ ý không phải nhân quả.',`
你觉得这次活动怎么样？|Nǐ juéde zhè cì huódòng zěnmeyàng?|Bạn thấy hoạt động lần này thế nào?
虽然时间很短，可是我们学到了很多。|Suīrán shíjiān hěn duǎn, kěshì wǒmen xué dào le hěn duō.|Tuy thời gian ngắn nhưng chúng ta học được nhiều.
你最喜欢哪一部分？|Nǐ zuì xǐhuan nǎ yí bùfen?|Bạn thích phần nào nhất?
我最喜欢跟不同国家的人聊天。|Wǒ zuì xǐhuan gēn bù tóng guójiā de rén liáotiān.|Tôi thích nhất nói chuyện với người từ các nước khác nhau.`, 'Người nói đánh giá thời gian hoạt động thế nào?','很短|太长|整整一年','他最喜欢活动中的哪一部分？','跟不同国家的人聊天|一个人看电视|回家睡觉','虽','suī');

// Week 12: narration, results, plans and exam skills.
u('Kể chuyện theo dòng thời gian','发生 后来 过去 前天 前年 刚才 突然 终于','后来…','后来 là sau đó trong diễn tiến câu chuyện; 以后 có thể gắn trực tiếp với một sự việc làm mốc. Dùng mốc rõ để người nghe theo dõi.',`
你昨天怎么那么晚才回家？|Nǐ zuótiān zěnme nàme wǎn cái huí jiā?|Sao hôm qua bạn về muộn vậy?
开始我走错了路，后来问了司机才找到车站。|Kāishǐ wǒ zǒu cuò le lù, hòulái wèn le sījī cái zhǎo dào chēzhàn.|Ban đầu tôi đi nhầm đường, sau đó hỏi tài xế mới tìm thấy bến xe.
最后赶上车了吗？|Zuìhòu gǎn shang chē le ma?|Cuối cùng có kịp xe không?
赶上了，只是回家晚了半个小时。|Gǎn shang le, zhǐshì huí jiā wǎn le bàn ge xiǎoshí.|Kịp, chỉ về nhà muộn nửa tiếng.`, 'Ai giúp người nói tìm bến xe?','司机|同学|医生','他最后有没有赶上车？','赶上了|没有赶上|没有找车站','后','hòu');
u('Hành động và kết quả đạt được','得到 得 得分 完成 提高 坚持 努力 最后','động từ + 到','到 làm bổ ngữ kết quả, như 找到/买到/收到. 没找到 khác 不找: chưa đạt kết quả khác với không làm hành động.',`
这次比赛你得了多少分？|Zhè cì bǐsài nǐ dé le duōshao fēn?|Lần thi đấu này bạn được bao nhiêu điểm?
八十五分，比上次提高了十分。|Bāshíwǔ fēn, bǐ shàng cì tígāo le shí fēn.|Tám mươi lăm điểm, tăng mười điểm so với lần trước.
你是怎么练习的？|Nǐ shì zěnme liànxí de?|Bạn đã luyện thế nào?
每天坚持练，最后终于做到了。|Měitiān jiānchí liàn, zuìhòu zhōngyú zuò dào le.|Mỗi ngày kiên trì luyện, cuối cùng cũng làm được.`, 'Lần này người nói được bao nhiêu điểm?','八十五分|七十五分|九十五分','跟上次比，他提高了多少分？','十分|五分|二十分','到','dào');
u('Di chuyển và phương tiện','汽车 辆 司机 马路 路边 米 站 中','động từ + 下来','下来 có thể chỉ di chuyển xuống về phía điểm quy chiếu, hoặc hành động được ghi/lưu lại như 写下来. Dựa vào động từ để hiểu nghĩa.',`
司机为什么把车停下来了？|Sījī wèishénme bǎ chē tíng xiàlai le?|Sao tài xế dừng xe lại?
前面有人过马路，我们得等一下。|Qiánmian yǒu rén guò mǎlù, wǒmen děi děng yíxià.|Phía trước có người qua đường, chúng ta phải chờ.
我们快迟到了，怎么办？|Wǒmen kuài chídào le, zěnme bàn?|Chúng ta sắp muộn rồi, làm sao đây?
安全最重要，先给老师打个电话吧。|Ānquán zuì zhòngyào, xiān gěi lǎoshī dǎ ge diànhuà ba.|An toàn quan trọng nhất, hãy gọi cho thầy cô trước.`, 'Vì sao xe dừng?','有人过马路|司机睡着了|车站到了','担心迟到时，建议先做什么？','给老师打电话|让司机开快车|在马路中间下车','下','xià');
u('Dự đoán và điều kiện tương lai','一定 大概 如果 只要 只有 以上 以下 以外','大概/一定 + mệnh đề','大概 nêu phỏng đoán; 一定 nêu mức tin chắc cao hoặc nhấn mạnh phải làm. Câu luyện vẫn cần căn cứ, tránh biến phỏng đoán thành sự thật.',`
明天大家都能来吗？|Míngtiān dàjiā dōu néng lái ma?|Ngày mai mọi người đều đến được không?
大概能，小张还没有回答。|Dàgài néng, Xiǎo Zhāng hái méiyǒu huídá.|Có lẽ được, Tiểu Trương chưa trả lời.
如果他不能来，我们怎么办？|Rúguǒ tā bù néng lái, wǒmen zěnme bàn?|Nếu cậu ấy không đến được thì chúng ta làm sao?
先问清楚，再决定要不要换时间。|Xiān wèn qīngchu, zài juédìng yào bu yào huàn shíjiān.|Hỏi rõ trước rồi quyết định có đổi giờ không.`, 'Ai chưa trả lời?','小张|老师|经理','他们决定换时间以前，先要做什么？','问清楚小张的情况|取消活动|买更多东西','如','rú');
u('Tự đánh giá và bước tiếp theo','最近 怎样 直到 记 忘记 段 遍 总','động từ + 下去','下去 ngoài hướng đi xuống còn có thể nói tiếp tục hành động, như 学下去/说下去. Phân biệt 说下来 thường không thay thế được trong nghĩa tiếp tục.',`
九十天的课程学完以后，你有什么打算？|Jiǔshí tiān de kèchéng xué wán yǐhòu, nǐ yǒu shénme dǎsuàn?|Học xong khóa chín mươi ngày, bạn có dự định gì?
我想继续学下去，先把错题复习一遍。|Wǒ xiǎng jìxù xué xiàqu, xiān bǎ cuòtí fùxí yí biàn.|Tôi muốn học tiếp, trước hết ôn câu sai một lượt.
听说读写，哪一部分最需要提高？|Tīng shuō dú xiě, nǎ yí bùfen zuì xūyào tígāo?|Nghe nói đọc viết, phần nào cần cải thiện nhất?
我需要多练听力，也要每天开口说。|Wǒ xūyào duō liàn tīnglì, yě yào měitiān kāikǒu shuō.|Tôi cần luyện nghe nhiều hơn, cũng phải nói mỗi ngày.`, 'Người học muốn làm gì trước?','复习错题|马上停止学习|只买新书','他认为最需要加强哪项能力？','听力|体育|做饭','去','qù');

const weekNames=['Con người và mục tiêu','Nhà ở và hàng xóm','Trường học và cách học','Công việc và liên lạc','Du lịch và di chuyển','Thời tiết và thiên nhiên','Ăn uống và nấu ăn','Mua sắm và dịch vụ','Sức khỏe và cảm xúc','Sở thích và thời gian rảnh','Quan hệ và văn hóa','Kể chuyện và tự đánh giá'];
const specificPlacement={
  把:7,被:10,不但:15,才:50,常:4,迟到:16,除了:6,的话:27,地:8,短:2,放学:11,该:52,干:8,刚:51,刚刚:51,公园:26,关注:48,画家:48,或者:21,极:29,讲:47,街:24,蓝:36,老:3,马上:22,难看:36,爬:27,奇怪:40,起:26,特别:30,听说:47,挺:2,为了:14,向:24,像:2,一边:35,以后:48,以前:48,又:44,员:16,越:54,子:7
};
const bins=units.map(()=>[]);
const slots=units.flatMap((_,i)=>Array.from({length:9},(_,position)=>({i,extra:position===8})));
const costs=Array.from({length:slots.length},(_,wordIndex)=>{
  if(wordIndex>=500)return slots.map(slot=>slot.extra?0:100000);
  const v=reference.vocabulary[wordIndex];
  const preferred=units.map((s,i)=>s.words.includes(v.hanzi)?i:-1).filter(i=>i>=0);
  if(specificPlacement[v.hanzi])preferred.push(specificPlacement[v.hanzi]-1);
  return slots.map(({i})=>{
    const s=units[i];
    let score=s.words.includes(v.hanzi)?80:0;
    if(s.pattern.includes(v.hanzi))score+=35;
    if(s.d.some(d=>d.zh.includes(v.hanzi)))score+=15;
    if(specificPlacement[v.hanzi]===i+1)score+=110;
    if(v.hanzi==='得')score+=(v.pinyin==='děi'?i===19:i===55)?200:0;
    const distance=preferred.length?Math.min(...preferred.map(target=>Math.abs(Math.floor(target/5)-Math.floor(i/5))*5+Math.abs(target-i)/20)):0;
    return 1000-score+distance;
  });
});
// Minimum-cost assignment: all 500 official senses, 8–9 entries per day, with 20 ninth slots.
// Forty dummy rows may occupy only ninth slots. Global assignment avoids serial-order overflow.
function assign(matrix){
  const n=matrix.length,p=Array(n+1).fill(0),way=Array(n+1).fill(0),a=Array(n+1).fill(0),b=Array(n+1).fill(0);
  for(let row=1;row<=n;row++){
    p[0]=row;let column=0;const min=Array(n+1).fill(Infinity),used=Array(n+1).fill(false);
    do{
      used[column]=true;const current=p[column];let delta=Infinity,next=0;
      for(let j=1;j<=n;j++)if(!used[j]){const cost=matrix[current-1][j-1]-a[current]-b[j];if(cost<min[j]){min[j]=cost;way[j]=column;}if(min[j]<delta){delta=min[j];next=j;}}
      for(let j=0;j<=n;j++)if(used[j]){a[p[j]]+=delta;b[j]-=delta;}else min[j]-=delta;
      column=next;
    }while(p[column]!==0);
    do{const previous=way[column];p[column]=p[previous];column=previous;}while(column!==0);
  }
  return p.slice(1).map(row=>row-1);
}
assign(costs).forEach((row,column)=>{if(row<500)bins[slots[column].i].push(reference.vocabulary[row]);});
// Keep late filler slots useful in context: time in health, seasons in weather, directions in travel.
function moveCycle(entries){
  const words=entries.map(([hanzi,from,pinyin])=>{
    const index=bins[from-1].findIndex(v=>v.hanzi===hanzi&&(!pinyin||v.pinyin===pinyin));
    if(index<0)throw Error('Missing reassignment: '+hanzi);
    return bins[from-1].splice(index,1)[0];
  });
  words.forEach((word,i)=>bins[entries[(i+1)%entries.length][1]-1].push(word));
}
moveCycle([['报纸',41],['以前',48]]);
moveCycle([['有名',41],['以后',48]]);
moveCycle([['冬天',34],['季',26],['不同',50]]);
moveCycle([['北',35],['街',24],['得',56,'dé'],['努力',57]]);
bins.forEach(bin=>bin.sort((a,b)=>a.serial-b.serial));
if(units.length!==60||bins.some(b=>b.length<8||b.length>9))throw Error('Study-unit allocation is incomplete');
const vocabTriple=v=>[v.hanzi,v.pinyin,v.meaning];
const rotate=(values,index)=>{const n=index%values.length;return [...values.slice(n),...values.slice(0,n)];};
function mcq(kind,prompt,options,explanation,index,audio){
  const correct=options[0],shifted=rotate(options,index);
  if(new Set(shifted).size!==shifted.length)throw Error('Repeated choice: '+prompt);
  const q={kind,prompt};if(audio!==undefined)q.audio=audio;
  Object.assign(q,{options:shifted,answer:shifted.indexOf(correct),explanation});return q;
}
function contexts(s,index){
  const audio=s.d.map(d=>d.zh).join(' ');
  const evidence=s.d.map(d=>d.vi).join(' ');
  return [
    mcq('listening','Nghe hội thoại rồi chọn câu trả lời: '+s.lq,s.lo,'Đối chiếu chi tiết nghe: '+evidence,index,audio),
    mcq('reading','Đọc đoạn hội thoại và trả lời. '+s.d.map(d=>d.zh).join(' ')+' Câu hỏi: '+s.rq,s.ro,'Thông tin trong bài: '+evidence,index+1)
  ];
}
function recall(v,index,pool){
  const meaning=v.meaning;
  const distractors=[];
  for(let step=1;step<pool.length&&distractors.length<3;step++){
    const m=pool[(index+step*7)%pool.length].meaning;
    if(m!==meaning&&!distractors.includes(m))distractors.push(m);
  }
  for(const other of reference.vocabulary){if(distractors.length===3)break;if(other.meaning!==meaning&&!distractors.includes(other.meaning))distractors.push(other.meaning);}
  // Bare polyphones and suffixes are tested in reading with the official pinyin visible.
  // Contextual listening remains in the authored dialogue questions.
  const readingOnly=new Set(['得','还','长','干','地','为','行','只','种','子','差']);
  const listening=index%2===0&&!readingOnly.has(v.hanzi);
  const prompt=listening?'Nghe từ và chọn nghĩa đúng.':'Chọn nghĩa đúng của mục từ: '+v.hanzi+' ('+v.pinyin+').';
  return mcq(listening?'listening':'reading',prompt,[meaning,...distractors],v.hanzi+' ['+v.pinyin+']: '+meaning+'. Đọc to rồi tự đặt một câu có ngữ cảnh.',index,listening?v.hanzi:undefined);
}
function example(s){
  const exampleIndexes={41:2,43:3,46:0,53:3,56:3,57:0};
  return s.d[exampleIndexes[units.indexOf(s)]??1];
}
function grammar(s){
  const d=example(s);
  return {pattern:s.pattern,explanation:s.explanation,example:d.zh,pinyin:d.py,meaning:d.vi};
}
function writing(s){
  const masked=s.d.find(d=>d.zh.includes(s.character));
  if(!masked)throw Error('Character absent: '+s.title+' '+s.character);
  const sentence=example(s),keyword=s.words.find(w=>sentence.zh.includes(w))||s.character;
  if(!sentence.zh.includes(keyword))throw Error('Writing keyword absent: '+s.title);
  const translation=s.d.findLast(d=>d!==sentence);
  return [
    {prompt:'Viết: điền đúng một chữ Hán theo pinyin ('+s.reading+') vào câu: '+masked.zh.replace(s.character,'___'),answer:s.character,pinyin:s.reading,explanation:'Câu đầy đủ: '+masked.zh+' Nghĩa: '+masked.vi},
    {prompt:'Viết câu theo gợi ý: dùng “'+keyword+'”, diễn đạt đúng ý: '+sentence.vi,answer:sentence.zh,pinyin:sentence.py,explanation:'Câu mẫu: '+sentence.zh+' Ngữ pháp: '+s.pattern+'. Đây là bài luyện có hướng dẫn; có thể tự viết câu khác rồi đối chiếu với giáo viên.'},
    {prompt:'Viết lại bằng tiếng Trung: '+translation.vi,answer:translation.zh,pinyin:translation.py,explanation:'Đáp án mẫu trong bối cảnh: '+translation.zh+' Đọc thành tiếng để kiểm tra nhịp câu và thanh điệu.'}
  ];
}
const spaced=day=>[day-14,day-7,day-3,day-1].filter(d=>d>0);
const practice=s=>{const d=example(s);return {prompt:'Nói rồi viết bằng tiếng Trung: '+d.vi,answer:d.zh,pinyin:d.py,meaning:d.vi};};
function dailyTasks(s,review=false){return [
  (review?'10 phút: truy hồi':'10 phút: ôn')+' các ngày được nhắc trong lịch ôn, che đáp án và ghi từ chưa nhớ.',
  '15 phút: '+(review?'kiểm tra từ trong tuần theo hai chiều Hán–Việt và Việt–Hán.':'đọc từ mới, phân biệt Hán tự–pinyin–nghĩa; mỗi từ tự đặt một câu hoặc cụm từ phù hợp.'),
  '15 phút: đọc cấu trúc “'+s.pattern+'”; đổi chủ ngữ, thời gian và địa điểm để nói ba câu mới.',
  '15 phút: nghe hội thoại hai lần khi che chữ; lần một nắm ý chính, lần hai ghi người, thời gian, địa điểm và lý do; sau đó mới xem bản chép.',
  '10 phút: làm bài đọc và bài viết trước khi mở đáp án, viết tay thêm các chữ đã nhầm.',
  '10 phút: đóng vai hai nhân vật, ghi âm bài nói 60–90 giây về “'+s.title.toLowerCase()+'”; nghe lại, đánh dấu thanh điệu hoặc chỗ dừng sai.',
  '5 phút: ghi sổ lỗi theo nhóm từ vựng/ngữ pháp/nghe/đọc/viết; hẹn ôn lại sau 1, 3, 7 và 14 ngày. Nếu chưa đạt 80% câu luyện, dành buổi bù bài để làm lại.'
];}
const lessons=[];
for(let week=1;week<=12;week++){
  const studied=[];
  for(let weekday=0;weekday<5;weekday++){
    const index=(week-1)*5+weekday,s=units[index],day=(week-1)*7+weekday+1,pool=bins[index];
    const lesson={day,week,title:s.title,objective:'Vận dụng '+s.pattern+' để trao đổi về '+s.title.toLowerCase()+'; học '+pool.length+' mục từ và kiểm tra nghe, đọc, viết theo ngữ cảnh.',vocab:pool.map(vocabTriple),practice:practice(s),content:{minutes:80,kind:'lesson',grammar:[grammar(s)],dialogue:s.d,exercises:writing(s),quiz:[...contexts(s,index),...pool.map((v,j)=>recall(v,index+j,pool))],reviewDays:spaced(day),tasks:dailyTasks(s)}};
    lessons.push(lesson);studied.push(lesson);
  }
  const weeklyPool=bins.slice((week-1)*5,week*5).flat();
  for(let review=0;review<2;review++){
    const day=(week-1)*7+6+review,seed=units[(week-1)*5+(review?4:2)];
    const targets=weeklyPool.filter((_,i)=>i%2===review);
    lessons.push({day,week,title:(review?'Truy hồi và bù bài: ':'Ôn tích hợp: ')+weekNames[week-1],objective:'Truy hồi '+targets.length+' mục từ trong tuần; tự nói một đoạn, đọc hiểu chi tiết và sửa lỗi trước khi học tuần mới.',vocab:[],practice:practice(seed),content:{minutes:75,kind:'review',grammar:studied.map((_,i)=>grammar(units[(week-1)*5+i])),dialogue:seed.d,exercises:[...writing(seed),...writing(units[(week-1)*5+(review?3:0)]).slice(0,2)],quiz:[...contexts(seed,day),...targets.map((v,i)=>recall(v,i+review,weeklyPool))],reviewDays:spaced(day),tasks:dailyTasks(seed,true)}});
  }
}

function finalReview(day,title,seedIndexes,focus){
  const seed=units[seedIndexes[0]],selected=seedIndexes.map(i=>units[i]);
  lessons.push({day,week:13,title,objective:focus,vocab:[],practice:practice(seed),content:{minutes:80,kind:'review',grammar:selected.map(grammar),dialogue:seed.d,exercises:selected.flatMap(writing),quiz:selected.flatMap((s,i)=>contexts(s,day+i)),reviewDays:spaced(day),tasks:[...dailyTasks(seed,true),'Mục tiêu buổi tổng ôn: '+focus+' Đọc lại sổ lỗi; giải thích vì sao đáp án đúng và vì sao từng phương án còn lại sai.']}});
}
function mock(day,number,from){
  const selection=units.slice(from,from+30),readingSelection=units.slice(from===0?30:0,from===0?60:30);
  // Mocks remix learned contexts without presenting transcript in the listening prompt.
  const listening=selection.map((s,i)=>contexts(s,number*31+i)[0]),reading=readingSelection.map((s,i)=>contexts(s,number*31+i)[1]);
  const exercises=[...readingSelection.slice(0,5).map(s=>writing(s)[0]),...readingSelection.slice(5,10).map(s=>writing(s)[1])];
  const readingSeed=readingSelection[0];
  lessons.push({day,week:13,title:'Đề luyện HSK3 số '+number+' · 78 phút',objective:'Tự đánh giá 30 câu nghe, 30 câu đọc và 10 câu viết có hướng dẫn; phân tích lỗi để xác định phần cần học tiếp.',vocab:[],practice:practice(readingSeed),content:{minutes:78,kind:'mock',grammar:[{pattern:'Hướng dẫn luyện đề HSK3',explanation:'Đề ứng dụng tự biên soạn theo số lượng 30 nghe + 30 đọc + 10 viết. Phần viết câu dùng tình huống bằng chữ thay hình ảnh; chấm theo câu mẫu, không chấm mọi đáp án mở. Các bối cảnh đã học được phối lại để luyện tốc độ; đây không phải đề dự đoán điểm chứng chỉ.',example:readingSeed.d[1].zh,pinyin:readingSeed.d[1].py,meaning:readingSeed.d[1].vi}],dialogue:readingSeed.d,exercises,quiz:[...listening,...reading],reviewDays:spaced(day),tasks:[
    '78 phút: bấm Bắt đầu đề, che tài liệu và làm liên tục. Nghe khoảng 23 phút, dành 5 phút rà phần nghe, đọc 30 phút, viết 20 phút. Đồng hồ ứng dụng tính tổng thời gian; tự chuyển phần theo các mốc này.',
    '30 câu nghe: nghe trước khi xem chữ; mỗi câu nghe tối đa hai lần, chọn đáp án theo nội dung thực sự nghe được.',
    '30 câu đọc: xác định câu hỏi trước, tìm bằng chứng trong đoạn; phân biệt thời gian, số lượng, nguyên nhân và ý định.',
    '10 câu viết: năm câu điền một chữ theo pinyin, năm câu viết theo từ và tình huống gợi ý. Viết tay riêng nếu muốn luyện nhớ mặt chữ.',
    'Sau khi nộp: xem kết quả từng kỹ năng, ghi tất cả câu sai/bỏ trống vào sổ lỗi. Mục tiêu luyện tập là từ 80% và không kỹ năng nào dưới 70%; đây là mục tiêu tự học, không phải ngưỡng điểm thi chính thức.',
    'Sau phần chữa đề, ghi âm bài nói hai phút kể một trải nghiệm và một kế hoạch; tự kiểm tra mạch kể, từ nối và cách dùng thời gian.'
  ]}});
}
finalReview(85,'Tổng ôn trước đề 1',[2,6,12,18,23,31],'Phân biệt so sánh, bổ ngữ kết quả/khả năng, 把/被, điều kiện 只要/只有; tập đọc không phụ thuộc pinyin.');
mock(86,1,0);
finalReview(87,'Chữa đề và sửa lỗi có mục tiêu',[4,13,19,27,37,43],'Dựa trên đề 1, chọn hai kỹ năng yếu nhất; làm lại câu sai không nhìn đáp án và giải thích bằng chứng.');
finalReview(88,'Củng cố nghe–đọc–viết–nói',[30,34,40,44,49,55],'Nghe lấy chi tiết, đọc suy luận có căn cứ, điền chữ đúng thanh/âm và viết câu đủ chủ ngữ–vị ngữ.');
finalReview(89,'Tổng ôn và chuẩn bị đề cuối',[45,48,51,53,57,59],'Tự nói 2 phút, ôn từ theo sổ lỗi, dùng từ nối kể quá khứ và trình bày kế hoạch; kiểm tra thói quen làm bài theo giờ.');
mock(90,2,30);
const course={id:'hsk3-90',name:'HSK3 trong 90 ngày',description:'Khóa 90 ngày nối tiếp HSK2 theo danh mục HSK 3.0 cấp 3: thêm đúng 500 mục từ (501–1000), nâng vốn từ tích lũy lên 1.000 mục cùng HSK1 và HSK2. Mỗi ngày 75–80 phút, 12 tuần đầu học 5 buổi từ mới và 2 buổi ôn/truy hồi; sáu ngày cuối tổng ôn, chữa lỗi và làm hai đề 78 phút. Luyện nghe–nói–đọc–viết bằng hội thoại, ngữ pháp tiếng Việt và tình huống thực tế. Đề luyện có 30 nghe, 30 đọc, 5 điền chữ và 5 viết câu có hướng dẫn. Hoàn thành khóa hoặc điểm ứng dụng không bảo đảm chứng chỉ hay kết quả kỳ thi chính thức.',days:90,standard:reference.standard,sources:['https://www.chinesetest.cn/HSK/3','https://www.chinesetest.cn/syllabus',reference.source,'https://hsk-sample-1409982902.cos.ap-beijing.myqcloud.com/HSK3.0.zip'],competencies:weekNames.map(name=>'Giao tiếp, nghe hiểu và viết trong chủ đề: '+name.toLowerCase()+'.'),vocabularyCount:500,cumulativeVocabularyCount:1000,studyWeeks:12};
const output={course,lessons};
fs.writeFileSync(path.join(root,'data/hsk3-90.json'),JSON.stringify(output,null,2)+'\n','utf8');
console.log(JSON.stringify({days:lessons.length,studyDays:units.length,newVocabulary:bins.flat().length,grammarPatterns:new Set(units.map(s=>s.pattern)).size,maxContentChars:Math.max(...lessons.map(l=>JSON.stringify(l.content).length)),payloadBytes:Buffer.byteLength(JSON.stringify({curriculum:lessons}),'utf8')}));

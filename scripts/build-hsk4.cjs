'use strict';
// Nội dung do ứng dụng biên soạn; chỉnh các tình huống dưới đây rồi chạy lại builder.
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const units=[];
function u(title,words,pattern,explanation,dialogue,lq,lo,rq,ro){
  const d=dialogue.trim().split('\n').map(line=>{const [segmented,py,vi]=line.split('|');return {zh:segmented.replaceAll('/',''),py,vi,segments:segmented.split('/')};});
  if(d.length!==4||d.some(x=>!x.zh||!x.py||!x.vi))throw Error('Hội thoại chưa đủ: '+title);
  units.push({title,words:words.split(' '),pattern,explanation,d,lq,lo:lo.split('|'),rq,ro:ro.split('|')});
}
// Tuần 1: tự học, động cơ, kế hoạch và phản hồi.
u('Xác định đích học tập','目标 理想 信心 进步 基础 目的 过程 结果 能力 实现','既然…就…','既然 nêu một sự thật đã được chấp nhận; 就 dẫn đến quyết định phù hợp. Không dùng 既然 để đoán điều chưa biết.',`
你为什么报名这个课程？|Nǐ wèishénme bàomíng zhège kèchéng?|Vì sao bạn đăng ký khóa học này?
既然/已经决定了，/就/坚持学下去吧。|Jìrán yǐjīng juédìng le, jiù jiānchí xué xiàqu ba.|Đã quyết định rồi thì hãy kiên trì học tiếp.
我想能用汉语介绍自己的工作。|Wǒ xiǎng néng yòng Hànyǔ jièshào zìjǐ de gōngzuò.|Tôi muốn có thể giới thiệu công việc bằng tiếng Trung.
那就先从工作中常用的表达开始。|Nà jiù xiān cóng gōngzuò zhōng cháng yòng de biǎodá kāishǐ.|Vậy hãy bắt đầu từ các cách diễn đạt thường dùng trong công việc.`, 'Người học muốn giới thiệu điều gì?','自己的工作|中国的历史|学校的建筑','朋友建议从什么开始？','工作中常用的表达|最难的古诗|所有的汉字');
u('Tách mục tiêu thành bước nhỏ','计划 安排 步骤 阶段 逐渐 任务 完成 及时 效率','先…然后…最后…','Các trạng từ này tổ chức quy trình theo thứ tự. 先 đứng trước bước đầu, 最后 đặt trước bước kết thúc.',`
一千个新词怎么学得完？|Yì qiān ge xīn cí zěnme xué de wán?|Làm sao học hết một nghìn từ mới?
先/分成小组，/然后/每天学习，/最后/集中复习。|Xiān fēn chéng xiǎozǔ, ránhòu měitiān xuéxí, zuìhòu jízhōng fùxí.|Trước chia thành nhóm nhỏ, sau học hằng ngày, cuối cùng ôn tập trung.
我每天大概能学十二个词。|Wǒ měitiān dàgài néng xué shí'èr ge cí.|Mỗi ngày tôi có thể học khoảng mười hai từ.
周末留两天检查，不要只学不复习。|Zhōumò liú liǎng tiān jiǎnchá, bú yào zhǐ xué bù fùxí.|Cuối tuần dành hai ngày kiểm tra, đừng chỉ học mà không ôn.`, 'Mỗi ngày người học dự kiến học bao nhiêu từ?','十二个左右|一百个|一个','周末应该做什么？','检查和复习|学习所有新词|完全停止练习');
u('Phân biệt hiểu và dùng được','理解 掌握 熟悉 熟练 知识 技能 实际 经验 运用','不光…还…','不光…还… bổ sung yêu cầu thứ hai lên yêu cầu thứ nhất. Hai vế cần song song về vai trò ngữ pháp.',`
这些词我都认识，为什么不会说？|Zhèxiē cí wǒ dōu rènshi, wèishénme bú huì shuō?|Tôi nhận ra các từ này, sao vẫn không nói được?
学词/不光/要看懂，/还/要在实际交流中使用。|Xué cí bùguāng yào kàn dǒng, hái yào zài shíjì jiāoliú zhōng shǐyòng.|Học từ không chỉ cần hiểu khi đọc, còn phải dùng trong giao tiếp thực tế.
我可以先跟同学讨论一个话题。|Wǒ kěyǐ xiān gēn tóngxué tǎolùn yí ge huàtí.|Tôi có thể thảo luận một chủ đề với bạn trước.
对，遇到不会的表达就记下来。|Duì, yùdào bú huì de biǎodá jiù jì xiàlai.|Đúng, gặp cách diễn đạt chưa biết thì ghi lại.`, 'Người học gặp khó khăn gì?','认识词但不会说|看不清课本|没有词典','朋友强调什么？','在交流中使用词语|只背词语的顺序|完全不看文字');
u('Quản lý sự tập trung','注意 集中 精神 干扰 压力 放松 坚持 放弃 浪费','与其…不如…','与其 đưa ra phương án kém phù hợp hơn; 不如 giới thiệu lựa chọn được khuyên. Hai vế so sánh cùng một vấn đề.',`
我一边学习一边看消息，进度很慢。|Wǒ yìbiān xuéxí yìbiān kàn xiāoxi, jìndù hěn màn.|Tôi vừa học vừa xem tin nhắn nên tiến độ chậm.
与其/一直看手机，/不如/先专心学习半小时。|Yǔqí yìzhí kàn shǒujī, bùrú xiān zhuānxīn xuéxí bàn xiǎoshí.|Thay vì xem điện thoại suốt, chi bằng tập trung học nửa giờ trước.
那我把手机放到另一个房间。|Nà wǒ bǎ shǒujī fàng dào lìng yí ge fángjiān.|Vậy tôi để điện thoại sang phòng khác.
休息的时候再看消息就行。|Xiūxi de shíhou zài kàn xiāoxi jiù xíng.|Lúc nghỉ hãy xem tin nhắn là được.`, 'Bạn khuyên tập trung học bao lâu?','半小时|三小时|五分钟','学习时手机准备放在哪里？','另一个房间|书桌上|口袋里');
u('Nhận xét và điều chỉnh cách học','建议 意见 改进 改正 错误 正确 适合 适应 方法 方式','并不是…而是…','并不是 phủ định một cách hiểu; 而是 thay bằng cách giải thích chính xác. Không dùng 而是 như từ nối bổ sung.',`
听不懂是不是说明我没有能力？|Tīng bù dǒng shì bu shì shuōmíng wǒ méiyǒu nénglì?|Không nghe hiểu có nghĩa là tôi không có khả năng à?
并不是/你没有能力，/而是/练习的方法需要改进。|Bìng bú shì nǐ méiyǒu nénglì, ér shì liànxí de fāngfǎ xūyào gǎijìn.|Không phải bạn không có khả năng mà là cách luyện cần cải thiện.
我以前总是先看文字再听。|Wǒ yǐqián zǒngshì xiān kàn wénzì zài tīng.|Trước đây tôi luôn xem chữ rồi mới nghe.
试试先听两遍，再看文字找原因。|Shìshi xiān tīng liǎng biàn, zài kàn wénzì zhǎo yuányīn.|Hãy thử nghe hai lượt trước, rồi xem chữ tìm nguyên nhân.`, 'Người học trước đây làm gì trước?','看文字|录音|回答问题','朋友认为需要改变什么？','练习方法|学习目标|老师的语言');
// Tuần 2: quan hệ, cảm xúc và giao tiếp.
u('Ấn tượng và tính cách','性格 印象 优点 缺点 活泼 开朗 严肃 温柔 幽默','虽然…却…','虽然 thừa nhận một đặc điểm, 却 nhấn kết quả trái dự đoán; 却 đứng sau chủ ngữ trong vế sau.',`
新同事看起来很严肃，你怕他吗？|Xīn tóngshì kàn qǐlai hěn yánsù, nǐ pà tā ma?|Đồng nghiệp mới trông nghiêm túc, bạn sợ anh ấy không?
他/虽然/不常说话，/却/很愿意帮助别人。|Tā suīrán bù cháng shuōhuà, què hěn yuànyì bāngzhù biéren.|Anh ấy tuy ít nói nhưng rất sẵn lòng giúp người khác.
原来不能只看第一印象。|Yuánlái bù néng zhǐ kàn dì yī yìnxiàng.|Hóa ra không thể chỉ nhìn ấn tượng đầu.
对，相处久了才能了解一个人。|Duì, xiāngchǔ jiǔ le cái néng liǎojiě yí ge rén.|Đúng, ở cùng lâu mới hiểu được một người.`, 'Đồng nghiệp mới có điểm gì tốt?','愿意帮助别人|每天请大家吃饭|从不工作','怎样才能更了解一个人？','多相处一段时间|只看照片|只问年龄');
u('Giải thích hiểu lầm','误会 解释 说明 原谅 道歉 抱歉 态度 诚实 诚恳','原来…','原来 dùng khi vừa phát hiện sự thật trước đó chưa biết. Không đồng nghĩa với 本来 chỉ trạng thái hoặc dự định ban đầu.',`
你昨天怎么没有回复我的消息？|Nǐ zuótiān zěnme méiyǒu huífù wǒ de xiāoxi?|Sao hôm qua bạn không trả lời tin nhắn của tôi?
原来/你发到旧号码了，/难怪/我没收到。|Yuánlái nǐ fā dào jiù hàomǎ le, nánguài wǒ méi shōu dào.|Hóa ra bạn gửi vào số cũ, thảo nào tôi không nhận được.
对不起，我以为你不愿意帮忙。|Duìbuqǐ, wǒ yǐwéi nǐ bú yuànyì bāngmáng.|Xin lỗi, tôi tưởng bạn không muốn giúp.
没关系，解释清楚就没有误会了。|Méi guānxi, jiěshì qīngchu jiù méiyǒu wùhuì le.|Không sao, giải thích rõ là hết hiểu lầm.`, 'Vì sao không nhận được tin?','发到了旧号码|手机坏了|故意不看','误会解决的关键是什么？','解释清楚|换一份工作|不再联系');
u('Lắng nghe trước khi phản hồi','沟通 交流 讨论 谈话 表达 表示 尊重 反对 赞成','无论…都…','无论 nêu các khả năng hoặc phạm vi bao quát; 都 khẳng định kết quả không thay đổi. Dùng từ nghi vấn hoặc lựa chọn trong vế đầu.',`
开会时有人反对我的意见，我很生气。|Kāihuì shí yǒurén fǎnduì wǒ de yìjiàn, wǒ hěn shēngqì.|Trong cuộc họp có người phản đối ý tôi nên tôi bực.
无论/别人说什么，/都/应该先听完再回答。|Wúlùn biéren shuō shénme, dōu yīnggāi xiān tīng wán zài huídá.|Dù người khác nói gì cũng nên nghe hết rồi trả lời.
也许他担心的是时间不够。|Yěxǔ tā dānxīn de shì shíjiān bú gòu.|Có lẽ anh ấy lo không đủ thời gian.
你可以先问原因，再说明自己的想法。|Nǐ kěyǐ xiān wèn yuányīn, zài shuōmíng zìjǐ de xiǎngfǎ.|Bạn có thể hỏi lý do trước rồi giải thích ý mình.`, 'Người nói có cảm xúc gì trong cuộc họp?','生气|惊喜|害羞','朋友建议先做什么？','听完对方的话|马上反对|离开会议室');
u('Động viên người gặp khó khăn','鼓励 安慰 支持 感动 感激 失望 伤心 烦恼 困难','即使…也…','即使 đưa ra tình huống nhượng bộ giả định; 也 nói điều vẫn giữ nguyên. Phân biệt với 虽然 nêu sự thật đã có.',`
这次没通过面试，我想放弃了。|Zhè cì méi tōngguò miànshì, wǒ xiǎng fàngqì le.|Lần này không qua phỏng vấn, tôi muốn bỏ cuộc.
即使/这次没有成功，/也/能从中积累经验。|Jíshǐ zhè cì méiyǒu chénggōng, yě néng cóng zhōng jīlěi jīngyàn.|Dù lần này chưa thành công vẫn có thể tích lũy kinh nghiệm từ đó.
我应该先整理哪些问题没答好。|Wǒ yīnggāi xiān zhěnglǐ nǎxiē wèntí méi dá hǎo.|Tôi nên tổng hợp câu nào trả lời chưa tốt trước.
需要练习的时候，我可以陪你。|Xūyào liànxí de shíhou, wǒ kěyǐ péi nǐ.|Khi cần luyện, tôi có thể tập cùng bạn.`, 'Vì sao người nói thất vọng?','没有通过面试|丢了钱包|错过火车','朋友提供什么帮助？','陪他练习|替他参加面试|替他辞职');
u('Giữ lời hứa và ranh giới','承诺 答应 约定 信任 责任 负责 拒绝 勉强','不是…就…','不是…就… giới thiệu hai khả năng thay thế trong phạm vi đang nói; tránh dùng khi thực tế có nhiều lựa chọn chưa nêu.',`
星期六你能帮我搬家吗？|Xīngqīliù nǐ néng bāng wǒ bānjiā ma?|Thứ bảy bạn giúp tôi chuyển nhà được không?
我/那天/不是加班，/就是/去医院陪家人。|Wǒ nà tiān bú shì jiābān, jiù shì qù yīyuàn péi jiārén.|Hôm đó tôi hoặc tăng ca, hoặc đến bệnh viện với người nhà.
那我找别人，不勉强你。|Nà wǒ zhǎo biéren, bù miǎnqiǎng nǐ.|Vậy tôi tìm người khác, không ép bạn.
谢谢理解，星期日我可以帮你整理。|Xièxie lǐjiě, xīngqīrì wǒ kěyǐ bāng nǐ zhěnglǐ.|Cảm ơn đã hiểu, chủ nhật tôi có thể giúp bạn sắp đồ.`, 'Người bạn có thể giúp vào ngày nào?','星期日|星期六早上|星期五晚上','听到对方有事，搬家的人怎么做？','找别人帮忙|要求他请假|取消所有安排');
// Tuần 3: nhà ở và sinh hoạt độc lập.
u('So sánh phương án thuê nhà','租 房租 押金 合同 费用 设备 家具 条件 位置 面积','一方面…另一方面…','Hai cụm chia hai mặt cùng được cân nhắc; mỗi vế cần một ý hoàn chỉnh, không nhất thiết đối lập.',`
你决定租哪套房子？|Nǐ juédìng zū nǎ tào fángzi?|Bạn quyết định thuê căn nào?
一方面/要考虑房租，/另一方面/也要看交通。|Yì fāngmiàn yào kǎolǜ fángzū, lìng yì fāngmiàn yě yào kàn jiāotōng.|Một mặt phải cân nhắc tiền thuê, mặt khác cũng phải xem giao thông.
第二套贵一点，可是走路就能到公司。|Dì èr tào guì yìdiǎn, kěshì zǒulù jiù néng dào gōngsī.|Căn thứ hai đắt hơn chút nhưng đi bộ là đến công ty.
把交通费也算进去，再比较吧。|Bǎ jiāotōngfèi yě suàn jìnqu, zài bǐjiào ba.|Hãy tính cả chi phí đi lại rồi so sánh.`, 'Căn thứ hai có lợi thế nào?','离公司近|完全免费|面积最大','朋友建议把什么算进去？','交通费|旅游费|学费');
u('Xử lý thiết bị hỏng','修理 维修 坏 损坏 故障 电器 插头 开关 电梯','把 + tân ngữ + động từ + 好','把 đưa vật xác định lên trước động từ; 好 diễn đạt kết quả làm xong hoặc sửa tốt. Không dùng 把 chỉ với động từ đơn.',`
空调又不工作了，要换新的吗？|Kōngtiáo yòu bù gōngzuò le, yào huàn xīn de ma?|Điều hòa lại không chạy, phải thay mới à?
师傅/说/今天下午/能/把空调/修好。|Shīfu shuō jīntiān xiàwǔ néng bǎ kōngtiáo xiū hǎo.|Thợ nói chiều nay có thể sửa xong điều hòa.
那我下午在家等他。|Nà wǒ xiàwǔ zài jiā děng tā.|Vậy chiều tôi ở nhà chờ.
先别碰插头，等专业人员来检查。|Xiān bié pèng chātóu, děng zhuānyè rényuán lái jiǎnchá.|Đừng động phích cắm, chờ người chuyên môn đến kiểm tra.`, 'Thợ dự kiến sửa lúc nào?','今天下午|明天晚上|下周一','等待时应该怎样做？','不碰插头，等人检查|自己拆开空调|马上购买新房');
u('Thống nhất việc nhà','家务 分工 整理 收拾 清理 垃圾 厨房 阳台 窗户','由 + người + 负责','由 giới thiệu bên đảm nhiệm hoặc thực hiện công việc. Cụm 由…负责 là cách phân công rõ trách nhiệm.',`
家里总是很乱，我们怎么分工？|Jiā lǐ zǒngshì hěn luàn, wǒmen zěnme fēngōng?|Nhà luôn bừa, chúng ta chia việc thế nào?
厨房/由我负责，/客厅/由你负责。|Chúfáng yóu wǒ fùzé, kètīng yóu nǐ fùzé.|Bếp do tôi phụ trách, phòng khách do bạn phụ trách.
没问题，倒垃圾呢？|Méi wèntí, dào lājī ne?|Không vấn đề, còn đổ rác?
我们轮流做，谁下楼谁带出去。|Wǒmen lúnliú zuò, shéi xià lóu shéi dài chūqu.|Chúng ta thay nhau làm, ai xuống nhà thì mang ra.`, 'Người trả lời nhận việc gì?','负责厨房|负责客厅|负责修电梯','垃圾准备怎么处理？','轮流带出去|一直放在门口|每天请客人来倒');
u('Đọc quy định khu dân cư','规定 规则 禁止 允许 遵守 影响 邻居 噪声 通知','不得 + động từ','不得 trong thông báo nghĩa là không được phép, sắc thái trang trọng hơn 不能. Không nhầm với 得不得 trong bổ ngữ khả năng.',`
电梯旁边贴了什么通知？|Diàntī pángbiān tiē le shénme tōngzhī?|Cạnh thang máy dán thông báo gì?
晚上/十点以后/不得/大声播放音乐。|Wǎnshang shí diǎn yǐhòu bùdé dàshēng bōfàng yīnyuè.|Sau mười giờ tối không được mở nhạc lớn.
原来是为了避免影响邻居休息。|Yuánlái shì wèile bìmiǎn yǐngxiǎng línjū xiūxi.|Hóa ra để tránh ảnh hưởng hàng xóm nghỉ ngơi.
对，有聚会也要注意音量。|Duì, yǒu jùhuì yě yào zhùyì yīnliàng.|Đúng, có tiệc cũng phải chú ý âm lượng.`, 'Quy định áp dụng từ mấy giờ?','晚上十点|下午五点|早上八点','通知主要是为了什么？','避免影响邻居休息|鼓励举行聚会|要求大家买耳机');
u('Duy trì nếp sinh hoạt','规律 习惯 日常 状态 保持 改变 适当 充足 熬夜','一旦…就…','一旦 nhấn lúc điều kiện bắt đầu xảy ra; 就 dẫn kết quả theo sau. Thường dùng cho hệ quả cần chú ý.',`
搬家以后，我每天都睡得很晚。|Bānjiā yǐhòu, wǒ měitiān dōu shuì de hěn wǎn.|Sau chuyển nhà, ngày nào tôi cũng ngủ muộn.
一旦/作息乱了，/就/容易影响第二天的状态。|Yídàn zuòxī luàn le, jiù róngyì yǐngxiǎng dì èr tiān de zhuàngtài.|Một khi nếp sinh hoạt đảo lộn thì dễ ảnh hưởng trạng thái ngày sau.
我决定十点以后不再看视频。|Wǒ juédìng shí diǎn yǐhòu bú zài kàn shìpín.|Tôi quyết định sau mười giờ không xem video nữa.
先坚持一周，再看看有没有变化。|Xiān jiānchí yì zhōu, zài kànkan yǒu méiyǒu biànhuà.|Hãy giữ một tuần trước rồi xem có thay đổi không.`, 'Người nói quyết định thay đổi gì?','十点以后不看视频|每天搬家|晚上不睡觉','朋友建议坚持多久再看效果？','一周|一天|一年');
// Tuần 4: học tập và nghiên cứu.
u('Chọn môn và đăng ký','课程 专业 选修 必修 报名 申请 学分 学历 毕业','根据 + cơ sở + kết luận','根据 nêu căn cứ có thể kiểm tra. Cụm này đứng trước hành động hoặc kết luận, khác với 因为 nêu nguyên nhân.',`
我应该选哪门课？|Wǒ yīnggāi xuǎn nǎ mén kè?|Tôi nên chọn môn nào?
根据/你的专业要求，/这门课/是必修课。|Gēnjù nǐ de zhuānyè yāoqiú, zhè mén kè shì bìxiūkè.|Căn cứ yêu cầu chuyên ngành, môn này là môn bắt buộc.
那摄影课可以下学期再选。|Nà shèyǐngkè kěyǐ xià xuéqī zài xuǎn.|Vậy môn nhiếp ảnh có thể chọn học kỳ sau.
记得先确认报名截止日期。|Jìde xiān quèrèn bàomíng jiézhǐ rìqī.|Nhớ xác nhận hạn đăng ký trước.`, 'Môn cần học trước thuộc loại nào?','必修课|旅游课|已经取消的课','报名以前需要确认什么？','截止日期|老师的住址|同学的生日');
u('Đặt câu hỏi có trọng tâm','提问 问题 答案 观点 重点 细节 举例 具体 抽象','到底 + câu nghi vấn','到底 nhấn mong muốn hiểu rõ sự thật hay lựa chọn. Đặt trước vị ngữ; không dùng như 最后 khi kể thứ tự.',`
这一段我看了三遍还是不懂。|Zhè yí duàn wǒ kàn le sān biàn háishi bù dǒng.|Đoạn này tôi đọc ba lượt vẫn không hiểu.
作者/到底/想说明/什么问题？|Zuòzhě dàodǐ xiǎng shuōmíng shénme wèntí?|Rốt cuộc tác giả muốn làm rõ vấn đề gì?
他在比较两种学习方法的效果。|Tā zài bǐjiào liǎng zhǒng xuéxí fāngfǎ de xiàoguǒ.|Tác giả đang so hiệu quả hai phương pháp học.
明白了，我先找出每段的主要观点。|Míngbai le, wǒ xiān zhǎo chū měi duàn de zhǔyào guāndiǎn.|Hiểu rồi, tôi tìm ý chính từng đoạn trước.`, 'Tác giả đang so sánh điều gì?','两种学习方法的效果|两个城市的天气|三家公司的价格','读者准备先找什么？','各段的主要观点|所有生词的字形|作者的电话号码');
u('Thực hiện khảo sát nhỏ','调查 研究 资料 信息 数据 统计 数量 比例 分析','通过…来…','通过 chỉ phương tiện hoặc quá trình; 来 dẫn mục đích muốn đạt. Cần phân biệt công cụ và kết quả.',`
怎么知道同学最需要哪种练习？|Zěnme zhīdào tóngxué zuì xūyào nǎ zhǒng liànxí?|Làm sao biết các bạn cần kiểu luyện nào nhất?
我们/通过问卷调查/来了解/大家的需要。|Wǒmen tōngguò wènjuàn diàochá lái liǎojiě dàjiā de xūyào.|Chúng ta dùng khảo sát phiếu hỏi để hiểu nhu cầu mọi người.
只问三个朋友够吗？|Zhǐ wèn sān ge péngyou gòu ma?|Chỉ hỏi ba người bạn đủ không?
不够，应该让不同班级的人都参加。|Bú gòu, yīnggāi ràng bùtóng bānjí de rén dōu cānjiā.|Không đủ, nên có người từ các lớp khác nhau tham gia.`, 'Nhóm định thu thập thông tin bằng cách nào?','问卷调查|猜测|考试分数','为什么不能只问三个朋友？','需要不同班级的人参加|朋友都不会写字|问卷只能写三题');
u('Trình bày báo cáo ngắn','报告 内容 结构 标题 段落 结论 总结 证明 证据','首先…其次…此外…','Các từ nối tổ chức lập luận theo các ý. 此外 bổ sung ý, không có nghĩa là phủ định ý trước.',`
我的报告有很多内容，但顺序很乱。|Wǒ de bàogào yǒu hěn duō nèiróng, dàn shùnxù hěn luàn.|Báo cáo tôi nhiều nội dung nhưng thứ tự rối.
首先/说明目的，/其次/介绍方法，/此外/还要分析结果。|Shǒuxiān shuōmíng mùdì, qícì jièshào fāngfǎ, cǐwài hái yào fēnxī jiéguǒ.|Trước nêu mục đích, tiếp giới thiệu phương pháp, ngoài ra cần phân tích kết quả.
最后再写结论，对吗？|Zuìhòu zài xiě jiélùn, duì ma?|Cuối cùng viết kết luận, đúng không?
对，结论要有前面的资料支持。|Duì, jiélùn yào yǒu qiánmiàn de zīliào zhīchí.|Đúng, kết luận cần có tư liệu phía trước hỗ trợ.`, 'Sau mục đích sẽ giới thiệu gì?','方法|个人爱好|课程价格','结论需要什么支持？','前面的资料|更大的标题|更多颜色');
u('Ôn thi và quản lý thời gian','考试 测试 成绩 分数 标准 复习 训练 检查 审查','来得及 / 来不及','来得及 cho biết còn đủ thời gian hoàn thành; 来不及 phủ định khả năng kịp giờ, khác với 没做完 kể kết quả.',`
还有十分钟，我来得及检查吗？|Hái yǒu shí fēnzhōng, wǒ lái de jí jiǎnchá ma?|Còn mười phút, tôi kịp kiểm tra không?
先/检查空着的题，/再看/来得及/修改哪些答案。|Xiān jiǎnchá kōng zhe de tí, zài kàn lái de jí xiūgǎi nǎxiē dá'àn.|Trước kiểm tra câu bỏ trống rồi xem còn kịp sửa đáp án nào.
我不能一直停在一道难题上。|Wǒ bù néng yìzhí tíng zài yí dào nántí shang.|Tôi không thể dừng mãi ở một câu khó.
对，先完成有把握的部分。|Duì, xiān wánchéng yǒu bǎwò de bùfen.|Đúng, hãy làm xong phần có chắc chắn trước.`, 'Còn bao nhiêu phút?','十分钟|二十分钟|一分钟','时间有限时先做什么？','完成有把握的部分|一直研究一道难题|马上放弃所有题');
// Tuần 5: ứng tuyển và môi trường làm việc.
u('Đọc thông tin tuyển dụng','招聘 职位 职业 行业 单位 企业 公司 组织 部门 条件','符合 + yêu cầu','符合 kết hợp với tiêu chuẩn, điều kiện hoặc thực tế; không dùng như 适合 để chỉ người phù hợp sở thích.',`
这份招聘信息要求什么？|Zhè fèn zhāopìn xìnxī yāoqiú shénme?|Thông tin tuyển dụng này yêu cầu gì?
申请人/的工作经验/必须/符合/岗位要求。|Shēnqǐngrén de gōngzuò jīngyàn bìxū fúhé gǎngwèi yāoqiú.|Kinh nghiệm làm việc của ứng viên phải đáp ứng yêu cầu vị trí.
我做过两年客户服务，可以申请吗？|Wǒ zuò guo liǎng nián kèhù fúwù, kěyǐ shēnqǐng ma?|Tôi từng làm dịch vụ khách hàng hai năm, có thể ứng tuyển không?
可以先把经历写清楚，再发给招聘人员。|Kěyǐ xiān bǎ jīnglì xiě qīngchu, zài fā gěi zhāopìn rényuán.|Có thể viết rõ kinh nghiệm rồi gửi cho người tuyển dụng.`, 'Ứng viên đã làm dịch vụ khách hàng bao lâu?','两年|两个月|十年','申请前应该准备什么？','写清楚工作经历|提前搬进公司|替公司发布广告');
u('Giới thiệu kinh nghiệm','简历 经历 经验 优势 特点 表现 面试 聘用','曾经 + động từ + 过','曾经 kết hợp với 过 nhấn trải nghiệm đã có trong quá khứ; không dùng để nói kế hoạch chưa thực hiện.',`
请介绍一下你的工作经验。|Qǐng jièshào yíxià nǐ de gōngzuò jīngyàn.|Xin giới thiệu kinh nghiệm làm việc của bạn.
我/曾经/在一家旅游公司/负责过/客户服务。|Wǒ céngjīng zài yì jiā lǚyóu gōngsī fùzé guo kèhù fúwù.|Tôi từng phụ trách dịch vụ khách hàng tại một công ty du lịch.
遇到投诉时，你一般怎么处理？|Yùdào tóusù shí, nǐ yìbān zěnme chǔlǐ?|Gặp khiếu nại bạn thường xử lý thế nào?
我先听清楚原因，再跟同事商量解决办法。|Wǒ xiān tīng qīngchu yuányīn, zài gēn tóngshì shāngliang jiějué bànfǎ.|Tôi nghe rõ lý do trước rồi bàn với đồng nghiệp cách giải quyết.`, 'Ứng viên từng làm ở loại công ty nào?','旅游公司|食品工厂|医院','处理投诉的第一步是什么？','听清楚原因|立刻拒绝|不让客户说话');
u('Xác nhận nhiệm vụ và giao tiếp nơi làm việc','上班 加班 出差 值班 办公 办公室 员工 职员','在…之前，先…','Cụm thời gian 之前 đánh dấu hạn trước hành động sau. 先 thể hiện bước cần làm đầu để tránh thiếu thông tin.',`
经理让我准备周五的会议。|Jīnglǐ ràng wǒ zhǔnbèi zhōuwǔ de huìyì.|Quản lý bảo tôi chuẩn bị cuộc họp thứ sáu.
在/开始准备/之前，/先/确认参加人数。|Zài kāishǐ zhǔnbèi zhīqián, xiān quèrèn cānjiā rénshù.|Trước khi bắt đầu chuẩn bị, hãy xác nhận số người tham gia.
还需要问会议室和设备的要求。|Hái xūyào wèn huìyìshì hé shèbèi de yāoqiú.|Cũng cần hỏi yêu cầu phòng họp và thiết bị.
对，写成清单就不容易漏掉。|Duì, xiě chéng qīngdān jiù bù róngyì lòu diào.|Đúng, viết thành danh sách thì ít bỏ sót.`, 'Cuộc họp diễn ra vào thứ mấy?','周五|周三|周日','开始准备前应先确认什么？','参加人数|所有人的家庭情况|下个月的天气');
u('Sắp xếp ưu tiên cho sự kiện','紧急 重要 必要 首先 其次 顺序 负责 处理','尽量 + động từ','尽量 nghĩa là cố gắng trong khả năng thực tế. Phân biệt với 尽管 là từ nối nhượng bộ.',`
明天有演出，今天有三件急事，我不知道先做哪件。|Míngtiān yǒu yǎnchū, jīntiān yǒu sān jiàn jíshì, wǒ bù zhīdào xiān zuò nǎ jiàn.|Mai có biểu diễn, hôm nay ba việc gấp, tôi không biết làm việc nào trước.
尽量/先确认/歌手和演员的到场时间。|Jǐnliàng xiān quèrèn gēshǒu hé yǎnyuán de dàochǎng shíjiān.|Hãy cố gắng xác nhận trước giờ đến của ca sĩ và diễn viên.
观众的问题我可以请同事一起处理。|Guānzhòng de wèntí wǒ kěyǐ qǐng tóngshì yìqǐ chǔlǐ.|Vấn đề của khán giả tôi có thể nhờ đồng nghiệp cùng xử lý.
把时间安排告诉大家，免得重复劳动。|Bǎ shíjiān ānpái gàosu dàjiā, miǎnde chóngfù láodòng.|Hãy cho mọi người biết lịch để tránh làm trùng.`, 'Việc nào được ưu tiên?','确认歌手和演员到场时间|买新的装饰|整理去年资料','观众的问题准备怎么处理？','请同事协助|完全不理|等到明年');
u('Bàn giao và nhận phản hồi','交接 文件 材料 修改 调整 审核 批准 完善','按照 + quy trình','按照 nêu quy tắc hoặc trình tự được làm theo. Danh từ phía sau là căn cứ cho hành động.',`
文件修改好了，可以直接发给客户吗？|Wénjiàn xiūgǎi hǎo le, kěyǐ zhíjiē fā gěi kèhù ma?|Sửa xong tài liệu rồi, có thể gửi thẳng khách hàng không?
请/按照流程/先交给负责人/审核。|Qǐng ànzhào liúchéng xiān jiāo gěi fùzérén shěnhé.|Xin theo quy trình gửi người phụ trách kiểm tra trước.
收到意见以后我再修改。|Shōudào yìjiàn yǐhòu wǒ zài xiūgǎi.|Nhận góp ý rồi tôi sửa tiếp.
最后保留一份确认过的版本。|Zuìhòu bǎoliú yí fèn quèrèn guo de bǎnběn.|Cuối cùng giữ lại một bản đã xác nhận.`, 'Tài liệu cần gửi ai trước?','负责人|所有客户|陌生人','最后应该保留哪一份？','确认过的版本|最早的草稿|已经删除的文件');
// Tuần 6: hợp tác, họp và giải quyết vấn đề.
u('Đề xuất trong cuộc họp','会议 议题 方案 提议 决定 讨论 参加 参与','要是…的话，就…','要是…的话 đặt điều kiện giả định; 就 mở kết quả dự kiến. Có thể bỏ 的话 mà nghĩa cơ bản không đổi.',`
活动报名的人比预计多，怎么办？|Huódòng bàomíng de rén bǐ yùjì duō, zěnme bàn?|Người đăng ký hoạt động nhiều hơn dự tính, làm sao?
要是/换一个大教室的话，/就/能让大家坐下。|Yàoshi huàn yí ge dà jiàoshì de huà, jiù néng ràng dàjiā zuò xià.|Nếu đổi phòng học lớn thì mọi người ngồi đủ.
设备能一起搬过去吗？|Shèbèi néng yìqǐ bān guòqu ma?|Thiết bị chuyển cùng sang được không?
我先问管理员，再通知参加者。|Wǒ xiān wèn guǎnlǐyuán, zài tōngzhī cānjiāzhě.|Tôi hỏi quản lý trước rồi thông báo người tham gia.`, 'Vì sao cần đổi phòng?','报名人数多了|原来的房间太冷|没有人报名','通知大家以前先问谁？','管理员|游客|厨师');
u('So sánh và lựa chọn giải pháp','选择 决策 比较 优点 缺点 成本 收益 风险','比起…，更…','比起 nêu đối tượng làm mốc; 更 đánh giá mức độ cao hơn trong phương án còn lại. Cần nói rõ tiêu chí so sánh.',`
我们选便宜的设备还是新的设备？|Wǒmen xuǎn piányi de shèbèi háishi xīn de shèbèi?|Ta chọn thiết bị rẻ hay thiết bị mới?
比起/价格，/我/更关心/设备是否稳定。|Bǐ qǐ jiàgé, wǒ gèng guānxīn shèbèi shìfǒu wěndìng.|So với giá, tôi quan tâm hơn thiết bị có ổn định không.
那先让大家试用，再看维修费用。|Nà xiān ràng dàjiā shìyòng, zài kàn wéixiū fèiyòng.|Vậy cho dùng thử rồi xem phí bảo trì.
这样比较才有根据。|Zhèyàng bǐjiào cái yǒu gēnjù.|So như vậy mới có căn cứ.`, 'Người nói quan tâm nhất điều gì?','设备是否稳定|包装的颜色|广告的大小','决定前准备怎么做？','试用并了解维修费用|只看价格|只听一个人的意见');
u('Phân công trong nhóm','团队 合作 配合 协助 共同 分别 独立 集体','各 + động từ + 各的…','各…各的… diễn đạt mỗi người tự thực hiện phần riêng. Khi cần phối hợp, phải nêu thêm điểm kết nối tránh hiểu là làm hoàn toàn tách rời.',`
大家各做各的，最后会不会接不上？|Dàjiā gè zuò gè de, zuìhòu huì bu huì jiē bu shang?|Mọi người làm riêng, cuối cùng có nối được không?
我们/各写各的部分，/但/每天/一起检查进度。|Wǒmen gè xiě gè de bùfen, dàn měitiān yìqǐ jiǎnchá jìndù.|Chúng ta mỗi người viết phần mình nhưng hằng ngày cùng kiểm tra tiến độ.
那我负责调查，你负责整理数据。|Nà wǒ fùzé diàochá, nǐ fùzé zhěnglǐ shùjù.|Vậy tôi khảo sát, bạn tổng hợp dữ liệu.
完成后交换检查，看看有没有矛盾。|Wánchéng hòu jiāohuàn jiǎnchá, kànkan yǒu méiyǒu máodùn.|Xong rồi đổi kiểm tra xem có mâu thuẫn không.`, 'Nhóm kiểm tra tiến độ bao lâu một lần?','每天|每年|从不检查','完成以后准备做什么？','交换检查|马上删除资料|不再讨论');
u('Giải thích nguyên nhân chậm trễ','延误 推迟 提前 进度 期限 因素 原因 导致','由于…，因此…','由于 nêu nguyên nhân khách quan; 因此 trình bày hệ quả. Không đảo hai vế khi quan hệ nhân quả ngược nhau.',`
报告为什么没有按时完成？|Bàogào wèishénme méiyǒu ànshí wánchéng?|Vì sao báo cáo chưa xong đúng hạn?
由于/部分资料还没收到，/因此/分析需要推迟。|Yóuyú bùfen zīliào hái méi shōu dào, yīncǐ fēnxī xūyào tuīchí.|Do chưa nhận một phần tư liệu nên cần lùi việc phân tích.
能不能先完成已经有资料的部分？|Néng bu néng xiān wánchéng yǐjīng yǒu zīliào de bùfen?|Có thể làm xong trước phần đã đủ tài liệu không?
可以，我今天先交这一部分。|Kěyǐ, wǒ jīntiān xiān jiāo zhè yí bùfen.|Được, hôm nay tôi nộp phần này trước.`, 'Nguyên nhân chậm là gì?','部分资料没有收到|电脑全部丢了|没有人会写字','今天准备先交什么？','已有资料的部分|空白的全部报告|明年的计划');
u('Thương lượng điều chỉnh kế hoạch','商量 协商 争取 接受 同意 不同意 折中 建议','除非…，否则…','除非 nêu điều kiện ngoại lệ cần có; 否则 nói hậu quả nếu không có điều kiện ấy. Không đổi thành điều kiện đủ 只要.',`
星期五一定能交吗？|Xīngqīwǔ yídìng néng jiāo ma?|Chắc chắn thứ sáu nộp được không?
除非/增加一个人帮忙，/否则/很难按时完成。|Chúfēi zēngjiā yí ge rén bāngmáng, fǒuzé hěn nán ànshí wánchéng.|Trừ khi thêm một người giúp, nếu không khó hoàn thành đúng giờ.
那我安排小林下午来协助。|Nà wǒ ānpái Xiǎo Lín xiàwǔ lái xiézhù.|Vậy tôi xếp Tiểu Lâm chiều đến hỗ trợ.
谢谢，我把需要他做的任务列出来。|Xièxie, wǒ bǎ xūyào tā zuò de rènwu liè chūlai.|Cảm ơn, tôi liệt kê các nhiệm vụ cần cậu ấy làm.`, 'Cần điều kiện gì để kịp hạn?','增加一个帮手|把报告变成广告|取消所有检查','谁下午来帮忙？','小林|经理的家人|客户本人');
// Tuần 7: di chuyển và du lịch.
u('Chuẩn bị chuyến đi','旅游 旅行 行程 路线 目的地 导游 护照 签证 手续','为了 + mục đích','为了 giới thiệu mục đích của hành động ở vế sau; không nhầm với 因为 chỉ nguyên nhân đã có.',`
你为什么提前一个月订票？|Nǐ wèishénme tíqián yí ge yuè dìng piào?|Sao bạn đặt vé sớm một tháng?
为了/避开假期高峰，/我们/提前安排好了行程。|Wèile bìkāi jiàqī gāofēng, wǒmen tíqián ānpái hǎo le xíngchéng.|Để tránh cao điểm kỳ nghỉ, chúng tôi đã sắp xếp lịch trước.
护照和签证都检查了吗？|Hùzhào hé qiānzhèng dōu jiǎnchá le ma?|Đã kiểm tra hộ chiếu và visa chưa?
检查过了，还把重要信息留了一份备份。|Jiǎnchá guo le, hái bǎ zhòngyào xìnxī liú le yí fèn bèifèn.|Đã kiểm tra, còn lưu một bản dự phòng thông tin quan trọng.`, 'Vì sao đặt sớm?','避开假期高峰|护照已经丢失|不想做任何准备','哪些证件已经检查过？','护照和签证|学生证和会员卡|驾驶证和银行卡');
u('Đổi vé khi kế hoạch thay đổi','航班 起飞 降落 机场 取消 改签 退票 延迟','不得不 + động từ','不得不 nghĩa là bị hoàn cảnh buộc phải làm; phủ định kép tạo nghĩa bắt buộc, khác với 不必 là không cần.',`
航班取消了，你们怎么办？|Hángbān qǔxiāo le, nǐmen zěnme bàn?|Chuyến bay hủy rồi, các bạn làm sao?
我们/不得不/改签/明天早上的航班。|Wǒmen bùdébù gǎiqiān míngtiān zǎoshang de hángbān.|Chúng tôi buộc phải đổi sang chuyến sáng mai.
酒店需要多住一晚吗？|Jiǔdiàn xūyào duō zhù yì wǎn ma?|Khách sạn cần ở thêm một đêm không?
需要，我先联系酒店确认房间。|Xūyào, wǒ xiān liánxì jiǔdiàn quèrèn fángjiān.|Có, tôi liên hệ khách sạn xác nhận phòng trước.`, 'Vé được đổi sang lúc nào?','明天早上|今天中午|下个月','下一步准备联系哪里？','酒店|学校食堂|图书馆');
u('Đi tàu và tìm đường','列车 站台 换乘 乘客 入口 出口 方向 距离 公里','沿着 + đường + động từ','沿着 chỉ di chuyển theo một đường hoặc mép; tân ngữ là tuyến đường, không phải đích đến.',`
去三号站台怎么走？|Qù sān hào zhàntái zěnme zǒu?|Đến sân ga số ba đi thế nào?
沿着/这条通道/往前走，/到头/再右转。|Yánzhe zhè tiáo tōngdào wǎng qián zǒu, dào tóu zài yòu zhuǎn.|Đi thẳng dọc lối này, đến cuối rẽ phải.
需要再过一次检查吗？|Xūyào zài guò yí cì jiǎnchá ma?|Có cần kiểm tra một lần nữa không?
不用，但请提前看清楚车次和时间。|Búyòng, dàn qǐng tíqián kàn qīngchu chēcì hé shíjiān.|Không, nhưng hãy xem rõ số tàu và giờ trước.`, 'Đến cuối lối đi thì rẽ hướng nào?','右转|左转|往回走','乘车前要看清什么？','车次和时间|饭店的菜单|下一年的价格');
u('Trao đổi tại khách sạn','入住 退房 预订 房间 前台 行李 服务 设施','能否 + động từ','能否 là cách hỏi có thể hay không, thường dùng trong trao đổi lịch sự hoặc văn viết. Không ghép thêm 吗 sau câu hỏi lựa chọn này.',`
您好，我预订了两晚的房间。|Nín hǎo, wǒ yùdìng le liǎng wǎn de fángjiān.|Xin chào, tôi đặt phòng hai đêm.
请问/能否/安排/安静一点的房间？|Qǐngwèn néngfǒu ānpái ānjìng yìdiǎn de fángjiān?|Xin hỏi có thể xếp phòng yên tĩnh hơn một chút không?
可以，六楼有一间不靠马路的。|Kěyǐ, liù lóu yǒu yì jiān bú kào mǎlù de.|Được, tầng sáu có một phòng không sát đường.
谢谢，退房时间也请告诉我。|Xièxie, tuìfáng shíjiān yě qǐng gàosu wǒ.|Cảm ơn, xin cho tôi biết giờ trả phòng nữa.`, 'Phòng yên tĩnh ở tầng mấy?','六楼|一楼|九楼','客人还想了解什么？','退房时间|员工工资|房子的购买价格');
u('Kể trải nghiệm và rút kinh nghiệm','景点 风景 景色 经历 印象 难忘 收获 遗憾','早知道…就…了','早知道 biểu đạt tiếc nuối về việc đã xảy ra; vế sau nêu lựa chọn lẽ ra đã làm nếu biết trước.',`
这次旅行有什么遗憾？|Zhè cì lǚxíng yǒu shénme yíhàn?|Chuyến đi có gì tiếc không?
早知道/博物馆星期一休息，/就/星期日去了。|Zǎo zhīdào bówùguǎn xīngqīyī xiūxi, jiù xīngqīrì qù le.|Biết sớm bảo tàng nghỉ thứ hai thì đã đi chủ nhật.
不过你不是去了附近的公园吗？|Búguò nǐ bú shì qù le fùjìn de gōngyuán ma?|Nhưng bạn đã đến công viên gần đó phải không?
是啊，那里的景色也让我很难忘。|Shì a, nàli de jǐngsè yě ràng wǒ hěn nánwàng.|Đúng, cảnh ở đó cũng khiến tôi khó quên.`, 'Bảo tàng nghỉ ngày nào?','星期一|星期日|每天','没进博物馆以后去了哪里？','附近的公园|机场|公司');
// Tuần 8: mua sắm và tiêu dùng.
u('Đọc quảng cáo có điều kiện','广告 宣传 促销 优惠 折扣 商品 产品 品牌 质量','只有…才…','只有 nêu điều kiện cần; 才 giới hạn kết quả vào trường hợp đủ điều kiện ấy. Không thay bằng 只要 nếu muốn giữ nghĩa.',`
广告上说每个人都能打折吗？|Guǎnggào shang shuō měi ge rén dōu néng dǎzhé ma?|Quảng cáo nói ai cũng được giảm giá à?
只有/会员/才/能享受/这个折扣。|Zhǐyǒu huìyuán cái néng xiǎngshòu zhège zhékòu.|Chỉ hội viên mới được hưởng mức giảm này.
那我先看清楚活动说明。|Nà wǒ xiān kàn qīngchu huódòng shuōmíng.|Vậy tôi đọc kỹ điều kiện chương trình trước.
对，还要注意活动什么时候结束。|Duì, hái yào zhùyì huódòng shénme shíhou jiéshù.|Đúng, còn phải chú ý chương trình kết thúc khi nào.`, 'Ai hưởng mức giảm giá đó?','会员|所有游客|只有员工','买东西前还应注意什么？','活动结束时间|店长的爱好|明年的天气');
u('So sánh giá và chất lượng','价格 价值 便宜 昂贵 合理 划算 耐用 功能','不仅…而且…','不仅…而且… diễn đạt tăng tiến hoặc bổ sung đặc điểm. Khi hai vế khác chủ ngữ, 不仅 thường đặt trước chủ ngữ đầu.',`
为什么你选这款背包？|Wèishénme nǐ xuǎn zhè kuǎn bēibāo?|Vì sao bạn chọn mẫu ba lô này?
它/不仅/重量轻，/而且/防水效果也不错。|Tā bùjǐn zhòngliàng qīng, érqiě fángshuǐ xiàoguǒ yě búcuò.|Nó không chỉ nhẹ mà chống nước cũng khá tốt.
价格比那款高二十元。|Jiàgé bǐ nà kuǎn gāo èrshí yuán.|Giá cao hơn mẫu kia hai mươi tệ.
如果能用得久一点，我觉得值得。|Rúguǒ néng yòng de jiǔ yìdiǎn, wǒ juéde zhíde.|Nếu dùng lâu hơn thì tôi thấy đáng.`, 'Ba lô có ưu điểm gì?','轻而且防水|特别大而且免费|只能装书','两款背包的价差是多少？','二十元|两百元|两元');
u('Mua hàng qua mạng','网购 订单 下单 付款 支付 快递 包裹 收货','等…以后，再…','等…以后 nêu mốc cần xảy ra trước. 再 giới thiệu bước tiếp theo có chủ ý, không dùng 又 cho kế hoạch chưa xảy ra.',`
包裹到了，但我现在没空检查。|Bāoguǒ dào le, dàn wǒ xiànzài méi kòng jiǎnchá.|Gói hàng đến rồi nhưng giờ tôi chưa rảnh kiểm tra.
等/检查商品以后，/再/确认收货。|Děng jiǎnchá shāngpǐn yǐhòu, zài quèrèn shōuhuò.|Chờ kiểm tra hàng xong rồi xác nhận nhận hàng.
要是少了一件东西呢？|Yàoshi shǎo le yí jiàn dōngxi ne?|Nếu thiếu một món thì sao?
先拍照记录，再联系商家说明情况。|Xiān pāizhào jìlù, zài liánxì shāngjiā shuōmíng qíngkuàng.|Trước chụp ảnh ghi lại, rồi liên hệ người bán trình bày.`, 'Khi nào nên xác nhận nhận hàng?','检查商品以后|下单以前|付款以前','发现缺少商品先做什么？','拍照记录|立刻丢掉包裹|给陌生人密码');
u('Đổi trả và khiếu nại lịch sự','退货 换货 退款 投诉 售后 保修 证明 收据 发票','既…又…','既…又… liệt kê hai tính chất cùng tồn tại. Khi kèm mong muốn, mỗi vế nên song song: 既能…又能….',`
这台机器用了两天就坏了，我想换货。|Zhè tái jīqì yòng le liǎng tiān jiù huài le, wǒ xiǎng huànhuò.|Máy dùng hai ngày đã hỏng, tôi muốn đổi.
希望/这个办法/既能解决问题，/又能/节省双方的时间。|Xīwàng zhège bànfǎ jì néng jiějué wèntí, yòu néng jiéshěng shuāngfāng de shíjiān.|Mong cách này vừa giải quyết vấn đề vừa tiết kiệm thời gian hai bên.
请提供订单号和故障说明。|Qǐng tígōng dìngdānhào hé gùzhàng shuōmíng.|Xin cung cấp số đơn và mô tả lỗi.
好的，我把照片和购买记录一起发给您。|Hǎo de, wǒ bǎ zhàopiàn hé gòumǎi jìlù yìqǐ fā gěi nín.|Được, tôi gửi cả ảnh và ghi chép mua hàng.`, 'Khách muốn giải quyết thế nào?','换货|再买十台|放弃所有联系','商家要求提供什么？','订单号和故障说明|家庭成员名单|银行卡密码');
u('Tiêu dùng có kế hoạch','消费 节约 节省 浪费 需要 必需 预算 额外 数目','宁可…也不…','宁可…也不… biểu đạt lựa chọn ưu tiên dù có bất lợi; vế sau là điều kiên quyết tránh.',`
促销快结束了，要不要再买两件？|Cùxiāo kuài jiéshù le, yào bu yào zài mǎi liǎng jiàn?|Khuyến mại sắp hết, mua thêm hai món không?
我/宁可/少买一点，/也不/买用不上的东西。|Wǒ nìngkě shǎo mǎi yìdiǎn, yě bù mǎi yòng bu shang de dōngxi.|Tôi thà mua ít còn hơn mua thứ không dùng đến.
先列清单确实更容易控制预算。|Xiān liè qīngdān quèshí gèng róngyì kòngzhì yùsuàn.|Lập danh sách trước đúng là dễ kiểm soát ngân sách hơn.
省下的钱可以留给真正需要的东西。|Shěng xià de qián kěyǐ liú gěi zhēnzhèng xūyào de dōngxi.|Tiền tiết kiệm được có thể dành cho thứ thực sự cần.`, 'Người nói chọn cách mua thế nào?','少买但有用|越多越好|只买最贵的','列清单有什么作用？','更容易控制预算|能让所有商品免费|不需要检查价格');
// Tuần 9: sức khỏe, cảm giác và thể thao; luyện ngôn ngữ, không đưa chẩn đoán.
u('Mô tả triệu chứng cho bác sĩ','症状 咳嗽 头痛 肚子 难受 疼痛 体温 发烧 大夫','从…开始，一直…','从…开始 đặt mốc xuất hiện; 一直 mô tả sự kéo dài đến thời điểm đang xét. Nêu rõ mốc thay vì chỉ nói 很久.',`
哪里不舒服？什么时候开始的？|Nǎli bù shūfu? Shénme shíhou kāishǐ de?|Bạn khó chịu ở đâu, từ khi nào?
从/昨天晚上/开始，/我/一直咳嗽。|Cóng zuótiān wǎnshang kāishǐ, wǒ yìzhí késou.|Từ tối qua đến giờ tôi ho liên tục.
有没有量过体温？|Yǒu méiyǒu liáng guo tǐwēn?|Bạn đã đo nhiệt độ chưa?
量过，记录在这里，请您看看。|Liáng guo, jìlù zài zhèli, qǐng nín kànkan.|Đã đo, ghi ở đây, xin bác sĩ xem.`, 'Triệu chứng bắt đầu lúc nào?','昨天晚上|今天中午|上个月','病人把什么记录带来了？','体温记录|旅游照片|购物清单');
u('Hỏi rõ hướng dẫn chăm sóc','护士 检查 体检 药品 打针 医院 卫生 说明','是否 + mệnh đề','是否 diễn đạt có hay không; dùng trong câu hỏi gián tiếp sau 确认、请问. Không thêm 吗 vào câu hỏi trực tiếp có 是否.',`
医生说的注意事项我没记全。|Yīshēng shuō de zhùyì shìxiàng wǒ méi jì quán.|Tôi chưa ghi đủ những điều bác sĩ dặn.
请问/是否/需要/再预约一次检查？|Qǐngwèn shìfǒu xūyào zài yùyuē yí cì jiǎnchá?|Xin hỏi có cần đặt thêm một lần kiểm tra không?
请按照医生写的日期来，有疑问再向医生确认。|Qǐng ànzhào yīshēng xiě de rìqī lái, yǒu yíwèn zài xiàng yīshēng quèrèn.|Xin đến theo ngày bác sĩ ghi, có thắc mắc hãy xác nhận với bác sĩ.
好，我把问题列下来，免得忘记。|Hǎo, wǒ bǎ wèntí liè xiàlai, miǎnde wàngjì.|Được, tôi ghi câu hỏi lại để khỏi quên.`, 'Người bệnh muốn hỏi thêm điều gì?','是否要再次检查|医院有几层楼|护士的家庭地址','不清楚医疗说明时应该怎么做？','向医生确认|自己猜测|只问广告');
u('Áp lực và nhịp nghỉ','压力 紧张 烦恼 心情 放松 轻松 冷静 精神 困','越…越…','越…越… diễn đạt hai mức độ biến đổi liên quan. Cần hai phần có quan hệ, không dùng 更 trong cùng bổ ngữ mức độ.',`
我越着急，越容易出错。|Wǒ yuè zháojí, yuè róngyì chū cuò.|Tôi càng sốt ruột càng dễ sai.
任务/越多，/越要/把休息/安排好。|Rènwu yuè duō, yuè yào bǎ xiūxi ānpái hǎo.|Nhiệm vụ càng nhiều càng cần sắp xếp nghỉ hợp lý.
我先停五分钟，再检查最重要的部分。|Wǒ xiān tíng wǔ fēnzhōng, zài jiǎnchá zuì zhòngyào de bùfen.|Tôi dừng năm phút rồi kiểm tra phần quan trọng nhất.
如果长期难以应付，可以向专业人员寻求帮助。|Rúguǒ chángqī nányǐ yìngfu, kěyǐ xiàng zhuānyè rényuán xúnqiú bāngzhù.|Nếu lâu dài khó ứng phó, có thể tìm hỗ trợ từ người chuyên môn.`, 'Người nói định nghỉ bao lâu trước?','五分钟|五小时|一个月','任务越多，朋友越强调什么？','安排好休息|完全不休息|不再检查');
u('Lập kế hoạch vận động','健身 健身房 教练 动作 体重 力气 速度 训练','在…的同时，也…','同时 chỉ hai việc trong cùng giai đoạn; 也 bổ sung yêu cầu cùng cần chú ý, tránh hiểu là phải làm đúng cùng một giây.',`
我想提高跑步速度，每天都跑快一点好吗？|Wǒ xiǎng tígāo pǎobù sùdù, měitiān dōu pǎo kuài yìdiǎn hǎo ma?|Tôi muốn chạy nhanh hơn, ngày nào cũng tăng tốc được không?
在/练习速度的同时，/也/要注意/动作和休息。|Zài liànxí sùdù de tóngshí, yě yào zhùyì dòngzuò hé xiūxi.|Trong khi luyện tốc độ cũng phải chú ý động tác và nghỉ ngơi.
我先请教练看看我的计划。|Wǒ xiān qǐng jiàoliàn kànkan wǒ de jìhuà.|Tôi nhờ huấn luyện viên xem kế hoạch trước.
这样更适合你自己的情况。|Zhèyàng gèng shìhé nǐ zìjǐ de qíngkuàng.|Như vậy hợp tình trạng riêng của bạn hơn.`, 'Người học muốn cải thiện gì?','跑步速度|唱歌技巧|写字速度','准备请谁看计划？','教练|售票员|房东');
u('Tinh thần thể thao và thất bại','比赛 大赛 参赛 队员 队长 输 赢 打败 失败','尽管…，还是…','尽管 nhượng bộ sự thật; 还是 khẳng định kết quả vẫn xảy ra. Phân biệt 尽量 nghĩa là cố hết khả năng.',`
昨天的比赛你们赢了吗？|Zuótiān de bǐsài nǐmen yíng le ma?|Trận hôm qua các bạn thắng không?
尽管/最后输了，/我们/还是/为自己的进步高兴。|Jǐnguǎn zuìhòu shū le, wǒmen háishi wèi zìjǐ de jìnbù gāoxìng.|Dù cuối cùng thua, chúng tôi vẫn vui vì tiến bộ của mình.
下次会调整什么？|Xià cì huì tiáozhěng shénme?|Lần sau sẽ chỉnh gì?
先练习配合，再提高最后几分钟的判断。|Xiān liànxí pèihé, zài tígāo zuìhòu jǐ fēnzhōng de pànduàn.|Trước luyện phối hợp rồi cải thiện phán đoán những phút cuối.`, 'Nhóm cảm thấy thế nào dù thua?','为进步高兴|完全没有收获|决定不再合作','下次先加强哪方面？','配合|服装颜色|广告数量');
// Tuần 10: ẩm thực và dịch vụ.
u('Gọi món và nói nhu cầu','菜单 中餐 西餐 美食 口味 辣 咸 酸 甜 淡','稍微 + tính từ/động từ + 一点儿','稍微 và 一点儿 giảm mức độ yêu cầu cho lịch sự. Không dùng cho mức thay đổi rất lớn.',`
这道菜可以少放一点盐吗？|Zhè dào cài kěyǐ shǎo fàng yìdiǎn yán ma?|Món này có thể cho ít muối hơn không?
请/做得/稍微淡一点儿，/也/不要太辣。|Qǐng zuò de shāowēi dàn yìdiǎnr, yě bú yào tài là.|Xin làm nhạt hơn một chút, cũng đừng quá cay.
好的，汤里需要放辣椒吗？|Hǎo de, tāng lǐ xūyào fàng làjiāo ma?|Vâng, canh có cần ớt không?
汤里也不放，谢谢。|Tāng lǐ yě bú fàng, xièxie.|Canh cũng không cho, cảm ơn.`, 'Khách yêu cầu hương vị thế nào?','淡一点，不太辣|越咸越好|只要甜味','汤里要不要放辣椒？','不要|要很多|只放辣椒');
u('Mua thực phẩm và đo lượng','食品 食物 新鲜 葡萄 西红柿 斤 千克 克 数量','大约 / 左右','大约 đặt trước số, 左右 đặt sau số. Thường chọn một cách để diễn đạt ước lượng rõ ràng, tránh lặp dư.',`
晚餐四个人，需要买多少菜？|Wǎncān sì ge rén, xūyào mǎi duōshao cài?|Bữa tối bốn người cần mua bao nhiêu rau?
先/买/一千克左右的蔬菜，/再/看家里还有什么。|Xiān mǎi yì qiānkè zuǒyòu de shūcài, zài kàn jiā lǐ hái yǒu shénme.|Trước mua khoảng một ký rau rồi xem nhà còn gì.
这些西红柿很新鲜，要几个？|Zhèxiē xīhóngshì hěn xīnxiān, yào jǐ ge?|Cà chua tươi, lấy mấy quả?
买四个就够了，不要买得太多。|Mǎi sì ge jiù gòu le, bú yào mǎi de tài duō.|Mua bốn quả đủ rồi, đừng quá nhiều.`, 'Dự kiến mua khoảng bao nhiêu rau?','一千克|十千克|一百克','西红柿买几个？','四个|十四个|一个也不买');
u('Mô tả cách nấu','厨师 厨房 刀 切 烤 煮 炒 油 盐 汤','把…切成…','切成 biểu đạt kết quả sau khi cắt; 成 có thể nối với dạng hình, kích thước hoặc số phần.',`
土豆应该怎么准备？|Tǔdòu yīnggāi zěnme zhǔnbèi?|Khoai tây nên sơ chế thế nào?
先/把土豆/切成小块，/再/放进锅里。|Xiān bǎ tǔdòu qiē chéng xiǎo kuài, zài fàng jìn guō lǐ.|Trước cắt khoai thành miếng nhỏ rồi cho vào nồi.
大概要煮多长时间？|Dàgài yào zhǔ duō cháng shíjiān?|Cần nấu khoảng bao lâu?
按照这个做法，煮好以后再加一点盐。|Ànzhào zhège zuòfǎ, zhǔ hǎo yǐhòu zài jiā yìdiǎn yán.|Theo cách này, nấu xong rồi thêm chút muối.`, 'Khoai được cắt thành gì?','小块|细粉|完整的一整个','盐什么时候加？','煮好以后|买菜以前|切土豆以前');
u('Thanh toán và chia tiền','结账 现金 扫码 支付 零钱 收据 账单 免费 收费','一共 / 总共','一共、总共 đứng trước số hoặc tổng kết cả nhóm. Phải phân biệt tổng tiền với tiền mỗi người.',`
我们四个人，一共多少钱？|Wǒmen sì ge rén, yígòng duōshao qián?|Bốn người chúng tôi tổng bao nhiêu tiền?
一共/二百四十元，/每人/六十元。|Yígòng èr bǎi sìshí yuán, měi rén liùshí yuán.|Tổng hai trăm bốn mươi tệ, mỗi người sáu mươi tệ.
我先扫码付，大家再转给我。|Wǒ xiān sǎomǎ fù, dàjiā zài zhuǎn gěi wǒ.|Tôi quét mã trả trước rồi mọi người chuyển tôi.
请把收据留好，我们核对一下。|Qǐng bǎ shōujù liú hǎo, wǒmen héduì yíxià.|Xin giữ hóa đơn, chúng ta kiểm tra lại.`, 'Mỗi người trả bao nhiêu?','六十元|二百四十元|四十元','为什么要保留收据？','核对金额|用来订机票|当作身份证');
u('Phản hồi chất lượng dịch vụ','顾客 服务 态度 礼貌 满意 不满 等待 耐心','让 / 使 + người + cảm xúc','让 thường dùng trong khẩu ngữ; 使 trang trọng hơn. Sau tân ngữ cần diễn đạt tác động hoặc trạng thái.',`
你对这家餐厅的服务满意吗？|Nǐ duì zhè jiā cāntīng de fúwù mǎnyì ma?|Bạn hài lòng dịch vụ nhà hàng này không?
服务员/耐心的解释/让我们/感到很舒服。|Fúwùyuán nàixīn de jiěshì ràng wǒmen gǎndào hěn shūfu.|Cách giải thích kiên nhẫn của nhân viên khiến chúng tôi thoải mái.
虽然等得久了一点，但他说明了原因。|Suīrán děng de jiǔ le yìdiǎn, dàn tā shuōmíng le yuányīn.|Dù chờ hơi lâu, anh ấy đã giải thích lý do.
可以提出建议，帮助他们改进。|Kěyǐ tíchū jiànyì, bāngzhù tāmen gǎijìn.|Có thể nêu góp ý để họ cải thiện.`, 'Điều gì khiến khách thoải mái?','耐心的解释|很吵的音乐|不回答问题','对等待时间有什么看法？','稍长，但服务员说明了原因|完全没等|等了两天');
// Tuần 11: thành phố, tự nhiên và môi trường.
u('Thành phố và nông thôn','市区 郊区 农村 城市 家乡 首都 东部 西部 北部 南部','相比之下…','相比之下 nối nhận xét thứ hai sau một mốc so sánh đã nêu. Cần nói cùng tiêu chí để so sánh có nghĩa.',`
市区交通方便，但是房租比较高。|Shìqū jiāotōng fāngbiàn, dànshì fángzū bǐjiào gāo.|Trung tâm đi lại tiện nhưng thuê nhà khá cao.
相比之下，/郊区/安静得多，/房租/也低一些。|Xiāngbǐ zhī xià, jiāoqū ānjìng de duō, fángzū yě dī yìxiē.|So ra ngoại ô yên tĩnh hơn nhiều, tiền thuê cũng thấp hơn.
如果到公司只要半小时，我愿意住郊区。|Rúguǒ dào gōngsī zhǐ yào bàn xiǎoshí, wǒ yuànyì zhù jiāoqū.|Nếu đến công ty chỉ nửa giờ, tôi muốn ở ngoại ô.
那我们先实际走一遍路线。|Nà wǒmen xiān shíjì zǒu yí biàn lùxiàn.|Vậy ta đi thử tuyến thực tế trước.`, 'Ngoại ô có điểm gì được nhắc?','安静，房租较低|交通完全中断|比市区更吵','决定以前准备做什么？','实际走一遍路线|只看宣传图片|马上交一年的租金');
u('Thời tiết và biến đổi','气候 气温 温度 摄氏度 零下 高温 低温 降温 云','随着…，…','随着 chỉ sự thay đổi xảy ra cùng quá trình khác; phía sau thường là danh từ chỉ phát triển hoặc mệnh đề diễn biến.',`
最近早晚越来越凉了。|Zuìjìn zǎowǎn yuèláiyuè liáng le.|Gần đây sáng tối càng lúc càng mát.
随着/气温下降，/公园里/散步的人/也少了。|Suízhe qìwēn xiàjiàng, gōngyuán lǐ sànbù de rén yě shǎo le.|Theo nhiệt độ giảm, người đi dạo trong công viên cũng ít đi.
明天最低气温是多少？|Míngtiān zuìdī qìwēn shì duōshao?|Nhiệt độ thấp nhất mai bao nhiêu?
预报说是零下两摄氏度。|Yùbào shuō shì língxià liǎng shèshìdù.|Dự báo nói âm hai độ C.`, 'Dự báo nhiệt độ thấp nhất mai là bao nhiêu?','零下两摄氏度|零上二十度|三十摄氏度','气温下降后有什么变化？','散步的人少了|公园完全消失了|所有人都去游泳');
u('Giảm rác và tái sử dụng','环保 垃圾 塑料 袋子 污染 保护 减少 节约','少…，多…','Hai mệnh lệnh 少…多… cân đối hai hành vi đối nghịch. Sau 少、多 đặt động từ, khác với chỉ số lượng danh từ.',`
每次买东西都有很多塑料袋。|Měi cì mǎi dōngxi dōu yǒu hěn duō sùliàodài.|Mỗi lần mua đều có nhiều túi nhựa.
少用/一次性袋子，/多带/可以重复使用的包。|Shǎo yòng yí cì xìng dàizi, duō dài kěyǐ chóngfù shǐyòng de bāo.|Ít dùng túi một lần, thường mang túi có thể dùng lại.
我把购物袋放在门口，就不容易忘。|Wǒ bǎ gòuwùdài fàng zài ménkǒu, jiù bù róngyì wàng.|Tôi để túi mua hàng ở cửa thì khó quên.
从小事开始，也能减少垃圾。|Cóng xiǎoshì kāishǐ, yě néng jiǎnshǎo lājī.|Bắt đầu từ việc nhỏ cũng giảm được rác.`, 'Người nói đặt túi ở đâu để khỏi quên?','门口|公司楼顶|机场','对塑料袋提出什么建议？','少用一次性的袋子|每次买更多袋子|把袋子全扔到河里');
u('Bảo vệ cảnh quan chung','大自然 地球 森林 树林 海洋 江 植物 叶子 动物','除了…之外，还…','Cấu trúc cộng thêm một yếu tố vào tập đã có. Cần dùng 都 khi muốn bao gồm toàn bộ nhóm thay vì bổ sung.',`
去森林公园时要注意什么？|Qù sēnlín gōngyuán shí yào zhùyì shénme?|Đến công viên rừng cần chú ý gì?
除了/不乱扔垃圾之外，/还/要保护植物。|Chúle bú luàn rēng lājī zhī wài, hái yào bǎohù zhíwù.|Ngoài không xả rác còn phải bảo vệ cây cối.
不能为了拍照就折树枝。|Bù néng wèile pāizhào jiù zhé shùzhī.|Không thể vì chụp ảnh mà bẻ cành.
对，走规定的道路也比较安全。|Duì, zǒu guīdìng de dàolù yě bǐjiào ānquán.|Đúng, đi theo đường quy định cũng an toàn hơn.`, 'Ngoài không xả rác còn cần gì?','保护植物|带走所有树叶|随便生火','为什么建议走规定的道路？','比较安全|可以免费坐飞机|能取消门票');
u('Thảo luận lợi ích cộng đồng','公共 社会 全球 资源 作用 影响 好处 坏处','对…起到…作用','起到…作用 nói tác dụng cụ thể; 对 giới thiệu đối tượng chịu tác động. Cần dùng danh từ mô tả tác dụng như 帮助、保护.',`
社区为什么增加自行车停车位？|Shèqū wèishénme zēngjiā zìxíngchē tíngchēwèi?|Vì sao khu dân cư thêm chỗ xe đạp?
这/对鼓励短途骑车/起到了/积极作用。|Zhè duì gǔlì duǎntú qíchē qǐ dào le jījí zuòyòng.|Việc này có tác dụng tích cực trong khuyến khích đạp xe quãng ngắn.
停车方便了，我也愿意少开车。|Tíngchē fāngbiàn le, wǒ yě yuànyì shǎo kāichē.|Đỗ xe tiện thì tôi cũng muốn ít lái ô tô.
还要保证行人能安全通过。|Hái yào bǎozhèng xíngrén néng ānquán tōngguò.|Còn phải bảo đảm người đi bộ qua an toàn.`, 'Khu dân cư tăng chỗ cho phương tiện nào?','自行车|飞机|大巴','设置车位时还应保证什么？','行人安全通过|所有道路都关闭|每家买一辆汽车');
// Tuần 12: văn hóa và nghệ thuật.
u('Phép lịch sự khi làm khách','礼貌 客气 亲戚 家长 邀请 聚会 聚餐 礼物','入乡随俗（thành ngữ trong ngữ cảnh）','入乡随俗 nghĩa là đến nơi nào thì tôn trọng tập quán nơi ấy. Đây là thành ngữ bổ sung để hiểu tình huống; không phải yêu cầu thuộc thêm danh mục từ.',`
第一次去朋友家做客，要注意什么？|Dì yī cì qù péngyou jiā zuòkè, yào zhùyì shénme?|Lần đầu đến nhà bạn chơi cần chú ý gì?
入乡随俗，/不清楚的地方/可以/礼貌地询问。|Rù xiāng suí sú, bù qīngchu de dìfang kěyǐ lǐmào de xúnwèn.|Nhập gia tùy tục, điều chưa rõ có thể hỏi lịch sự.
我先问问要不要换鞋。|Wǒ xiān wènwen yào bu yào huàn xié.|Tôi hỏi trước có cần thay giày không.
对，尊重主人的习惯就好。|Duì, zūnzhòng zhǔrén de xíguàn jiù hǎo.|Đúng, tôn trọng thói quen chủ nhà là được.`, 'Khách định hỏi điều gì trước?','要不要换鞋|房子值多少钱|每个人的收入','不清楚当地习惯时应该怎样？','礼貌地询问|假装都懂|批评主人');
u('Ngày lễ và lời chúc','节假日 庆祝 祝贺 红包 月饼 茶叶 白酒 葡萄酒','每逢…，…','每逢 nói mỗi lần đến dịp nào thì có hành vi thường lặp lại. 逢 là từ bổ sung trong cấu trúc, đối chiếu với 每到 quen thuộc.',`
中秋节你们家有什么习惯？|Zhōngqiūjié nǐmen jiā yǒu shénme xíguàn?|Tết Trung thu nhà bạn có thói quen gì?
每逢/中秋节，/家人/都会/一起吃月饼。|Měi féng Zhōngqiūjié, jiārén dōu huì yìqǐ chī yuèbǐng.|Mỗi dịp Trung thu, gia đình đều cùng ăn bánh trung thu.
如果有人在外地工作呢？|Rúguǒ yǒurén zài wàidì gōngzuò ne?|Nếu có người làm xa thì sao?
就打视频电话，互相送上祝福。|Jiù dǎ shìpín diànhuà, hùxiāng sòng shang zhùfú.|Thì gọi video, chúc nhau.`, 'Gia đình ăn gì dịp Trung thu?','月饼|生日蛋糕|只有面条','家人在外地时怎么联系？','打视频电话|不再交流|只通过售票员');
u('Xem biểu diễn và nêu cảm nhận','演出 演员 观众 剧院 话剧 京剧 歌声 演唱','最…的就是…','Cụm 最…的 danh từ hóa đặc điểm cần nhấn mạnh; 就是 giới thiệu yếu tố đáp ứng đặc điểm ấy.',`
昨晚的话剧怎么样？|Zuówǎn de huàjù zěnmeyàng?|Kịch nói tối qua thế nào?
最/让我感动的/就是/演员最后那段对话。|Zuì ràng wǒ gǎndòng de jiù shì yǎnyuán zuìhòu nà duàn duìhuà.|Điều khiến tôi cảm động nhất là đoạn thoại cuối của diễn viên.
为什么？|Wèishénme?|Vì sao?
人物终于理解了父母，很多观众都哭了。|Rénwù zhōngyú lǐjiě le fùmǔ, hěn duō guānzhòng dōu kū le.|Nhân vật cuối cùng hiểu cha mẹ, nhiều khán giả khóc.`, 'Phần nào khiến người nói cảm động nhất?','最后的对话|售票的过程|开场的广告','人物最后理解了谁？','父母|司机|厨师');
u('Đọc sách và giới thiệu tác phẩm','作家 作者 小说 作品 文章 杂志 读者 艺术','以…为…','以…为… dùng để nêu lấy cái gì làm chủ đề, căn cứ hoặc mục tiêu. Cần học theo cụm rõ nghĩa, không thay mọi 把 bằng 以.',`
你推荐的小说讲什么？|Nǐ tuījiàn de xiǎoshuō jiǎng shénme?|Tiểu thuyết bạn giới thiệu nói gì?
它/以一个小镇为背景，/描写/普通人的生活。|Tā yǐ yí ge xiǎozhèn wéi bèijǐng, miáoxiě pǔtōng rén de shēnghuó.|Nó lấy một thị trấn nhỏ làm bối cảnh, miêu tả cuộc sống người thường.
故事里有什么特别的地方？|Gùshi lǐ yǒu shénme tèbié de dìfang?|Truyện có gì đặc biệt?
没有大事，却能让人想起自己的家乡。|Méiyǒu dàshì, què néng ràng rén xiǎng qǐ zìjǐ de jiāxiāng.|Không có chuyện lớn nhưng khiến người ta nhớ quê mình.`, 'Bối cảnh truyện ở đâu?','一个小镇|太空|机场','作品容易让读者想起什么？','自己的家乡|未来的考试题|购物密码');
u('So sánh cách biểu đạt văn hóa','民族 国籍 国际 普通话 翻译 词语 说法 区别','并不一定…','并不一定 phủ định tính tất yếu, nghĩa là không hẳn; khác với 一定不 là chắc chắn không.',`
这句话翻译成中文以后，语气一样吗？|Zhè jù huà fānyì chéng Zhōngwén yǐhòu, yǔqì yíyàng ma?|Câu này dịch sang tiếng Trung sắc thái giống không?
意思相近，/语气/却/并不一定相同。|Yìsi xiāngjìn, yǔqì què bìng bù yídìng xiāngtóng.|Nghĩa gần nhau nhưng sắc thái chưa chắc giống.
那我需要看看使用的场合。|Nà wǒ xūyào kànkan shǐyòng de chǎnghé.|Vậy tôi cần xem hoàn cảnh sử dụng.
对，不要只按每个词直接翻译。|Duì, bú yào zhǐ àn měi ge cí zhíjiē fānyì.|Đúng, đừng chỉ dịch trực tiếp từng từ.`, 'Điều gì chưa chắc giống dù nghĩa gần?','语气|汉字数量|电话号码','翻译时还应考虑什么？','使用场合|纸张大小|房间温度');
// Tuần 13: công nghệ và thông tin.
u('Tìm kiếm thông tin đáng tin','互联网 网页 网址 信息 资料 查找 查看 获取 科学','根据 + nguồn thông tin','根据 nêu căn cứ cho kết luận. Khi đối chiếu tin tức, nói rõ đơn vị phát hành và ngày, rồi đọc bản gốc; quy một tin về nguồn chưa tự chứng minh tin đó đúng.',`
网上这条消息是真的吗？|Wǎng shang zhè tiáo xiāoxi shì zhēn de ma?|Tin này trên mạng thật không?
根据/学校的正式通知，/报名日期/没有改变。|Gēnjù xuéxiào de zhèngshì tōngzhī, bàomíng rìqī méiyǒu gǎibiàn.|Theo thông báo chính thức của trường, ngày đăng ký chưa đổi.
那我不把这个没确认的消息转发出去。|Nà wǒ bù bǎ zhège méi quèrèn de xiāoxi zhuǎnfā chūqu.|Vậy tôi không chuyển tiếp tin chưa xác nhận này.
先看发布单位和日期，再查原文。|Xiān kàn fābù dānwèi hé rìqī, zài chá yuánwén.|Trước xem đơn vị và ngày đăng, rồi tra bản gốc.`, 'Thông báo chính thức nói gì?','报名日期没变|所有课程取消|学校已经搬走','对未确认的消息准备怎么做？','不转发|立刻发给所有人|只修改标题再发');
u('Hỏi hỗ trợ kỹ thuật','技术 科技 信号 密码 文件 打印机 打印 复印','无论是…还是…，都…','无论是…还是… liệt kê các trường hợp, 都 áp dụng cùng kết luận cho toàn bộ. Hai lựa chọn phải song song.',`
打印机突然不能用了，文件会丢吗？|Dǎyìnjī tūrán bù néng yòng le, wénjiàn huì diū ma?|Máy in đột nhiên không dùng được, tài liệu có mất không?
无论是/打印/还是/复印，/都/要先确认设备状态。|Wúlùn shì dǎyìn háishi fùyìn, dōu yào xiān quèrèn shèbèi zhuàngtài.|Dù in hay photocopy đều cần kiểm tra trạng thái thiết bị trước.
电脑里的文件还在，我已经保存了。|Diànnǎo lǐ de wénjiàn hái zài, wǒ yǐjīng bǎocún le.|Tài liệu trong máy tính còn, tôi đã lưu rồi.
把屏幕上显示的问题告诉技术人员就好。|Bǎ píngmù shang xiǎnshì de wèntí gàosu jìshù rényuán jiù hǎo.|Hãy cho kỹ thuật biết vấn đề hiển thị trên màn hình.`, 'Tài liệu trong máy tính thế nào?','已经保存，还在|全都丢了|从来没有文件','需要把什么告诉技术人员？','屏幕上显示的问题|自己的密码|家人的所有信息');
u('Bảo vệ tài khoản cá nhân','密码 身份证 证件 保护 危险 安全 允许 禁止','千万不要 + động từ','千万不要 nhấn điều cần tránh. 千万 ở đây là phó từ, không phải số mười triệu.',`
有人先发来美丽的照片，再打电话让我告诉他验证码。|Yǒurén xiān fā lái měilì de zhàopiàn, zài dǎ diànhuà ràng wǒ gàosu tā yànzhèngmǎ.|Có người gửi ảnh đẹp trước rồi gọi bảo tôi nói mã xác thực.
千万不要/把密码或验证码/告诉/不认识的人。|Qiānwàn bú yào bǎ mìmǎ huò yànzhèngmǎ gàosu bú rènshi de rén.|Tuyệt đối đừng nói mật khẩu hay mã xác thực cho người lạ.
我会先结束通话，再找官方联系方式确认。|Wǒ huì xiān jiéshù tōnghuà, zài zhǎo guānfāng liánxì fāngshì quèrèn.|Tôi sẽ cúp trước rồi tìm cách liên hệ chính thức xác nhận.
对，不要按对方催促的步骤操作。|Duì, bú yào àn duìfāng cuīcù de bùzhòu cāozuò.|Đúng, đừng làm theo các bước người kia thúc ép.`, 'Người gọi yêu cầu thông tin gì?','验证码|天气预报|课程标题','对方催促时应该怎样？','停止并通过官方渠道确认|马上告诉他密码|把证件发给他');
u('Giao tiếp trực tuyến rõ ràng','线上 线下 短信 回复 回信 发送 转发 联系','以便 + mục đích','以便 diễn đạt mục đích giúp hành động sau thuận tiện. Thường đứng sau yêu cầu cung cấp hoặc chuẩn bị thông tin.',`
你发给同事的消息为什么写得很详细？|Nǐ fā gěi tóngshì de xiāoxi wèishénme xiě de hěn xiángxì?|Sao tin bạn gửi đồng nghiệp viết chi tiết vậy?
我/把时间和地点/写清楚，/以便/大家提前安排。|Wǒ bǎ shíjiān hé dìdiǎn xiě qīngchu, yǐbiàn dàjiā tíqián ānpái.|Tôi ghi rõ giờ và địa điểm để mọi người sắp xếp trước.
需要每个人回复吗？|Xūyào měi ge rén huífù ma?|Có cần ai cũng trả lời không?
需要确认是否参加，但不用重复转发。|Xūyào quèrèn shìfǒu cānjiā, dàn búyòng chóngfù zhuǎnfā.|Cần xác nhận có tham gia, nhưng không cần chuyển tiếp lặp.`, 'Tin nhắn ghi rõ gì?','时间和地点|所有人的密码|旅游照片','收件人需要做什么？','确认是否参加|不断转发|修改所有信息');
u('Công nghệ hỗ trợ học tập','视频 广播 收听 听众 观看 口语 听力 阅读 语法','用来 / 用于','用来 thường theo sau bằng động từ chỉ công dụng; 用于 trang trọng hơn và có thể đi với lĩnh vực. Không nhầm với 为了 chỉ động cơ của người.',`
你用这个录音功能做什么？|Nǐ yòng zhège lùyīn gōngnéng zuò shénme?|Bạn dùng chức năng ghi âm làm gì?
它/用来比较/自己前后两次的发音。|Tā yònglái bǐjiào zìjǐ qiánhòu liǎng cì de fāyīn.|Nó dùng để so phát âm của mình giữa hai lần trước sau.
我也可以听完广播后复述一遍。|Wǒ yě kěyǐ tīng wán guǎngbō hòu fùshù yí biàn.|Tôi cũng có thể nghe phát thanh rồi thuật lại một lượt.
对，工具要帮助你主动表达。|Duì, gōngjù yào bāngzhù nǐ zhǔdòng biǎodá.|Đúng, công cụ cần giúp bạn chủ động diễn đạt.`, 'Ghi âm dùng để so sánh gì?','前后两次的发音|手机价格|广播的音量','听完广播以后可以怎样练习？','复述一遍|只关掉声音|删除所有词语');
// Tuần 14: thủ tục và dịch vụ đô thị.
u('Điền biểu mẫu chính xác','表格 填写 性别 年龄 国籍 地址 日期 身份证','将 + tân ngữ + động từ','将 trong văn viết có thể tương đương 把, đưa đối tượng xác định lên trước hành động; phân biệt 将要 chỉ tương lai.',`
这个表格有哪些必填项目？|Zhège biǎogé yǒu nǎxiē bìtián xiàngmù?|Mẫu này có mục nào bắt buộc?
请/将姓名和联系方式/填写/在第一栏。|Qǐng jiāng xìngmíng hé liánxì fāngshì tiánxiě zài dì yī lán.|Xin điền họ tên và cách liên hệ vào cột đầu.
出生日期要写年、月、日吗？|Chūshēng rìqī yào xiě nián, yuè, rì ma?|Ngày sinh có cần viết năm tháng ngày không?
是的，填完后请再核对一遍。|Shì de, tián wán hòu qǐng zài héduì yí biàn.|Đúng, điền xong xin kiểm tra lại một lượt.`, 'Cột đầu điền gì?','姓名和联系方式|所有家庭收入|旅行故事','填完以后应该做什么？','再核对一遍|马上撕掉|替别人签名');
u('Đặt hẹn và xử lý hồ sơ','办理 办事 手续 申请 材料 证 证明 负责人','只有在…时，才…','Cụm 只有在…时 giới hạn thời điểm hoặc điều kiện xử lý. 才 nêu hành động chỉ thực hiện khi đó.',`
我今天能办好这个手续吗？|Wǒ jīntiān néng bàn hǎo zhège shǒuxù ma?|Hôm nay tôi làm xong thủ tục này được không?
只有在/材料齐全时，/才/能开始办理。|Zhǐyǒu zài cáiliào qíquán shí, cái néng kāishǐ bànlǐ.|Chỉ khi tài liệu đầy đủ mới có thể bắt đầu xử lý.
还缺一份证明，我下午去取。|Hái quē yí fèn zhèngmíng, wǒ xiàwǔ qù qǔ.|Còn thiếu một giấy xác nhận, chiều tôi đi lấy.
取到以后再预约，避免白跑。|Qǔ dào yǐhòu zài yùyuē, bìmiǎn bái pǎo.|Lấy được rồi hãy đặt hẹn để tránh đi vô ích.`, 'Hồ sơ còn thiếu gì?','一份证明|一台电脑|十张车票','预约应安排在什么时候？','取到证明以后|材料没齐以前|完全不用准备');
u('Hỏi phí và thời hạn','费用 收费 免费 期限 时间表 预计 大约 至少','至少 + số lượng','至少 nêu mức tối thiểu; 以内 giới hạn tối đa. Không đổi hai cụm khi đọc thời gian và phí.',`
办完以后多久可以取？|Bàn wán yǐhòu duōjiǔ kěyǐ qǔ?|Nộp xong bao lâu có thể lấy?
至少/需要/三个工作日，/完成后/会通知您。|Zhìshǎo xūyào sān ge gōngzuòrì, wánchéng hòu huì tōngzhī nín.|Cần ít nhất ba ngày làm việc, xong sẽ báo anh/chị.
周末算不算工作日？|Zhōumò suàn bu suàn gōngzuòrì?|Cuối tuần có tính ngày làm việc không?
不算，请按通知的时间来取。|Bú suàn, qǐng àn tōngzhī de shíjiān lái qǔ.|Không, xin đến lấy theo giờ thông báo.`, 'Thời gian tối thiểu là bao lâu?','三个工作日|三小时|三个月','周末是否算工作日？','不算|全部都算|只算星期日');
u('Di chuyển an toàn trong đô thị','交警 交通 道路 车速 十字路口 桥 停车场 车位','趁 + thời cơ + hành động','趁 giới thiệu thời cơ thuận lợi còn đang có. Không dùng cấu trúc để khuyến khích hành vi trái quy định; hành động phải phù hợp bối cảnh.',`
路口前面修路，我们怎么走？|Lùkǒu qiánmiàn xiū lù, wǒmen zěnme zǒu?|Phía trước giao lộ sửa đường, ta đi thế nào?
趁/还没出发，/先/查一下新的路线。|Chèn hái méi chūfā, xiān chá yíxià xīn de lùxiàn.|Nhân lúc chưa xuất phát hãy kiểm tra tuyến mới trước.
到了路口还要看交警的指示。|Dào le lùkǒu hái yào kàn jiāojǐng de zhǐshì.|Đến giao lộ còn phải xem chỉ dẫn cảnh sát giao thông.
对，不要为了赶时间随便转弯。|Duì, bú yào wèile gǎn shíjiān suíbiàn zhuǎnwān.|Đúng, đừng vì vội mà rẽ tùy tiện.`, 'Nên kiểm tra tuyến đường khi nào?','出发以前|已经开过路口以后|一年以后','到了路口应参考什么？','交警的指示|购物广告|朋友的梦');
u('Tìm đồ thất lạc và đề nghị giúp đỡ','丢失 留下 取 联系 警察 大厅 地点 麻烦','请帮我 + động từ + 一下','请帮我…一下 là đề nghị giúp đỡ có giới hạn, lịch sự. Nêu rõ đồ vật, nơi và thời gian để người nghe thực hiện được.',`
我的背包可能落在大厅了。|Wǒ de bēibāo kěnéng là zài dàtīng le.|Ba lô của tôi có thể bỏ quên ở sảnh.
请/帮我/查一下/今天上午的失物记录。|Qǐng bāng wǒ chá yíxià jīntiān shàngwǔ de shīwù jìlù.|Xin giúp tôi tra ghi nhận đồ thất lạc sáng nay.
背包是什么颜色的？里面有什么？|Bēibāo shì shénme yánsè de? Lǐmiàn yǒu shénme?|Ba lô màu gì, bên trong có gì?
是蓝色的，里面有一本书和一件外套。|Shì lánsè de, lǐmiàn yǒu yì běn shū hé yí jiàn wàitào.|Màu xanh dương, trong có một quyển sách và áo khoác.`, 'Ba lô màu gì?','蓝色|黑色|白色','背包里有什么？','书和外套|只有食品|三台电脑');
// Tuần 15: kể chuyện, thời gian và suy luận.
u('Kể một thay đổi bất ngờ','忽然 竟然 出现 发生 当时 后来 于是 结果','竟然 + kết quả bất ngờ','竟然 diễn đạt sự ngạc nhiên vì khác dự đoán; không đơn thuần đánh dấu việc xảy ra nhanh như 忽然.',`
你第一次演讲顺利吗？|Nǐ dì yī cì yǎnjiǎng shùnlì ma?|Lần đầu diễn thuyết suôn sẻ không?
我/本来很紧张，/竟然/讲得比练习时还流利。|Wǒ běnlái hěn jǐnzhāng, jìngrán jiǎng de bǐ liànxí shí hái liúlì.|Ban đầu tôi rất căng thẳng, vậy mà nói còn trôi hơn lúc tập.
是不是因为你准备得很充分？|Shì bu shì yīnwèi nǐ zhǔnbèi de hěn chōngfèn?|Có phải vì bạn chuẩn bị kỹ không?
是的，我还提前熟悉了教室和设备。|Shì de, wǒ hái tíqián shúxī le jiàoshì hé shèbèi.|Đúng, tôi còn làm quen phòng học và thiết bị trước.`, 'Điều bất ngờ là gì?','讲得比练习时流利|忘记了全部内容|没有人来','演讲前还做了什么准备？','熟悉教室和设备|去买新家具|取消所有练习');
u('Phân biệt sự thật và phỏng đoán','估计 也许 恐怕 怀疑 判断 肯定 确实 原因','恐怕 + suy đoán','恐怕 biểu đạt phỏng đoán thường đi với lo ngại; không khẳng định chắc chắn. Cần phân biệt 怕 dùng như động từ sợ.',`
小王还没到，他是不是忘了会议？|Xiǎo Wáng hái méi dào, tā shì bu shì wàng le huìyì?|Tiểu Vương chưa đến, cậu ấy quên họp à?
恐怕/是路上堵车，/我们/先联系他/确认一下。|Kǒngpà shì lù shang dǔchē, wǒmen xiān liánxì tā quèrèn yíxià.|E là tắc đường, ta liên hệ xác nhận trước.
他刚才回复说已经到楼下了。|Tā gāngcái huífù shuō yǐjīng dào lóu xià le.|Cậu ấy vừa trả lời đã đến dưới nhà.
那就不是忘了，只是比计划晚了一点。|Nà jiù bú shì wàng le, zhǐshì bǐ jìhuà wǎn le yìdiǎn.|Vậy không phải quên, chỉ muộn hơn dự kiến chút.`, 'Thông tin mới xác nhận Tiểu Vương ở đâu?','楼下|机场|外地','朋友最初对堵车的判断属于什么？','还需确认的推测|亲眼看到的事实|已经证明的结论');
u('Kể ký ức và các giai đoạn','童年 青年 中年 老年 回忆 日记 人生 生命 世纪','自从…以来…','自从…以来 xác định khoảng thời gian từ một sự kiện đến hiện tại. Vế sau thường nói trạng thái tiếp tục hoặc thay đổi.',`
你为什么开始写中文日记？|Nǐ wèishénme kāishǐ xiě Zhōngwén rìjì?|Vì sao bạn bắt đầu viết nhật ký tiếng Trung?
自从/参加课程以来，/我/每天/都记录一件小事。|Zìcóng cānjiā kèchéng yǐlái, wǒ měitiān dōu jìlù yí jiàn xiǎoshì.|Từ khi tham gia khóa, mỗi ngày tôi ghi một việc nhỏ.
现在再看第一篇有什么感觉？|Xiànzài zài kàn dì yī piān yǒu shénme gǎnjué?|Giờ đọc lại bài đầu cảm thấy gì?
错误不少，但能清楚地看到自己的进步。|Cuòwù bù shǎo, dàn néng qīngchu de kàn dào zìjǐ de jìnbù.|Sai khá nhiều nhưng thấy rõ tiến bộ bản thân.`, 'Mỗi ngày người học ghi gì?','一件小事|全部课本|所有广告','重看第一篇日记有什么收获？','能看出进步|证明自己完全没学|只知道天气');
u('Diễn đạt kết quả ngoài dự kiến','差点儿 错过 赶上 赶紧 赶快 后悔 可惜','差点儿 + động từ','差点儿 nói việc gần xảy ra nhưng thường chưa xảy ra. Dạng 差点儿没… có thể mơ hồ theo ngữ cảnh; bài này dùng câu khẳng định để rõ nghĩa.',`
你赶上最后一班车了吗？|Nǐ gǎn shang zuìhòu yì bān chē le ma?|Bạn kịp chuyến cuối không?
差点儿/错过，/幸好/司机还没关门。|Chàdiǎnr cuòguò, xìnghǎo sījī hái méi guān mén.|Suýt lỡ, may tài xế chưa đóng cửa.
下次早点出发就不用这么着急了。|Xià cì zǎodiǎn chūfā jiù búyòng zhème zháojí le.|Lần sau đi sớm thì không phải vội vậy.
我会多留十五分钟，不再卡着时间。|Wǒ huì duō liú shíwǔ fēnzhōng, bú zài kǎ zhe shíjiān.|Tôi sẽ chừa thêm mười lăm phút, không sát giờ nữa.`, 'Cuối cùng có kịp chuyến không?','赶上了|没赶上|没有坐车的计划','下次准备多留多少时间？','十五分钟|五小时|两天');
u('Kể nguyên nhân và hệ quả','过程 结果 成功 失败 取得 获得 赢得 收获','之所以…，是因为…','之所以 đưa kết quả cần giải thích lên trước; 是因为 nêu nguyên nhân thật sự phía sau.',`
这次小组作业为什么完成得这么顺利？|Zhè cì xiǎozǔ zuòyè wèishénme wánchéng de zhème shùnlì?|Vì sao bài nhóm lần này xong suôn sẻ?
之所以/这么顺利，/是因为/大家提前分好了工。|Zhī suǒyǐ zhème shùnlì, shì yīnwèi dàjiā tíqián fēn hǎo le gōng.|Sở dĩ suôn sẻ là vì mọi người đã chia việc trước.
而且遇到问题都及时说出来。|Érqiě yùdào wèntí dōu jíshí shuō chūlai.|Hơn nữa có vấn đề đều nói ra kịp thời.
下次也保留这种做法。|Xià cì yě bǎoliú zhè zhǒng zuòfǎ.|Lần sau cũng giữ cách làm này.`, 'Nguyên nhân chính công việc suôn sẻ là gì?','提前分工|完全不用交流|只有一个人工作','发现问题时大家怎么做？','及时说出来|一直隐瞒|等到学期结束');
// Tuần 16: lập luận, lựa chọn và tự đánh giá.
u('Nêu quan điểm có căn cứ','看法 想法 主意 观点 判断 说明 证明 举例','在我看来…','在我看来 đánh dấu quan điểm chủ quan; sau đó nêu lý do hoặc bằng chứng. Không trình bày ý kiến như sự thật đã được chứng minh.',`
每天只背词表是不是最有效？|Měitiān zhǐ bèi cíbiǎo shì bu shì zuì yǒuxiào?|Ngày nào chỉ học thuộc danh sách từ có hiệu quả nhất không?
在我看来，/背词/必须/和实际使用/结合起来。|Zài wǒ kànlái, bèi cí bìxū hé shíjì shǐyòng jiéhé qǐlai.|Theo tôi, học thuộc từ phải kết hợp sử dụng thực tế.
你能举一个例子吗？|Nǐ néng jǔ yí ge lìzi ma?|Bạn cho một ví dụ được không?
比如学完购物的词，就用它们完成一次对话。|Bǐrú xué wán gòuwù de cí, jiù yòng tāmen wánchéng yí cì duìhuà.|Ví dụ học xong từ mua sắm thì dùng chúng hoàn thành hội thoại.`, 'Người nói cho rằng học từ nên kết hợp với gì?','实际使用|只看价格|完全不复习','举出的例子是什么？','用购物词语完成对话|每天抄同一个字|不再开口');
u('Phản biện lịch sự','反对 接受 支持 意见 相反 然而 不过 并且','话虽如此，可是…','话虽如此 thừa nhận lý do vừa nghe rồi bổ sung giới hạn. Đây là cách phản hồi có nhượng bộ; không phủ định cả người nói.',`
线上学习不用出门，当然最好。|Xiànshàng xuéxí búyòng chūmén, dāngrán zuì hǎo.|Học online không phải ra ngoài, đương nhiên tốt nhất.
话虽如此，/可是/有些人/更需要面对面的交流。|Huà suī rúcǐ, kěshì yǒuxiē rén gèng xūyào miànduìmiàn de jiāoliú.|Dù nói vậy, nhưng có người cần trao đổi trực tiếp hơn.
那两种方式各有适合的人。|Nà liǎng zhǒng fāngshì gè yǒu shìhé de rén.|Vậy hai cách mỗi cái có người phù hợp.
对，可以根据自己的条件选择。|Duì, kěyǐ gēnjù zìjǐ de tiáojiàn xuǎnzé.|Đúng, có thể chọn theo điều kiện của mình.`, 'Lợi ích online được nêu là gì?','不用出门|一定免费|完全不用学习','对两种学习方式最后怎么看？','适合不同的人|只能全部线上|线下没有任何作用');
u('Lựa chọn theo điều kiện','条件 适合 适应 能够 可能 范围 以内 之间','不管…，都…','不管 giới thiệu các khả năng; 都 khẳng định nguyên tắc chung không đổi. Khi hai lựa chọn, có thể dùng 不管…还是….',`
我要每天学多久才合适？|Wǒ yào měitiān xué duōjiǔ cái héshì?|Mỗi ngày tôi học bao lâu thì phù hợp?
不管/时间长短，/都/要保证/练习有明确目标。|Bùguǎn shíjiān chángduǎn, dōu yào bǎozhèng liànxí yǒu míngquè mùbiāo.|Dù thời gian dài ngắn đều phải bảo đảm luyện có mục tiêu rõ.
有一天加班，只能学半小时怎么办？|Yǒu yì tiān jiābān, zhǐ néng xué bàn xiǎoshí zěnme bàn?|Có ngày tăng ca chỉ học nửa giờ thì sao?
先复习最容易忘的内容，周末再补完整课。|Xiān fùxí zuì róngyì wàng de nèiróng, zhōumò zài bǔ wánzhěng kè.|Trước ôn nội dung dễ quên nhất, cuối tuần bù bài đầy đủ.`, 'Ngày tăng ca người học có bao nhiêu thời gian?','半小时|五小时|完全没有任何时间','时间少的时候先做什么？','复习最容易忘的内容|学完所有新词|放弃整个课程');
u('Lập kế hoạch duy trì sau khóa','今后 将来 继续 长期 保持 养成 积累 目标','把…坚持下去','下去 làm bổ ngữ xu hướng trừu tượng, thể hiện tiếp tục hành động hoặc trạng thái. Đặt sau động từ, không phải chỉ đi xuống vật lý.',`
课程结束以后你有什么计划？|Kèchéng jiéshù yǐhòu nǐ yǒu shénme jìhuà?|Sau khóa bạn có kế hoạch gì?
我/想把/每天阅读的习惯/坚持下去。|Wǒ xiǎng bǎ měitiān yuèdú de xíguàn jiānchí xiàqu.|Tôi muốn duy trì tiếp thói quen đọc hằng ngày.
可以每周再找一个话题练习口语。|Kěyǐ měi zhōu zài zhǎo yí ge huàtí liànxí kǒuyǔ.|Mỗi tuần có thể thêm một chủ đề luyện nói.
我还会继续整理错题，不只看总分。|Wǒ hái huì jìxù zhěnglǐ cuòtí, bù zhǐ kàn zǒngfēn.|Tôi còn tiếp tục tổng hợp câu sai, không chỉ nhìn tổng điểm.`, 'Người học muốn duy trì thói quen gì?','每天阅读|每天买新手机|完全不做练习','除了阅读，还准备做什么？','整理错题|只看总分|删掉全部笔记');
u('Tự đánh giá năng lực thực tế','总结 水平 评价 标准 合格 真实 实际 最终','能…并不等于…','并不等于 phủ định sự tương đương giữa hai khả năng hoặc kết quả. Có thể công nhận một thành tích mà vẫn chỉ ra phần cần đánh giá thêm.',`
练习题做完了，就说明能自由交流了吗？|Liànxítí zuò wán le, jiù shuōmíng néng zìyóu jiāoliú le ma?|Làm xong bài tập có nghĩa là giao tiếp tự do được rồi à?
能/选对答案/并不等于/能在真实情况中表达。|Néng xuǎn duì dá'àn bìng bù děngyú néng zài zhēnshí qíngkuàng zhōng biǎodá.|Chọn đúng đáp án không có nghĩa là diễn đạt được trong tình huống thật.
我还需要试着说明理由，写出完整的段落。|Wǒ hái xūyào shìzhe shuōmíng lǐyóu, xiě chū wánzhěng de duànluò.|Tôi còn cần thử giải thích lý do và viết đoạn đầy đủ.
对，听、说、读、写都要持续练习。|Duì, tīng, shuō, dú, xiě dōu yào chíxù liànxí.|Đúng, nghe nói đọc viết đều cần luyện tiếp.`, 'Làm đúng trắc nghiệm chưa bảo đảm điều gì?','真实情境中的表达|已经做完练习|能够看见答案','下一步需要练习什么？','说明理由和写完整段落|只记总分|完全停止使用汉语');

const weekNames=['Mục tiêu và tự học','Quan hệ và giao tiếp','Nhà ở và sinh hoạt','Học tập và nghiên cứu','Ứng tuyển và công việc','Hợp tác và giải quyết vấn đề','Di chuyển và du lịch','Mua sắm và tiêu dùng','Sức khỏe và thể thao','Ẩm thực và dịch vụ','Thành phố và môi trường','Văn hóa và nghệ thuật','Công nghệ và thông tin','Thủ tục và dịch vụ đô thị','Kể chuyện và suy luận','Lập luận và tự đánh giá'];
const weekHints=[
'报名 报考 本科 笔试 博士 基础 知识 课程 课堂 教学 教师 教授 教育 学院 学费 入学 自习 自学 预习 听力 口语 阅读 语法 文字 普通话 分数 成绩 期末 期中 暑假 寒假 高考 考生 试题 功课 目标 目的 理想 梦想 信心 自信 勇敢 优秀 取得 合格 标准 养成 过程 继续 不断 积累 有效 效果 加强 加快 达到 及时 正确 错误 粗心 细心 仔细 认真 懒 笨 棒',
'爱情 爱心 感情 感人 感动 感受 感觉 感谢 感激 友情 友好 友谊 相互 互相 交流 联系 沟通 姑娘 小伙子 男士 男性 女性 性别 年龄 性格 脾气 活泼 害羞 幽默 开玩笑 笑话 好笑 诚实 耐心 尊重 礼貌 客气 印象 优点 缺点 内心 心情 幸福 兴奋 激动 羡慕 骄傲 伤心 失望 烦 烦恼 讨厌 误会 解释 原谅 道歉 抱歉 拒绝 答应 陪 抱 打招呼 点头 挂 另外 俩',
'家务 家庭 父亲 母亲 父母 父女 父子 母女 母子 兄弟 孙子 孙女 儿童 少年 青年 中年 老人 老年 亲戚 家长 老家 家乡 房东 房租 租 出租 家具 客厅 厨房 阳台 窗 窗户 门 底 底下 内 周围 院子 打扫 收拾 整理 擦 扫 扔 垃圾 桶 毛巾 牙膏 纸巾 钥匙 镜子 电器 修 修理 弄 装 破 乱 亮 响 停止 掉 留 留下 吹 拉 推 抬 脱 养成 日常 平常 平时',
'研究 研究生 硕士 本科 博士 调查 资料 数据 数字 数量 比例 分为 其中 部分 多数 少数 少量 大量 全部 所有 整个 各个 各种 多样 普遍 普通 丰富 复杂 具体 实际 文章 标题 段落 内容 结构 作者 读者 结论 总结 证明 说明 举例 例如 例子 篇 份 部 项 期 句 词语 字 文字 查找 查看 获取 判断 正确 错误 比较 区别 相同 相反 标准 经验 知识 科学 技术',
'应聘 招聘 面试 职业 专业 工作 职员 员工 工人 工厂 厂 单位 部门 企业 组织 工资 奖金 收入 加班 办公 出差 打工 干活儿 办事 任务 负责 负责人 责任 管理 人员 经验 经历 条件 符合 接受 申请 表现 优势 特点 合作 共同 加入 完成 文件 材料 打印 打印机 复印 交 交接 发送 回复 提供 说明 直接 正式 重要 重点 重视',
'会议 活动 举办 举行 提出 提议 提到 谈 谈话 商量 讨论 参加 参与 小组 队 队长 队员 合作 配合 共同 各 分别 计划 安排 方案 决定 选择 主意 意见 看法 想法 考虑 关键 结果 原因 影响 顺序 顺利 提前 推迟 暂时 暂停 及时 准时 按时 目前 现有 增加 减少 改 改变 改进 反对 支持 同意 允许 保证 同时 根据 按照 由 由于 因此 否则 尽管 即使 既然 要是 无论 不管 不论 不仅 不光 而 并 并且 此外 然而 却 另外 另外',
'旅游 旅行 游玩 度假 出行 外出 行程 路线 目的地 风景 景点 景区 景色 美景 美食 大自然 导游 旅客 乘客 护照 签证 国籍 国际 亚洲 首都 使馆 航班 起飞 降落 登机 安检 转机 动车 大巴 列车 售票员 出口 入口 换乘 乘 乘坐 趟 车次 座 座位 订 预订 入住 旅馆 退房 行李 背包 错过 赶上 路过 距离 公里 取消 报名 参观',
'购物 购买 网购 商品 产品 品牌 牌子 牌 市场 价格 价钱 高价 低价 打折 降价 优惠 促销 广告 宣传 质量 会员 顾客 免费 收费 费 费用 付 付款 支付 现金 零钱 扫码 快递 包裹 袋子 盒子 货 低 高 便宜 昂贵 值 值得 重 轻 厚 薄 毛衣 外套 帽子 袜子 皮鞋 眼镜 退款 退货 换货 买卖 生意 赚 赚取 经济 消费 零花钱 节约 浪费 省 剩 仅 仅仅 够 不够 缺 缺少 满 量 倍',
'健康 体检 体温 体重 全身 身 身体 生命 血 心 皮肤 鼻子 肚子 胳膊 头痛 痛 咳 咳嗽 打针 大夫 护士 检查 卫生 受伤 难受 受不了 严重 压力 紧张 冷静 放松 精神 困 醒 躺 力气 健身 健身房 教练 训练 动作 速度 车速 跑步 比赛 大赛 参赛 队 球队 球迷 排球 乒乓球 球员 赢 赢得 输 打败 成功 失败 失去 鼓励 加油 勇敢 积极 坚持 放弃',
'餐厅 食堂 厨房 厨师 食品 食物 美食 中餐 早餐 午餐 晚餐 快餐 小吃 零食 馒头 饼干 月饼 巧克力 葡萄 西红柿 叶子 茶叶 果汁 汽水 酸奶 白酒 葡萄酒 汤 油 盐 刀 烤 酸 咸 辣 香 鲜 苦 凉 味 味道 斤 千克 克 顿 盒子 结账 付 现金 扫码 服务 顾客 态度 礼貌 耐心 不满 满意 提供 吃 够 浪费 节省 吸 闻 干杯',
'市区 郊区 农村 城 街道 道路 公路 高速 桥 十字路口 前方 对面 方向 东部 西部 南部 北部 各地 各位 区 场 郊外 家乡 地球 全球 海洋 江 森林 树林 植物 叶子 棵 老虎 熊 星星 云 阳光 空气 气候 气温 温度 摄氏度 零下 低温 高温 降温 寒冷 暖和 天然 自然 大自然 环保 污染 保护 塑料 垃圾 节约 减少 降低 下降 增长 高于 低于 超过 公共 社会 危险 作用 好处 坏处',
'民族 国籍 文化 艺术 历史 世纪 京剧 话剧 剧院 演员 演出 演 演唱 歌手 歌声 观众 观看 吸引 精彩 著名 钢琴 琴 弹 功夫 美 美好 美丽 好笑 幽默 笑话 小说 作家 作品 作者 读者 文章 杂志 语言 普通话 翻译 词语 说法 习俗 邀请 聚 聚会 聚餐 庆祝 祝 祝贺 红包 月饼 茶叶 葡萄酒 感动 浪漫 难忘 遗憾 可惜 尊重 礼貌 客气 每 年底 月份 假日 节假日',
'互联网 网页 网址 网友 视频 广播 收听 听众 播放 信息 消息 信号 密码 文件 图片 图 照片 下载 打印机 打印 复印 技术 科技 科学 功能 使用 用于 用来 查看 查找 获取 发送 转发 回复 回信 短信 线上 线下 空 电子 录音 听力 口语 阅读 语法 翻译 字典 词典 文字 学习 判断 确实 准确 详细 直接 提醒 允许 禁止 危险 保护 隐私',
'办理 办事 申请 手续 材料 表格 表 填写 身份证 证 证件 证明 地址 日期 性别 年龄 国籍 人数 负责人 警察 律师 大厅 交警 停车 停车场 车位 加油站 电动车 堵车 道路 公路 十字路口 桥 入口 出口 排 排队 等 等到 等待 顺序 停 取 寄 收费 免费 费用 时间表 至少 大约 秒 以内 前后 上门 麻烦 不便 不必 禁止 允许 规定 法 法律 任务 现场 直接 印 章',
'日子 日记 日常 回忆 童年 青年 中年 老年 人生 一生 生命 永远 梦 做梦 理想 难忘 当 当时 到来 出现 产生 忽然 竟然 早晨 夜 夜晚 从此 之后 之前 之中 之间 自 原来 本来 从来 往往 老是 偶尔 仍 仍然 已 已经 暂时 最终 于是 结果 后悔 可惜 差点儿 错过 赶 赶快 赶紧 估计 也许 恐怕 怀疑 到底 究竟 难道 肯定 确实 正好 正常 成为 取得 获得 获奖 赢得',
'目标 理想 梦想 将 将要 将来 今后 继续 最终 总结 基本 基本上 基础 重点 知识 能力 能够 无法 是否 能否 适合 适应 条件 特点 优点 缺点 态度 过程 结果 经验 经历 有着 作为 做法 作用 印象 思想 内容 表达 判断 正确 准 准确 证明 说明 举 举例 例如 例子 看法 想法 主意 意见 对于 方面 相比 相反 相同 甚至 尤其 仅 仅仅 一切 任何 全 全都 所有 整 整个 大大 多么 十分 更加 与 而 却 其 此 之 为 啊 嗯 着 生 种 两 光 通'
].map(x=>new Set(x.split(' ')));


// Gợi ý bổ sung theo bối cảnh; giúp các mục đồng tự và từ nối vào đúng bài.
const placements={
  2:'加上 接着 步 步骤',3:'好好 掌握 熟悉',5:'严格 批评 表扬 改 重新 指出 再次',6:'戴 帅 样子 印象',7:'故意',8:'打扰 连 对方 态度',10:'愉快 约会 约',12:'说明书 火 着火',15:'晚安 困 醒',16:'点名 师生 奖学金 入学 申请 本科 毕业 毕业生',18:'许多 进行 调查 数 数字 数量 多数 少数 少量 大量 比例',19:'记者 作文 份 篇 文章 文字 首 重点 列 举例 说明',20:'快速 来不及 减轻',21:'辛苦 毕业生 行业',22:'竞争',23:'表格 文件 资料 规定 通知 时间表 专门',24:'首先 其次 顺序 任务 关键 目前 现有 进行 不够 至少',25:'按 按时 按照 交 提供 份 材料 批评 表扬 重新 正式 规定 负责人',26:'想法 提出 任务 主意 共同 举办 举行 小组 加上 增加 减少 计划',27:'方面 特点 好处 坏处 相比 相反 降低',28:'全部 全都 各 各个 各位 互相 共同 小组 各种',29:'由于 因此 原因 推迟 目前 关键 当时 结果 产生 影响',30:'否则 即使 尽管 符合 接受 允许 拒绝 要是 不论 无论',32:'顺便 只好',34:'待 厕所',35:'此次',36:'推出',37:'逛',38:'理发',39:'实在',40:'减',42:'烟 院长',43:'压 减轻',44:'汗 操场',45:'厉害 奖 得意',47:'约 巧',48:'粗 熟',50:'接着 进入 使',51:'村 散步',52:'干 降',53:'眼前 远离',55:'少见 深 死',56:'鲜花',57:'热闹',58:'电视剧 流行',59:'无聊 有趣 幅',60:'同样 叫作',63:'强 性',64:'便于',70:'敲 抬头',71:'敢 吃惊',72:'猜 实际上',75:'引起',80:'完全',11:'土',13:'倒',26:'当',29:'从中',35:'各地 友好 自然',43:'感 气 感觉',45:'喊',52:'随着',58:'就是',61:'再说',65:'流利',66:'入',68:'起到',73:'做梦'
};
for(const [number,words]of Object.entries(placements))for(const word of words.split(' '))if(!units[number-1].words.includes(word))units[number-1].words.push(word);

const rotate=(a,index)=>{const n=index%a.length;return [...a.slice(n),...a.slice(0,n)];};
function mcq(kind,prompt,options,explanation,index,audio){
  const correct=options[0],choices=rotate(options,index);
  if(new Set(choices).size!==choices.length)throw Error('Lựa chọn trùng: '+prompt);
  return {kind,prompt,...(audio?{audio}:{}),options:choices,answer:choices.indexOf(correct),explanation};
}
const cleanDialogue=s=>s.d.map(({zh,py,vi})=>({zh,py,vi}));
function contexts(s,index){
  const audio=s.d.map(d=>d.zh).join(' '),evidence=s.d.map(d=>d.vi).join(' ');
  return [mcq('listening','Nghe hội thoại rồi trả lời: '+s.lq,s.lo,'Bằng chứng trong hội thoại: '+evidence,index,audio),mcq('reading','Đọc hội thoại: '+audio+' Câu hỏi: '+s.rq,s.ro,'Bằng chứng: '+evidence,index+1)];
}
function grammar(s){const d=s.d[1];return {pattern:s.pattern,explanation:s.explanation,example:d.zh,pinyin:d.py,meaning:d.vi};}
function writing(s){
  const d=s.d[1],translation=s.d[3],keyword=[...s.words,...(s.pattern.match(/\p{Script=Han}+/gu)||[])].filter(w=>w.length>1&&d.zh.includes(w)).sort((a,b)=>b.length-a.length)[0]||d.zh.slice(0,2);
  const cue=d.zh.includes(keyword)?keyword:d.zh.slice(0,2);
  const segments=d.segments.length>=3?d.segments:[...d.zh.replace(/[，。？！]/gu,'')];
  const shuffled=rotate(segments,Math.max(1,Math.floor(segments.length/2))).join(' / ');
  return [
    {prompt:'Sắp xếp từ thành câu: '+shuffled,answer:d.zh,pinyin:d.py,explanation:'Câu đúng: '+d.zh+' Nghĩa: '+d.vi+' Kiểm tra vị trí từ nối và các thành phần của cấu trúc '+s.pattern+'.'},
    {prompt:'Viết câu theo gợi ý: dùng “'+cue+'”, diễn đạt tình huống: '+d.vi,answer:d.zh,pinyin:d.py,explanation:'Đáp án mẫu: '+d.zh+' '+s.explanation+' Câu đúng khác mẫu cần người hướng dẫn nhận xét; ứng dụng chỉ nhận đáp án và các biến thể đã biên soạn.'},
    {prompt:'Dịch sang tiếng Trung theo ngữ cảnh: '+translation.vi,answer:translation.zh,pinyin:translation.py,explanation:'Câu mẫu: '+translation.zh+' Kiểm tra nghĩa, trật tự từ và dấu câu; sau đó đọc to để kiểm tra thanh điệu.'}
  ];
}
function practice(s){const d=s.d[1];return {prompt:'Nói rồi viết bằng tiếng Trung: '+d.vi,answer:d.zh,pinyin:d.py,meaning:d.vi};}
const spaced=day=>[day-14,day-7,day-3,day-1].filter(d=>d>0);
function dailyTasks(s,review=false){return [
  '10 phút: truy hồi các ngày trong lịch ôn; che chữ và đáp án, nói lại nghĩa, ghi mục chưa nhớ.',
  '20 phút: '+(review?'kiểm tra các từ trong tuần theo hai chiều Hán–Việt và Việt–Hán; ưu tiên mục từng sai.':'học 12–13 mục từ mới, đọc đúng pinyin, phân biệt từ loại; mỗi từ viết một cụm có nghĩa hoặc một câu đúng ngữ cảnh.'),
  '15 phút: phân tích “'+s.pattern+'”; đổi thời gian, người và hoàn cảnh để viết ba câu mới, rồi so với ví dụ.',
  '15 phút: nghe hội thoại trước khi xem chữ; ghi ý chính, chi tiết và lý do. Nghe lại rồi mở bản chép để kiểm tra.',
  '15 phút: làm đọc hiểu, sắp xếp từ và viết câu; chưa xem đáp án cho đến khi đã tự trả lời.',
  '10 phút: đóng vai hai người, ghi âm bài nói 2 phút về “'+s.title.toLowerCase()+'”; nghe lại và tự sửa từ nối, thanh điệu, chỗ dừng.',
  '5 phút: ghi sổ lỗi theo từ/ngữ pháp/nghe/đọc/viết; ôn lại sau 1, 3, 7, 14 ngày. Nếu chưa đạt 80% luyện tập, dùng buổi bù để làm lại.'
];}

const mockSets=[[],[],[]];
function m(set,kind,passage,q1,o1,q2,o2){mockSets[set-1].push({kind,passage,questions:[[q1,o1.split('|')],[q2,o2.split('|')]]});}
// Mỗi đề dùng 16 văn bản nghe và 16 văn bản đọc mới, hai câu hỏi/văn bản.
// Các câu nghe chỉ có audio trong bài thi; không chèn bản chép vào nội dung nhìn thấy.
m(1,"listening","图书馆原定周一开放新阅览室，因为设备检查还没结束，现在改为周三上午九点。已经预约的读者不用重新登记。","新阅览室什么时候开放？","周三上午九点|周一上午九点|周三下午九点","原来的预约需要怎么办？","不用重新登记|重新登记一次|先取消再登记");
m(1,"listening","小李原来每天开车上班，最近公司附近修路。他试着坐地铁，发现虽然要走十分钟，却比开车快了二十分钟。","小李最近主要怎么上班？","坐地铁|坐公交|自己开车","他改变方式的直接原因是什么？","公司附近修路|公司搬远了|停车费用提高了");
m(1,"listening","我给妈妈买的外套尺码不合适。店员说带上收据，七天以内可以换同款的其他尺码，超过七天就需要另外申请。","外套有什么问题？","尺码不合适|颜色不合适|面料有破损","七天内换同款其他尺码要带什么？","收据|订单截图|会员卡");
m(1,"listening","老师，我周五需要去外地参加比赛，能不能周四先交作业？可以，但请把电子文件和纸质版一起交，不要只发照片。","学生想什么时候交作业？","周四|周五|下周四","老师要求交什么？","电子文件和纸质版|只交电子文件|只交纸质版");
m(1,"listening","这家小店没有做很多广告，却有不少老顾客。老板说，东西要新鲜，答应客人的时间也必须准，这比漂亮的包装更重要。","小店主要重视什么？","新鲜和守时|新鲜和包装|价格和广告","从话中可以知道什么？","有不少回头客|主要是新顾客|顾客多是游客");
m(1,"listening","我本来想在生日当天开聚会，可是朋友们那天都加班。最后我们决定提前到星期日中午，这样不用赶时间，也能一起做饭。","聚会最后安排在什么时候？","星期日中午|星期日晚上|生日当天中午","改变日期主要为了什么？","让朋友们方便参加|让大家提前订饭店|避免周末人太多");
m(1,"listening","请大家注意，前方路口暂时不能左转。去体育馆的乘客请在下一站下车，沿着人行道走五分钟，不需要再换车。","去体育馆的人在哪里下车？","下一站|这一站|再过两站","下车后还要换车吗？","不用，步行五分钟|换一辆公交|换一次地铁");
m(1,"listening","小林练习口语时总怕说错。后来他每天录一小段，周末只挑三个最常见的错误改。一个月以后，他说话自然多了。","小林周末重点做什么？","改三个常见错误|重听全部录音但不改|每天增加新话题","他的练习产生了什么变化？","说话更自然|记住更多生词|只会背原来的稿子");
m(1,"listening","这张优惠券只能在工作日上午使用，周末和节假日不能用。如果想在周六来，可以选择另一个套餐，但价格不同。","优惠券什么时候能用？","工作日上午|工作日下午|周末上午","周六来可以怎么办？","选择另一套餐|按原价买同一套餐|延期到周末晚上");
m(1,"listening","昨天我把钥匙忘在公司了。幸好邻居留着备用钥匙，我才不用等到晚上。今天我已经把钥匙挂在出门一定看得到的地方。","昨天是谁帮了说话的人？","邻居|家人|同事","今天他做了什么改变？","把钥匙挂在显眼处|把备用钥匙交给同事|把钥匙放在公司抽屉里");
m(1,"listening","活动开始前我们收到三十份报名，实际来了二十四人。其中十八人已经有汉语基础，六人是第一次学习，所以老师把大家分成两组。","实际参加活动的有多少人？","二十四人|三十人|十八人","为什么分成两组？","汉语基础不同|到场时间不同|报名先后不同");
m(1,"listening","奶奶不习惯用手机订票，我就把步骤写成大字贴在桌边。她先跟着做了两遍，第三遍没有我的帮助也完成了。","为什么把步骤写得很大？","方便奶奶看清|方便记录更多步骤|方便自己快速查找","第三遍奶奶怎么样？","自己完成了|还需要逐步指导|只完成了第一步");
m(1,"listening","我以为朋友没收到邀请，其实他已经回复了，只是消息发到了旧号码。我们解释清楚以后，又确认了一次聚会的地点。","误会主要和什么有关？","旧号码|回复时间太晚|邀请地点写错","解释以后他们又确认了什么？","聚会地点|聚会时间|参加人数");
m(1,"listening","学校食堂这周增加了小份饭。如果不够，可以再取一次。负责人说，这样既能满足不同需要，也能减少吃不完的浪费。","饭不够时可以怎样？","再取一次|另外购买一份|等下一餐再取","增加小份饭的一个目的是什么？","减少浪费|提高取餐速度|让所有人吃同样多");
m(1,"listening","这次去海边，我们没有安排每天换酒店，而是在同一家住了四晚。这样少花了整理行李的时间，还能慢慢了解附近的生活。","他们住酒店的方式是什么？","同一家住四晚|两家各住两晚|每晚换一家","这种安排有什么好处？","少花整理行李的时间|少花交通费用|能看更多不同酒店");
m(1,"listening","新同事第一次负责会议，担心漏掉事情。经理让他先列清单，再请有经验的人看一遍，而不是一个人猜每个步骤。","新同事担心什么？","漏掉事情|漏发会议邀请|无法完成报告","经理建议怎样准备？","列清单并请人检查|先按上次安排直接做|先订会议室再列清单");
m(1,"reading","社区图书角每周六上午接受捐书。请先检查书本是否完整，不收缺页的书和已经写过的练习册。捐书不等于借书积分，借阅规则保持不变。","什么时候可以捐书？","周六上午|周六下午|周日上午","下面哪种书不接收？","缺页的书|已经读过的小说|较旧但完整的故事书");
m(1,"reading","小周开始时每天背很多新词，却常常忘记。后来他减少了每天的新词数量，把省出的时间用来听对话、复述和回忆旧词。两周后，他在实际交流中能用出的词反而更多。","小周怎样调整学习？","减少新词并增加使用和复习|增加新词并减少听力|只复习不再使用","调整后的变化是什么？","交流中能用的词更多|能背出的词多但不会用|只提高了抄写速度");
m(1,"reading","博物馆通知：本周五下午因设备维护，二楼展厅暂停开放，一楼正常开放。已经购买周五门票的游客，可以在原定日期前申请改到下周使用，其他日期的门票不受影响。","暂停开放的是哪里？","二楼展厅|一楼展厅|一楼和二楼","周五门票可以怎样处理？","按通知申请改期|只能当天去一楼|只能申请退票");
m(1,"reading","两位同学一起做调查。小方认为只问熟悉的朋友最方便，小赵提醒她，这样可能只听到一种意见。最后他们向不同班级发出同样的问题，并记录没有回答的人数。","小赵担心什么？","意见来源太单一|不同班级问题不一样|没有人愿意回答","最后他们怎么做？","向不同班级提问|只问熟悉的同学|各班用不同问题");
m(1,"reading","一位读者给杂志写信，说文章里的建议对自己很有帮助，但他发现其中一个数字没有说明出处。编辑感谢他的提醒，补充了来源，并解释这是某个地区的数据，不能代表所有地方。","读者指出了什么问题？","一个数字缺少出处|一个数字写错了单位|整篇文章没有出处","编辑补充了什么限制？","数据不能代表所有地方|数据来自全国|数据没有时间限制");
m(1,"reading","小王租房时发现，离公司近的房子每月贵三百元，但每天能少坐四十分钟的车。他没有马上决定，而是把交通费用和每周可用的时间一起比较，再考虑自己的预算。","小王为什么没有立刻决定？","还要综合比较费用和时间|要先决定家具预算|要等公司决定是否搬家","近公司的房子有什么特点？","贵一些但节省通勤时间|便宜但通勤更久|贵一些且通勤更久");
m(1,"reading","餐厅推出新的预约方式。顾客需要填写人数和到店时间；如果超过预约时间十五分钟还未到，也没有提前联系，座位可能安排给其他顾客。迟到者可再询问现场是否有空位。","预约需要提供什么？","人数和到店时间|人数和预付金额|到店时间和菜名","迟到又没有联系可能有什么后果？","座位被安排给其他顾客|预约自动延期一天|必须重新等十五分钟");
m(1,"reading","一家公司让员工提出节约用纸的办法。大家没有只讨论买便宜的纸，而是先检查哪些文件可以在线阅读。一个月后，用纸数量下降了，同时重要文件仍按要求保留纸质版本。","公司先检查了什么？","哪些文件可在线阅读|哪种纸最便宜|哪些文件不再需要","节约用纸后重要文件怎样处理？","仍按要求保留纸质版|改成只在线保留|只保留第一页");
m(1,"reading","小陈每天跑步都记录速度。一次她身体不舒服，仍想追上前一天的成绩。教练提醒她，记录是帮助了解变化，不是要求每天提高。她于是停止比较单日数字，开始关注一段时间的状态。","教练对记录的看法是什么？","帮助了解变化|要求每天至少加速一次|只适合比较别人","小陈后来关注什么？","一段时间的状态|所有人的最高速度|单次最快纪录");
m(1,"reading","剧院提醒观众，演出开始后请将手机调为静音，不要拍照。迟到的观众需要在工作人员安排的时间入场，以免影响演员和其他观众。取票并不代表可以随时进入座位区。","迟到观众怎样入场？","按工作人员安排|中场时才可以买票|直接去自己的座位","为什么限制入场时间？","减少对演出和观众的影响|让取票队伍变短|方便演员更换衣服");
m(1,"reading","小林准备向外国朋友介绍家乡。他原来想背很多数字，后来改成讲自己熟悉的一条街：早上的市场、放学的孩子和晚上的灯光。朋友说，这些具体的生活让他更容易想象那座城市。","小林最后主要介绍什么？","一条熟悉街道的生活|家乡的全部历史|几个著名旅游景点","朋友为什么更容易理解？","有具体的生活细节|介绍了更多历史数字|按每条街的面积比较");
m(1,"reading","服务中心公告：领取材料时请带有效证件。请他人代领的，还需要按说明准备相关证明。材料完成后中心会发出通知；在收到通知以前到现场，不一定能够提前领取。","领取材料必须带什么？","有效证件|预约通知和购物收据|只带代领人的姓名","提前到场能保证领到吗？","不能保证|有预约就一定能|只要先交费就能");
m(1,"reading","读书小组每次讨论只选一个主题。主持人要求先让每个人说完，再回应不同意见。即使不同意，也要针对观点说明理由，不用对方的年龄或职业代替讨论内容。","讨论不同意见时应该针对什么？","观点和理由|发言的顺序|对方的职业","为什么先让每个人说完？","确保各人有表达机会|先决定谁的观点正确|减少大家提问的次数");
m(1,"reading","一家店把包装改得简单了些，但在外面清楚标出重量和保存条件。有顾客觉得不够漂亮，也有人认为更实用。店家收集了两种意见，没有因为只收到一封表扬信就判断所有顾客都满意。","新包装特别标出了什么？","重量和保存条件|价格和折扣|生产者的家庭地址","店家对意见采取了什么态度？","收集不同看法|只收集愿意表扬的人|先确定大家都满意再收集");
m(1,"reading","小赵从不喜欢在众人面前说话。参加小组后，她先负责一分钟的开场，熟悉以后再增加到三分钟。她仍会紧张，但已经能清楚说明自己的想法。她认为进步是敢于尝试，不是从此完全不紧张。","小赵开始负责多长的开场？","一分钟|三分钟|五分钟","她怎样理解进步？","紧张时也能尝试表达|一点也不紧张|只有说得最快才算");
m(1,"reading","旅行回来后，小方只保留了几个最有意义的片段写成文章。她没有按照片的全部顺序记录，而是选择一次问路的经历，说明自己如何从怕开口变成愿意交流。文章虽然短，变化却很清楚。","文章围绕什么经历？","问路|订旅馆|参观博物馆","为什么文章的变化清楚？","选择片段表现态度变化|按全部照片顺序记录|多次重复同一句评价");
m(2,"listening","周六的户外写生活动改到教室里进行，不是因为下雨，而是公园正在修路。已经报名的人请带原来的材料，集合时间不变。","为什么改在教室活动？","公园修路|公园天气变化大|公园临时不收材料","集合时间怎样？","保持不变|改到下午|提前半小时");
m(2,"listening","我给弟弟买了两本书，他却只想读其中一本。后来我发现，另一本的内容对他来说太难。选书不能只看我觉得好不好，还得看他的水平。","弟弟不读另一本的主要原因是什么？","内容太难|对内容不感兴趣|以前已经读过","说话的人得到什么认识？","要考虑读者水平|要多听书店建议|要先比较书的厚度");
m(2,"listening","新来的员工不熟悉系统，上午多花了半小时。小张没有替他做完所有操作，而是让他自己再试一次，在容易出错的地方提醒他。","小张怎样帮助新员工？","让他自己操作并适当提醒|一边替做一边说明|让他只看操作不动手","新员工多花了多少时间？","半小时|一小时|十五分钟");
m(2,"listening","我们原定十点到客户公司，可是路上堵车。司机估计会晚十五分钟，我已经打电话说明情况，并问对方是否需要调整安排。","预计晚多久？","十五分钟|五分钟|五十分钟","说话的人已经做了什么？","联系对方说明情况|请司机代为解释|到达以后再说明");
m(2,"listening","这件毛衣洗过以后变小了。我看了说明，才发现它不能用热水洗。以后不管衣服贵不贵，我都会先看清楚清洗要求。","毛衣发生什么变化？","变小了|变长了|颜色变浅了","说话的人以后会先做什么？","查看清洗要求|先问价格|先看是否打折");
m(2,"listening","小陈一直以为演讲必须一字不差。老师说，记住结构和关键词比背每句话更重要。她改用提纲练习后，即使忘了一个词也能继续说下去。","老师强调记住什么？","结构和关键词|每句话都不能变|必须记住所有难词","改用提纲以后有什么变化？","忘一个词也能继续|说得更快但常停下|仍要从头重新背");
m(2,"listening","你们周末去哪儿？我们不去远的景区了，准备坐公交到郊区散步。这样不用花很多时间在路上，还能带孩子看看植物。","他们准备怎么去郊区？","坐公交|自己开车|坐地铁","改变计划的一个好处是什么？","少花路上的时间|少花景区门票|能到更多远处景点");
m(2,"listening","小王把会议资料发到了群里，但有人打不开。他又补发了一个常用格式的版本，并请大家收到后确认，避免开会时才发现问题。","小王为什么补发文件？","有人打不开原文件|需要增加会议内容|原文件发错群","他要求收到后做什么？","确认能打开|核对文件字数|先填写所有问题");
m(2,"listening","我们做了三次实验，前两次都失败了。第三次并不是运气好，而是检查了前面的记录，发现温度没有按要求控制。","第三次成功主要因为什么？","根据记录改正温度问题|换了所有实验材料|减少了实验次数","前两次结果怎样？","失败了|一次成功一次失败|只有一次做过");
m(2,"listening","您好，这里不能停车，前面两百米有公共停车场。好的，我把车开过去再走回来，不在门口等人了。","停车场离这里多远？","两百米|二十米|两公里","司机准备怎么办？","去停车场再走回来|在门口等十分钟|请别人把车开走");
m(2,"listening","我参加读书会以后才发现，别人不同的看法能帮我看到漏掉的细节。所以现在我先记下问题，讨论时再听听大家怎么想。","不同看法带来什么帮助？","发现漏掉的细节|更快记住作者姓名|不必检查文章细节","现在读书时会先做什么？","记下问题|先写自己的结论|先问别人正确答案");
m(2,"listening","今天面试安排在下午两点，提前十五分钟可以登记。请带证件和两份简历；如果有变化，我们会通过报名时的手机号通知。","面试什么时候开始？","下午两点|下午一点四十五分|下午两点十五分","需要带几份简历？","两份|一份|三份");
m(2,"listening","楼上的邻居晚上练琴，我先礼貌地说明孩子需要早睡。他很快调整了练习时间。看来，把具体的影响说清楚，比一开始就批评更有用。","邻居最后怎样做？","调整练琴时间|取消所有练琴安排|把琴搬到了别处","说话的人先采取什么方式？","礼貌说明具体影响|要求立刻停止|请管理人员直接处罚");
m(2,"listening","我已经买好下周的车票了，但还没订旅馆。朋友提醒我，那几天有大赛，房间可能比较紧张，我今天就去确认。","什么还没有预订？","旅馆|车票|活动座位","朋友为什么提醒早点确认？","当地有大赛|票价已经下调|旅馆规定必须早订");
m(2,"listening","这次调查有一百人参加，六十人选择线上，四十人选择线下。但不能因此说全校都喜欢线上，因为参加的人只来自两个班。","选择线上学习的有多少人？","六十人|四十人|八十人","为什么不能代表全校？","参加者只来自两个班|参加者都是同一年龄|问题只允许两个答案");
m(2,"listening","我本来打算一次读完这本小说，后来发现太难坚持。现在每天只读十页，再写两句话总结。虽然慢一点，却已经连续读了二十天。","现在每天读多少页？","十页|二十页|三十页","读完每天的内容后做什么？","写两句话总结|复述整本书|写十页心得");
m(2,"reading","城市书店将于周末举办作者见面会。活动需要提前预约，每人最多预约一个座位。现场售书与参加活动分别安排，没有购买图书的读者也可以凭预约入场。","每个人最多预约几个座位？","一个|两个|三个","没有买书的人能参加吗？","可以，凭预约入场|必须现场买书|只能等有空位时再申请");
m(2,"reading","小罗写报告时把所有调查结果都放在第一页，读者看不出重点。后来她先用一段话说明最主要的发现，再把方法和细节分开放。内容没有减少，但同事更快地理解了报告。","原来报告有什么问题？","重点不清楚|资料数量不足|结论不支持主题","修改后为什么更容易读？","结构更清楚|内容更少|页数更少但顺序不变");
m(2,"reading","一家社区中心开设电脑入门课。课程允许学员使用自己的设备，也提供少量公共设备。需要借用的人应在报名时说明，现场临时申请不保证能借到。","借用设备应什么时候说明？","报名时|课前一天现场提出|第一节课结束时","临时申请能保证借到吗？","不能保证|有预约就一定能|只要早点到就能");
m(2,"reading","小陈发现自己在安静的房间能读懂文章，到了车站却听不清同样的话。他没有马上责怪自己，而是把噪声、说话速度和不熟悉的词分别记录，逐项练习。","小陈主要遇到什么困难？","嘈杂环境下听不清|车站里读不懂文章|在安静处也不能理解","他选择怎样改进？","记录影响因素并逐项练习|反复背同一段文字|每天只增加听力速度");
m(2,"reading","某公园要求游客把垃圾带到出口的分类桶。山路上不再放很多小垃圾桶，是为了减少野生动物翻找食物的机会。游客如果不理解这一安排，可以在入口查看说明。","垃圾应带到哪里？","出口的分类桶|入口的普通桶|山路最近的小桶","减少山路垃圾桶主要为了什么？","避免动物翻找食物|便于工作人员清理|要求游客减少饮水");
m(2,"reading","一个小组为活动设计海报，最初每个人都直接改文件，结果出现好几个不同版本。后来他们约定由一个人整理修改意见，再发布确认版。这样既保留不同建议，也减少重复工作。","版本混乱的原因是什么？","多人直接修改文件|修改意见太少|发布时间定得太晚","后来怎么解决？","一人汇总意见并发布确认版|由每个人发布自己的版本|先发布草稿以后不再修改");
m(2,"reading","天气预报提示本周末气温会下降，但并没有说一定下雨。小周看到标题就告诉朋友活动取消了，后来读完全文才发现，主办方只是提醒参加者带外套，活动仍按计划进行。","预报明确提示什么？","气温下降|周末一定降雨|周末气温上升","活动最终怎样安排？","按原计划进行|先取消再重新报名|只有室内部分进行");
m(2,"reading","商店的促销说明写着：买两件指定商品可享优惠，但不能与会员折扣同时使用。小方算了两种方式的总价，发现单独使用会员折扣反而便宜，因此没有为了凑两件多买。","两种折扣能否同时使用？","不能|可以，但要买三件|周末可以同时用","小方为什么没有多买？","会员折扣总价更低|买两件的总价更低|他不符合任何优惠条件");
m(2,"reading","一位老师让学生为家乡录制介绍。她没有规定必须说多少难词，而是要求听众听得懂路线、特点和个人感受。用了很多生词却让人不明白的作品，需要重新修改。","作业最重视什么？","让听众听懂主要信息|必须用完指定生词|每次必须说一样长","哪种作品需要修改？","生词多但信息不清楚|少用一个指定生词的|讲得短但表达清楚的");
m(2,"reading","小林每天提前写好第二天的待办事项。后来任务越来越多，他发现长清单让自己紧张，就改成先选三项必须完成的事情，其余按情况安排。清单变短，重要任务完成得更稳定。","小林怎样调整清单？","先列三项必须完成的事|把所有任务都列为重要|只按任务发生时间排序","调整有什么效果？","重要任务更稳定完成|完成的总数一定更多|其他事情完全不做");
m(2,"reading","剧院外的介绍板写明，这场演出有两个部分，中间休息十五分钟。观众可在休息时离座，但回到座位前要按工作人员提醒的时间入场。第二部分开始以后不立即安排迟到者进入。","中场休息多久？","十五分钟|十分钟|三十分钟","第二部分开始后迟到者怎样？","等工作人员安排|可以在第一排临时站着|必须重新购买门票");
m(2,"reading","服务中心把常见问题分成“准备材料”“现场办理”“领取结果”三个部分。负责人表示，说明并不是越长越好，而是要让第一次办理的人知道下一步做什么，以及遇到缺少材料时找谁。","说明分成几个部分？","三个|两个|四个","负责人认为说明应达到什么效果？","让人知道下一步和求助对象|让负责人少回答问题|让办理者记住全部规则");
m(2,"reading","小吴学习摄影时总想马上买更贵的设备。朋友让他先用现有相机记录同一条街一周，比较不同时间的光线。他这才发现，观察和选择比增加设备更能改变照片效果。","朋友让小吴先做什么？","用现有相机观察同一条街|借一台更贵的相机|每天到不同城市拍摄","小吴认识到什么？","观察和选择很重要|设备价格决定所有效果|拍照只要按下按钮");
m(2,"reading","有位顾客投诉送来的汤太咸。工作人员没有先争论是谁的责任，而是确认订单和顾客的具体需求，再提出可以重新制作的方案。顾客接受后，他们又记录下来，避免下次同样出错。","工作人员首先做什么？","确认订单和具体需求|先比较顾客过去的订单|先提出退款再问原因","记录问题主要为了什么？","避免再次出错|方便统计每天人数|作为以后拒绝服务的依据");
m(2,"reading","小周参加志愿活动时，原以为只要有热情就够了。实际工作中，他发现还要守时、遵守规定，并注意服务对象的感受。他因此每次活动前都阅读安排，有疑问提前询问。","小周原来怎样理解志愿活动？","有热情就够了|必须有相关工作经验|只要报名人数够多","现在活动前怎样准备？","阅读安排并提前询问|到现场再看安排|只问熟悉的同伴");
m(2,"reading","一篇文章比较两座城市的生活费用。作者提醒，房租只是其中一项，通勤、饮食和个人需要也会影响总支出。因此，同样的收入不能简单说明每个人在两地的生活感受都一样。","作者认为比较时不能只看什么？","房租|通勤时间|食品价格","同样收入能否保证生活感受相同？","不能简单保证|只要房租一样就能|只要工作一样就能");
m(3,"listening","请参加明天讲座的人注意，原来的教室只能坐四十人，现在报名人数已经有五十八人。我们换到三楼大厅，时间仍是下午三点。","讲座现在在哪里举行？","三楼大厅|二楼教室|三楼教室","为什么换地方？","报名人数超过原教室容量|原来的设备坏了|讲座时间与另一活动冲突");
m(3,"listening","这次面试以后，我没有只记住自己紧张，而是把回答不清楚的三个问题写下来。今天请朋友再问一次，看看能不能用具体例子说明。","说话的人准备怎样练习？","请朋友再问三个问题|请朋友先替自己回答|只重练自我介绍","练习时想加强什么？","用具体例子说明|把每个答案都背下来|只说明自己很紧张");
m(3,"listening","我们想订靠窗的座位，可是那一排已经满了。服务员安排我们坐在比较安静的角落，还说明如果稍后有人离开，可以再帮忙调整。","最后先安排在哪里？","安静的角落|靠窗但比较吵的座位|入口附近的座位","服务员对之后的调整怎么说？","有空位时再帮忙|用餐结束以后再调|即使有空位也不能调");
m(3,"listening","妹妹读大学以后很少回家，妈妈担心她不适应。其实她已经参加了两个小组，周末还去图书馆。她说忙是忙，但生活安排得很充实。","妹妹周末常去哪里？","图书馆|社区活动室|同乡的住处","妹妹对大学生活的感觉是什么？","忙但充实|忙且完全不适应|空闲但觉得无聊");
m(3,"listening","小赵，你的报告为什么没有比较去年的数据？去年用的调查方法不同，直接放在一起容易让人误解。所以我只说明今年的情况，并把限制写清楚。","为什么不直接比较去年数据？","调查方法不同|去年参加人数较少|今年的数据还没收齐","他如何处理这个限制？","在报告里写清楚|只在口头介绍时说明|把去年结果先当今年使用");
m(3,"listening","这两种课程总时间一样，一个每周一次，每次两小时；另一个每周两次，每次一小时。我选后者，因为两次练习之间不容易忘得太多。","说话的人选哪种？","每周两次，每次一小时|每周一次，每次两小时|每周两次，每次两小时","他选择的理由是什么？","练习间隔更短|每次练习更长|每周总时间更长");
m(3,"listening","我本来答应今天帮同事，但临时有急事。我已经向他解释，并问明天上午是否来得及。与其不说明就拖下去，不如早点一起调整。","他怎样处理临时变化？","解释并商量改到明早|让其他同事直接代替|等对方来问才解释","他认为更好的做法是什么？","早点沟通调整|今天加班做完|先答应以后再决定");
m(3,"listening","森林公园的导游说，看到动物时不要追，也不要用食物引它们。远远观察就好，照片拍不到也没关系，保护它们正常生活更重要。","导游建议如何看动物？","远远观察|靠近以后拍照|用少量食物引来","拍不到照片时应怎样？","尊重动物正常生活|等动物靠近再离开|先尝试追上动物");
m(3,"listening","快递员说包裹放在前台了，可前台只找到一个同姓的包裹。我没有马上拿走，而是先核对号码，发现那是另一个人的。","为什么没有直接拿走？","要先核对号码|要先检查包装是否完整|要等快递员回来","最后发现包裹属于谁？","另一个人|前台工作人员|同姓但同一个人");
m(3,"listening","小刘周末参加了社区清理活动。以前他觉得环保只是少用袋子，这次才发现，正确分类和减少不必要的购买同样有作用。","小刘参加了什么活动？","社区清理|社区读书活动|社区体育活动","这次他新增了什么认识？","分类和减少无用购买也有作用|只要正确分类就不用少买|只有少用袋子才有效");
m(3,"listening","医生，我忘了上次检查的日期。不要凭印象写，你可以查看预约记录；如果还是找不到，我们再一起确认。准确记录对了解变化很重要。","医生建议先查什么？","预约记录|上次缴费记录|医生的工作安排","为什么不能凭印象填？","需要准确记录|上次日期会影响预约费用|日期只能由护士填写");
m(3,"listening","昨天小组讨论到一半，大家发现对“完成”的理解不一样。有人认为写完就算，有人认为还要检查。于是我们先统一标准，再继续分工。","讨论中发现了什么问题？","对完成的标准不同|对分工人数不同意|对开会地点不一致","下一步先做什么？","统一标准|重新分配人数|先各自继续再统一");
m(3,"listening","我在外地旅行时听不懂一种当地说法，先请对方换成普通话，又确认了一遍地点。对方很耐心，没有因为我问第二次就不高兴。","听不懂时怎么做？","请对方用普通话再确认|请对方重复当地说法|只根据手势判断","对方态度怎样？","耐心|起初不耐烦后来答应|没有确认地点");
m(3,"listening","这份活动总结写得不错，不过只说“大家都满意”还不够。可以补充有多少人回答、他们提出什么建议，让结论更有根据。","总结中的什么表达需要补充依据？","大家都满意|活动人数|活动时间","建议补充哪些内容？","回答人数和意见|问卷题数和标题|活动预算和海报样式");
m(3,"listening","虽然学完了课程，我仍觉得写段落不够自然。我决定每周写一篇，再请老师只指出最影响理解的三个问题，改完以后重新写。","课程后主要想加强什么？","写段落|不看稿讲述|听广播","得到老师意见后准备怎样做？","修改后重写|只看老师给的总分|等下一次再写");
m(3,"listening","今天我们把旧纸盒做成了收纳盒。孩子说，比起直接扔掉，自己动手改一改更有意思。不过有损坏或不合适的材料，我们还是按规定处理。","旧纸盒被做成了什么？","收纳盒|文件夹|购物袋","不合适的材料怎么处理？","按规定处理|和纸盒全部一起改造|先留到下次活动再分");
m(3,"reading","学习中心举办免费口语活动，每次围绕一个实际任务展开，例如问路、安排聚会或说明问题。主持人会先让学员尝试，再提供反馈。活动不承诺考试成绩，鼓励大家把练习用于真实交流。","活动围绕什么展开？","实际交流任务|听讲后背诵原文|重复同一套考试题","学员先做什么？","先尝试表达|先听全部示范再参与|先填写考试分数");
m(3,"reading","小安搬到新城市后，最初只和同乡来往。后来参加社区活动，她认识了不同年龄和职业的人，也开始理解当地人的生活习惯。她发现，适应并不是放弃自己的习惯，而是愿意了解别人。","参加活动带来什么变化？","认识更多不同背景的人|只参加同乡的活动|减少了所有交流","她怎样理解适应？","愿意了解别人|只接受当地人的习惯|只保留自己的生活圈");
m(3,"reading","一家旅馆把退房提醒从长篇说明改成三个清楚的步骤，同时保留详细规则的链接。客人能先看到何时退房、钥匙放哪里和需要帮助时联系谁，遇到特殊情况再查完整说明。","新的提醒重点是什么？","清楚的三个步骤|简短的两个注意事项|完整规则不再分段","详细规则是否被保留？","保留了链接|只剩现场口头解释|仅在预订时显示");
m(3,"reading","小刘为比较两条上班路线，连续记录了五天。他发现地铁时间比较稳定，公交有时快、有时因堵车很慢。因此他没有只选择最快的一次记录，而是考虑通常需要的时间和变化。","他连续记录了多久？","五天|四天|一周","选择路线时考虑什么？","通常时间及其变化|只看五天中最慢的一次|只比较交通费用");
m(3,"reading","文章指出，听到一个新观点时，可以先问“它依据什么”，再决定是否接受。提出问题不是故意反对，而是为了理解理由。即使结论与自己的想法相同，也需要看依据是否足够。","提问依据的目的是什么？","理解理由|先让对方同意自己|先记住结论","观点与自己相同时还要看什么？","依据是否足够|是否与多数人一致|是否说得很有信心");
m(3,"reading","公共自行车站增加了还车位置，但工作人员提醒，不是任何空地都能停车。车辆需要放在规定范围内，不能挡住人行道和入口。方便自己时也要考虑别人通行。","自行车应停在哪里？","规定范围内|车站外所有空地|任何不在车道上的地方","规定主要兼顾什么？","别人通行|停车位置离家最近|还车速度最快");
m(3,"reading","小齐写旅游日记时，第一稿只有“很好玩”“非常漂亮”等评价。老师请他补充看到什么、发生什么和自己怎样反应。加上这些细节以后，读者不用去过那里，也能理解他的感受。","第一稿缺少什么？","具体细节|文章标题|作者的评价","补充细节后读者更容易理解什么？","作者的感受|旅行花了多少钱|全部照片的顺序");
m(3,"reading","公司试行每周一次短会，要求每个人只说进度、困难和下一步。需要深入讨论的内容另约时间。一个月后，会议时间减少了，但问题更容易被发现，成员也知道该找谁协助。","短会主要报告什么？","进度、困难和下一步|进度和全年计划|困难和个人经历","需要深入讨论时怎么办？","另约时间|在同一次短会中延长|改成只发一条消息");
m(3,"reading","书店的活动海报说“前二十名报名者可获赠图书”，并没有说所有参加者都有。小方把海报仔细读完后，发现自己仍可参加，只是不能保证收到赠书。他还是决定去听讲座。","赠书范围是什么？","前二十名报名者|前二十名到场者|所有预约成功者","小方能否参加讲座？","仍可参加|要等讲座最后一段|只能参加另一天");
m(3,"reading","同样是练习半小时，小李一直看字幕，小陈先不看字幕听两遍，再核对没听懂的地方。两人都很认真，但练习的目标不同。若想提高独立听懂的能力，需要安排不依赖文字的阶段。","两人练习有什么不同？","使用字幕的方式|学习的认真程度|同一段材料的长度","提高独立听懂能力要安排什么？","不依赖文字的阶段|更多依赖字幕的阶段|只增加阅读量");
m(3,"reading","一份城市介绍写着，东部地区雨水较多，西部一些地方比较干燥。作者同时提醒，同一区域内也会有差别，旅行前仍应查看具体目的地的天气，不能只根据大区域的特点准备行李。","旅行前仍需查看什么？","具体目的地天气|区域的平均房租|上一年的全部天气","为什么不能只看大区域特点？","区域内部也有差别|东部所有地方都下雨|西部天气不会变化");
m(3,"reading","小罗的朋友迟迟没有回复，她以为对方不重视自己。后来才知道朋友正在处理家里的急事。她意识到，在不了解情况时，自己的猜测并不能代替事实，于是先询问而不是直接批评。","她最初为什么不高兴？","以为朋友不重视自己|朋友解释得不够清楚|她已经知道朋友有急事","后来她改变了什么做法？","先询问情况|不再向朋友提问|让朋友按时报告全部安排");
m(3,"reading","社区计划把闲置房间改成学习室。有人希望增加座位，有人担心声音太大。负责人把意见分成空间、时间和管理三个方面，并安排短期试用，再根据实际情况调整。","负责人如何整理意见？","分为空间、时间和管理|按意见人数从多到少|分成赞成和反对两种","正式调整前准备怎样做？","短期试用|先固定所有规则|直接增加到最大座位数");
m(3,"reading","一位学员完成了全部课程，练习成绩也不错。但在讲述一次经历时，他发现自己常停下来找词。他没有否定之前的学习，而是把下一阶段目标改为每周完成两次不看稿的讲述，录音后再检查。","学员仍遇到什么困难？","讲述时常停下来找词|不愿在真实情况中说话|没有完成全部课程","下一阶段目标是什么？","每周两次不看稿讲述|每周两次看稿朗读|每月只做两道选择题");
m(3,"reading","活动组织者原先认为报名人数越多越成功。试办后发现，人数太多时每个人开口的机会很少。于是下一次限制小组人数，并把“每人是否完成交流任务”作为另一个观察标准。","组织者原来重视什么？","报名人数|活动结束时间|小组数量","后来增加了什么标准？","每人是否完成交流任务|每人说了多少难词|所有人是否同时发言");
m(3,"reading","小林最后一次模拟练习比第一次低了五分。她检查后发现，听力比以前好，阅读却因时间分配不当漏了几题。她决定分别分析技能和时间问题，不只根据一次总分判断自己有没有进步。","总分下降的一个原因是什么？","阅读时间分配不当|阅读词汇完全没学过|听力时间过长导致没做","她准备怎样判断进步？","分别分析技能和时间问题|比较不同同学的总分|只反复做正确题");

const mockWriting=[
[
['安排','Một người đã sắp xếp xong lịch cuối tuần.','我已经安排好了周末的活动。','Wǒ yǐjīng ānpái hǎo le zhōumò de huódòng.',['周末的活动我已经安排好了。']],
['耐心','Giáo viên kiên nhẫn giải thích vấn đề này cho học sinh.','老师耐心地向学生解释这个问题。','Lǎoshī nàixīn de xiàng xuésheng jiěshì zhège wèntí.',['老师向学生耐心地解释这个问题。']],
['提前','Người nói đến sân bay trước hai giờ.','我提前两个小时到了机场。','Wǒ tíqián liǎng ge xiǎoshí dào le jīchǎng.',['我提前两小时到了机场。']],
['保护','Hai người tình nguyện đang bảo vệ cây cối trong công viên.','两位志愿者正在保护公园里的植物。','Liǎng wèi zhìyuànzhě zhèngzài bǎohù gōngyuán lǐ de zhíwù.',['两个志愿者正在保护公园里的植物。']],
['根据','Người học chọn khóa phù hợp dựa theo trình độ của mình.','我根据自己的水平选择了合适的课程。','Wǒ gēnjù zìjǐ de shuǐpíng xuǎnzé le héshì de kèchéng.',['根据自己的水平，我选择了合适的课程。']],
['学习改变','Viết đoạn ít nhất 80 chữ Hán về một thay đổi trong cách học: vấn đề ban đầu → điều chỉnh → kết quả → kế hoạch tiếp theo.','以前我每天花很多时间背生词，可是和别人交流时总是想不起来。后来我改变了方法，先听一段对话，再用新词说自己的经历。我还把常犯的错误写在本子上，隔几天复习一次。一个月以后，我不仅记得更牢，而且说话也自然了一些。今后我想继续练习，每周请朋友给我提出具体的建议。']
],
[
['负责','Tiểu Trương phụ trách sắp xếp cuộc họp ngày mai.','小张负责安排明天的会议。','Xiǎo Zhāng fùzé ānpái míngtiān de huìyì.',['明天的会议由小张负责安排。']],
['节约','Các học sinh dùng lại giấy để tiết kiệm tài nguyên.','同学们重复使用纸张来节约资源。','Tóngxuémen chóngfù shǐyòng zhǐzhāng lái jiéyuē zīyuán.',['为了节约资源，同学们重复使用纸张。']],
['及时','Một người liên hệ khách hàng kịp thời sau khi phát hiện vấn đề.','发现问题以后，他及时联系了客户。','Fāxiàn wèntí yǐhòu, tā jíshí liánxì le kèhù.',['他发现问题以后及时联系了客户。']],
['虽然','Dù hôm nay lạnh, hai người bạn vẫn đi bộ đến thư viện.','虽然今天很冷，他们还是步行去了图书馆。','Suīrán jīntiān hěn lěng, tāmen háishi bùxíng qù le túshūguǎn.',['今天虽然很冷，他们还是步行去了图书馆。']],
['比较','Người mua so sánh chất lượng hai chiếc ba lô trước khi chọn.','他比较了两个背包的质量以后才作出选择。','Tā bǐjiào le liǎng ge bēibāo de zhìliàng yǐhòu cái zuò chū xuǎnzé.',['比较了两个背包的质量以后，他才作出选择。']],
['共同任务','Viết đoạn ít nhất 80 chữ Hán kể một lần cùng người khác hoàn thành nhiệm vụ: phân công → khó khăn → cách giải quyết → điều rút ra.','上个月，我们小组一起准备学校的读书活动。开始的时候，大家都想做自己喜欢的部分，却没有人负责联系场地。发现问题以后，我们重新分工，把每个人的任务和完成时间写清楚。遇到困难时，大家及时交流，没有互相责怪。最后活动顺利举行，参加者也提出了不少有用的意见。这次经历让我明白，合作不仅需要热情，还需要明确的责任和耐心的沟通。']
],
[
['坚持','Một học viên vẫn kiên trì luyện nói dù công việc bận.','尽管工作很忙，他还是坚持练习口语。','Jǐnguǎn gōngzuò hěn máng, tā háishi jiānchí liànxí kǒuyǔ.',['他尽管工作很忙，还是坚持练习口语。']],
['提醒','Nhân viên nhắc hành khách kiểm tra giấy tờ trước khi lên máy bay.','工作人员提醒乘客登机前检查证件。','Gōngzuò rényuán tíxǐng chéngkè dēngjī qián jiǎnchá zhèngjiàn.',['工作人员提醒乘客在登机前检查证件。']],
['印象','Sự giúp đỡ nhiệt tình của người dân để lại ấn tượng sâu sắc.','当地人的热情帮助给我留下了深刻的印象。','Dāngdì rén de rèqíng bāngzhù gěi wǒ liú xià le shēnkè de yìnxiàng.',['当地人热情的帮助给我留下了深刻的印象。']],
['不仅','Căn phòng mới không chỉ sáng mà còn yên tĩnh.','新房间不仅明亮，而且很安静。','Xīn fángjiān bùjǐn míngliàng, érqiě hěn ānjìng.',['新房间不仅明亮，还很安静。']],
['说明','Người nói giải thích rõ lý do đến muộn với đồng nghiệp.','他向同事说明了迟到的原因。','Tā xiàng tóngshì shuōmíng le chídào de yuányīn.',['他把迟到的原因向同事说明了。']],
['未来计划','Viết đoạn ít nhất 80 chữ Hán về kế hoạch tiếp tục dùng tiếng Trung sau khóa: mục tiêu → hoạt động cụ thể → lịch → cách tự đánh giá.','完成这门课程以后，我希望能在旅行和工作中更自然地使用汉语。为了实现这个目标，我打算每天阅读一篇短文，每周和朋友讨论两次实际话题。我还会继续写日记，把不熟悉的表达记下来，定期复习。每个月，我会录一段不看稿的介绍，与上个月的录音比较。我知道做对练习题并不等于能够自由交流，所以会认真观察自己的变化，并根据需要调整计划。']
]
];

function assignVocabulary(reference){
  const slots=units.flatMap((_,i)=>Array.from({length:i%2===0?13:12},()=>i));
  const pinned={城:51,日子:73,相互:8,背:2,友谊:8,超过:47,功夫:58,面对:9,拍:59,对面:33,成为:16,得意:45,电视剧:58,干:52,厉害:45,师傅:12,降:52,流行:58,仍:73,原来:7,答:20,另:38,压:43,组:28,此次:35,奖:45,仍然:78};
  for(const [word,number]of Object.entries(pinned))if(!units[number-1].words.includes(word))units[number-1].words.push(word);
  const matrix=reference.vocabulary.map(v=>units.map((s,i)=>{
    const exact=s.words.includes(v.hanzi),inDialogue=s.d.some(d=>d.zh.includes(v.hanzi)),inPattern=s.pattern.includes(v.hanzi);
    return 200-(pinned[v.hanzi]===i+1?220:0)-(exact?110:0)-(weekHints[Math.floor(i/5)].has(v.hanzi)?65:0)-(inDialogue?(v.hanzi.length>1?26:7):0)-(inPattern?30:0);
  }));
  // Hungarian assignment keeps each official sense exactly once, with fixed 12/13-word capacities.
  const n=slots.length,p=Array(n+1).fill(0),way=Array(n+1).fill(0),a=Array(n+1).fill(0),b=Array(n+1).fill(0);
  for(let row=1;row<=n;row++){
    p[0]=row;let col=0;const min=Array(n+1).fill(Infinity),used=Array(n+1).fill(false);
    do{
      used[col]=true;const current=p[col];let delta=Infinity,next=0;
      for(let j=1;j<=n;j++)if(!used[j]){const cost=matrix[current-1][slots[j-1]]-a[current]-b[j];if(cost<min[j]){min[j]=cost;way[j]=col;}if(min[j]<delta){delta=min[j];next=j;}}
      for(let j=0;j<=n;j++)if(used[j]){a[p[j]]+=delta;b[j]-=delta;}else min[j]-=delta;
      col=next;
    }while(p[col]!==0);
    do{const prev=way[col];p[col]=p[prev];col=prev;}while(col!==0);
  }
  const bins=units.map(()=>[]);p.slice(1).forEach((row,col)=>bins[slots[col]].push(reference.vocabulary[row-1]));
  bins.forEach(bin=>bin.sort((x,y)=>x.serial-y.serial));return bins;
}
function recall(v,index,pool,reference){
  const distractors=[];
  for(const other of [...rotate(pool,index+1),...reference.vocabulary]){
    if(other.meaning!==v.meaning&&!distractors.includes(other.meaning))distractors.push(other.meaning);
    if(distractors.length===3)break;
  }
  return mcq('reading','Chọn nghĩa đúng của mục từ: '+v.hanzi+' ('+v.pinyin+').',[v.meaning,...distractors],v.hanzi+' ['+v.pinyin+']: '+v.meaning+'. Đặt một câu có nghĩa và nói rõ chủ thể, hoàn cảnh sử dụng.',index);
}
function build(){
  const reference=JSON.parse(fs.readFileSync(path.join(root,'data/hsk4-reference.json'),'utf8'));
  if(units.length!==80||reference.vocabulary.length!==1000||reference.vocabulary.some((v,i)=>v.serial!==i+1001||!v.meaning))throw Error('Cần 80 bài và đủ 1000 mục từ có nghĩa Việt, serial 1001–2000');
  const bins=assignVocabulary(reference),lessons=[];
  for(let week=1;week<=16;week++){
    const studied=[];
    for(let weekday=0;weekday<5;weekday++){
      const index=(week-1)*5+weekday,s=units[index],pool=bins[index],day=(week-1)*7+weekday+1;
      const lesson={day,week,title:s.title,objective:'Dùng '+s.pattern+' để trao đổi về '+s.title.toLowerCase()+'; học '+pool.length+' mục từ và vận dụng qua nghe–nói–đọc–viết.',vocab:pool.map(v=>[v.hanzi,v.pinyin,v.meaning]),practice:practice(s),content:{minutes:90,kind:'lesson',grammar:[grammar(s)],dialogue:cleanDialogue(s),exercises:writing(s),quiz:[...contexts(s,index),...pool.map((v,j)=>recall(v,j+index,pool,reference))],reviewDays:spaced(day),tasks:dailyTasks(s)}};
      lessons.push(lesson);studied.push(lesson);
    }
    const weeklyPool=bins.slice((week-1)*5,week*5).flat();
    for(let r=0;r<2;r++){
      const day=(week-1)*7+6+r,s=units[(week-1)*5+(r?4:1)],targets=weeklyPool.filter((_,i)=>i%2===r);
      lessons.push({day,week,title:(r?'Truy hồi và bù bài: ':'Ôn tích hợp: ')+weekNames[week-1],objective:'Truy hồi '+targets.length+' mục từ trong tuần, giải thích bằng chứng nghe/đọc, vận dụng cấu trúc và sửa lỗi trước khi học tiếp.',vocab:[],practice:practice(s),content:{minutes:90,kind:'review',grammar:units.slice((week-1)*5,week*5).map(grammar),dialogue:cleanDialogue(s),exercises:[...writing(s),...writing(units[(week-1)*5+(r?2:3)]).slice(0,2)],quiz:[...contexts(s,day),...targets.map((v,j)=>recall(v,j+r,weeklyPool,reference))],reviewDays:spaced(day),tasks:dailyTasks(s,true)}});
    }
  }
  function finalReview(day,title,indices,objective){const s=units[indices[0]],chosen=indices.map(i=>units[i]);lessons.push({day,week:Math.ceil(day/7),title,objective,vocab:[],practice:practice(s),content:{minutes:90,kind:'review',grammar:chosen.map(grammar),dialogue:cleanDialogue(s),exercises:chosen.slice(0,3).flatMap(writing),quiz:chosen.flatMap((x,i)=>contexts(x,day+i)),reviewDays:spaced(day),tasks:[...dailyTasks(s,true),'Trọng tâm: '+objective+' Tự viết thêm đoạn 80–100 chữ Hán có mở ý, sự kiện/lý do và kết luận; kiểm tra đủ ý, từ nối, trật tự từ và lỗi chữ.']}});}
  function mock(day,number){
    const set=mockSets[number-1];if(set.filter(x=>x.kind==='listening').length!==16||set.filter(x=>x.kind==='reading').length!==16)throw Error('Mỗi đề cần 16 bài nghe và 16 bài đọc mới');
    const quiz=set.flatMap((s,i)=>s.questions.map(([q,opts],j)=>mcq(s.kind,(s.kind==='listening'?'Nghe đoạn số '+(i+1)+' rồi trả lời: ':'Đọc: '+s.passage+' Câu hỏi: ')+q,opts,'Bằng chứng trong văn bản: '+s.passage,i+j+number,s.kind==='listening'?s.passage:undefined)));
    const items=mockWriting[number-1],paragraph=items[5];
    const exercises=items.slice(0,5).map(([keyword,situation,answer,pinyin,alternatives])=>({prompt:'Viết câu theo gợi ý: dùng “'+keyword+'”. Tình huống bằng chữ thay tranh: '+situation,answer,pinyin,alternatives,explanation:'Câu mẫu: '+answer+' Yêu cầu: dùng đúng từ đã cho, diễn đạt đủ tình huống, đúng trật tự từ. Ứng dụng chỉ nhận câu mẫu và các biến thể đã biên soạn; câu đúng khác cần tự đối chiếu hoặc hỏi người hướng dẫn.'}));
    exercises.push({prompt:'Tự đánh giá đoạn văn: '+paragraph[1],answer:paragraph[2],pinyin:'',explanation:'Tự đánh giá theo 5 tiêu chí, mỗi tiêu chí 0–2 điểm: đủ ít nhất 80 chữ Hán và đúng chủ đề; đủ các ý yêu cầu; bố cục có trình tự và từ nối; ngữ pháp/trật tự từ; chữ Hán và dấu câu. Bài này không chấm tự động, không bắt buộc giống đoạn mẫu. Đọc mẫu sau khi tự viết, sửa lại và nhờ người hướng dẫn phản hồi. Điểm tự nhận xét không quy đổi thành điểm thi.'});
    const s=units[75+number];
    lessons.push({day,week:Math.ceil(day/7),title:'Đề luyện HSK4 số '+number+' · 80 phút',objective:'Luyện 32 câu nghe, 32 câu đọc, 5 viết câu có hướng dẫn và một đoạn ít nhất 80 chữ Hán; tự phân tích lỗi và khả năng diễn đạt.',vocab:[],practice:practice(s),content:{minutes:80,kind:'mock',grammar:[{pattern:'Hướng dẫn luyện đề HSK4',explanation:'70 câu trong 80 phút: 32 nghe, 32 đọc, 5 viết câu và 1 đoạn văn. Nội dung ứng dụng tự biên soạn; tình huống chữ thay tranh của phần viết câu, âm thanh dùng giọng trình duyệt. Đây là bài luyện kỹ năng, không tái hiện toàn bộ định dạng đề chính thức. 69 câu có đáp án hỗ trợ chấm; đoạn văn tự đánh giá bằng rubric, không chấm theo việc giống mẫu.',example:s.d[1].zh,pinyin:s.d[1].py,meaning:s.d[1].vi}],dialogue:cleanDialogue(s),exercises,quiz,reviewDays:spaced(day),tasks:[
      '80 phút: bấm Bắt đầu đề và làm liên tục. Tự phân thời gian: nghe 20 phút và 5 phút kiểm tra/ghi đáp án; đọc 30 phút; viết 25 phút. Đồng hồ tính tổng thời gian, hết giờ tự nộp.',
      '32 câu nghe: 16 văn bản mới với hai câu hỏi/văn bản. Nghe tối đa hai lượt, chọn theo bằng chứng; không xem bản chép trước khi nộp.',
      '32 câu đọc: 16 văn bản mới với hai câu hỏi/văn bản; phân biệt chi tiết, nguyên nhân, điều kiện và suy luận có căn cứ.',
      '5 câu viết: dùng đúng từ và tình huống gợi ý bằng chữ thay tranh; nhiều cách viết hợp ngữ pháp có thể đúng, nhưng ứng dụng chỉ nhận các mẫu và biến thể đã biên soạn.',
      '1 đoạn văn: tự viết ít nhất 80 chữ Hán theo chủ đề và trình tự được yêu cầu. Phần này tự đánh giá theo 5 tiêu chí; không nằm trong tỷ lệ đúng tự động của 69 câu còn lại.',
      'Sau nộp: đọc giải thích, ghi lỗi của từng kỹ năng, làm lại không xem đáp án. Mục tiêu tự học: ít nhất 80% phần tự chấm và không kỹ năng nào dưới 70%, đoạn văn từ 8/10 theo rubric; đây không phải ngưỡng điểm HSK chính thức.',
      'Ghi âm bài nói 2–3 phút tóm tắt chủ đề đoạn viết, tự kiểm tra mạch ý và thanh điệu; nhờ người hướng dẫn nhận xét nếu có điều kiện.'
    ]}});
  }
  finalReview(113,'Tổng ôn theo chủ đề và sổ lỗi',[0,8,17,26,36,47],'Kiểm tra từ theo chủ đề, điều kiện/nhượng bộ, trình tự thời gian và tình huống công việc; chọn hai nhóm lỗi cần tập trung.');
  mock(114,1);
  finalReview(115,'Chữa đề 1 và vá lỗ hổng',[4,11,19,32,43,63],'Đọc lại từng câu sai/bỏ trống của đề 1; chỉ ra bằng chứng, sửa câu viết, tự viết lại đoạn mà không nhìn mẫu.');
  finalReview(116,'Luyện tích hợp trong tình huống mới',[15,23,30,51,67,70],'Tóm tắt một thông báo và thuật lại trải nghiệm; nói hai phút, viết 80–100 chữ với ít nhất ba từ nối phù hợp.');
  mock(117,2);
  finalReview(118,'Chữa đề 2 và điều chỉnh thời gian',[6,29,41,54,66,71],'Phân biệt thiếu kiến thức và thiếu thời gian; chữa bằng chứng nghe/đọc, kiểm tra các câu viết đúng khác đáp án mẫu.');
  finalReview(119,'Tổng kết năng lực và chuẩn bị đề cuối',[59,64,73,75,77,79],'Tự đối chiếu mục tiêu nghe–nói–đọc–viết; ôn từ khó từ sổ lỗi, trình bày ý kiến có lý do và lập kế hoạch duy trì sau khóa.');
  mock(120,3);
  const course={id:'hsk4-120',name:'HSK4',description:'Khóa HSK4 trong 120 ngày nối tiếp HSK3, bổ sung đúng 1.000 mục từ cấp 4 theo đề cương HSK 3.0 (1001–2000), nâng danh mục tích lũy lên 2.000 mục từ. Học khoảng 90 phút/ngày: 16 tuần gồm 5 buổi mới và 2 buổi ôn, sau đó 8 ngày tổng ôn, chữa lỗi và ba đề luyện 70 câu/80 phút. Mỗi ngày luyện nghe–nói–đọc–viết với ngữ pháp tiếng Việt, hội thoại và ôn cách quãng. Viết câu dùng tình huống chữ thay tranh; đoạn ít nhất 80 chữ Hán tự đánh giá theo tiêu chí. Cần nền tảng tương đương HSK3; 120 ngày là lịch học đề xuất, không bảo đảm chứng chỉ hay kết quả thi.',days:120,standard:reference.standard,vocabularyCount:1000,cumulativeVocabularyCount:2000,studyWeeks:16,sources:['https://www.chinesetest.cn/HSK/4','https://www.chinesetest.cn/syllabus',reference.source,'https://hsk-sample-1409982902.cos.ap-beijing.myqcloud.com/HSK3.0.zip'],competencies:weekNames.map(name=>'Nghe, trao đổi, đọc và viết có lý do trong chủ đề '+name.toLowerCase()+'.')};
  if(lessons.length!==120||lessons.some((l,i)=>l.day!==i+1))throw Error('Ngày học không liên tục 1–120');
  const maxContentChars=Math.max(...lessons.map(l=>JSON.stringify(l.content).length)),payloadBytes=Buffer.byteLength(JSON.stringify({curriculum:lessons}),'utf8');
  if(maxContentChars>48000||payloadBytes>=3.5*1024*1024)throw Error('Nội dung vượt giới hạn Sheet hoặc cầu nối');
  fs.writeFileSync(path.join(root,'data/hsk4-120.json'),JSON.stringify({course,lessons},null,2)+'\n','utf8');
  return {days:120,studyDays:80,newVocabulary:bins.flat().length,grammarPatterns:new Set(units.map(s=>s.pattern)).size,maxContentChars,payloadBytes,mocks:mockSets.map(s=>({passages:s.length,questions:s.length*2})),unmatched:bins.flatMap((bin,i)=>bin.filter(v=>!weekHints[Math.floor(i/5)].has(v.hanzi)&&!units[i].words.includes(v.hanzi)&&!units[i].d.some(d=>d.zh.includes(v.hanzi))).map(v=>({word:v.hanzi,unit:i+1,title:units[i].title})))};
}
if(require.main===module)console.log(JSON.stringify(build()));
module.exports={build,units,mockSets};


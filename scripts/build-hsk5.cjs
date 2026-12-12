'use strict';
// Các tình huống và lời giải do ứng dụng biên soạn; nguồn từ vựng được lưu riêng.
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const units=[];
function u(title,words,pattern,explanation,dialogue,lq,lo,rq,ro){
  const d=dialogue.trim().split('\n').map(line=>{const [segmented,py,vi]=line.split('|');return {zh:segmented.replaceAll('/',''),py,vi,segments:segmented.split('/')};});
  if(d.length!==4||d.some(x=>!x.zh||!x.py||!x.vi))throw Error('Thiếu hội thoại: '+title);
  units.push({title,words:words.split(' '),pattern,explanation,d,lq,lo:lo.split('|'),rq,ro:ro.split('|')});
}
const weekNames=['Chiến lược học và tư duy','Quan hệ và cảm xúc','Đại học và nghiên cứu','Nghề nghiệp và tuyển dụng','Quản lý dự án','Kinh tế và tiêu dùng','Đô thị và dịch vụ công','Sức khỏe và lối sống','Thiên nhiên và môi trường','Khoa học và công nghệ','Truyền thông và thông tin','Văn hóa và di sản','Du lịch và giao lưu','Gia đình và thế hệ','Nghệ thuật và sáng tạo','Xã hội và cộng đồng','Lập luận và ra quyết định','Đọc văn bản dài','Viết và thuyết trình','Tích hợp và tự chủ'];

// Tuần 1: phương pháp học, bằng chứng và tự điều chỉnh.
u('Đánh giá điểm xuất phát','评估 水平 基础 薄弱 目标 掌握 运用 巩固','并非…而是…','并非 phủ định một cách hiểu, 而是 đưa cách hiểu thay thế. Hai vế cần nói về cùng một vấn đề; không dùng để nối hai sự việc không liên quan.',`
我读文章很快，可是一讨论就找不到词。|Wǒ dú wénzhāng hěn kuài, kěshì yí tǎolùn jiù zhǎo bú dào cí.|Tôi đọc bài khá nhanh nhưng cứ thảo luận là không tìm được từ.
问题/并非/完全不懂，/而是/缺少主动表达的练习。|Wèntí bìngfēi wánquán bù dǒng, érshì quēshǎo zhǔdòng biǎodá de liànxí.|Vấn đề không phải hoàn toàn không hiểu mà là thiếu luyện diễn đạt chủ động.
那我先录一段介绍，再找出最常停顿的地方。|Nà wǒ xiān lù yí duàn jièshào, zài zhǎo chū zuì cháng tíngdùn de dìfang.|Vậy tôi ghi âm một đoạn giới thiệu trước rồi tìm chỗ hay ngập ngừng nhất.
对，把能认出的词变成能自然使用的词。|Duì, bǎ néng rèn chū de cí biàn chéng néng zìrán shǐyòng de cí.|Đúng, hãy biến từ nhận ra được thành từ dùng tự nhiên được.`, 'Người học thiếu loại luyện tập nào?','主动表达|抄写课文|快速阅读','他准备先做什么？','录一段介绍|买一本词典|停止阅读');
u('Thiết kế chu kỳ ôn','周期 遗忘 规律 分配 灵活 持续 效果 反馈','与其…不如…','与其 đưa phương án được cân nhắc nhưng kém phù hợp; 不如 giới thiệu lựa chọn người nói ưu tiên. Thường dùng để khuyên hoặc đề xuất.',`
我想周日一次复习整周的生词。|Wǒ xiǎng zhōurì yí cì fùxí zhěng zhōu de shēngcí.|Tôi muốn chủ nhật ôn từ mới cả tuần một lần.
与其/等到周末再背，/不如/每天安排几次短复习。|Yǔqí děng dào zhōumò zài bèi, bùrú měitiān ānpái jǐ cì duǎn fùxí.|Thay vì đợi cuối tuần mới học thuộc, chi bằng mỗi ngày bố trí vài lượt ôn ngắn.
我可以早上回忆，晚上用这些词讲一件事。|Wǒ kěyǐ zǎoshang huíyì, wǎnshang yòng zhèxiē cí jiǎng yí jiàn shì.|Tôi có thể sáng truy hồi, tối dùng những từ ấy kể một việc.
一个月以后，再根据遗忘情况调整周期。|Yí ge yuè yǐhòu, zài gēnjù yíwàng qíngkuàng tiáozhěng zhōuqī.|Sau một tháng hãy điều chỉnh chu kỳ theo tình trạng quên.`, 'Bạn học đề nghị ôn như thế nào?','每天短复习|只在周日复习|一个月后才复习','什么时候调整周期？','观察一个月以后|每学一个词以后|考试结束以前');
u('Phản hồi có căn cứ','证据 依据 判断 主观 客观 分析 观察 反映','之所以…是因为…','之所以 nêu kết quả cần giải thích, 是因为 nêu nguyên nhân. Chủ ngữ có thể đứng trước 之所以; tránh thêm một 因此 không cần thiết ở giữa.',`
这周我的听力成绩提高了，是不是因为题目简单？|Zhè zhōu wǒ de tīnglì chéngjì tígāo le, shì bu shì yīnwèi tímù jiǎndān?|Tuần này điểm nghe của tôi tăng, có phải vì đề dễ không?
我/之所以/更有信心，/是因为/没看字幕也能抓住主要信息。|Wǒ zhī suǒyǐ gèng yǒu xìnxīn, shì yīnwèi méi kàn zìmù yě néng zhuā zhù zhǔyào xìnxī.|Tôi tự tin hơn là vì không xem phụ đề vẫn nắm được thông tin chính.
我们用难度相近的新材料再检查一次吧。|Wǒmen yòng nándù xiāngjìn de xīn cáiliào zài jiǎnchá yí cì ba.|Hãy kiểm tra lại bằng tư liệu mới có độ khó tương đương.
这样才能区分偶然的分数变化和真正的进步。|Zhèyàng cái néng qūfēn ǒurán de fēnshù biànhuà hé zhēnzhèng de jìnbù.|Như vậy mới phân biệt được điểm thay đổi ngẫu nhiên và tiến bộ thực sự.`, 'Dấu hiệu làm người học tự tin là gì?','不看字幕能抓住主要信息|只听熟悉的材料|记住上次的答案','怎样再检查一次？','使用难度相近的新材料|重复背同一套答案|只比较总分');
u('Vượt qua giai đoạn chững','阶段 瓶颈 挫折 积累 突破 坚持 信念 调整','即便…也…','即便 giới thiệu giả thiết hoặc hoàn cảnh bất lợi, 也 khẳng định quyết định vẫn giữ. Sắc thái thường trang trọng hơn 即使 nhưng cách tổ chức tương tự.',`
最近练了很多，表达却没有明显变化。|Zuìjìn liàn le hěn duō, biǎodá què méiyǒu míngxiǎn biànhuà.|Gần đây luyện nhiều nhưng diễn đạt chưa thay đổi rõ.
即便/暂时看不到结果，/也/要检查方法并保持练习。|Jíbiàn zànshí kàn bú dào jiéguǒ, yě yào jiǎnchá fāngfǎ bìng bǎochí liànxí.|Ngay cả tạm thời chưa thấy kết quả cũng cần kiểm tra phương pháp và duy trì luyện tập.
我准备缩小话题，每次只改一个反复出现的问题。|Wǒ zhǔnbèi suōxiǎo huàtí, měi cì zhǐ gǎi yí ge fǎnfù chūxiàn de wèntí.|Tôi định thu hẹp chủ đề, mỗi lần chỉ sửa một lỗi lặp lại.
把录音留下来，下个月再比较会更清楚。|Bǎ lùyīn liú xiàlai, xià ge yuè zài bǐjiào huì gèng qīngchu.|Giữ bản ghi âm lại, tháng sau so sánh sẽ rõ hơn.`, 'Mỗi lần người học định sửa gì?','一个反复出现的问题|所有学过的词|朋友的发音','录音为什么要留下来？','以后进行比较|马上公开分享|代替每天练习');
u('Tự chủ nhưng biết tìm hỗ trợ','独立 主动 依赖 求助 合作 监督 责任 承担','除非…否则…','除非 nêu điều kiện ngoại lệ; 否则 nêu kết quả khi điều kiện đó không được đáp ứng. Cần kiểm tra quan hệ logic, không biến thành điều kiện đủ chung.',`
遇到难句时，我总想立刻看翻译。|Yù dào nán jù shí, wǒ zǒng xiǎng lìkè kàn fānyì.|Gặp câu khó tôi luôn muốn xem bản dịch ngay.
除非/自己已经认真分析过，/否则/先不要打开译文。|Chúfēi zìjǐ yǐjīng rènzhēn fēnxī guo, fǒuzé xiān bú yào dǎkāi yìwén.|Trừ khi bản thân đã phân tích kỹ, còn không trước hết đừng mở bản dịch.
如果分析后还是不懂，就带着具体问题请教老师。|Rúguǒ fēnxī hòu háishi bù dǒng, jiù dàizhe jùtǐ wèntí qǐngjiào lǎoshī.|Nếu phân tích rồi vẫn chưa hiểu thì hỏi thầy với câu hỏi cụ thể.
独立学习也包括知道什么时候需要帮助。|Dúlì xuéxí yě bāokuò zhīdào shénme shíhou xūyào bāngzhù.|Tự học cũng bao gồm biết khi nào cần giúp đỡ.`, 'Trước khi mở bản dịch cần làm gì?','认真分析原句|背完所有生词|先问同学答案','不懂时怎样请教？','带着具体问题|只说文章太难|让老师代写');

// Tuần 2: quan hệ, sắc thái và giao tiếp.
u('Lắng nghe trước khi suy đoán','误会 沟通 体谅 猜测 真诚 诚恳 信任 尊重','未必','未必 diễn đạt không chắc một kết luận là đúng; nhẹ hơn phủ định tuyệt đối. Vị trí thường trước vị ngữ, dùng để hạn chế suy luận thiếu căn cứ.',`
他看了消息却没回复，是不是不愿意合作？|Tā kàn le xiāoxi què méi huífù, shì bu shì bú yuànyì hézuò?|Anh ấy đã xem tin mà chưa trả lời, phải chăng không muốn hợp tác?
没有马上回复，/未必/表示他拒绝了我们的建议。|Méiyǒu mǎshàng huífù, wèibì biǎoshì tā jùjué le wǒmen de jiànyì.|Chưa trả lời ngay chưa chắc có nghĩa anh ấy từ chối đề nghị của chúng ta.
也许他正在核对安排，我再礼貌地确认一下。|Yěxǔ tā zhèngzài héduì ānpái, wǒ zài lǐmào de quèrèn yíxià.|Có thể anh ấy đang kiểm tra lịch, tôi sẽ xác nhận lại một cách lịch sự.
先问清楚，比替别人下结论更合适。|Xiān wèn qīngchu, bǐ tì biérén xià jiélùn gèng héshì.|Hỏi rõ trước phù hợp hơn việc kết luận thay người khác.`, 'Chưa trả lời có chắc là từ chối không?','不一定|肯定拒绝|肯定忘记','说话人决定怎么办？','礼貌地确认|立即取消合作|公开批评');
u('Bày tỏ bất đồng lịch sự','赞同 反对 立场 意见 争论 理解 分歧 共同','尽管…但…','尽管 thừa nhận tiền đề đã có thật, 但 nêu điểm không như dự kiến. Hai vế có thể khác chủ ngữ; không coi tiền đề là giả thiết chưa xảy ra.',`
你同意把活动全部搬到网上吗？|Nǐ tóngyì bǎ huódòng quánbù bān dào wǎngshàng ma?|Bạn có đồng ý chuyển toàn bộ hoạt động lên mạng không?
尽管/线上参加很方便，/但/有些交流仍需要见面。|Jǐnguǎn xiànshàng cānjiā hěn fāngbiàn, dàn yǒuxiē jiāoliú réng xūyào jiànmiàn.|Mặc dù tham gia trực tuyến tiện, một số trao đổi vẫn cần gặp mặt.
那我们保留小组讨论，把通知和报名放在线上。|Nà wǒmen bǎoliú xiǎozǔ tǎolùn, bǎ tōngzhī hé bàomíng fàng zài xiànshàng.|Vậy ta giữ thảo luận nhóm, đưa thông báo và đăng ký lên mạng.
这样既考虑效率，也照顾不同人的需要。|Zhèyàng jì kǎolǜ xiàolǜ, yě zhàogu bùtóng rén de xūyào.|Như vậy vừa xét hiệu quả vừa quan tâm nhu cầu khác nhau.`, 'Hai người muốn giữ lại hoạt động gì?','小组面对面讨论|所有纸质报名|大型聚餐','线上安排哪些内容？','通知和报名|全部见面交流|只安排聚餐');
u('Ranh giới và lời từ chối','委婉 拒绝 答应 勉强 麻烦 负担 承诺 界限','不是…就是…','不是…就是… giới hạn vào hai khả năng theo ngữ cảnh. Không nên dùng khi thực tế còn nhiều khả năng khác mà người nói chưa loại trừ.',`
最近每个晚上你都在帮别人做事吗？|Zuìjìn měi ge wǎnshang nǐ dōu zài bāng biérén zuò shì ma?|Gần đây tối nào bạn cũng giúp người khác làm việc à?
这周晚上/不是/加班，/就是/替朋友改材料。|Zhè zhōu wǎnshang bú shì jiābān, jiù shì tì péngyou gǎi cáiliào.|Các tối tuần này không tăng ca thì cũng sửa tài liệu cho bạn.
你可以说明自己能帮到哪里，别答应做不完的事。|Nǐ kěyǐ shuōmíng zìjǐ néng bāng dào nǎli, bié dāying zuò bu wán de shì.|Bạn có thể nói rõ mình giúp đến mức nào, đừng nhận việc không làm hết.
我会说今天只能看一页，剩下的请他自己修改。|Wǒ huì shuō jīntiān zhǐ néng kàn yí yè, shèngxià de qǐng tā zìjǐ xiūgǎi.|Tôi sẽ nói hôm nay chỉ xem một trang, phần còn lại nhờ anh ấy tự sửa.`, 'Người nói sẽ giúp xem bao nhiêu?','一页|整份材料|所有文件','朋友建议他避免什么？','答应做不完的事|说明自己的安排|给出具体帮助');
u('Xử lý phê bình','批评 赞扬 接受 态度 坦率 改进 反省 自尊','一方面…另一方面…','Hai vế giới thiệu hai mặt cùng tồn tại của vấn đề. Có thể có quan hệ bổ sung hoặc căng thẳng, nhưng không nhất thiết đối lập hoàn toàn.',`
同事说我的报告不够清楚，我有点难受。|Tóngshì shuō wǒ de bàogào bú gòu qīngchu, wǒ yǒudiǎn nánshòu.|Đồng nghiệp nói báo cáo tôi chưa rõ, tôi hơi khó chịu.
一方面/我想维护自己的努力，/另一方面/也需要听具体意见。|Yì fāngmiàn wǒ xiǎng wéihù zìjǐ de nǔlì, lìng yì fāngmiàn yě xūyào tīng jùtǐ yìjiàn.|Một mặt tôi muốn bảo vệ nỗ lực của mình, mặt khác cũng cần nghe ý kiến cụ thể.
不如请他指出哪一段难懂，再一起想办法。|Bùrú qǐng tā zhǐ chū nǎ yí duàn nán dǒng, zài yìqǐ xiǎng bànfǎ.|Chi bằng nhờ anh ấy chỉ ra đoạn nào khó hiểu rồi cùng nghĩ cách.
我会先问例子，修改后再确认效果。|Wǒ huì xiān wèn lìzi, xiūgǎi hòu zài quèrèn xiàoguǒ.|Tôi sẽ hỏi ví dụ trước, sửa xong kiểm tra hiệu quả.`, 'Bước đầu để xử lý góp ý là gì?','请对方指出具体例子|立刻否定报告|拒绝再谈','修改后要做什么？','确认是否更清楚|删除全部数据|不再看报告');
u('Cảm xúc và lựa chọn hành động','情绪 激动 冷静 愤怒 焦虑 安慰 控制 缓解','难免','难免 cho biết kết quả không mong muốn khó tránh trong hoàn cảnh nào đó, thường đi với động từ/tính từ. Không đồng nghĩa mọi trường hợp đều chắc chắn xảy ra.',`
明天要做公开介绍，我紧张得睡不着。|Míngtiān yào zuò gōngkāi jièshào, wǒ jǐnzhāng de shuì bu zháo.|Mai phải giới thiệu trước mọi người, tôi căng thẳng đến khó ngủ.
第一次面对这么多人，/难免/有些紧张。|Dì yī cì miànduì zhème duō rén, nánmiǎn yǒuxiē jǐnzhāng.|Lần đầu đối diện nhiều người như vậy khó tránh hơi căng thẳng.
我先练开头和结尾，再准备几个可能的问题。|Wǒ xiān liàn kāitóu hé jiéwěi, zài zhǔnbèi jǐ ge kěnéng de wèntí.|Tôi luyện mở đầu và kết thúc trước rồi chuẩn bị vài câu hỏi có thể gặp.
也给自己留休息时间，不必追求每句话都完美。|Yě gěi zìjǐ liú xiūxi shíjiān, bú bì zhuīqiú měi jù huà dōu wánměi.|Cũng dành thời gian nghỉ, không cần đòi câu nào cũng hoàn hảo.`, 'Người học luyện gì trước?','开头和结尾|所有可能的台词|只练手势','对紧张的态度是什么？','可以理解并做准备|必须完全消除再开始|说明能力不足');

// Tuần 3: học thuật và tìm hiểu vấn đề.
u('Chọn ngành và tiêu chí','专业 学术 学位 导师 兴趣 前景 潜力 申请','就…而言','就…而言 giới hạn phạm vi đánh giá: xét riêng về mặt nào đó. Tránh từ một tiêu chí suy rộng thành nhận định tuyệt đối.',`
这两个专业都能申请，我该怎么比较？|Zhè liǎng ge zhuānyè dōu néng shēnqǐng, wǒ gāi zěnme bǐjiào?|Hai ngành này đều đăng ký được, tôi nên so sánh thế nào?
就/课程内容/而言，/第二个专业更符合我的兴趣。|Jiù kèchéng nèiróng éryán, dì èr ge zhuānyè gèng fúhé wǒ de xìngqù.|Xét nội dung môn học, ngành thứ hai hợp sở thích tôi hơn.
还要看看导师的研究方向和毕业要求。|Hái yào kànkan dǎoshī de yánjiū fāngxiàng hé bìyè yāoqiú.|Còn cần xem hướng nghiên cứu của giáo viên và yêu cầu tốt nghiệp.
我会列出标准，不只看专业名字。|Wǒ huì liè chū biāozhǔn, bù zhǐ kàn zhuānyè míngzi.|Tôi sẽ liệt kê tiêu chí, không chỉ nhìn tên ngành.`, 'Ngành thứ hai phù hợp hơn về mặt nào?','课程内容|学校距离|住宿价格','还需要查看什么？','导师方向和毕业要求|同学的衣服|校园广告颜色');
u('Thiết kế câu hỏi nghiên cứu','研究 假设 变量 范围 对象 样本 课题 论证','围绕','围绕 dùng làm giới từ/động từ tổ chức hoạt động quanh một trọng tâm. Khi nói nghiên cứu, cần nêu câu hỏi cụ thể thay vì một chủ đề quá rộng.',`
我想研究手机对大学生的影响。|Wǒ xiǎng yánjiū shǒujī duì dàxuéshēng de yǐngxiǎng.|Tôi muốn nghiên cứu ảnh hưởng của điện thoại với sinh viên.
这次调查/围绕/睡前使用手机和睡眠时间的关系展开。|Zhè cì diàochá wéirào shuì qián shǐyòng shǒujī hé shuìmián shíjiān de guānxi zhǎnkāi.|Khảo sát lần này xoay quanh quan hệ giữa dùng điện thoại trước ngủ và thời gian ngủ.
范围缩小以后，问题和记录方式都清楚了。|Fànwéi suōxiǎo yǐhòu, wèntí hé jìlù fāngshì dōu qīngchu le.|Sau khi thu hẹp phạm vi, câu hỏi và cách ghi nhận đều rõ.
但观察到关系，还不能直接证明因果。|Dàn guānchá dào guānxi, hái bù néng zhíjiē zhèngmíng yīnguǒ.|Nhưng quan sát quan hệ chưa trực tiếp chứng minh được nhân quả.`, 'Khảo sát tập trung vào gì?','睡前用手机与睡眠时间|手机品牌与成绩|所有技术的影响','观察到关系能直接说明什么？','还不能证明因果|一定存在因果|不用继续分析');
u('Đọc số liệu trong khảo sát','统计 数据 比例 百分比 趋势 差异 平均 总体','占','占 biểu thị một phần trong tổng thể; nêu rõ mẫu số, đơn vị và kỳ dữ liệu. Không cộng hai tỷ lệ có mẫu số khác nhau một cách máy móc.',`
问卷一共收回二百份，其中五十人每天步行上课。|Wènjuàn yígòng shōu huí èrbǎi fèn, qízhōng wǔshí rén měitiān bùxíng shàngkè.|Thu lại 200 phiếu, trong đó 50 người hằng ngày đi bộ tới lớp.
每天步行的人/占/受访者的百分之二十五。|Měitiān bùxíng de rén zhàn shòufǎngzhě de bǎifēnzhī èrshíwǔ.|Người đi bộ hằng ngày chiếm 25% người trả lời khảo sát.
这个比例能代表全校学生吗？|Zhège bǐlì néng dàibiǎo quán xiào xuéshēng ma?|Tỷ lệ này có đại diện cho sinh viên toàn trường không?
还要看样本如何选择，不能只看人数。|Hái yào kàn yàngběn rúhé xuǎnzé, bù néng zhǐ kàn rénshù.|Còn phải xem cách chọn mẫu, không thể chỉ nhìn số người.`, 'Người đi bộ chiếm bao nhiêu?','百分之二十五|百分之五十|百分之七十五','判断代表性还要看什么？','样本选择方式|问卷纸张颜色|填写人的姓名长度');
u('Trích dẫn và tính trung thực','引用 来源 资料 文献 原文 作者 论文 规范','据…','据 đứng trước nguồn thông tin: 据报道, 据调查. Nêu nguồn không tự chứng minh nguồn đúng; lời thuật lại và ý kiến riêng cần phân biệt.',`
这篇报告说年轻人越来越喜欢阅读，有来源吗？|Zhè piān bàogào shuō niánqīngrén yuèláiyuè xǐhuan yuèdú, yǒu láiyuán ma?|Báo cáo nói người trẻ ngày càng thích đọc, có nguồn không?
据/本校今年的调查，纸质书借阅量有所增加。|Jù běn xiào jīnnián de diàochá, zhǐzhì shū jièyuè liàng yǒu suǒ zēngjiā.|Theo khảo sát năm nay của trường, lượt mượn sách giấy tăng phần nào.
那就应该写清楚学校和年份，不要扩大成全国结论。|Nà jiù yīnggāi xiě qīngchu xuéxiào hé niánfèn, bú yào kuòdà chéng quánguó jiélùn.|Vậy cần ghi rõ trường và năm, đừng mở rộng thành kết luận toàn quốc.
我会加上原文链接，并标明这是局部观察。|Wǒ huì jiā shàng yuánwén liànjiē, bìng biāomíng zhè shì júbù guānchá.|Tôi sẽ thêm liên kết nguyên bản và ghi đây là quan sát cục bộ.`, 'Nguồn khảo sát thuộc phạm vi nào?','本校今年|全国十年|所有大学过去一年','报告需要补充什么？','来源和适用范围|作者喜欢的颜色|没有依据的预测');
u('Thảo luận một kết luận','结论 观点 理由 证明 反驳 局限 可靠 充分','尚未','尚未 chỉ việc đến thời điểm nói vẫn chưa hoàn thành/xảy ra, thường dùng văn viết. Nó giữ khả năng có kết quả về sau, khác phủ định không bao giờ.',`
实验完成三次，是不是可以公布最终结论了？|Shíyàn wánchéng sān cì, shì bu shì kěyǐ gōngbù zuìzhōng jiélùn le?|Thí nghiệm xong ba lần, đã công bố kết luận cuối được chưa?
我们/尚未/排除温度变化带来的影响。|Wǒmen shàngwèi páichú wēndù biànhuà dàilái de yǐngxiǎng.|Chúng ta vẫn chưa loại trừ ảnh hưởng của thay đổi nhiệt độ.
那先说明观察结果和限制，再补充实验。|Nà xiān shuōmíng guānchá jiéguǒ hé xiànzhì, zài bǔchōng shíyàn.|Vậy trước trình bày kết quả quan sát và giới hạn rồi bổ sung thí nghiệm.
谨慎地报告，比把猜测说成事实更负责。|Jǐnshèn de bàogào, bǐ bǎ cāicè shuō chéng shìshí gèng fùzé.|Báo cáo thận trọng có trách nhiệm hơn nói suy đoán thành sự thật.`, 'Chưa loại trừ được ảnh hưởng nào?','温度变化|学生年龄|实验费用','准备怎样报告？','说明结果和限制|宣布毫无疑问|只写成功部分');

// Tuần 4: nghề nghiệp.
u('Đọc thông báo tuyển dụng','招聘 职位 岗位 资格 条件 待遇 薪水 履历','凡是…都…','凡是 mở nhóm bao quát theo điều kiện đã nêu; 都 áp dụng nhận định cho toàn nhóm đó. Phạm vi điều kiện phải rõ, không suy rộng ra ngoài thông báo.',`
这个岗位要求三年经验，应届毕业生能申请吗？|Zhège gǎngwèi yāoqiú sān nián jīngyàn, yīngjiè bìyèshēng néng shēnqǐng ma?|Vị trí này yêu cầu ba năm kinh nghiệm, người mới tốt nghiệp có nộp được không?
凡是/符合公告条件的申请人，/都/可以提交材料。|Fánshì fúhé gōnggào tiáojiàn de shēnqǐngrén, dōu kěyǐ tíjiāo cáiliào.|Bất kỳ ứng viên đáp ứng điều kiện thông báo đều có thể nộp tài liệu.
那我先核对经验要求，不能只看岗位名称。|Nà wǒ xiān héduì jīngyàn yāoqiú, bù néng zhǐ kàn gǎngwèi míngchēng.|Vậy tôi kiểm tra yêu cầu kinh nghiệm trước, không thể chỉ nhìn tên vị trí.
不清楚的条件，可以向招聘联系人确认。|Bù qīngchu de tiáojiàn, kěyǐ xiàng zhāopìn liánxìrén quèrèn.|Điều kiện chưa rõ có thể xác nhận với người liên hệ tuyển dụng.`, 'Ai có thể nộp hồ sơ theo thông báo?','符合条件的申请人|所有毕业生|只看岗位名称的人','条件不清楚时怎么办？','联系招聘人员确认|自行删除要求|只问其他求职者');
u('Giới thiệu kinh nghiệm bằng ví dụ','简历 面试 经历 成就 贡献 优势 擅长 胜任','曾经','曾经 đặt trước động từ để nói trải nghiệm trong quá khứ; thường đi với 过, nhưng không bắt buộc lặp mọi dấu quá khứ. Nên có sự kiện cụ thể.',`
面试时说自己善于合作，会不会太笼统？|Miànshì shí shuō zìjǐ shànyú hézuò, huì bu huì tài lǒngtǒng?|Phỏng vấn nói mình giỏi hợp tác liệu có quá chung chung?
我/曾经/协调三个小组，共同完成一次客户调查。|Wǒ céngjīng xiétiáo sān ge xiǎozǔ, gòngtóng wánchéng yí cì kèhù diàochá.|Tôi từng phối hợp ba nhóm cùng hoàn thành một khảo sát khách hàng.
再说明你做了什么，以及结果怎样。|Zài shuōmíng nǐ zuò le shénme, yǐjí jiéguǒ zěnyàng.|Hãy nói thêm bạn làm gì và kết quả ra sao.
我负责统一问题和进度，最后按时交付了报告。|Wǒ fùzé tǒngyī wèntí hé jìndù, zuìhòu ànshí jiāofù le bàogào.|Tôi phụ trách thống nhất câu hỏi và tiến độ, cuối cùng giao báo cáo đúng hạn.`, 'Người ứng viên từng phối hợp bao nhiêu nhóm?','三个|两个|五个','他具体负责什么？','统一问题和进度|只印报告|独立回答全部问卷');
u('Hỏi rõ trách nhiệm công việc','职责 权限 部门 主管 员工 培训 试用 考核','由…负责','由 đưa người/đơn vị đảm nhận hành động; 负责 nêu trách nhiệm. Phân biệt người thực hiện và người phê duyệt nếu quy trình cần hai vai trò.',`
新人入职以后，谁安排培训？|Xīnrén rùzhí yǐhòu, shéi ānpái péixùn?|Nhân viên mới vào làm thì ai bố trí đào tạo?
入职培训/由/人事部门/负责，/业务指导由各组主管安排。|Rùzhí péixùn yóu rénshì bùmén fùzé, yèwù zhǐdǎo yóu gè zǔ zhǔguǎn ānpái.|Phòng nhân sự phụ trách đào tạo nhập việc, hướng dẫn nghiệp vụ do trưởng từng nhóm bố trí.
如果工作任务和权限不清楚，我应该先找谁？|Rúguǒ gōngzuò rènwu hé quánxiàn bù qīngchu, wǒ yīnggāi xiān zhǎo shéi?|Nếu nhiệm vụ và quyền hạn chưa rõ thì tôi nên tìm ai trước?
先和直属主管确认，再把约定记录下来。|Xiān hé zhíshǔ zhǔguǎn quèrèn, zài bǎ yuēdìng jìlù xiàlai.|Trước xác nhận với quản lý trực tiếp rồi ghi lại thống nhất.`, 'Ai phụ trách đào tạo nhập việc?','人事部门|客户部门|所有实习生','权限不清楚时先联系谁？','直属主管|任意客户|学校老师');
u('Học ở nơi làm việc','适应 经验 技能 实践 指导 熟练 失误 承受','在…的过程中','Cấu trúc giới hạn nhận định trong một quá trình đang diễn ra, nhấn mạnh sự thay đổi/tích lũy. 名词 hoặc cụm động từ có thể đi trước 的过程中.',`
刚接手系统时，你有没有遇到困难？|Gāng jiēshǒu xìtǒng shí, nǐ yǒu méiyǒu yù dào kùnnan?|Khi mới tiếp nhận hệ thống bạn có gặp khó khăn không?
在/处理真实任务/的过程中，/我逐渐理解了操作背后的原因。|Zài chǔlǐ zhēnshí rènwu de guòchéng zhōng, wǒ zhújiàn lǐjiě le cāozuò bèihòu de yuányīn.|Trong quá trình xử lý nhiệm vụ thực, tôi dần hiểu lý do sau các thao tác.
遇到不确定的步骤，你会怎么做？|Yù dào bù quèdìng de bùzhòu, nǐ huì zěnme zuò?|Gặp bước chưa chắc bạn sẽ làm thế nào?
先查流程，再请主管核对，不能靠猜测继续。|Xiān chá liúchéng, zài qǐng zhǔguǎn héduì, bù néng kào cāicè jìxù.|Tra quy trình trước rồi nhờ quản lý kiểm tra, không thể tiếp tục bằng phỏng đoán.`, 'Hiểu lý do thao tác hình thành khi nào?','处理真实任务时|只看招聘广告时|完全不问问题时','不确定的步骤怎样处理？','查流程并请主管核对|反复随意尝试|让客户猜测');
u('Phát triển nghề nghiệp','职业 发展 晋升 转变 规划 长远 竞争 机会','不仅仅是','不仅仅是 mở rộng khái niệm: điều đang nói còn có thành phần khác. Cần nêu phần mở rộng cụ thể bằng 更是/还包括, tránh chỉ dùng như khẩu hiệu.',`
你为什么报名这次培训？是为了拿证书吗？|Nǐ wèishénme bàomíng zhè cì péixùn? Shì wèile ná zhèngshū ma?|Bạn đăng ký đào tạo lần này vì sao? Để lấy chứng chỉ à?
培训/不仅仅是/增加一张证书，更是解决实际问题的机会。|Péixùn bù jǐnjǐn shì zēngjiā yì zhāng zhèngshū, gèng shì jiějué shíjì wèntí de jīhuì.|Đào tạo không chỉ thêm một chứng chỉ, còn là cơ hội giải quyết vấn đề thực tế.
我想把新方法用到下个月的项目里。|Wǒ xiǎng bǎ xīn fāngfǎ yòng dào xià ge yuè de xiàngmù lǐ.|Tôi muốn dùng phương pháp mới vào dự án tháng tới.
那就提前列一个问题，课后再检查是否改善。|Nà jiù tíqián liè yí ge wèntí, kè hòu zài jiǎnchá shìfǒu gǎishàn.|Vậy hãy ghi trước một vấn đề, học xong kiểm tra có cải thiện không.`, 'Mục đích mở rộng của đào tạo là gì?','解决实际问题|只增加证书数量|完全替代工作经验','课后要检查什么？','实际问题是否改善|报名人数是否最多|证书颜色是否漂亮');

// Tuần 5: kế hoạch, rủi ro và hợp tác.
u('Xác định phạm vi dự án','项目 范围 需求 预算 资源 实施 启动 明确','以…为…','以 A 为 B lấy A làm B, thường dùng trong văn viết để xác định mục tiêu, tiêu chí hoặc trọng tâm. A và B cần quan hệ rõ.',`
这个项目有很多建议，第一阶段究竟做什么？|Zhège xiàngmù yǒu hěn duō jiànyì, dì yī jiēduàn jiūjìng zuò shénme?|Dự án có nhiều đề nghị, giai đoạn đầu rốt cuộc làm gì?
第一阶段/以/解决预约排队问题/为/主要目标。|Dì yī jiēduàn yǐ jiějué yùyuē páiduì wèntí wéi zhǔyào mùbiāo.|Giai đoạn đầu lấy giải quyết xếp hàng đặt lịch làm mục tiêu chính.
其他功能先记录下来，不急着全部加入。|Qítā gōngnéng xiān jìlù xiàlai, bù jí zhe quánbù jiārù.|Chức năng khác ghi lại trước, chưa vội thêm hết.
范围清楚以后，预算和进度才容易安排。|Fànwéi qīngchu yǐhòu, yùsuàn hé jìndù cái róngyì ānpái.|Phạm vi rõ thì ngân sách và tiến độ mới dễ bố trí.`, 'Giai đoạn đầu tập trung vào gì?','预约排队问题|所有宣传功能|全部员工培训','其他功能怎样处理？','先记录再安排|立即全部开发|永久删除');
u('Ưu tiên và đánh đổi','优先 次序 紧急 重要 期限 延期 效率 协调','宁可…也不…','宁可 thể hiện chấp nhận một thiệt hại để tránh điều bị coi là tệ hơn; 也不 giới hạn lựa chọn. Dùng khi có đánh đổi thật.',`
如果增加功能会影响核对结果，还要赶着上线吗？|Rúguǒ zēngjiā gōngnéng huì yǐngxiǎng héduì jiéguǒ, hái yào gǎn zhe shàngxiàn ma?|Nếu thêm chức năng ảnh hưởng việc đối chiếu kết quả, vẫn vội đưa lên à?
我们/宁可/推迟非必要的功能，/也不/省略关键检查。|Wǒmen nìngkě tuīchí fēi bìyào de gōngnéng, yě bù shěnglüè guānjiàn jiǎnchá.|Chúng ta thà hoãn chức năng chưa cần thiết cũng không bỏ kiểm tra then chốt.
那先交付已经验证的部分，说明后续时间。|Nà xiān jiāofù yǐjīng yànzhèng de bùfen, shuōmíng hòuxù shíjiān.|Vậy giao trước phần đã xác minh và nói rõ lịch tiếp theo.
进度要透明，不能把未完成的事情说成完成。|Jìndù yào tòumíng, bù néng bǎ wèi wánchéng de shìqing shuō chéng wánchéng.|Tiến độ cần minh bạch, không thể nói việc chưa xong là đã xong.`, 'Nhóm chấp nhận hoãn điều gì?','非必要功能|关键检查|所有说明','交付时要说明什么？','后续时间和完成范围|只说全部完成|隐瞒未完成部分');
u('Báo cáo tiến độ trung thực','进展 完成 障碍 汇报 交付 验证 状态 落实','截至…','截至 nêu mốc kết thúc của khoảng thống kê, thường đi với thời gian xác định. Phân biệt 截至 đã đạt đến mốc và 截止 chỉ hạn chót.',`
今天的进度汇报准备好了吗？|Jīntiān de jìndù huìbào zhǔnbèi hǎo le ma?|Báo cáo tiến độ hôm nay chuẩn bị xong chưa?
截至/周三下午，十项任务已经完成七项，另外三项仍在验证。|Jiézhì zhōusān xiàwǔ, shí xiàng rènwu yǐjīng wánchéng qī xiàng, lìngwài sān xiàng réng zài yànzhèng.|Tính đến chiều thứ tư, bảy trong mười nhiệm vụ đã xong, ba nhiệm vụ còn xác minh.
请把阻碍和下一步也写清楚。|Qǐng bǎ zǔ'ài hé xià yí bù yě xiě qīngchu.|Hãy ghi rõ trở ngại và bước tiếp theo nữa.
我会区分完成、待核对和需要协助的事项。|Wǒ huì qūfēn wánchéng, dài héduì hé xūyào xiézhù de shìxiàng.|Tôi sẽ phân biệt mục hoàn thành, chờ kiểm tra và cần hỗ trợ.`, 'Còn bao nhiêu việc đang xác minh?','三项|七项|十项','汇报除了数量还需要什么？','阻碍和下一步|所有人的生日|无依据的保证');
u('Dự phòng rủi ro','风险 预防 意外 应急 备份 损失 稳定 恢复','万一…就…','万一 nêu khả năng ít xảy ra nhưng cần dự phòng, 就 đưa cách ứng phó. Không dùng để khẳng định tai nạn chắc chắn xảy ra.',`
明天活动用网络播放，断线怎么办？|Míngtiān huódòng yòng wǎngluò bōfàng, duàn xiàn zěnme bàn?|Hoạt động mai phát qua mạng, mất kết nối thì sao?
万一/网络中断，/就/切换到已经检查过的本地文件。|Wànyī wǎngluò zhōngduàn, jiù qiēhuàn dào yǐjīng jiǎnchá guo de běndì wénjiàn.|Nếu chẳng may mạng ngắt thì chuyển sang tệp cục bộ đã kiểm tra.
备用文件要提前打开测试，不能只确认名字。|Bèiyòng wénjiàn yào tíqián dǎkāi cèshì, bù néng zhǐ quèrèn míngzi.|Tệp dự phòng phải mở thử trước, không chỉ kiểm tra tên.
我还会把切换步骤交给现场同事。|Wǒ hái huì bǎ qiēhuàn bùzhòu jiāo gěi xiànchǎng tóngshì.|Tôi còn giao các bước chuyển cho đồng nghiệp tại chỗ.`, 'Mất mạng sẽ dùng gì?','已检查的本地文件|临时搜索的新链接|没有测试的旧文件','备用文件怎样检查？','提前打开测试|只看文件名|等断网后再查');
u('Tổng kết và cải tiến','复盘 改进 成本 收益 缺陷 原因 责任 优化','从…中…','从 A 中 diễn đạt rút ra, lấy ra hoặc học được từ nguồn/trải nghiệm A. Nêu bài học gắn với bằng chứng thay vì kết luận chung vô căn cứ.',`
项目结束后，除了庆祝还需要做什么？|Xiàngmù jiéshù hòu, chúle qìngzhù hái xūyào zuò shénme?|Dự án kết thúc, ngoài ăn mừng còn cần làm gì?
我们要/从/这次延误/中/找出流程需要改进的地方。|Wǒmen yào cóng zhè cì yánwù zhōng zhǎo chū liúchéng xūyào gǎijìn de dìfang.|Ta cần từ lần chậm trễ này tìm ra chỗ quy trình cần cải tiến.
先还原事情发生的顺序，不急着责怪个人。|Xiān huányuán shìqing fāshēng de shùnxù, bù jí zhe zéguài gèrén.|Trước tái dựng trình tự sự việc, chưa vội đổ lỗi cá nhân.
然后确定一个负责人和下一次检查的时间。|Ránhòu quèdìng yí ge fùzérén hé xià yí cì jiǎnchá de shíjiān.|Sau đó xác định người phụ trách và thời gian kiểm tra tiếp.`, 'Tổng kết nhằm tìm điều gì?','流程改进点|庆祝人数|谁应该永远退出','先做什么？','还原事情顺序|立即责怪个人|删除全部记录');

// Tuần 6: kinh tế thường nhật, không dùng như tư vấn giao dịch.
u('Đọc giá và chi phí thực','价格 费用 消费 支出 收入 利润 优惠 合计','既要…又要…','既要…又要… đặt hai yêu cầu cần đồng thời cân nhắc. Sau mỗi 要 là cụm động từ song song; không ngầm bảo đảm hai mục tiêu không xung đột.',`
这两个套餐标价一样，为什么总费用不同？|Zhè liǎng ge tàocān biāojià yíyàng, wèishénme zǒng fèiyòng bùtóng?|Hai gói niêm yết giá bằng nhau, sao tổng phí khác?
比较套餐时/既要/看标价，/又要/核对额外费用。|Bǐjiào tàocān shí jì yào kàn biāojià, yòu yào héduì éwài fèiyòng.|So gói dịch vụ vừa cần xem giá niêm yết vừa cần đối chiếu phí thêm.
第二个套餐还收安装费，第一年其实更贵。|Dì èr ge tàocān hái shōu ānzhuāng fèi, dì yī nián qíshí gèng guì.|Gói thứ hai còn thu phí lắp đặt, năm đầu thực ra đắt hơn.
我把一年内的全部支出列出来再选择。|Wǒ bǎ yì nián nèi de quánbù zhīchū liè chūlai zài xuǎnzé.|Tôi liệt kê hết chi trong năm rồi chọn.`, 'Gói thứ hai có phí nào thêm?','安装费|赠品费|退票费','怎样比较更完整？','列出一年全部支出|只看广告标价|只看折扣比例');
u('Ngân sách và lựa chọn','预算 储蓄 余额 账单 负担 必要 可选 计划','量入为出','Thành ngữ 量入为出: sắp chi dựa vào nguồn thu. Dùng như vị ngữ hoặc nguyên tắc; câu cần có bối cảnh cụ thể, không thay thế phép tính ngân sách.',`
这个月活动很多，我担心花钱超过计划。|Zhège yuè huódòng hěn duō, wǒ dānxīn huā qián chāoguò jìhuà.|Tháng này nhiều hoạt động, tôi lo chi vượt kế hoạch.
先留出必要支出，再/量入为出/地安排其他消费。|Xiān liú chū bìyào zhīchū, zài liàng rù wéi chū de ānpái qítā xiāofèi.|Để riêng chi thiết yếu trước rồi dựa vào thu mà sắp chi khác.
我会记录每笔花费，每周核对一次余额。|Wǒ huì jìlù měi bǐ huāfèi, měi zhōu héduì yí cì yú'é.|Tôi sẽ ghi từng khoản, mỗi tuần đối chiếu số còn một lần.
计划需要调整时，也要说明减少哪一项。|Jìhuà xūyào tiáozhěng shí, yě yào shuōmíng jiǎnshǎo nǎ yí xiàng.|Khi cần chỉnh kế hoạch cũng phải nói giảm mục nào.`, 'Nên để riêng khoản nào trước?','必要支出|所有娱乐费|未决定的购物费','多久核对一次余额？','每周一次|一年一次|从不核对');
u('Người tiêu dùng và hợp đồng','合同 条款 期限 违约 退款 投诉 权益 保证','一旦…便…','一旦 nêu một sự kiện khi đã xảy ra, 便 dẫn hệ quả theo quy định/bối cảnh. Cần đọc đúng điều kiện, thời hạn và phạm vi; câu mẫu chỉ là tình huống học tiếng.',`
这张优惠券退款以后还能再用吗？|Zhè zhāng yōuhuìquàn tuìkuǎn yǐhòu hái néng zài yòng ma?|Phiếu giảm giá này hoàn tiền rồi còn dùng lại được không?
按这份活动说明，/一旦/订单退款，优惠券/便/失效。|Àn zhè fèn huódòng shuōmíng, yídàn dìngdān tuìkuǎn, yōuhuìquàn biàn shīxiào.|Theo thể lệ hoạt động này, hễ đơn hoàn tiền thì phiếu mất hiệu lực.
那我提交申请前，先确认金额和条件。|Nà wǒ tíjiāo shēnqǐng qián, xiān quèrèn jīn'é hé tiáojiàn.|Vậy trước khi gửi yêu cầu tôi xác nhận số tiền và điều kiện.
说明不清楚的地方，最好保留记录并咨询客服。|Shuōmíng bù qīngchu de dìfang, zuìhǎo bǎoliú jìlù bìng zīxún kèfú.|Chỗ thể lệ chưa rõ nên giữ ghi nhận và hỏi dịch vụ khách hàng.`, 'Theo thể lệ ví dụ, hoàn tiền ảnh hưởng gì?','优惠券失效|优惠券自动增加|任何券都永久有效','提交前要确认什么？','金额和条件|店员的家庭情况|别人的付款密码');
u('Cung cầu và biến động','市场 供求 需求 供应 增长 下降 波动 预测','随着…','随着 đưa thay đổi làm bối cảnh cho thay đổi khác. Quan hệ đồng biến trong câu không tự chứng minh nhân quả; không đồng nghĩa tăng mãi.',`
为什么雨季这家店增加了雨伞库存？|Wèishénme yǔjì zhè jiā diàn zēngjiā le yǔsǎn kùcún?|Vì sao mùa mưa cửa hàng tăng tồn ô?
随着/雨天增多，附近顾客购买雨伞的需求上升了。|Suízhe yǔtiān zēngduō, fùjìn gùkè gòumǎi yǔsǎn de xūqiú shàngshēng le.|Cùng với ngày mưa nhiều hơn, nhu cầu mua ô của khách gần đây tăng.
店主会不会一次进很多货？|Diànzhǔ huì bu huì yí cì jìn hěn duō huò?|Chủ tiệm có nhập rất nhiều một lần không?
他先看近期销售和天气，再分批补货。|Tā xiān kàn jìnqī xiāoshòu hé tiānqì, zài fēn pī bǔ huò.|Anh ấy xem bán gần đây và thời tiết rồi bổ sung theo đợt.`, 'Nhu cầu nào tăng?','雨伞|遮阳帽|冬季外套','店主怎样补货？','参考信息分批补货|不看销量一次全买|永远不再补货');
u('Giá trị và thói quen mua sắm','质量 品牌 包装 耐用 浪费 理性 冲动 价值','未尝不可','未尝不可 là cách nói dè dặt: cũng có thể/cũng không phải không được. Thường kèm điều kiện trước/sau, không phải khuyến nghị vô điều kiện.',`
旧桌子还能用，有必要马上换新的吗？|Jiù zhuōzi hái néng yòng, yǒu bìyào mǎshàng huàn xīn de ma?|Bàn cũ còn dùng được, có cần thay mới ngay không?
如果结构安全，修理以后继续使用也/未尝不可。|Rúguǒ jiégòu ānquán, xiūlǐ yǐhòu jìxù shǐyòng yě wèicháng bùkě.|Nếu kết cấu an toàn, sửa rồi tiếp tục dùng cũng có thể.
我先问清修理费用，再和新桌子的总价比较。|Wǒ xiān wèn qīng xiūlǐ fèiyòng, zài hé xīn zhuōzi de zǒngjià bǐjiào.|Tôi hỏi rõ phí sửa trước rồi so tổng giá bàn mới.
还要考虑耐用程度，不能只被漂亮包装吸引。|Hái yào kǎolǜ nàiyòng chéngdù, bù néng zhǐ bèi piàoliang bāozhuāng xīyǐn.|Cũng xét độ bền, không thể chỉ bị bao bì đẹp thu hút.`, 'Điều kiện để cân nhắc dùng bàn sửa là gì?','结构安全|包装漂亮|广告很多','还要比较什么？','修理费用和耐用程度|邻居的收入|包装颜色数量');

// Tuần 7: đô thị và tiếp cận dịch vụ.
u('Lựa chọn nơi sống','居住 城市 郊区 社区 设施 交通 环境 便利','相对而言','相对而言 đánh giá theo so sánh đã có trong bối cảnh, không phải tuyệt đối. Nên chỉ ra đối tượng hoặc tiêu chí so sánh trong câu trước.',`
市中心和郊区的两套房子，你更倾向哪套？|Shì zhōngxīn hé jiāoqū de liǎng tào fángzi, nǐ gèng qīngxiàng nǎ tào?|Hai căn ở trung tâm và ngoại ô, bạn nghiêng về căn nào?
相对而言，/郊区这套更安静，但通勤时间更长。|Xiāngduì éryán, jiāoqū zhè tào gèng ānjìng, dàn tōngqín shíjiān gèng cháng.|So ra căn ngoại ô này yên tĩnh hơn nhưng đi làm lâu hơn.
我们在工作日早上实际走一次路线吧。|Wǒmen zài gōngzuòrì zǎoshang shíjì zǒu yí cì lùxiàn ba.|Ta thử đi tuyến ấy vào sáng ngày làm việc nhé.
看房时的感觉不能代替每天的生活成本。|Kàn fáng shí de gǎnjué bù néng dàitì měitiān de shēnghuó chéngběn.|Cảm giác lúc xem nhà không thay thế được chi phí sống hằng ngày.`, 'Căn ngoại ô có đánh đổi gì?','安静但通勤长|热闹但更便宜|近公司但很吵','准备怎样了解通勤？','工作日早上实际走|只看地图颜色|只问卖房的人');
u('Đọc thông báo công cộng','公告 通知 开放 暂停 维修 恢复 延长 调整','自…起','自…起 chỉ mốc bắt đầu có hiệu lực. Cần giữ ngày, giờ, đối tượng áp dụng; đừng nhầm mốc bắt đầu với thời điểm kết thúc.',`
社区服务中心下周的时间有什么变化？|Shèqū fúwù zhōngxīn xià zhōu de shíjiān yǒu shénme biànhuà?|Giờ trung tâm dịch vụ cộng đồng tuần tới đổi gì?
自/下周一/起，/周三晚上的服务时间延长到八点。|Zì xià zhōuyī qǐ, zhōusān wǎnshang de fúwù shíjiān yáncháng dào bā diǎn.|Từ thứ hai tuần tới, giờ phục vụ tối thứ tư kéo dài đến tám giờ.
也就是说，其他工作日仍按原来的时间结束。|Yě jiù shì shuō, qítā gōngzuòrì réng àn yuánlái de shíjiān jiéshù.|Nghĩa là ngày làm việc khác vẫn kết thúc theo giờ cũ.
对，办事前还要看自己需要的窗口是否开放。|Duì, bàn shì qián hái yào kàn zìjǐ xūyào de chuāngkǒu shìfǒu kāifàng.|Đúng, trước đi còn xem quầy mình cần có mở không.`, 'Tối nào kéo dài đến tám giờ?','周三|周一|每天','其他工作日怎样？','仍按原时间|全部延长到八点|全部暂停服务');
u('Phản ánh một vấn đề đô thị','反映 建议 处理 回复 受理 管理 秩序 责任','针对','针对 nêu vấn đề/đối tượng mà biện pháp trực tiếp hướng đến. Sau nó cần danh từ/cụm chỉ vấn đề cụ thể, khác 对于 chỉ chủ đề rộng hơn.',`
小区门口的自行车经常挡住通道，怎么办？|Xiǎoqū ménkǒu de zìxíngchē jīngcháng dǎng zhù tōngdào, zěnme bàn?|Xe đạp trước cổng khu nhà hay chặn lối, làm sao đây?
物业准备/针对/乱停车的问题，增加标线和提醒。|Wùyè zhǔnbèi zhēnduì luàn tíngchē de wèntí, zēngjiā biāoxiàn hé tíxǐng.|Ban quản lý định xử lý đỗ xe lộn xộn bằng thêm vạch và nhắc nhở.
我们把出现问题的时间和位置记录下来。|Wǒmen bǎ chūxiàn wèntí de shíjiān hé wèizhi jìlù xiàlai.|Ta ghi lại thời gian và vị trí xảy ra vấn đề.
提出建议时，也要考虑行人和骑车人的需要。|Tíchū jiànyì shí, yě yào kǎolǜ xíngrén hé qí chē rén de xūyào.|Đề xuất cũng cần xét nhu cầu người đi bộ và đi xe.`, 'Biện pháp dự kiến là gì?','增加标线和提醒|关闭全部通道|取消所有自行车','记录应包括什么？','时间和位置|邻居的私人号码|所有人的收入');
u('Tiếp cận cho nhiều nhóm người','无障碍 老年 残疾 设施 阶梯 电梯 指示 平等','无论…还是…都…','无论…还是… liệt kê các khả năng khác nhau, 都 giữ cùng kết quả. Chỉ dùng khi nhận định áp dụng cho mọi nhóm được liệt kê.',`
新的办事指引为什么同时有文字和语音？|Xīn de bànshì zhǐyǐn wèishénme tóngshí yǒu wénzì hé yǔyīn?|Hướng dẫn làm thủ tục mới sao vừa có chữ vừa có giọng nói?
无论/年轻人/还是/老年人，/都/应该方便地获取信息。|Wúlùn niánqīngrén háishi lǎoniánrén, dōu yīnggāi fāngbiàn de huòqǔ xìnxī.|Dù người trẻ hay người cao tuổi đều nên tiếp cận thông tin thuận tiện.
现场还保留人工咨询，不要求人人用手机。|Xiànchǎng hái bǎoliú réngōng zīxún, bù yāoqiú rénrén yòng shǒujī.|Tại chỗ còn giữ tư vấn trực tiếp, không buộc ai cũng dùng điện thoại.
方便的设计，应当让不同的人都有选择。|Fāngbiàn de shèjì, yīngdāng ràng bùtóng de rén dōu yǒu xuǎnzé.|Thiết kế thuận tiện nên để người khác nhau đều có lựa chọn.`, 'Tại chỗ còn giữ dịch vụ nào?','人工咨询|只用手机预约|取消语音指引','设计强调什么？','不同人都有选择|所有人用同一手机|只有年轻人方便');
u('Không gian công cộng','广场 公园 场所 噪音 安全 清洁 规则 共享','在…前提下','在…前提下 nêu điều kiện nền tảng phải giữ khi thực hiện hành động. Khác giả thiết tùy ý: tiền đề là ràng buộc của đề xuất.',`
公园可以增加晚间活动吗？|Gōngyuán kěyǐ zēngjiā wǎnjiān huódòng ma?|Công viên có thể thêm hoạt động buổi tối không?
在/不影响附近居民休息的/前提下，/可以试办小型活动。|Zài bù yǐngxiǎng fùjìn jūmín xiūxi de qiántí xià, kěyǐ shìbàn xiǎoxíng huódòng.|Với tiền đề không ảnh hưởng người dân nghỉ ngơi, có thể thử hoạt động nhỏ.
我们先规定结束时间和音量，再收集意见。|Wǒmen xiān guīdìng jiéshù shíjiān hé yīnliàng, zài shōují yìjiàn.|Ta quy định giờ kết thúc và âm lượng trước rồi thu ý kiến.
试办以后，如果有问题，就根据记录调整。|Shìbàn yǐhòu, rúguǒ yǒu wèntí, jiù gēnjù jìlù tiáozhěng.|Thử rồi nếu có vấn đề thì điều chỉnh theo ghi nhận.`, 'Tiền đề tổ chức là gì?','不影响居民休息|保证人越多越好|每天通宵开放','试办前确定什么？','结束时间和音量|所有人的职业|参加者的房价');

// Tuần 8: trao đổi sức khỏe bằng ngôn ngữ, không thay khám/chẩn đoán.
u('Mô tả triệu chứng rõ ràng','症状 疼痛 发烧 咳嗽 持续 程度 检查 诊断','自从…以来','自从…以来 lấy sự kiện/mốc đã xảy ra làm điểm bắt đầu cho tình trạng kéo dài đến nay. Phần sau thường nêu thay đổi hoặc trải nghiệm kéo dài.',`
你准备怎么向医生介绍不舒服的情况？|Nǐ zhǔnbèi zěnme xiàng yīshēng jièshào bù shūfu de qíngkuàng?|Bạn định mô tả khó chịu với bác sĩ thế nào?
自从/上周感冒/以来，/我夜里一直咳嗽。|Zìcóng shàng zhōu gǎnmào yǐlái, wǒ yèlǐ yìzhí késou.|Từ khi cảm tuần trước đến nay tôi vẫn ho về đêm.
再说明持续几天、什么时候加重，以及用过什么药。|Zài shuōmíng chíxù jǐ tiān, shénme shíhou jiāzhòng, yǐjí yòng guo shénme yào.|Nói thêm kéo dài mấy ngày, lúc nào nặng hơn và đã dùng thuốc gì.
我会把记录带上，让医生判断下一步。|Wǒ huì bǎ jìlù dài shàng, ràng yīshēng pànduàn xià yí bù.|Tôi mang ghi chép để bác sĩ đánh giá bước tiếp.`, 'Triệu chứng trong ví dụ xảy ra lúc nào?','夜里咳嗽|中午头痛|清晨脚痛','谁判断下一步？','医生|网络评论者|卖衣服的店员');
u('Ngủ nghỉ và lịch sống','睡眠 失眠 疲劳 精神 作息 恢复 习惯 规律','再…也…','再…也… diễn đạt dù mức độ cao đến đâu vẫn giữ kết luận. 再 ở đây không chỉ hành động lặp lại; vị ngữ sau cần phù hợp với nhượng bộ.',`
这周事情多，你又准备熬夜吗？|Zhè zhōu shìqing duō, nǐ yòu zhǔnbèi áoyè ma?|Tuần này nhiều việc, bạn lại định thức khuya à?
工作/再/忙，/也/得给睡眠留下固定时间。|Gōngzuò zài máng, yě děi gěi shuìmián liú xià gùdìng shíjiān.|Công việc dù bận cũng phải dành thời gian cố định cho giấc ngủ.
我先减少睡前看屏幕的时间，记录一周感受。|Wǒ xiān jiǎnshǎo shuì qián kàn píngmù de shíjiān, jìlù yì zhōu gǎnshòu.|Tôi giảm giờ xem màn hình trước ngủ và ghi cảm nhận một tuần.
如果持续不舒服，就请专业人员评估。|Rúguǒ chíxù bù shūfu, jiù qǐng zhuānyè rényuán pínggū.|Nếu tiếp tục khó chịu thì nhờ người chuyên môn đánh giá.`, 'Người nói định giảm gì?','睡前看屏幕时间|全部运动|白天喝水','持续不舒服时怎么办？','寻求专业评估|只比较网友经验|自行加倍用药');
u('Hiểu khuyến nghị sức khỏe','建议 适量 饮食 营养 锻炼 体质 适合 过量','因人而异','因人而异 chỉ sự khác nhau tùy người; dùng để giới hạn tính khái quát. Sau đó nên nêu yếu tố cần đánh giá thay vì coi mọi lời khuyên đều vô nghĩa.',`
朋友说他的运动计划很好，我能直接照做吗？|Péngyou shuō tā de yùndòng jìhuà hěn hǎo, wǒ néng zhíjiē zhào zuò ma?|Bạn nói kế hoạch vận động của anh ấy tốt, tôi làm theo ngay được không?
合适的强度/因人而异，/需要考虑身体状况和经验。|Héshì de qiángdù yīn rén ér yì, xūyào kǎolǜ shēntǐ zhuàngkuàng hé jīngyàn.|Cường độ phù hợp khác tùy người, cần xét thể trạng và kinh nghiệm.
那我先了解自己的情况，再逐步调整。|Nà wǒ xiān liǎojiě zìjǐ de qíngkuàng, zài zhúbù tiáozhěng.|Vậy tôi tìm hiểu tình trạng mình trước rồi điều chỉnh dần.
别把别人的感受当作对所有人的保证。|Bié bǎ biérén de gǎnshòu dàngzuò duì suǒyǒu rén de bǎozhèng.|Đừng coi cảm nhận của người khác là bảo đảm cho mọi người.`, 'Cường độ phù hợp phụ thuộc gì?','身体状况和经验|朋友的衣服|广告播放次数','别人的感受能否保证适合所有人？','不能|一定可以|只要点赞多就可以');
u('Sức khỏe tinh thần và hỗ trợ','心理 压力 孤独 紧张 支持 倾诉 陪伴 专业','不妨','不妨 đưa đề nghị có thể thử với giọng mềm, không ép buộc. Thường theo sau bởi hành động cụ thể, thích hợp khuyến khích tìm hỗ trợ.',`
最近我总觉得压力大，又不知道怎么开口。|Zuìjìn wǒ zǒng juéde yālì dà, yòu bù zhīdào zěnme kāikǒu.|Gần đây tôi luôn thấy áp lực nhưng không biết mở lời.
你/不妨/先找信任的人，具体说说最近遇到的困难。|Nǐ bùfáng xiān zhǎo xìnrèn de rén, jùtǐ shuōshuo zuìjìn yù dào de kùnnan.|Bạn có thể thử tìm người tin cậy, nói cụ thể khó khăn gần đây.
我希望他先听我说，不急着判断。|Wǒ xīwàng tā xiān tīng wǒ shuō, bù jí zhe pànduàn.|Tôi mong họ nghe tôi nói trước, chưa vội phán xét.
也可以说明需要怎样的帮助，必要时联系专业服务。|Yě kěyǐ shuōmíng xūyào zěnyàng de bāngzhù, bìyào shí liánxì zhuānyè fúwù.|Cũng có thể nói rõ cần hỗ trợ gì, khi cần liên hệ dịch vụ chuyên môn.`, 'Đề nghị đầu tiên là gì?','找信任的人具体倾诉|把压力全部隐瞒|让所有网友判断','说话人希望对方先做什么？','先倾听|立即批评|替他做所有决定');
u('Thói quen bền vững','坚持 逐步 稳定 记录 反复 目标 积极 变化','不是越…越…','不是越…越… phủ định quan hệ tăng theo đơn giản; cần nêu giới hạn/điều kiện. Không đánh đồng nhiều hơn luôn tốt hơn.',`
为了更快进步，我把每天练习时间翻了一倍。|Wèile gèng kuài jìnbù, wǒ bǎ měitiān liànxí shíjiān fān le yí bèi.|Để tiến bộ nhanh tôi tăng gấp đôi giờ luyện mỗi ngày.
练习/不是越/累/越/有效，还要考虑恢复和质量。|Liànxí bú shì yuè lèi yuè yǒuxiào, hái yào kǎolǜ huīfù hé zhìliàng.|Luyện tập không phải càng mệt càng hiệu quả, còn phải xét phục hồi và chất lượng.
我先恢复固定节奏，再观察是否能长期坚持。|Wǒ xiān huīfù gùdìng jiézòu, zài guānchá shìfǒu néng chángqī jiānchí.|Tôi trở lại nhịp cố định rồi quan sát có giữ lâu được không.
每周比较实际表现，不只比较投入的小时数。|Měi zhōu bǐjiào shíjì biǎoxiàn, bù zhǐ bǐjiào tóurù de xiǎoshí shù.|Mỗi tuần so kết quả thực tế, không chỉ so số giờ bỏ ra.`, 'Ngoài thời lượng còn xét gì?','恢复和质量|笔记本价格|练习室颜色','每周应该比较什么？','实际表现|只比小时数|别人所有安排');

// Tuần 9: môi trường.
u('Nhận biết biến đổi môi trường','气候 气温 降雨 干旱 洪水 灾害 自然 变化','与…相比','与 A 相比 đưa mốc so sánh trước nhận định B. Cần cùng đơn vị và khoảng thời gian, không so một ngày riêng lẻ với trung bình dài hạn như cùng loại.',`
这张图说今年雨水少，比较的是哪个时期？|Zhè zhāng tú shuō jīnnián yǔshuǐ shǎo, bǐjiào de shì nǎ ge shíqī?|Biểu đồ nói năm nay ít mưa, so với kỳ nào?
与/过去十年的同期平均值/相比，/本月降雨量明显减少。|Yǔ guòqù shí nián de tóngqī píngjūnzhí xiāngbǐ, běn yuè jiàngyǔliàng míngxiǎn jiǎnshǎo.|So trung bình cùng kỳ mười năm qua, lượng mưa tháng này giảm rõ.
那只能说明这个月的情况，不能代表全年。|Nà zhǐ néng shuōmíng zhège yuè de qíngkuàng, bù néng dàibiǎo quán nián.|Vậy chỉ nói tình hình tháng này, chưa đại diện cả năm.
对，结论必须保留时间和地区范围。|Duì, jiélùn bìxū bǎoliú shíjiān hé dìqū fànwéi.|Đúng, kết luận phải giữ phạm vi thời gian và địa phương.`, 'Mốc so sánh là gì?','过去十年同期平均值|昨天的最高气温|全国全年总数','这个月的结果能代表什么？','该月该地区情况|整个世界全年|未来所有年份');
u('Tài nguyên và vòng đời sản phẩm','资源 材料 原料 回收 循环 利用 节约 排放','从而','从而 nối hành động/điều kiện trước với hệ quả sau, thường văn viết. Hệ quả phải thực sự được lập luận hỗ trợ, không gắn kết hai việc ngẫu nhiên.',`
为什么工厂试着重复使用运输箱？|Wèishénme gōngchǎng shì zhe chóngfù shǐyòng yùnshūxiāng?|Vì sao nhà máy thử dùng lại thùng vận chuyển?
他们统一箱子规格，/从而/减少一次性包装的使用。|Tāmen tǒngyī xiāngzi guīgé, cóng'ér jiǎnshǎo yí cì xìng bāozhuāng de shǐyòng.|Họ thống nhất quy cách thùng, từ đó giảm bao bì dùng một lần.
清洗和运输也会消耗资源，需要一起计算。|Qīngxǐ hé yùnshū yě huì xiāohào zīyuán, xūyào yìqǐ jìsuàn.|Rửa và vận chuyển cũng tốn tài nguyên, phải tính cùng.
评价方案时，要看整个使用过程。|Píngjià fāng'àn shí, yào kàn zhěnggè shǐyòng guòchéng.|Đánh giá phương án cần nhìn cả quá trình sử dụng.`, 'Thống nhất thùng nhằm giảm gì?','一次性包装|所有运输|全部清洗','还要计算什么？','清洗和运输消耗|广告播放时间|员工喜欢的颜色');
u('Bảo tồn và sinh kế','保护 生态 生物 物种 森林 农业 土地 平衡','既…也…','既…也… nối hai vai trò/thuộc tính song song. Khi nói mục tiêu xã hội, cần chỉ rõ cách cân bằng thay vì mặc định hai mục tiêu tự đạt được.',`
为什么保护区计划要邀请附近村民参加讨论？|Wèishénme bǎohùqū jìhuà yào yāoqǐng fùjìn cūnmín cānjiā tǎolùn?|Vì sao kế hoạch khu bảo tồn mời dân làng gần đó thảo luận?
这个方案/既/要保护生态，/也/要考虑居民的生活。|Zhège fāng'àn jì yào bǎohù shēngtài, yě yào kǎolǜ jūmín de shēnghuó.|Phương án vừa cần bảo vệ sinh thái vừa xét đời sống người dân.
当地人的经验还能帮助发现季节变化。|Dāngdì rén de jīngyàn hái néng bāngzhù fāxiàn jìjié biànhuà.|Kinh nghiệm người địa phương còn giúp nhận biết thay đổi mùa.
共同制定规则，才更容易长期执行。|Gòngtóng zhìdìng guīzé, cái gèng róngyì chángqī zhíxíng.|Cùng xây quy tắc mới dễ thực hiện lâu dài hơn.`, 'Phương án cần xét thêm gì ngoài sinh thái?','居民生活|只看游客数量|只看海报效果','当地经验可以帮助什么？','发现季节变化|免去所有调查|替代全部规则');
u('Hành động nhỏ và quy mô','行动 参与 影响 范围 集体 个人 逐渐 推广','积少成多','积少成多 diễn đạt phần nhỏ tích lũy thành lớn. Cần nêu sự tích lũy nào có thể đo, không dùng như bằng chứng cho mọi biện pháp.',`
每天少用几张纸，真的有意义吗？|Měitiān shǎo yòng jǐ zhāng zhǐ, zhēn de yǒu yìyì ma?|Mỗi ngày bớt vài tờ giấy thực sự có ý nghĩa không?
如果大家持续参与，节省的纸张就能/积少成多。|Rúguǒ dàjiā chíxù cānyù, jiéshěng de zhǐzhāng jiù néng jī shǎo chéng duō.|Nếu mọi người tham gia liên tục, giấy tiết kiệm sẽ tích ít thành nhiều.
我们先记录一个月的用量，再比较变化。|Wǒmen xiān jìlù yí ge yuè de yòngliàng, zài bǐjiào biànhuà.|Ta ghi lượng dùng một tháng trước rồi so thay đổi.
有了记录，才能判断做法是否值得推广。|Yǒu le jìlù, cái néng pànduàn zuòfǎ shìfǒu zhíde tuīguǎng.|Có ghi chép mới đánh giá cách làm đáng nhân rộng không.`, 'Để đánh giá biện pháp cần làm gì?','记录用量并比较|只重复口号|只数海报张数','节省形成规模需要什么？','大家持续参与|只做一天|不记录使用情况');
u('Đọc tuyên bố xanh thận trọng','环保 宣传 标签 认证 标准 承诺 证明 透明','所谓','所谓 đưa khái niệm được gọi là; có thể trung tính hoặc hoài nghi tùy ngữ cảnh. Khi hoài nghi cần đưa câu hỏi kiểm chứng, không chế giễu vô căn cứ.',`
包装上写着绿色产品，就一定更环保吗？|Bāozhuāng shàng xiě zhe lǜsè chǎnpǐn, jiù yídìng gèng huánbǎo ma?|Bao bì ghi sản phẩm xanh thì nhất định thân thiện môi trường hơn à?
所谓/绿色，究竟指材料、生产过程，还是使用后的处理？|Suǒwèi lǜsè, jiūjìng zhǐ cáiliào, shēngchǎn guòchéng, háishi shǐyòng hòu de chǔlǐ?|Cái gọi là xanh rốt cuộc chỉ vật liệu, sản xuất hay xử lý sau dùng?
我们要看标准和证据，而不是只看颜色。|Wǒmen yào kàn biāozhǔn hé zhèngjù, ér bú shì zhǐ kàn yánsè.|Ta cần xem tiêu chuẩn và bằng chứng, không chỉ màu sắc.
如果说明不完整，就暂时保留判断。|Rúguǒ shuōmíng bù wánzhěng, jiù zànshí bǎoliú pànduàn.|Nếu giải thích chưa đầy đủ thì tạm giữ nhận định.`, 'Cần kiểm tra gì để hiểu nhãn xanh?','标准和证据|包装颜色|广告人物数量','说明不足时怎么办？','暂时保留判断|断言一定最好|马上认定全部是假');

// Tuần 10: công nghệ trong đời sống.
u('Mô tả chức năng công nghệ','技术 功能 系统 软件 硬件 操作 界面 程序','通过…来…','通过 nêu phương tiện/quá trình, 来 nêu mục tiêu hoặc cách đạt mục tiêu. Phương tiện phải cụ thể, không coi tên công cụ tự bảo đảm kết quả.',`
新系统怎样帮助用户找到空闲时间？|Xīn xìtǒng zěnyàng bāngzhù yònghù zhǎo dào kòngxián shíjiān?|Hệ thống mới giúp người dùng tìm giờ trống thế nào?
它/通过/汇总大家允许共享的时段，/来/推荐会议时间。|Tā tōngguò huìzǒng dàjiā yǔnxǔ gòngxiǎng de shíduàn, lái tuījiàn huìyì shíjiān.|Nó tổng hợp các khung giờ mọi người cho chia sẻ để đề xuất giờ họp.
用户仍然可以检查并修改推荐结果。|Yònghù réngrán kěyǐ jiǎnchá bìng xiūgǎi tuījiàn jiéguǒ.|Người dùng vẫn có thể kiểm tra và sửa đề xuất.
这样既节省协调时间，也保留人的决定。|Zhèyàng jì jiéshěng xiétiáo shíjiān, yě bǎoliú rén de juédìng.|Như vậy vừa tiết kiệm thời gian điều phối vừa giữ quyết định của người.`, 'Hệ thống tổng hợp thông tin nào?','允许共享的时段|全部私人消息|用户所有密码','用户能否修改推荐？','可以检查修改|完全不能|只能删除账户');
u('Dữ liệu và quyền riêng tư','数据 隐私 授权 许可 账户 密码 安全 保存','未经…不得…','未经 nêu chưa qua sự cho phép/thủ tục cần thiết, 不得 nêu hạn chế trong quy định. Câu học mô tả một quy tắc ví dụ, cần xác minh quy định thật khi sử dụng.',`
我们能把报名表里的联系方式发到公共群吗？|Wǒmen néng bǎ bàomíngbiǎo lǐ de liánxì fāngshì fā dào gōnggòng qún ma?|Ta có thể gửi thông tin liên hệ từ phiếu đăng ký vào nhóm công cộng không?
未经/本人同意，/不得/把私人联系方式公开。|Wèijīng běnrén tóngyì, bùdé bǎ sīrén liánxì fāngshì gōngkāi.|Chưa được người đó đồng ý thì không được công khai liên hệ riêng.
那就只发活动安排，个人信息按需要单独处理。|Nà jiù zhǐ fā huódòng ānpái, gèrén xìnxī àn xūyào dāndú chǔlǐ.|Vậy chỉ gửi lịch hoạt động, thông tin cá nhân xử lý riêng theo nhu cầu.
收集之前也要说明用途和保存时间。|Shōují zhīqián yě yào shuōmíng yòngtú hé bǎocún shíjiān.|Trước thu thập cũng phải nói rõ mục đích và thời gian giữ.`, 'Trước công khai liên hệ riêng cần gì?','本人同意|群里人多|表格格式漂亮','收集前应说明什么？','用途和保存时间|所有人的收入|无关的广告');
u('AI và kiểm chứng kết quả','人工 智能 自动 识别 生成 模型 准确 误差','并不意味着','并不意味着 phủ định suy diễn từ tiền đề sang kết luận. Thừa nhận sự thật đầu nhưng nêu rõ điều đó chưa đủ để kết luận tiếp.',`
这段回答写得很流畅，是不是所有细节都可靠？|Zhè duàn huídá xiě de hěn liúchàng, shì bu shì suǒyǒu xìjié dōu kěkào?|Đoạn trả lời trôi chảy, có phải mọi chi tiết đều đáng tin?
语言流畅/并不意味着/事实和引用已经核实。|Yǔyán liúchàng bìng bù yìwèizhe shìshí hé yǐnyòng yǐjīng héshí.|Ngôn ngữ trôi chảy không có nghĩa sự thật và trích dẫn đã được xác minh.
我会打开原始来源，检查日期和具体内容。|Wǒ huì dǎkāi yuánshǐ láiyuán, jiǎnchá rìqī hé jùtǐ nèiróng.|Tôi sẽ mở nguồn gốc, kiểm tra ngày và nội dung cụ thể.
重要判断还需要说明哪些地方尚不确定。|Zhòngyào pànduàn hái xūyào shuōmíng nǎxiē dìfang shàng bù quèdìng.|Nhận định quan trọng còn cần nói phần nào chưa chắc.`, 'Trôi chảy có bảo đảm điều gì không?','不保证事实已核实|保证所有引用真实|保证信息永不过时','准备检查什么？','原始来源和日期|回答长度|字体大小');
u('Báo lỗi có thể tái hiện','故障 错误 版本 步骤 测试 修复 重现 更新','只要…就…','只要…就… nêu điều kiện đủ trong phạm vi bối cảnh. Với báo lỗi cần điều kiện cụ thể, tránh biến một quan sát thành bảo đảm mọi môi trường.',`
你能描述那个保存失败的问题吗？|Nǐ néng miáoshù nàge bǎocún shībài de wèntí ma?|Bạn mô tả lỗi lưu thất bại được không?
在这个版本里，/只要/标题超过限制，保存时/就/会出现提示。|Zài zhège bǎnběn lǐ, zhǐyào biāotí chāoguò xiànzhì, bǎocún shí jiù huì chūxiàn tíshì.|Ở phiên bản này, hễ tiêu đề vượt giới hạn thì khi lưu hiện thông báo.
请记录限制、输入内容和提示出现的时间。|Qǐng jìlù xiànzhì, shūrù nèiróng hé tíshì chūxiàn de shíjiān.|Hãy ghi giới hạn, đầu vào và thời điểm thông báo.
我会用不含个人信息的例子重新检查。|Wǒ huì yòng bù hán gèrén xìnxī de lìzi chóngxīn jiǎnchá.|Tôi sẽ kiểm tra lại bằng ví dụ không chứa thông tin cá nhân.`, 'Lỗi ví dụ xảy ra khi nào?','标题超过限制时|每次打开浏览器时|任何标题都一样','复现例子应怎样？','不含个人信息|带全部私人资料|只说不好用');
u('Khoảng cách số và hỗ trợ','普及 接入 网络 设备 学习 成本 差距 支持','不仅…反而…','不仅…反而… trong phủ định kỳ vọng thường dùng dạng 不仅没有…反而…. Vế sau nêu kết quả trái mong đợi; cần phân biệt với 不仅…而且… bổ sung cùng chiều.',`
新服务全部改成线上以后，排队变少了吗？|Xīn fúwù quánbù gǎi chéng xiànshàng yǐhòu, páiduì biàn shǎo le ma?|Dịch vụ chuyển hết trực tuyến rồi xếp hàng ít đi không?
部分老人/不仅/没有更方便，/反而/因为不会操作多跑了几次。|Bùfen lǎorén bùjǐn méiyǒu gèng fāngbiàn, fǎn'ér yīnwèi bú huì cāozuò duō pǎo le jǐ cì.|Một số người cao tuổi không những chưa tiện hơn mà còn đi lại thêm vài lần vì chưa biết thao tác.
所以窗口增加了指导，也保留线下办理。|Suǒyǐ chuāngkǒu zēngjiā le zhǐdǎo, yě bǎoliú xiànxià bànlǐ.|Vì vậy quầy thêm hướng dẫn và giữ xử lý trực tiếp.
评价技术时，要听不同使用者的经验。|Píngjià jìshù shí, yào tīng bùtóng shǐyòngzhě de jīngyàn.|Đánh giá công nghệ cần nghe trải nghiệm người dùng khác nhau.`, 'Một số người cao tuổi gặp gì?','不会操作而多跑几次|完全不需要服务|所有人立刻更方便','窗口怎样调整？','指导并保留线下办理|关闭全部窗口|只增加广告');

// Tuần 11: truyền thông và chất lượng thông tin.
u('Phân biệt tin thật và tin đồn','传闻 来源 核实 事实 观点 转发 证实 谣言','具体来说','具体来说 đưa ví dụ hoặc chi tiết hóa nhận định khái quát vừa nêu. Phần sau cần minh họa trực tiếp, không lặp lại nguyên nhận định.',`
这条消息说附近要停水，是真的吗？|Zhè tiáo xiāoxi shuō fùjìn yào tíng shuǐ, shì zhēn de ma?|Tin nhắn nói khu này sắp cúp nước, có thật không?
具体来说，/我先看/发布单位和通知日期。|Jùtǐ lái shuō, wǒ xiān kàn fābù dānwèi hé tōngzhī rìqī.|Cụ thể là tôi xem đơn vị phát và ngày thông báo trước.
我找到了供水公司的公告，内容和群里的截图不一样。|Wǒ zhǎodào le gōngshuǐ gōngsī de gōnggào, nèiróng hé qún lǐ de jiétú bù yíyàng.|Tôi tìm được thông báo công ty cấp nước, nội dung khác ảnh chụp trong nhóm.
那就转发原公告，并说明旧截图不准确。|Nà jiù zhuǎnfā yuán gōnggào, bìng shuōmíng jiù jiétú bù zhǔnquè.|Vậy chuyển tiếp thông báo gốc và nói ảnh cũ không chính xác.`, 'Người nói kiểm tra gì trước?','发布单位和日期|截图的颜色|群里人数','最后怎样处理旧截图？','说明内容不准确|继续转发旧消息|删除原公告');
u('Tiêu đề, trọng tâm và thiên kiến','标题 重点 夸大 偏见 角度 编辑 读者 选择','与其说…不如说…','与其说…不如说… dùng để sửa cách mô tả cho chính xác hơn. Hai vế phải nói về cùng sự việc, không phải hai lựa chọn độc lập.',`
这篇报道把一位居民写成“全城都在反对”。|Zhè piān bàodào bǎ yí wèi jūmín xiě chéng “quán chéng dōu zài fǎnduì”.|Bài báo viết một cư dân thành “cả thành phố đều phản đối”.
与其说/这是全城意见，/不如说/它只代表一位受访者的看法。|Yǔqí shuō zhè shì quán chéng yìjiàn, bùrú shuō tā zhǐ dàibiǎo yí wèi shòufǎngzhě de kànfǎ.|Thay vì nói đây là ý kiến cả thành phố, chi bằng nói nó chỉ đại diện quan điểm một người được phỏng vấn.
编辑应该补充调查范围和其他人的意见。|Biānjí yīnggāi bǔchōng diàochá fànwéi hé qítā rén de yìjiàn.|Biên tập viên nên bổ sung phạm vi khảo sát và ý kiến người khác.
这样读者才不会把个别例子当成总体。|Zhèyàng dúzhě cái bú huì bǎ gèbié lìzi dàngchéng zǒngtǐ.|Như vậy người đọc mới không coi ví dụ riêng lẻ là toàn thể.`, 'Bài viết hiện chỉ đại diện ai?','一位受访者|全城居民|所有编辑','还要补充什么？','调查范围和其他意见|标题颜色|作者住址');
u('Kiểm tra con số được trích dẫn','数字 统计 引述 样本 误差 范围 比较 解释','…显示','显示 đặt sau chủ thể như 调查、数据 hoặc 图表 để nêu kết quả. Không ghép dư 据 ở đầu; cần giữ phạm vi khảo sát và đối tượng của số liệu.',`
文章说八成市民支持新方案，来源写清楚了吗？|Wénzhāng shuō bā chéng shìmín zhīchí xīn fāng'àn, láiyuán xiě qīngchu le ma?|Bài nói tám phần mười cư dân ủng hộ phương án, nguồn ghi rõ chưa?
社区抽样调查/显示，受访者中有百分之八十表示支持。|Shèqū chōuyàng diàochá xiǎnshì, shòufǎngzhě zhōng yǒu bǎifēnzhī bāshí biǎoshì zhīchí.|Theo khảo sát mẫu của khu dân cư, 80% người được hỏi bày tỏ ủng hộ.
受访者只有两百人，不能直接代表全市。|Shòufǎngzhě zhǐyǒu liǎngbǎi rén, bù néng zhíjiē dàibiǎo quán shì.|Người trả lời chỉ có 200, không thể đại diện trực tiếp cả thành phố.
报告需要同时说明样本数量和调查方式。|Bàogào xūyào tóngshí shuōmíng yàngběn shùliàng hé diàochá fāngshì.|Báo cáo cần nói cả số mẫu và cách khảo sát.`, 'Tỷ lệ 80% nói về ai?','受访者|全市所有人|新闻编辑','还要说明什么？','样本数量和方式|居民姓名|宣传预算');
u('Đối chiếu hai nguồn tin','报道 媒体 采访 证人 证据 版本 矛盾 更新','一方面…另一方面…','一方面…另一方面… dùng để trình bày hai mặt song song. Hai vế phải cùng phục vụ việc xem xét, có thể bổ sung hoặc tạo thế cân bằng.',`
两家媒体对事故发生的时间说法不同。|Liǎng jiā méitǐ duì shìgù fāshēng de shíjiān shuōfǎ bùtóng.|Hai hãng truyền thông nói khác thời gian xảy ra sự cố.
一方面/要核对现场记录，/另一方面/也要看报道更新时间。|Yì fāngmiàn yào héduì xiànchǎng jìlù, lìng yì fāngmiàn yě yào kàn bàodào gēngxīn shíjiān.|Một mặt cần đối chiếu ghi nhận hiện trường, mặt khác cũng xem giờ cập nhật bài viết.
其中一家后来更正了早先的数字。|Qízhōng yì jiā hòulái gēngzhèng le zǎoxiān de shùzì.|Một hãng sau đó đã sửa số liệu ban đầu.
我会记录更正内容，不把旧版本当成最新消息。|Wǒ huì jìlù gēngzhèng nèiróng, bù bǎ jiù bǎnběn dàngchéng zuìxīn xiāoxi.|Tôi ghi nội dung đính chính, không coi bản cũ là tin mới nhất.`, 'Ngoài ghi nhận hiện trường còn xem gì?','报道更新时间|媒体的广告|读者年龄','一家公司后来做了什么？','更正数字|删除现场记录|否认所有消息');
u('Giải thích thông tin cho các nhóm độc giả','表达 通俗 专业 术语 解释 受众 清楚 简洁','换句话说','换句话说 mở đầu cách diễn đạt lại ý trước, nhằm làm rõ chứ không thêm một nguồn dữ liệu mới.',`
这份技术说明对普通读者太难了。|Zhè fèn jìshù shuōmíng duì pǔtōng dúzhě tài nán le.|Bản giải thích kỹ thuật này quá khó với độc giả thường.
换句话说，/我们要/保留准确内容，再解释专业词。|Huàn jù huà shuō, wǒmen yào bǎoliú zhǔnquè nèiróng, zài jiěshì zhuānyè cí.|Nói cách khác, ta giữ nội dung chính xác rồi giải thích thuật ngữ chuyên môn.
可以先写一个例子，再补上正式定义。|Kěyǐ xiān xiě yí ge lìzi, zài bǔ shàng zhèngshì dìngyì.|Có thể viết ví dụ trước rồi bổ sung định nghĩa chính thức.
修改后请目标读者试着复述重点。|Xiūgǎi hòu qǐng mùbiāo dúzhě shì zhe fùshù zhòngdiǎn.|Sau khi sửa hãy nhờ độc giả mục tiêu thử thuật lại điểm chính.`, 'Cần giữ điều gì khi đơn giản hóa?','准确内容|所有专业词不解释|文章的长度','Sửa xong kiểm tra bằng cách nào?','请读者复述重点|只数句子数量|删除正式定义');

// Tuần 12: văn hóa, lịch sử và di sản.
u('Nguồn gốc một phong tục','风俗 传统 起源 节日 习惯 时代 变迁 地方','源于','源于 nêu nguồn gốc/điều kiện hình thành. Khi nguồn gốc còn có tranh luận, cần nói đó là một giả thuyết hoặc tài liệu ghi lại.',`
端午节赛龙舟的习惯从哪里来？|Duānwǔjié sài lóngzhōu de xíguàn cóng nǎli lái?|Phong tục đua thuyền rồng dịp Tết Đoan Ngọ bắt nguồn từ đâu?
这种习俗/源于/不同地方长期形成的纪念活动。|Zhè zhǒng xísú yuányú bùtóng dìfang chángqī xíngchéng de jìniàn huódòng.|Phong tục này bắt nguồn từ hoạt động tưởng niệm hình thành lâu dài ở nhiều nơi.
各地的传说和具体做法并不完全相同。|Gèdì de chuánshuō hé jùtǐ zuòfǎ bìng bù wánquán xiāngtóng.|Truyền thuyết và cách làm cụ thể ở các nơi không hoàn toàn giống nhau.
介绍时应该说明地区，不能把一种说法当成唯一答案。|Jièshào shí yīnggāi shuōmíng dìqū, bù néng bǎ yì zhǒng shuōfǎ dàngchéng wéiyī dá'àn.|Khi giới thiệu nên nói rõ địa phương, không thể coi một cách nói là đáp án duy nhất.`, 'Các nơi có giống nhau hoàn toàn không?','并不完全相同|完全一样|没有相关活动','介绍习俗时应说明什么？','地区|讲述人的职业|活动票价');
u('So sánh cách đón lễ','庆祝 仪式 纪念 隆重 热闹 象征 习俗 共同','比起','比起 đưa đối tượng so sánh, thường đứng trước vế nói lựa chọn/đánh giá. Cần nêu tiêu chí cụ thể thay vì chỉ nói hơn kém.',`
你更喜欢大型庆典还是家庭聚会？|Nǐ gèng xǐhuan dàxíng qìngdiǎn háishi jiātíng jùhuì?|Bạn thích lễ hội lớn hay họp mặt gia đình hơn?
比起/热闹的庆典，/我更喜欢/和家人一起吃饭。|Bǐqǐ rènao de qìngdiǎn, wǒ gèng xǐhuan hé jiārén yìqǐ chīfàn.|So với lễ hội náo nhiệt, tôi thích ăn cùng gia đình hơn.
不过我也想带孩子去看一次游行。|Búguò wǒ yě xiǎng dài háizi qù kàn yí cì yóuxíng.|Nhưng tôi cũng muốn đưa con đi xem diễu hành một lần.
这样他们能了解节日的公共传统。|Zhèyàng tāmen néng liǎojiě jiérì de gōnggòng chuántǒng.|Như vậy các con hiểu truyền thống chung của ngày lễ.`, 'Người nói thích điều gì hơn?','和家人吃饭|大型庆典|独自旅行','他还想带孩子做什么？','看一次游行|参加考试|买新桌子');
u('Giữ gìn di sản địa phương','遗产 文物 修复 保存 展览 建筑 工艺 手艺','以…为主','以 A 为主 nêu thành phần chiếm trọng tâm, nhưng không loại trừ thành phần khác. Cần phân biệt “chủ yếu” với “chỉ có”.',`
这个展厅主要展示什么？|Zhège zhǎntīng zhǔyào zhǎnshì shénme?|Phòng trưng bày này chủ yếu giới thiệu gì?
展览/以/本地传统手工艺/为主，也介绍修复过程。|Zhǎnlǎn yǐ běndì chuántǒng shǒugōngyì wéi zhǔ, yě jièshào xiūfù guòchéng.|Triển lãm lấy nghề thủ công truyền thống địa phương làm chính, cũng giới thiệu quá trình phục chế.
我想看看工匠怎样挑选和处理材料。|Wǒ xiǎng kànkan gōngjiàng zěnyàng tiāoxuǎn hé chǔlǐ cáiliào.|Tôi muốn xem nghệ nhân chọn và xử lý vật liệu thế nào.
展签还说明作品的年代和用途。|Zhǎnqiān hái shuōmíng zuòpǐn de niándài hé yòngtú.|Nhãn trưng bày còn nêu niên đại và công dụng tác phẩm.`, 'Triển lãm lấy nội dung nào làm chính?','手工艺|现代汽车|体育比赛','Ngoài nội dung chính còn giới thiệu gì?','修复过程|学校考试|餐厅菜单');
u('Phỏng vấn người lưu giữ nghề','工匠 传承 技艺 徒弟 经验 细节 过程 练习','靠…','靠 diễn đạt dựa vào điều kiện/nguồn lực hoặc trông cậy vào ai/cái gì. Cần nói cụ thể cơ chế dựa vào, không quy toàn bộ thành quả cho một yếu tố.',`
这门手艺怎么才能继续传下去？|Zhè mén shǒuyì zěnme cái néng jìxù chuán xiàqu?|Nghề thủ công này làm sao mới tiếp tục truyền lại được?
传承/不能只/靠/师傅口头讲解。|Chuánchéng bù néng zhǐ kào shīfu kǒutóu jiǎngjiě.|Việc truyền nghề không thể chỉ dựa vào lời giảng của thầy.
徒弟要亲手练习，还要记录每一步的细节。|Túdì yào qīnshǒu liànxí, hái yào jìlù měi yí bù de xìjié.|Người học phải tự luyện và ghi lại chi tiết từng bước.
有了文字和影像，后来的人也能反复学习。|Yǒu le wénzì hé yǐngxiàng, hòulái de rén yě néng fǎnfù xuéxí.|Có chữ và hình ảnh, người sau cũng có thể học lại.`, 'Truyền nghề không thể chỉ dựa vào điều gì?','口头讲解|亲手练习|记录细节','Ghi hình và ghi chép giúp gì?','让后人反复学习|让材料自动出现|代替所有师傅');
u('Văn hóa thay đổi theo thời gian','现代 过去 影响 融合 保留 消失 接受 多样','随着…','随着 đưa biến đổi làm bối cảnh cho thay đổi khác. Mối liên hệ trong câu không tự chứng minh yếu tố thứ nhất là nguyên nhân duy nhất.',`
年轻人用手机听戏，算不算一种变化？|Niánqīngrén yòng shǒujī tīng xì, suàn bu suàn yì zhǒng biànhuà?|Người trẻ nghe tuồng qua điện thoại có tính là thay đổi không?
随着/传播方式改变，/传统艺术/也出现了/新的观众。|Suízhe chuánbō fāngshì gǎibiàn, chuántǒng yìshù yě chūxiàn le xīn de guānzhòng.|Cùng với cách truyền bá thay đổi, nghệ thuật truyền thống cũng có khán giả mới.
有些人仍然喜欢到剧场现场观看。|Yǒuxiē rén réngrán xǐhuan dào jùchǎng xiànchǎng guānkàn.|Một số người vẫn thích tới nhà hát xem trực tiếp.
不同方式可以并存，关键是内容能被理解。|Bùtóng fāngshì kěyǐ bìngcún, guānjiàn shì nèiróng néng bèi lǐjiě.|Các cách khác nhau có thể cùng tồn tại, điều cốt yếu là nội dung được hiểu.`, 'Sự thay đổi nào được nêu?','传播方式和观众变化|戏剧完全停止|所有人搬到剧场','Một số người vẫn thích gì?','现场观看|只看广告|不听任何艺术');

// Tuần 13: du lịch và giao lưu.
u('Lập kế hoạch chuyến đi','行程 目的地 预订 航班 住宿 景点 预算 证件','提前','提前 đứng trước thời điểm so với mốc; nên nêu rõ mốc và việc làm sớm để tránh nhầm với “trước đó” trong câu chuyện.',`
旺季去海边，最应该先安排什么？|Wàngjì qù hǎibiān, zuì yīnggāi xiān ānpái shénme?|Mùa cao điểm đi biển, nên sắp xếp gì trước?
我想/提前/两周预订住宿，再确认交通。|Wǒ xiǎng tíqián liǎng zhōu yùdìng zhùsù, zài quèrèn jiāotōng.|Tôi muốn đặt chỗ ở trước hai tuần, rồi xác nhận đi lại.
还要检查证件和退改条件。|Hái yào jiǎnchá zhèngjiàn hé tuìgǎi tiáojiàn.|Cũng cần kiểm tra giấy tờ và điều kiện đổi trả.
我会把重要信息另存一份，免得临时找不到。|Wǒ huì bǎ zhòngyào xìnxī lìng cún yí fèn, miǎnde línshí zhǎo bú dào.|Tôi lưu riêng bản thông tin quan trọng để khỏi lúc cần không tìm thấy.`, '住宿 dự kiến đặt trước bao lâu?','两周|两天|两个月','Ngoài nơi ở còn kiểm tra gì?','证件和退改条件|行李颜色|景点照片数量');
u('Xử lý thay đổi lịch','取消 变更 延误 赶上 备用 灵活 通知 退款','原本…后来…','原本…后来… sắp xếp hai trạng thái theo thời gian; 后来 nêu diễn biến sau, thường khác dự định ban đầu.',`
原来的火车为什么没坐成？|Yuánlái de huǒchē wèishénme méi zuò chéng?|Vì sao chuyến tàu ban đầu không đi được?
我们/原本/打算早上出发，/后来/因为天气改到下午。|Wǒmen yuánběn dǎsuàn zǎoshang chūfā, hòulái yīnwèi tiānqì gǎi dào xiàwǔ.|Ban đầu chúng tôi định đi buổi sáng, sau vì thời tiết đổi sang chiều.
车票已经办理改签，住宿也确认可以晚到。|Chēpiào yǐjīng bànlǐ gǎiqiān, zhùsù yě quèrèn kěyǐ wǎn dào.|Vé đã đổi, nơi ở cũng xác nhận có thể tới muộn.
我们会把新的时间告诉接站的人。|Wǒmen huì bǎ xīn de shíjiān gàosu jiē zhàn de rén.|Chúng tôi sẽ báo giờ mới cho người đón.`, 'Lý do đổi giờ là gì?','天气|车票丢了|朋友迟到','他们还要通知谁？','接站的人|售票员家人|邻居');
u('Giao tiếp khác biệt văn hóa','礼貌 语言 手势 称呼 误解 习惯 交流 文化','对…来说','对 A 来说 giới hạn trải nghiệm/đánh giá theo một nhóm người. Không suy rộng thành所有人的共同感受.',`
第一次去当地家庭做客，带礼物合适吗？|Dì yī cì qù dāngdì jiātíng zuòkè, dài lǐwù héshì ma?|Lần đầu tới nhà người địa phương làm khách, mang quà có phù hợp không?
对/有些家庭/来说，/小礼物是表示感谢的方式。|Duì yǒuxiē jiātíng lái shuō, xiǎo lǐwù shì biǎoshì gǎnxiè de fāngshì.|Với một số gia đình, món quà nhỏ là cách bày tỏ cảm ơn.
最好先问邀请你的人，也要尊重对方的习惯。|Zuìhǎo xiān wèn yāoqǐng nǐ de rén, yě yào zūnzhòng duìfāng de xíguàn.|Tốt nhất hỏi người mời trước và tôn trọng thói quen của họ.
我会用简单的话说明礼物的心意。|Wǒ huì yòng jiǎndān de huà shuōmíng lǐwù de xīnyì.|Tôi sẽ dùng lời đơn giản nói tấm lòng của món quà.`, 'Món quà nhỏ có ý nghĩa gì với một số nhà?','表示感谢|要求回礼|证明价格','出发前最好问谁？','邀请你的人|陌生游客|酒店司机');
u('Miêu tả cảnh quan có chi tiết','风景 景色 湖泊 山脉 远处 近处 显得 宁静','尤其是','尤其是 nhấn mạnh một thành phần tiêu biểu trong nhóm đã nói. Phần sau cần là danh từ/cụm nêu rõ chi tiết được chọn.',`
你觉得这条步道最吸引人的地方是什么？|Nǐ juéde zhè tiáo bùdào zuì xīyǐn rén de dìfang shì shénme?|Bạn thấy điều hấp dẫn nhất của lối đi bộ này là gì?
沿途的景色都很美，尤其是/湖边那片/树林。|Yántú de jǐngsè dōu hěn měi, yóuqí shì húbiān nà piàn shùlín.|Cảnh dọc đường đều đẹp, nhất là rừng cây bên hồ.
早上人少，能听见鸟叫。|Zǎoshang rén shǎo, néng tīngjiàn niǎo jiào.|Buổi sáng ít người, có thể nghe tiếng chim.
我们走慢一点，给大家留出拍照的时间。|Wǒmen zǒu màn yìdiǎn, gěi dàjiā liú chū pāizhào de shíjiān.|Ta đi chậm chút, để mọi người có thời gian chụp ảnh.`, 'Cảnh nào được nhấn mạnh?','湖边树林|山顶商店|停车场入口','为什么早上适合走？','人少还能听鸟叫|商店营业最晚|交通最拥挤');
u('Du lịch có trách nhiệm','游客 保护 规定 垃圾 尊重 当地 资源 影响','在…期间','在…期间 giới hạn thời gian một hoạt động/điều kiện kéo dài. Cần xác định thời điểm; không hàm ý hành động tiếp diễn vô hạn.',`
去保护区参观，有哪些事情要注意？|Qù bǎohùqū cānguān, yǒu nǎxiē shìqing yào zhùyì?|Đi tham quan khu bảo tồn cần chú ý gì?
在/参观期间，/请按规定走步道，不要留下垃圾。|Zài cānguān qījiān, qǐng àn guīdìng zǒu bùdào, bú yào liú xià lājī.|Trong thời gian tham quan hãy đi đúng lối quy định, đừng để lại rác.
导览员还会说明哪些地方不能进入。|Dǎolǎnyuán hái huì shuōmíng nǎxiē dìfang bù néng jìnrù.|Hướng dẫn viên sẽ nói thêm nơi nào không được vào.
这样能减少对野生动物和环境的影响。|Zhèyàng néng jiǎnshǎo duì yěshēng dòngwù hé huánjìng de yǐngxiǎng.|Như vậy giảm ảnh hưởng tới động vật hoang dã và môi trường.`, 'Du khách nên đi đâu?','规定步道|草地深处|动物巢穴','遵守规定的作用是什么？','减少对生态的影响|延长参观时间|增加游客数量');

// Tuần 14: quan hệ gia đình và các thế hệ.
u('Lắng nghe khác biệt thế hệ','代沟 一代 长辈 年轻人 观念 理解 尊重 选择','站在…的角度','站在 A 的角度 giúp xét vấn đề từ góc nhìn của một nhóm; không có nghĩa người nói đã hoàn toàn đồng ý với họ.',`
父亲不理解我为什么换工作。|Fùqin bù lǐjiě wǒ wèishénme huàn gōngzuò.|Cha không hiểu vì sao tôi đổi việc.
站在/他的角度/看，/稳定的收入可能更重要。|Zhàn zài tā de jiǎodù kàn, wěndìng de shōurù kěnéng gèng zhòngyào.|Đứng từ góc nhìn của cha, thu nhập ổn định có thể quan trọng hơn.
我可以说明新工作的风险和准备。|Wǒ kěyǐ shuōmíng xīn gōngzuò de fēngxiǎn hé zhǔnbèi.|Tôi có thể giải thích rủi ro và sự chuẩn bị cho việc mới.
先理解彼此担心什么，再谈选择。|Xiān lǐjiě bǐcǐ dānxīn shénme, zài tán xuǎnzé.|Hiểu điều hai bên lo trước rồi mới nói lựa chọn.`, 'Điều gì có thể quan trọng với cha?','稳定收入|工作地点很远|公司名字很长','Nên làm gì trước khi nói lựa chọn?','理解彼此担心|立即结束谈话|只看工资数字');
u('Chia sẻ việc nhà','家务 分担 照顾 责任 安排 公平 习惯 体贴','轮流','轮流 làm trạng từ hoặc động từ, biểu thị từng người thay phiên thực hiện một việc. Thường cần nêu nhóm và lượt/thời gian.',`
最近家里总是一个人在做饭，怎么办？|Zuìjìn jiālǐ zǒngshì yí ge rén zài zuòfàn, zěnme bàn?|Gần đây trong nhà luôn một người nấu ăn, làm sao đây?
我们可以/轮流/准备晚饭，周末一起整理厨房。|Wǒmen kěyǐ lúnliú zhǔnbèi wǎnfàn, zhōumò yìqǐ zhěnglǐ chúfáng.|Chúng ta có thể thay nhau chuẩn bị bữa tối, cuối tuần cùng dọn bếp.
每个人的时间不同，先把一周安排列出来。|Měi ge rén de shíjiān bùtóng, xiān bǎ yì zhōu ānpái liè chūlai.|Thời gian mỗi người khác nhau, hãy liệt kê lịch một tuần trước.
分工说清楚以后，也可以根据需要调整。|Fēngōng shuō qīngchu yǐhòu, yě kěyǐ gēnjù xūyào tiáozhěng.|Phân công rõ rồi vẫn có thể điều chỉnh theo nhu cầu.`, 'Cuối tuần mọi người cùng làm gì?','整理厨房|准备考试|看电视','Phân công dựa vào điều gì?','一周时间安排|邻居的意见|食物的颜色');
u('Kể lại một trải nghiệm tuổi thơ','童年 回忆 成长 印象 记忆 经历 影响 变化','对我影响最大的是…','Cấu trúc đưa trải nghiệm nổi bật lên làm trọng tâm; vế sau cần là một sự vật/sự việc có ý nghĩa với người kể.',`
你小时候最难忘的一件事是什么？|Nǐ xiǎoshíhou zuì nánwàng de yí jiàn shìqing shì shénme?|Chuyện khó quên nhất lúc nhỏ của bạn là gì?
对我影响最大的是/第一次独自坐火车去看外婆。|Duì wǒ yǐngxiǎng zuì dà de shì dì yī cì dúzì zuò huǒchē qù kàn wàipó.|Điều ảnh hưởng lớn nhất với tôi là lần đầu tự đi tàu thăm bà ngoại.
我当时很紧张，外婆却在车站等了我很久。|Wǒ dāngshí hěn jǐnzhāng, wàipó què zài chēzhàn děng le wǒ hěn jiǔ.|Khi ấy tôi lo lắng, bà lại đợi tôi lâu ở ga.
那次以后，我开始学着照顾自己。|Nà cì yǐhòu, wǒ kāishǐ xué zhe zhàogù zìjǐ.|Sau lần đó tôi bắt đầu học cách tự chăm sóc mình.`, 'Người kể đi đâu lần đầu một mình?','坐火车看外婆|去学校考试|到海边旅行','那次经历以后他学会什么？','照顾自己|开火车|做饭给全家');
u('Nói lời cảm ơn và xin lỗi','感谢 道歉 诚意 弥补 关系 原谅 体会 责任','为了…','为了 giới thiệu mục đích; cần phân biệt mục đích được nêu với kết quả đã thực sự đạt được.',`
我昨天忘了参加朋友的生日聚会。|Wǒ zuótiān wàng le cānjiā péngyou de shēngrì jùhuì.|Hôm qua tôi quên dự tiệc sinh nhật bạn.
为了/弥补这次失约，/我想/当面向他道歉。|Wèile míbǔ zhè cì shīyuē, wǒ xiǎng dāngmiàn xiàng tā dàoqiàn.|Để bù cho lần lỡ hẹn này, tôi muốn xin lỗi trực tiếp.
你也可以问问他什么时候方便见面。|Nǐ yě kěyǐ wènwen tā shénme shíhou fāngbiàn jiànmiàn.|Bạn cũng có thể hỏi khi nào bạn ấy tiện gặp.
我会认真听他的感受，不急着解释自己。|Wǒ huì rènzhēn tīng tā de gǎnshòu, bù jí zhe jiěshì zìjǐ.|Tôi sẽ nghiêm túc nghe cảm xúc của bạn, không vội giải thích mình.`, 'Người nói muốn làm gì để bù lỗi?','当面道歉|买一张车票|取消生日','Xin lỗi xong nên làm gì?','听对方的感受|立即争论|替对方决定');
u('Hỗ trợ người thân lớn tuổi','陪伴 老人 记忆 安全 帮助 看护 耐心 需要','不但…还…','不但…还… nêu hai đặc điểm hoặc kết quả cùng chiều. Hai vế nên song song, không lẫn với cấu trúc nhượng bộ.',`
奶奶学会视频通话以后，家里有什么变化？|Nǎinai xuéhuì shìpín tōnghuà yǐhòu, jiālǐ yǒu shénme biànhuà?|Bà học gọi video rồi nhà có gì thay đổi?
这种联系/不但/方便了沟通，/还/让她更愿意和亲友分享生活。|Zhè zhǒng liánxì búdàn fāngbiàn le gōutōng, hái ràng tā gèng yuànyì hé qīnyǒu fēnxiǎng shēnghuó.|Cách liên lạc này không chỉ tiện trao đổi mà còn khiến bà muốn chia sẻ đời sống với họ hàng bạn bè.
我们每周约好固定时间，遇到问题也能及时发现。|Wǒmen měi zhōu yuē hǎo gùdìng shíjiān, yù dào wèntí yě néng jíshí fāxiàn.|Mỗi tuần hẹn giờ cố định, gặp vấn đề cũng kịp phát hiện.
重要决定仍然要先听她自己的想法。|Zhòngyào juédìng réngrán yào xiān tīng tā zìjǐ de xiǎngfǎ.|Quyết định quan trọng vẫn phải nghe ý bà trước.`, 'Gọi video còn giúp điều gì?','分享生活|减少亲友联系|替她作决定','Quyết định quan trọng cần làm gì?','听她的想法|由晚辈决定|让邻居代替');

// Tuần 15: nghệ thuật và sáng tạo.
u('Mô tả tác phẩm nghệ thuật','作品 创作 主题 风格 色彩 形象 细节 观众','给人留下…印象','Cấu trúc mô tả tác phẩm tạo cảm giác/ấn tượng cho người xem; phần bổ nghĩa cần nói rõ ấn tượng nào.',`
这幅画为什么让人觉得很安静？|Zhè fú huà wèishénme ràng rén juéde hěn ānjìng?|Vì sao bức tranh khiến người ta thấy yên tĩnh?
柔和的颜色/给人留下/平静的印象。|Róuhé de yánsè gěi rén liú xià píngjìng de yìnxiàng.|Màu dịu để lại ấn tượng bình yên.
画面里只有一扇窗和一张桌子。|Huàmiàn lǐ zhǐyǒu yí shàn chuāng hé yì zhāng zhuōzi.|Trong tranh chỉ có cửa sổ và một chiếc bàn.
细节不多，却让观众想到自己的生活。|Xìjié bù duō, què ràng guānzhòng xiǎngdào zìjǐ de shēnghuó.|Chi tiết không nhiều, nhưng khiến khán giả nghĩ đến đời mình.`, 'Ấn tượng của màu sắc là gì?','平静|热闹|紧张','画面里有哪些东西？','一扇窗和一张桌子|两座山和一条河|一群人在跳舞');
u('Âm nhạc và cảm nhận','音乐 节奏 旋律 乐器 演奏 演出 现场 表演','听起来','听起来 nêu đánh giá dựa trên âm thanh; cũng có thể nêu cảm nhận ban đầu, không thay cho phán đoán đã kiểm chứng.',`
你觉得这段音乐听起来怎么样？|Nǐ juéde zhè duàn yīnyuè tīng qǐlai zěnmeyàng?|Bạn thấy đoạn nhạc nghe thế nào?
前半段/听起来/很轻松，/后来/节奏变快了。|Qián bàn duàn tīng qǐlai hěn qīngsōng, hòulái jiézòu biàn kuài le.|Nửa đầu nghe thư thái, sau đó nhịp nhanh lên.
我听见了鼓，也有一种弦乐器。|Wǒ tīngjiàn le gǔ, yě yǒu yì zhǒng xiányuèqì.|Tôi nghe thấy trống, cũng có một loại đàn dây.
现场演奏可能和录音有不同的感觉。|Xiànchǎng yǎnzòu kěnéng hé lùyīn yǒu bùtóng de gǎnjué.|Biểu diễn trực tiếp có thể mang cảm giác khác bản ghi.`, 'Nhịp đoạn nhạc thay đổi thế nào?','后来变快|后来停止|从头到尾一样','现场演奏可能有什么不同？','感觉|曲名|观众年龄');
u('Lựa chọn cách thể hiện','创意 灵感 形式 内容 观赏 体验 设计 选择','采用','采用 dùng để nói chọn và sử dụng một phương pháp/ý tưởng có chủ đích. Sau nó thường là danh từ chỉ phương pháp, không phải người.',`
我们用什么方式介绍这段历史比较清楚？|Wǒmen yòng shénme fāngshì jièshào zhè duàn lìshǐ bǐjiào qīngchu?|Dùng cách nào giới thiệu giai đoạn lịch sử này rõ hơn?
展览/采用/时间线和老照片，/让观众/按顺序了解变化。|Zhǎnlǎn cǎiyòng shíjiānxiàn hé lǎo zhàopiàn, ràng guānzhòng àn shùnxù liǎojiě biànhuà.|Triển lãm dùng dòng thời gian và ảnh cũ để khán giả hiểu thay đổi theo thứ tự.
每张照片旁边都标出日期和来源。|Měi zhāng zhàopiàn pángbiān dōu biāo chū rìqī hé láiyuán.|Mỗi ảnh đều ghi ngày và nguồn bên cạnh.
这样既有视觉材料，也保留了可核对的信息。|Zhèyàng jì yǒu shìjué cáiliào, yě bǎoliú le kě héduì de xìnxī.|Như vậy vừa có tư liệu hình ảnh vừa giữ thông tin kiểm chứng được.`, 'Triển lãm dùng những gì?','时间线和老照片|只有音乐|现代广告','照片旁边标注什么？','日期和来源|拍摄者收入|游客姓名');
u('Phản hồi sáng tạo','评价 赞赏 批评 建议 修改 进步 尝试 完善','值得','值得 đứng trước động từ, nói hành động có giá trị/công sức để thực hiện. Cần nói rõ điều đáng làm và vì sao.',`
这部短片还不完美，现在就给别人看，会不会太早？|Zhè bù duǎnpiàn hái bù wánměi, xiànzài jiù gěi biérén kàn, huì bu huì tài zǎo?|Phim ngắn chưa hoàn hảo, cho người khác xem ngay liệu có quá sớm không?
先请两位观众看一遍，这个做法/值得/尝试；他们可能发现我们没注意的地方。|Xiān qǐng liǎng wèi guānzhòng kàn yí biàn, zhège zuòfǎ zhíde chángshì; tāmen kěnéng fāxiàn wǒmen méi zhùyì de dìfang.|Mời hai khán giả xem trước là cách đáng thử; họ có thể phát hiện chỗ ta chưa chú ý.
我会记录他们的具体意见，不一定全部照改。|Wǒ huì jìlù tāmen de jùtǐ yìjiàn, bù yídìng quánbù zhào gǎi.|Tôi ghi nhận ý kiến cụ thể, không nhất thiết sửa hết theo họ.
最后还要由创作者判断哪些修改适合主题。|Zuìhòu hái yào yóu chuàngzuòzhě pànduàn nǎxiē xiūgǎi shìhé zhǔtí.|Cuối cùng người sáng tạo đánh giá chỉnh sửa nào hợp chủ đề.`, 'Vì sao nên mời khán giả xem?','发现创作者忽略之处|保证人人满意|替创作者决定主题','Có cần sửa hết theo ý kiến không?','不一定|一定全部修改|不记录任何意见');
u('Nói về vai trò nghệ thuật','价值 审美 社会 反映 时代 影响 表达 观点','不只是…更是…','不只是…更是… mở rộng vai trò từ tầng cơ bản sang ý nghĩa sâu hơn; hai vế cần cùng nói về đối tượng.',`
一张老照片除了记录外，还能做什么？|Yì zhāng lǎo zhàopiàn chúle jìlù wài, hái néng zuò shénme?|Một bức ảnh cũ ngoài ghi chép còn làm được gì?
它/不只是/留下一个瞬间，/更是/帮助我们理解当时的生活。|Tā bù zhǐ shì liú xià yí ge shùnjiān, gèng shì bāngzhù wǒmen lǐjiě dāngshí de shēnghuó.|Nó không chỉ lưu lại một khoảnh khắc mà còn giúp hiểu cuộc sống lúc đó.
不过我们还需要知道照片的时间和背景。|Búguò wǒmen hái xūyào zhīdào zhàopiàn de shíjiān hé bèijǐng.|Tuy nhiên ta còn cần biết thời gian và bối cảnh bức ảnh.
没有说明时，不能只凭画面猜出全部故事。|Méiyǒu shuōmíng shí, bù néng zhǐ píng huàmiàn cāi chū quánbù gùshi.|Không có thuyết minh thì không thể chỉ nhìn hình mà đoán toàn bộ câu chuyện.`, 'Ảnh cũ giúp người xem hiểu gì?','当时的生活|所有人的想法|照片以后的故事','Xem ảnh còn cần biết gì?','时间和背景|相机价格|作者身高');

// Tuần 16: xã hội và cộng đồng.
u('Tìm hiểu nhu cầu cư dân','社区 居民 需求 服务 志愿者 参与 资源 改善','面向','面向 nêu đối tượng mà dịch vụ, thông tin hay hoạt động hướng tới. Sau nó thường là nhóm người/đối tượng cụ thể.',`
这次免费课程主要为谁开设？|Zhè cì miǎnfèi kèchéng zhǔyào wèi shéi kāishè?|Lớp miễn phí lần này mở chủ yếu cho ai?
这项服务/面向/新搬来的居民，帮助他们了解附近的资源。|Zhè xiàng fúwù miànxiàng xīn bān lái de jūmín, bāngzhù tāmen liǎojiě fùjìn de zīyuán.|Dịch vụ này hướng tới cư dân mới chuyển đến, giúp họ biết nguồn lực gần đây.
报名时可以告诉组织者自己最需要什么信息。|Bàomíng shí kěyǐ gàosu zǔzhīzhě zìjǐ zuì xūyào shénme xìnxī.|Khi đăng ký có thể nói người tổ chức biết mình cần thông tin gì nhất.
这样下一次活动能根据实际需要调整。|Zhèyàng xià yí cì huódòng néng gēnjù shíjì xūyào tiáozhěng.|Như vậy hoạt động lần sau có thể điều chỉnh theo nhu cầu thực.`, '课程面向谁？','新搬来的居民|旅游团|商店工作人员','报名时可以提供什么？','最需要的信息|银行卡密码|邻居的收入');
u('Tổ chức hoạt động tự nguyện','捐助 公益 义务 组织 物资 申请 受益 分配','由…组成','由…组成 nêu các thành phần tạo nên tập thể/đối tượng; phân biệt với 由…负责, vốn nói về trách nhiệm thực hiện.',`
谁参加了这次物资整理？|Shéi cānjiā le zhè cì wùzī zhěnglǐ?|Ai tham gia đợt sắp xếp vật phẩm này?
志愿小组/由/附近居民、学生和社区工作人员/组成。|Zhìyuàn xiǎozǔ yóu fùjìn jūmín, xuésheng hé shèqū gōngzuò rényuán zǔchéng.|Nhóm tình nguyện gồm cư dân gần đó, học sinh và nhân viên cộng đồng.
每个人先登记物品数量，再按类别放好。|Měi ge rén xiān dēngjì wùpǐn shùliàng, zài àn lèibié fàng hǎo.|Mỗi người ghi số lượng đồ trước rồi xếp theo loại.
最后再核对清单，避免遗漏。|Zuìhòu zài héduì qīngdān, bìmiǎn yílòu.|Cuối cùng đối chiếu danh sách để tránh thiếu sót.`, 'Nhóm tình nguyện gồm những ai?','居民、学生和工作人员|只有商店老板|游客和演员','整理物资先做什么？','登记数量|立刻分发|把清单丢掉');
u('Giải quyết bất đồng tập thể','成员 协商 冲突 讨论 规则 代表 共识 争取','经过协商','经过协商 nêu kết quả hoặc quyết định hình thành sau khi các bên trao đổi; không hàm ý mọi người đều hoàn toàn đồng ý.',`
两组对活动时间有不同意见，最后怎么决定？|Liǎng zǔ duì huódòng shíjiān yǒu bùtóng yìjiàn, zuìhòu zěnme juédìng?|Hai nhóm có ý kiến khác về thời gian hoạt động, cuối cùng quyết định thế nào?
经过/协商，/大家把开始时间推迟了半小时。|Jīngguò xiéshāng, dàjiā bǎ kāishǐ shíjiān tuīchí le bàn ge xiǎoshí.|Sau khi trao đổi, mọi người lùi giờ bắt đầu nửa tiếng.
有些人仍然不方便，所以组织者也提供了线上材料。|Yǒuxiē rén réngrán bù fāngbiàn, suǒyǐ zǔzhīzhě yě tígōng le xiànshàng cáiliào.|Một số người vẫn bất tiện nên người tổ chức cũng cung cấp tài liệu trực tuyến.
下次还要提前收集大家的时间。|Xià cì hái yào tíqián shōují dàjiā de shíjiān.|Lần sau còn cần thu xếp thời gian của mọi người trước.`, '活动开始时间怎样变化？','推迟半小时|提前半小时|取消活动','组织者还提供什么？','线上材料|免费的住宿|新的工作');
u('Đánh giá hiệu quả chương trình','目标 成效 反馈 评估 参加率 结果 改善 持续','从…角度来看','从…角度来看 nêu khía cạnh dùng để đánh giá. Kết luận có giới hạn theo góc nhìn đó, không bao quát mọi tiêu chí.',`
这个社区项目算不算成功？|Zhège shèqū xiàngmù suàn bu suàn chénggōng?|Dự án cộng đồng này có được xem là thành công không?
从/参与人数的角度来看，/这次活动超过了原来的目标。|Cóng cānyù rénshù de jiǎodù lái kàn, zhè cì huódòng chāoguò le yuánlái de mùbiāo.|Xét số người tham gia, hoạt động lần này vượt mục tiêu ban đầu.
但我们还不知道参加者是否觉得内容有帮助。|Dàn wǒmen hái bù zhīdào cānjiāzhě shìfǒu juéde nèiróng yǒu bāngzhù.|Nhưng ta chưa biết người tham gia có thấy nội dung hữu ích không.
下次应该同时收集人数和具体反馈。|Xià cì yīnggāi tóngshí shōují rénshù hé jùtǐ fǎnkuì.|Lần sau nên thu cả số người và phản hồi cụ thể.`, 'Hoạt động vượt mục tiêu ở mặt nào?','参与人数|参与者满意度|长期效果','下一次还需收集什么？','具体反馈|只看宣传照片|每个人的家庭收入');
u('Duy trì kết nối cộng đồng lâu dài','联系 网络 互助 邻里 信任 合作 交流 资源','不论…都…','不论 giới thiệu nhiều khả năng/hoàn cảnh; 都 cho biết kết quả chung áp dụng cho các khả năng đó. Không dùng khi chỉ适用于其中一种.',`
社区互助小组只帮助住了很多年的居民吗？|Shèqū hùzhù xiǎozǔ zhǐ bāngzhù zhù le hěn duō nián de jūmín ma?|Nhóm tương trợ chỉ giúp cư dân sống lâu năm thôi à?
不论/是新居民/还是老居民，/都/可以参加互助活动。|Bùlùn shì xīn jūmín háishi lǎo jūmín, dōu kěyǐ cānjiā hùzhù huódòng.|Dù cư dân mới hay cũ đều có thể tham gia hoạt động tương trợ.
有人会修理电器，有人愿意陪老人去办事。|Yǒurén huì xiūlǐ diànqì, yǒurén yuànyì péi lǎorén qù bàn shì.|Có người sửa được đồ điện, có người sẵn lòng đưa người già đi làm việc.
大家按自己的能力报名，不必承担超出范围的任务。|Dàjiā àn zìjǐ de nénglì bàomíng, bú bì chéngdān chāochū fànwéi de rènwu.|Mọi người đăng ký theo khả năng, không phải nhận nhiệm vụ quá sức.`, 'Nhóm chào đón ai?','新居民和老居民|只有志愿者|只有老人','参加者应怎样选择任务？','按自己的能力|承担所有任务|不看任务范围');

// Tuần 17: lập luận, cân nhắc và ra quyết định.
u('Xác định tiêu chí lựa chọn','标准 条件 目标 比较 依据 方案 取舍 判断','关键在于','关键在于 chỉ ra yếu tố cốt lõi để hiểu hoặc giải quyết vấn đề. Sau đó cần nêu rõ yếu tố, không dừng ở lời nhấn mạnh chung.',`
三种方案各有优点，我们怎么选？|Sān zhǒng fāng'àn gè yǒu yōudiǎn, wǒmen zěnme xuǎn?|Ba phương án đều có ưu điểm, chúng ta chọn thế nào?
关键/在于/先确定哪些条件不能改变。|Guānjiàn zàiyú xiān quèdìng nǎxiē tiáojiàn bù néng gǎibiàn.|Điểm then chốt là xác định điều kiện nào không thể thay đổi trước.
然后比较成本、时间和对使用者的影响。|Ránhòu bǐjiào chéngběn, shíjiān hé duì shǐyòngzhě de yǐngxiǎng.|Sau đó so sánh chi phí, thời gian và tác động tới người dùng.
如果证据不够，就先小范围试行。|Rúguǒ zhèngjù bú gòu, jiù xiān xiǎo fànwéi shìxíng.|Nếu bằng chứng chưa đủ thì thử trong phạm vi nhỏ trước.`, 'Bước đầu tiên khi chọn phương án là gì?','确定不能改变的条件|只看宣传效果|先投票不讨论','证据不足时怎么办？','先小范围试行|马上全面推广|假装已经验证');
u('Dự đoán hệ quả','后果 可能 估计 影响 长期 短期 不确定 情况','如果…那么…','如果…那么… trình bày điều kiện và hệ quả dự kiến. Cần phân biệt giả định với kết quả đã quan sát.',`
如果把咨询时间缩短，会有什么影响？|Rúguǒ bǎ zīxún shíjiān suōduǎn, huì yǒu shénme yǐngxiǎng?|Nếu rút ngắn thời gian tư vấn thì ảnh hưởng gì?
如果/每位居民只能问一个问题，/那么/复杂情况可能得不到说明。|Rúguǒ měi wèi jūmín zhǐ néng wèn yí ge wèntí, nàme fùzá qíngkuàng kěnéng dé bú dào shuōmíng.|Nếu mỗi cư dân chỉ hỏi được một câu, trường hợp phức tạp có thể không được giải thích.
这只是预测，我们可以记录试行结果再判断。|Zhè zhǐ shì yùcè, wǒmen kěyǐ jìlù shìxíng jiéguǒ zài pànduàn.|Đây chỉ là dự đoán, ta có thể ghi kết quả thử rồi đánh giá.
还要听听实际来访者的意见。|Hái yào tīngting shíjì láifǎng zhě de yìjiàn.|Cũng cần nghe ý kiến người thật sự tới hỏi.`, 'Hệ quả nào được dự đoán?','复杂情况可能无法说明|所有问题会消失|居民一定不再来','怎样检验预测？','记录试行结果|只凭个人感觉|不收集任何意见');
u('Đánh đổi và phương án dự phòng','代价 损失 好处 选择 替代 风险 平衡 放弃','既然…何必…','既然…何必… nêu sự thật rồi đặt câu hỏi tu từ về việc làm thừa/không cần thiết. Cần phù hợp sắc thái, có thể hơi trách móc.',`
既然已经有可靠记录，为什么还要重新填写？|Jìrán yǐjīng yǒu kěkào jìlù, wèishénme hái yào chóngxīn tiánxiě?|Đã có ghi chép tin cậy rồi sao còn cần điền lại?
既然/信息已经核对过，/何必/重复做同一项工作？|Jìrán xìnxī yǐjīng héduì guo, hébì chóngfù zuò tóng yí xiàng gōngzuò?|Đã đối chiếu thông tin rồi, cần gì lặp lại cùng việc?
也许新表格增加了一个条件，我们先比较字段。|Yěxǔ xīn biǎogé zēngjiā le yí ge tiáojiàn, wǒmen xiān bǐjiào zìduàn.|Có thể biểu mẫu mới thêm điều kiện, ta so các trường trước.
如果用途不同，保留两份记录也有理由。|Rúguǒ yòngtú bùtóng, bǎoliú liǎng fèn jìlù yě yǒu lǐyóu.|Nếu mục đích khác nhau, giữ hai bản ghi cũng có lý do.`, 'Người nói chất vấn việc gì?','重复同一项工作|比较字段|保留记录','什么时候保留两份也有理由？','用途不同|信息已经过期|没有任何差别');
u('Phân biệt nguyên nhân và liên hệ','相关 因果 条件 变量 结果 观察 推断 证实','这说明…','这说明 đưa diễn giải từ bằng chứng trước đó. Diễn giải cần nằm trong phạm vi bằng chứng và phân biệt với điều chưa được chứng minh.',`
使用提醒以后，迟到人数从十人降到六人。|Shǐyòng tíxǐng yǐhòu, chídào rénshù cóng shí rén jiàng dào liù rén.|Sau khi dùng nhắc nhở, số người trễ giảm từ mười xuống sáu.
这/说明/人数在这段时间减少了，/但/还不能确认提醒是唯一原因。|Zhè shuōmíng rénshù zài zhè duàn shíjiān jiǎnshǎo le, dàn hái bù néng quèrèn tíxǐng shì wéiyī yuányīn.|Điều đó cho thấy số người giảm trong thời gian này, nhưng chưa thể xác nhận nhắc nhở là nguyên nhân duy nhất.
我们还要查看当天的天气和交通情况。|Wǒmen hái yào chákàn dàngtiān de tiānqì hé jiāotōng qíngkuàng.|Còn cần xem thời tiết và giao thông hôm đó.
继续观察几周，结论会更有根据。|Jìxù guānchá jǐ zhōu, jiélùn huì gèng yǒu gēnjù.|Tiếp tục quan sát vài tuần thì kết luận có căn cứ hơn.`, 'Dữ liệu cho thấy điều gì?','人数减少了|提醒是唯一原因|天气完全没影响','Cần xem thêm gì?','天气和交通|宣传颜色|员工年龄之外的所有信息');
u('Đưa ra quyết định tạm thời','暂时 决定 试行 修正 依据 期限 复查 透明','现阶段','现阶段 giới hạn nhận định trong giai đoạn hiện tại; để ngỏ khả năng thay đổi khi có dữ liệu mới.',`
我们今天就要确定最终方案吗？|Wǒmen jīntiān jiù yào quèdìng zuìzhōng fāng'àn ma?|Hôm nay ta cần quyết định phương án cuối chưa?
现阶段/先试行一周，/再根据反馈决定是否扩大。|Xiàn jiēduàn xiān shìxíng yì zhōu, zài gēnjù fǎnkuì juédìng shìfǒu kuòdà.|Giai đoạn này thử một tuần trước rồi dựa phản hồi quyết định có mở rộng không.
请提前告诉参加者试行的范围和时间。|Qǐng tíqián gàosu cānjiāzhě shìxíng de fànwéi hé shíjiān.|Hãy báo người tham gia phạm vi và thời gian thử trước.
一周以后我们会公开结果和下一步安排。|Yì zhōu yǐhòu wǒmen huì gōngkāi jiéguǒ hé xià yí bù ānpái.|Một tuần sau ta công khai kết quả và sắp xếp tiếp.`, 'Giai đoạn hiện tại dự định làm gì?','试行一周|直接确定永久方案|暂停所有工作','参加者会 được biết điều gì?','范围和时间|个人收入|其他项目机密');

// Tuần 18: đọc văn bản dài, nối ý và tìm thông tin.
u('Tìm cấu trúc bài giải thích','段落 主旨 细节 结构 标题 过渡 线索 总结','首先…其次…最后…','Ba từ nối sắp xếp các luận điểm theo thứ tự. Nếu bài có nhiều hơn ba bước, có thể dùng 另外、同时等 thay vì ép mọi ý vào khung.',`
这篇文章为什么分成三个部分？|Zhè piān wénzhāng wèishénme fēn chéng sān ge bùfen?|Vì sao bài viết chia thành ba phần?
作者/首先/介绍背景，/其次/比较两种办法，/最后/提出建议。|Zuòzhě shǒuxiān jièshào bèijǐng, qícì bǐjiào liǎng zhǒng bànfǎ, zuìhòu tíchū jiànyì.|Tác giả trước giới thiệu bối cảnh, tiếp so hai cách, cuối đưa đề xuất.
我先给每段写一个简短标题。|Wǒ xiān gěi měi duàn xiě yí ge jiǎnduǎn biāotí.|Tôi viết tiêu đề ngắn cho mỗi đoạn trước.
这样更容易看出论证有没有跳步。|Zhèyàng gèng róngyì kàn chū lùnzhèng yǒu méiyǒu tiào bù.|Như vậy dễ thấy lập luận có nhảy bước không.`, 'Tác giả đưa kiến nghị ở phần nào?','最后|首先|其次','Viết tiêu đề mỗi đoạn giúp gì?','看出论证结构|增加文章长度|省略结论');
u('Theo dõi đại từ và từ nối','指代 代词 关联 承接 转折 递进 因此 然而','其中','其中 trỏ một thành phần nằm trong nhóm đã nêu trước đó. Cần kiểm tra danh từ nhóm đứng gần trước, tránh để người đọc không rõ đang chỉ cái gì.',`
申请资料需要身份证、申请表和证明文件，其中哪一项缺了？|Shēnqǐng zīliào xūyào shēnfènzhèng, shēnqǐngbiǎo hé zhèngmíng wénjiàn, qízhōng nǎ yí xiàng quē le?|Hồ sơ cần căn cước, đơn và giấy chứng minh; trong đó thiếu mục nào?
需要三份材料，/其中/证明文件还没有提交。|Xūyào sān fèn cáiliào, qízhōng zhèngmíng wénjiàn hái méiyǒu tíjiāo.|Cần ba tài liệu; trong đó giấy chứng minh vẫn chưa nộp.
那我先确认能用哪种文件作为证明。|Nà wǒ xiān quèrèn néng yòng nǎ zhǒng wénjiàn zuòwéi zhèngmíng.|Vậy tôi xác nhận trước loại giấy nào dùng làm chứng minh.
表格也要检查签名，避免再次退回。|Biǎogé yě yào jiǎnchá qiānmíng, bìmiǎn zàicì tuì huí.|Biểu mẫu cũng phải kiểm tra chữ ký để tránh bị trả lại.`, 'Mục nào chưa nộp?','证明文件|身份证|申请表','Để tránh bị trả lại còn kiểm tra gì?','签名|纸张颜色|文件夹大小');
u('Suy luận có giới hạn','暗示 推测 结论 线索 可能性 排除 证据 语气','可见','可见 giới thiệu kết luận có thể rút ra từ các dữ kiện trước. Kết luận cần tương xứng bằng chứng, không thêm điều văn bản không nói.',`
文章写道，预约人数增加了，但服务时间没有延长。|Wénzhāng xiězhe, yùyuē rénshù zēngjiā le, dàn fúwù shíjiān méiyǒu yáncháng.|Bài viết ghi số người đặt hẹn tăng nhưng giờ phục vụ không kéo dài.
可见/每位工作人员需要处理的预约可能变多。|Kějiàn měi wèi gōngzuò rényuán xūyào chǔlǐ de yùyuē kěnéng biàn duō.|Có thể thấy mỗi nhân viên có thể phải xử lý nhiều hẹn hơn.
不过文章没有说明实际到场的人数。|Búguò wénzhāng méiyǒu shuōmíng shíjì dàochǎng de rénshù.|Nhưng bài không nói số người thực sự tới.
所以还不能判断工作量一定增加了多少。|Suǒyǐ hái bù néng pànduàn gōngzuòliàng yídìng zēngjiā le duōshao.|Vì vậy chưa thể đánh giá chắc khối lượng tăng bao nhiêu.`, 'Có thể rút ra điều gì?','每位工作人员的预约可能变多|实际到场人数增加一倍|服务时间延长','文章没说清楚什么？','实际到场人数|预约人数变化|服务时间');
u('Tóm tắt mà không làm sai ý','概括 压缩 摘要 原意 关键 主次 忠实 遗漏','简而言之','简而言之 báo hiệu bản tóm tắt ngắn, nhưng nội dung vẫn phải bảo toàn điều kiện/giới hạn quan trọng.',`
这段说明太长了，怎么缩短才不丢重点？|Zhè duàn shuōmíng tài cháng le, zěnme suōduǎn cái bù diū zhòngdiǎn?|Đoạn giải thích dài quá, rút ngắn sao để không mất ý chính?
简而言之，/只有完成身份核验的人/才能/领取材料。|Jiǎn ér yán zhī, zhǐyǒu wánchéng shēnfèn héyàn de rén cái néng lǐngqǔ cáiliào.|Nói gọn lại, chỉ người xác minh danh tính xong mới nhận tài liệu.
不要删掉“只有”这个条件。|Bú yào shān diào “zhǐyǒu” zhège tiáojiàn.|Đừng xóa điều kiện “chỉ”.
否则读者可能误以为任何人都可以领取。|Fǒuzé dúzhě kěnéng wùyǐwéi rènhé rén dōu kěyǐ lǐngqǔ.|Nếu không người đọc có thể hiểu nhầm ai cũng nhận được.`, 'Điều kiện nhận tài liệu là gì?','完成身份核验|填写任意表格|先交费用','Từ nào không nên xóa?','只有|材料|读者');
u('Đọc hướng dẫn nhiều bước','说明 步骤 顺序 检查 完成 操作 保存 提交','在此基础上','在此基础上 nói hành động sau tiếp tục dựa trên kết quả/nền tảng trước; cần chỉ rõ nền tảng nào.',`
第一步填写信息后，下一步做什么？|Dì yī bù tiánxiě xìnxī hòu, xià yí bù zuò shénme?|Sau khi điền thông tin bước một thì bước tiếp theo làm gì?
在此基础上，/请上传文件/并核对文件是否清楚。|Zài cǐ jīchǔ shàng, qǐng shàngchuán wénjiàn bìng héduì wénjiàn shìfǒu qīngchu.|Trên cơ sở đó, hãy tải tệp lên và kiểm tra tệp có rõ không.
最后点击提交，看到确认页面再离开。|Zuìhòu diǎnjī tíjiāo, kàn dào quèrèn yèmiàn zài líkāi.|Cuối bấm gửi, thấy trang xác nhận rồi hãy rời.
如果没有确认页面，就回到记录里查看状态。|Rúguǒ méiyǒu quèrèn yèmiàn, jiù huí dào jìlù lǐ chákàn zhuàngtài.|Nếu không có trang xác nhận thì quay lại bản ghi xem trạng thái.`, 'Sau khi tải tệp cần làm gì?','核对文件是否清楚|关闭页面|重新填写所有信息','Khi không có trang xác nhận làm sao?','查看记录状态|重复付费|删除上传文件');

// Tuần 19: viết và trình bày.
u('Lập dàn ý đoạn nghị luận','论点 论据 论证 开头 主体 结尾 衔接 条理','首先需要指出的是','Cụm trang trọng dùng để nêu điểm đầu tiên trong bài trình bày. Sau đó cần đưa ra một luận điểm cụ thể.',`
写文章时怎么避免开头太空？|Xiě wénzhāng shí zěnme bìmiǎn kāitóu tài kōng?|Khi viết làm sao tránh mở đầu quá chung chung?
首先需要指出的是，/我们要讨论的具体问题是什么。|Shǒuxiān xūyào zhǐchū de shì, wǒmen yào tǎolùn de jùtǐ wèntí shì shénme.|Trước hết cần nêu vấn đề cụ thể chúng ta muốn bàn là gì.
接下来介绍一个事实，再说明你的观点。|Jiēxiàlai jièshào yí ge shìshí, zài shuōmíng nǐ de guāndiǎn.|Sau đó giới thiệu một sự thật rồi nêu quan điểm.
结尾可以回到问题，给出下一步建议。|Jiéwěi kěyǐ huí dào wèntí, gěi chū xià yí bù jiànyì.|Kết bài có thể quay lại vấn đề và đưa kiến nghị tiếp theo.`, 'Mở đầu cần nêu điều gì?','具体问题|作者的姓名|所有背景细节','Sau khi nêu vấn đề nên làm gì?','介绍事实并说明观点|立即写结论|重复标题');
u('Dẫn chứng và trích dẫn','论证 例子 引用 来源 证明 解释 可信 细节','例如','例如 giới thiệu ví dụ cụ thể để minh họa nhận định trước; ví dụ phải liên quan và không thay thế số liệu tổng quát.',`
你说提前计划能减少遗漏，有具体例子吗？|Nǐ shuō tíqián jìhuà néng jiǎnshǎo yílòu, yǒu jùtǐ lìzi ma?|Bạn nói lập kế hoạch trước giảm thiếu sót, có ví dụ cụ thể không?
例如，/上次我们先列出交付清单，/所以/没有漏掉附件。|Lìrú, shàng cì wǒmen xiān liè chū jiāofù qīngdān, suǒyǐ méiyǒu lòu diào fùjiàn.|Ví dụ lần trước chúng tôi lập danh sách giao trước nên không quên tệp đính kèm.
这是一个项目的经历，不一定适用于所有情况。|Zhè shì yí ge xiàngmù de jīnglì, bù yídìng shìyòng yú suǒyǒu qíngkuàng.|Đây là trải nghiệm một dự án, chưa chắc áp dụng mọi trường hợp.
如果要推广这个做法，还应比较更多记录。|Rúguǒ yào tuīguǎng zhège zuòfǎ, hái yīnggāi bǐjiào gèng duō jìlù.|Nếu muốn nhân rộng cần so sánh thêm ghi nhận.`, 'Ví dụ lần trước kết quả là gì?','没有漏掉附件|交错了文件|取消了项目','一个例子是否代表所有情况？','不一定|一定代表|不需要核实');
u('Thuyết trình theo thời gian','演讲 发言 开场 重点 过渡 结束 观众 提问','接下来','接下来 chuyển sang bước/ý tiếp theo trong trình bày; cần giữ trình tự logic với phần trước.',`
你的发言有三部分，怎么让听众知道顺序？|Nǐ de fāyán yǒu sān bùfen, zěnme ràng tīngzhòng zhīdào shùnxù?|Bài nói có ba phần, làm sao để khán giả biết thứ tự?
接下来，/我先说明背景，/然后/分享调查结果。|Jiē xiàlai, wǒ xiān shuōmíng bèijǐng, ránhòu fēnxiǎng diàochá jiéguǒ.|Tiếp theo, tôi nói bối cảnh trước rồi chia sẻ kết quả khảo sát.
最后我会提出一个可以试行的建议。|Zuìhòu wǒ huì tíchū yí ge kěyǐ shìxíng de jiànyì.|Cuối cùng tôi đưa một kiến nghị có thể thử.
每一部分都控制时间，并留出提问机会。|Měi yí bùfen dōu kòngzhì shíjiān, bìng liú chū tíwèn jīhuì.|Mỗi phần đều kiểm soát thời gian và dành cơ hội hỏi.`, 'Người nói chia sẻ điều gì sau bối cảnh?','调查结果|观众名单|自己的家庭收入','Bài nói để thời gian cho việc gì?','提问|播放广告|重复开场');
u('Sửa bản thảo có trọng tâm','草稿 修订 润色 语法 删除 改写 统一 错误','与其…不如…','与其…不如… khuyên chọn phương án hữu ích hơn, thường chỉ ra điều cần ưu tiên thay vì sửa tràn lan.',`
我想把整篇稿子全部重写，可以吗？|Wǒ xiǎng bǎ zhěng piān gǎozi quánbù chóngxiě, kěyǐ ma?|Tôi muốn viết lại toàn bộ bản thảo, được không?
与其/一次改动全部句子，/不如/先修正影响理解的地方。|Yǔqí yí cì gǎidòng quánbù jùzi, bùrú xiān xiūzhèng yǐngxiǎng lǐjiě de dìfang.|Thay vì sửa hết câu một lượt, chi bằng sửa chỗ ảnh hưởng việc hiểu trước.
例如先检查论点和段落顺序，再统一标点。|Lìrú xiān jiǎnchá lùndiǎn hé duànluò shùnxù, zài tǒngyī biāodiǎn.|Ví dụ kiểm tra luận điểm và thứ tự đoạn trước, rồi thống nhất dấu câu.
这样修改后容易看出每一步带来的变化。|Zhèyàng xiūgǎi hòu róngyì kàn chū měi yí bù dàilái de biànhuà.|Sửa như vậy dễ thấy thay đổi do từng bước tạo ra.`, 'Nên ưu tiên sửa gì?','影响理解的地方|所有逗号同时|字体颜色','Sau luận điểm và thứ tự đoạn kiểm tra gì?','标点|读者姓名|打印纸张');
u('Trả lời câu hỏi bất ngờ','即兴 回答 澄清 补充 承认 暂停 观点 诚实','就我所知','就我所知 giới hạn câu trả lời trong hiểu biết hiện có của người nói, thể hiện sự thận trọng.',`
主持人问你这个数据代表全国吗？|Zhǔchírén wèn nǐ zhège shùjù dàibiǎo quánguó ma?|Người dẫn hỏi số liệu này có đại diện toàn quốc không?
就/我所知，/这项调查只覆盖三个城市。|Jiù wǒ suǒ zhī, zhè xiàng diàochá zhǐ fùgài sān ge chéngshì.|Theo hiểu biết của tôi, khảo sát này chỉ bao phủ ba thành phố.
我可以会后补充完整的样本说明。|Wǒ kěyǐ huìhòu bǔchōng wánzhěng de yàngběn shuōmíng.|Sau buổi nói tôi có thể bổ sung mô tả mẫu đầy đủ.
现在不能把结果说成全国情况。|Xiànzài bù néng bǎ jiéguǒ shuō chéng quánguó qíngkuàng.|Bây giờ không thể nói kết quả này là tình hình cả nước.`, 'Khảo sát bao phủ mấy thành phố?','三个|十个|全国所有城市','Người nói có thể làm gì sau buổi?','补充样本说明|删除所有问题|宣布全国结论');

// Tuần 20: tích hợp và tự chủ.
u('Tự theo dõi tiến độ cuối khóa','自评 进度 能力 目标 记录 弱项 复习 调整','回顾…','回顾 dùng làm động từ chỉ nhìn lại quá trình đã trải qua, thường nêu rõ giai đoạn hoặc nội dung cần đánh giá.',`
课程最后一周，你准备怎样检查自己的变化？|Kèchéng zuìhòu yì zhōu, nǐ zhǔnbèi zěnyàng jiǎnchá zìjǐ de biànhuà?|Tuần cuối khóa, bạn định kiểm tra thay đổi thế nào?
我会/回顾/前几个月的录音和写作，/再/列出还不稳定的地方。|Wǒ huì huígù qián jǐ ge yuè de lùyīn hé xiězuò, zài liè chū hái bù wěndìng de dìfang.|Tôi xem lại ghi âm và bài viết mấy tháng trước rồi liệt kê chỗ chưa ổn định.
不要只看一次模拟成绩。|Bú yào zhǐ kàn yí cì mónǐ chéngjì.|Đừng chỉ nhìn điểm một lần làm thử.
比较不同时间的样本，才能看到长期变化。|Bǐjiào bùtóng shíjiān de yàngběn, cái néng kàndào chángqī biànhuà.|So mẫu ở những thời điểm khác nhau mới thấy thay đổi dài hạn.`, 'Người học xem lại sản phẩm nào?','录音和写作|同学的成绩单|课程广告','为什么比较不同时间的样本？','观察长期变化|只挑最高分|减少学习时间');
u('Duy trì tiếng Trung sau khóa','维持 长期 习惯 计划 输入 输出 交流 阅读','只要…就…','只要…就… biểu thị điều kiện đủ trong kế hoạch. Nên chọn hành động khả thi, không hứa chắc kết quả thi hay tiến bộ.',`
课程结束以后，怎样保持语言能力？|Kèchéng jiéshù yǐhòu, zěnyàng bǎochí yǔyán nénglì?|Hết khóa rồi làm sao duy trì năng lực ngôn ngữ?
只要/每周固定阅读、听说和写作，/就/能持续使用学过的内容。|Zhǐyào měi zhōu gùdìng yuèdú, tīngshuō hé xiězuò, jiù néng chíxù shǐyòng xué guo de nèiróng.|Chỉ cần mỗi tuần dành lịch đọc, nghe nói và viết thì có thể tiếp tục dùng nội dung đã học.
计划不用太重，重要的是能够坚持。|Jìhuà bú yòng tài zhòng, zhòngyào de shì nénggòu jiānchí.|Kế hoạch không cần quá nặng, điều quan trọng là giữ được.
每个月再检查一次目标和材料。|Měi ge yuè zài jiǎnchá yí cì mùbiāo hé cáiliào.|Mỗi tháng kiểm tra mục tiêu và tài liệu một lần nữa.`, 'Điều gì là quan trọng nhất trong kế hoạch?','能够坚持|每天学习五小时|只做模拟题','多久检查目标？','每个月|每年一次|从不检查');
u('Chuẩn bị cho kỳ thi và đời thực','考试 证书 实际 交流 评分 标准 练习 场景','考试成绩不等于…','Cấu trúc so sánh phủ định để nhắc hai khái niệm không đồng nhất; vế sau cần nêu năng lực khác.',`
做完模拟题以后，是不是就能自然交流了？|Zuò wán mónǐtí yǐhòu, shì bu shì jiù néng zìrán jiāoliú le?|Làm xong đề thử thì giao tiếp tự nhiên được luôn không?
考试成绩/不等于/在每种真实场景中都能顺利交流。|Kǎoshì chéngjì bù děngyú zài měi zhǒng zhēnshí chǎngjǐng zhōng dōu néng shùnlì jiāoliú.|Điểm thi không đồng nghĩa có thể giao tiếp trôi chảy trong mọi tình huống thực.
我还要练习解释问题、确认信息和表达不同意见。|Wǒ hái yào liànxí jiěshì wèntí, quèrèn xìnxī hé biǎodá bùtóng yìjiàn.|Tôi còn luyện giải thích vấn đề, xác nhận thông tin và nêu bất đồng.
两种能力都需要持续使用和反馈。|Liǎng zhǒng nénglì dōu xūyào chíxù shǐyòng hé fǎnkuì.|Cả hai năng lực đều cần dùng và nhận phản hồi liên tục.`, 'Ngoài đề thi người học còn luyện gì?','解释问题和确认信息|只背答案|停止表达不同意见','两种能力都需要什么？','使用和反馈|只看分数|只保存证书');
u('Xây dựng mục tiêu kế tiếp','下一步 长处 方向 机会 现实 规划 选择 动力','朝着…方向','朝着…方向 biểu thị hành động hướng tới một mục tiêu. Cần đặt mục tiêu đủ cụ thể để có thể kiểm tra tiến độ.',`
学完这门课程以后，你想继续练什么？|Xué wán zhè mén kèchéng yǐhòu, nǐ xiǎng jìxù liàn shénme?|Học xong khóa này, bạn muốn luyện gì tiếp?
我想/朝着/工作交流和阅读长文章的方向/继续练习。|Wǒ xiǎng cháozhe gōngzuò jiāoliú hé yuèdú cháng wénzhāng de fāngxiàng jìxù liànxí.|Tôi muốn tiếp tục luyện theo hướng giao tiếp công việc và đọc bài dài.
我会每月选择一个主题，做一次口头报告。|Wǒ huì měi yuè xuǎnzé yí ge zhǔtí, zuò yí cì kǒutóu bàogào.|Mỗi tháng tôi chọn một chủ đề rồi làm một bài nói.
年底再根据录音和反馈调整计划。|Niándǐ zài gēnjù lùyīn hé fǎnkuì tiáozhěng jìhuà.|Cuối năm điều chỉnh kế hoạch theo ghi âm và phản hồi.`, 'Người học muốn tập trung gì?','工作交流和长文阅读|只练购物对话|停止阅读','Mỗi tháng sẽ làm gì?','做一次口头报告|参加十次考试|写一百页词典');
u('Tổng hợp chiến lược học','综合 策略 复现 迁移 运用 巩固 自主 反思','只有…才…','只有…才… nêu điều kiện cần để đạt kết quả. Vế điều kiện không phải lúc nào cũng đủ một mình; không bỏ sót điều kiện khác.',`
怎样才能把认识的词变成会使用的词？|Zěnyàng cái néng bǎ rènshi de cí biàn chéng huì shǐyòng de cí?|Làm sao biến từ nhận ra thành từ dùng được?
只有/在新情境中反复使用，/才/能逐渐掌握这些表达。|Zhǐyǒu zài xīn qíngjìng zhōng fǎnfù shǐyòng, cái néng zhújiàn zhǎngwò zhèxiē biǎodá.|Chỉ khi dùng lặp lại trong bối cảnh mới mới dần nắm được cách diễn đạt.
还要回忆旧内容，并及时修正常见错误。|Hái yào huíyì jiù nèiróng, bìng jíshí xiūzhèng chángjiàn cuòwù.|Cũng cần nhớ lại nội dung cũ và kịp sửa lỗi thường gặp.
学习效果要看能否理解和表达，不只看背了多少。|Xuéxí xiàoguǒ yào kàn néngfǒu lǐjiě hé biǎodá, bù zhǐ kàn bèi le duōshao.|Hiệu quả học xét hiểu và diễn đạt được không, không chỉ số từ học thuộc.`, 'Điều kiện cần để dần nắm cách diễn đạt là gì?','在新情境中反复使用|只看词表|只背拼音','还要及时做什么？','修正常见错误|删除旧内容|停止回忆');

if(units.length!==100)throw Error('HSK5 cần đúng 100 đơn vị học, hiện có '+units.length);

const rotate=(a,index)=>{const n=index%a.length;return [...a.slice(n),...a.slice(0,n)];};
function mcq(kind,prompt,options,explanation,index,audio){const correct=options[0],choices=rotate(options,index);if(new Set(choices).size!==choices.length)throw Error('Lựa chọn trùng: '+prompt);return {kind,prompt,...(audio?{audio}:{}),options:choices,answer:choices.indexOf(correct),explanation};}
const cleanDialogue=s=>s.d.map(({zh,py,vi})=>({zh,py,vi}));
function contexts(s,index){const audio=s.d.map(d=>d.zh).join(' '),evidence=s.d.map(d=>d.vi).join(' ');return [mcq('listening','Nghe hội thoại rồi trả lời: '+s.lq,s.lo,'Bằng chứng: '+evidence,index,audio),mcq('reading','Đọc hội thoại: '+audio+' Câu hỏi: '+s.rq,s.ro,'Bằng chứng: '+evidence,index+1)];}
function grammar(s){const d=s.d[1];return {pattern:s.pattern,explanation:s.explanation,example:d.zh,pinyin:d.py,meaning:d.vi};}
function paragraph(s,minimum,day){return {prompt:'Tự đánh giá đoạn văn: Viết ít nhất '+minimum+' chữ Hán về '+s.title+'; nêu bối cảnh, căn cứ, hành động và kết quả.',answer:'',pinyin:'',explanation:'Bài viết tự do, không chấm tự động và không cần giống bài mẫu. Tự đánh giá 5 tiêu chí, mỗi tiêu chí 0–2 điểm: đủ '+minimum+' chữ Hán và đúng chủ đề; đủ ý; bố cục và từ nối; ngữ pháp/trật tự từ; chữ Hán và dấu câu. Viết trước, sau đó tự sửa và nhờ người học/giáo viên góp ý.'};}
function writing(s,week,day){const d=s.d[1];const minimum=week<=6?100:week<=13?150:200;return [{prompt:'Sắp xếp từ thành câu: '+d.segments.slice().reverse().join(' / '),answer:d.zh,pinyin:d.py,explanation:'Câu đúng: '+d.zh+' '+s.explanation},{prompt:'Viết câu theo gợi ý: dùng “'+s.pattern+'”. Tình huống: '+d.vi,answer:d.zh,pinyin:d.py,explanation:'Đáp án mẫu: '+d.zh+'; hãy thay chủ thể và hoàn cảnh rồi đọc to.'},{prompt:'Dịch sang tiếng Trung: '+s.d[3].vi,answer:s.d[3].zh,pinyin:s.d[3].py,explanation:'Câu mẫu: '+s.d[3].zh},{...paragraph(s,minimum,day)}];}
function practice(s){const d=s.d[1];return {prompt:'Nói rồi viết bằng tiếng Trung: '+d.vi,answer:d.zh,pinyin:d.py,meaning:d.vi};}
const spaced=day=>[day-30,day-14,day-7,day-3,day-1].filter(d=>d>0);
function dailyTasks(s,review=false){return ['10 phút: truy hồi các ngày trong lịch; ghi mục còn quên.','20 phút: '+(review?'ôn toàn bộ từ trong tuần theo hai chiều.':'học 16 mục từ mới, đặt cụm có nghĩa và đọc pinyin.'),'15 phút: phân tích '+s.pattern+'; viết ba câu biến đổi.','20 phút: nghe hội thoại trước khi xem chữ, ghi ý chính và chi tiết.','20 phút: đọc hiểu, sắp xếp từ và viết câu; kiểm tra sau khi tự trả lời.','10 phút: đóng vai hai người, ghi âm 2–3 phút về '+s.title.toLowerCase()+'; nghe lại và sửa.','10 phút: ghi sổ lỗi, ôn lại sau 1, 3, 7, 14, 30 ngày; dưới 80% thì học bù.'];}
// Chủ đề giúp gom các từ có nghĩa rõ vào tuần phù hợp. Mục từ liên chủ đề vẫn
// được chia đều, không giả định mọi từ mới đều xuất hiện trong hội thoại ngắn.
const vocabularyThemes=[
  /học|trí nhớ|từ vựng|phiên âm|pinyin|tài nghệ|khả năng|ghi nhớ|lý thuyết|thường thức|bản lĩnh|nắm vững|củng cố/u,
  /cảm xúc|tâm trạng|an ủi|thân thiện|tin tưởng|chân thành|bất đồng|cãi nhau|thất tình|chịu đựng|tổn thương|nhớ|yêu đương|khóc|nước mắt/u,
  /đại học|nghiên cứu|thí nghiệm|học thuật|luận văn|giáo trình|môn học|tín chỉ|năm học|học vấn|khảo sát|học giả|trúng tuyển/u,
  /tuyển|nghề|nhân viên|việc làm|nghỉ việc|nghỉ hưu|sơ yếu|đãi ngộ|chủ nhiệm|chủ trì|lãnh đạo|lao động|nhân lực|nghiệp vụ|công chức/u,
  /dự án|quy trình|phân công|quản lý|thủ tục|mục tiêu|triển khai|thiết lập|gánh vác|trình tự|tiến độ|bước|hoàn thiện|nhiệm vụ/u,
  /tiền|giá |giá$|mua|bán|chi phí|thương mại|thuế|kinh doanh|hợp đồng|tín dụng|lợi nhuận|tỷ giá|khuyến mãi|tiêu dùng|doanh nghiệp|thu nhập|giao dịch|chiết khấu/u,
  /đô thị|thành phố|cư dân|nhà ở|nhà cửa|căn hộ|tòa nhà|cảnh sát|địa phương|địa điểm|đường dây|quảng trường|ngõ hẻm|chính phủ|tòa án|cấp tỉnh|tỉnh lỵ/u,
  /bệnh|khám|sức khỏe|cơ thể|đau|giấc ngủ|thức khuya|y tế|dược|thuốc|cấp cứu|phẫu thuật|hô hấp|độ ẩm|dị ứng|mồ hôi|dinh dưỡng/u,
  /sinh vật|động vật|côn trùng|sông|hồ$|nước mưa|mưa|sương|đất |cát|sa mạc|vùng núi|cây|trồng|rừng|hoa |hạt|tài nguyên|nông|tái chế|tiết kiệm|khí hậu/u,
  /công nghệ|máy|điện|phần mềm|phần cứng|chương trình|dữ liệu|khoa học|kỹ sư|sản xuất|công nghiệp|thiết bị|robot|hóa học|vật lý|nghiên cứu chế tạo/u,
  /truyền thông|báo cáo|bản tin|đưa tin|đài truyền hình|phát sóng|công bố|phát hành|trích|phỏng vấn|đánh giá|lướt xem|duyệt|tìm kiếm/u,
  /truyền thống|cổ|lịch sử|cận đại|niên đại|Trung Hoa|dân tộc|giao thừa|quốc khánh|lễ |tết|con giáp|thần thoại|truyền thuyết|quê hương/u,
  /du lịch|khách sạn|lưu trú|ở trọ|tàu|xe |giao thông|hành trình|khứ hồi|chuyến|hải quan|nước ngoài|châu |trung Quốc và nước ngoài|thăm viếng|lái xe|hành lý|vận chuyển|tuyến đường/u,
  /gia đình|vợ|chồng|con cái|bà ngoại|ông ngoại|người thân|tuổi tác|thế hệ|thành niên|trưởng thành|trẻ|mầm non|mẫu giáo|việc nhà|bếp|đám cưới/u,
  /nghệ thuật|mỹ thuật|thư pháp|tranh|vẽ|âm nhạc|lời bài hát|bài hát|kịch|phim|sân khấu|triển lãm|trưng bày|tác phẩm|thơ|đạo diễn|khán giả|sáng tác|sáng tạo|chế tác|nhà hát/u,
  /cộng đồng|nhân dân|người dân|tình nguyện|quyên góp|tập thể|nhóm|đoàn|đám đông|quyền|nghĩa vụ|giúp ích|phối hợp|hợp tác|dân số|loài người/u,
  /lý lẽ|logic|lý do|căn cứ|bằng chứng|nguyên tắc|quy luật|phân tích|khách quan|chủ quan|khẳng định|phủ nhận|phủ định|kết luận|xác định|mâu thuẫn|lựa chọn/u,
  /đọc|sách|tạp chí|từ điển|văn bản|chữ viết|ngữ văn|xuất bản|trang|thông tin|tóm tắt|khái quát|phạm vi|cụ thể|rõ ràng|nội dung|cấu trúc/u,
  /viết|bút|ký |ký$|phát biểu|diễn thuyết|thuyết phục|giọng điệu|ngữ âm|thể hiện|diễn đạt|mô tả|giao tiếp|trình bày|sửa đổi|sửa lỗi/u,
  /mục đích|cách dùng|công dụng|kỹ năng|thành thạo|tổng hợp|cải thiện|tiến bộ|tự giác|tự do|bản thân|độc lập|duy trì|thực hành|thành tựu|vận dụng/u
];
const vocabularyThemeWords=[
  '把握 本领 本质 必需 不足 才 常识 词汇 读音 发音 复制 改正 概念 工具 固定 规律 及格 级 记忆 教材 尽量 克服 理论 力量 拼音 熟练 需 用法 字母 自觉 自身 足够 初 初级 高级 中级 册 书房 书架 尽力 本 录 录音 量 数',
  '哎 哎呀 唉 安慰 抱怨 彼此 不得了 不然 不幸 不要紧 别 吵 沉默 称赞 丑 臭 打断 胆小 低头 动人 疯狂 否认 怪 哈 好奇 忽视 激烈 惊喜 可怕 乐观 乐趣 泪 泪水 脸色 骂 满足 魅力 陌生 哪怕 哦 忍 悄悄 亲 亲爱 亲切 情感 情绪 劝 热爱 热烈 热心 傻 善良 伤 伤害 舍不得 舍得 失恋 说不定 同情 痛苦 微笑 无奈 想念 心态 信任 幸运 呀 遗憾 拥抱 勇气 愿 愿望 在乎 糟 糟糕 真诚 尊敬',
  '报到 比例 测 测试 参考 参与 场所 程度 成分 成果 尺子 抽 调研 对象 发表 范围 分布 分析 根 构成 含 含量 含有 化学 集 集合 计算 计算机 记载 甲 科研 类 类型 厘米 录取 论文 面积 平均 培养 签 全面 实验 实验室 数据 统计 物理 问卷 系 学分 学科 学历 学年 学术 学者 研发 研制 乙 依据 因素 总数',
  '本领 成就 承担 待遇 担任 当地 当年 当前 当中 辞职 调 队伍 各行各业 公务员 行 行业 经营 技能 简历 讲话 就业 客户 劳动 老板 离职 领带 领导 领域 能干 培训 聘请 人才 人工 人力 试用 事业 实力 实习 商务 团队 退休 位置 新人 业务 员工 优势 在场 职场 职工 主任 专家 资格 总部',
  '报告 比分 必然 不符 长期 长远 程序 承认 初期 催 措施 达成 大会 带动 单 单一 单元 当成 当作 导致 定期 动手 付出 负担 改进 工程 工具 环节 集中 加深 加速 建 建立 建设 建造 结构 结合 紧 紧急 紧密 具体 具备 开发 开展 控制 模式 名称 内部 配合 批准 签订 全体 全新 确保 确定 确认 设立 设置 实现 实行 手段 首次 投入 推动 推进 外部 完善 完整 维持 先后 一致 约定 召开 整体 执行 制订 制定 制度 主持 组成 组合 作出',
  '包裹 包含 包括 包装 宝贵 保 保险 保质期 必需 便利店 饼 产 产量 产品 产业 充值 出售 创业 促销 存款 打包 大米 大批 到期 电商 二手 繁荣 富 富有 改革 高档 黄金 汇率 货物 加工 价值 交易 季度 亏 利润 利益 利用 买卖 名牌 品 品牌 品质 品种 企业 欠 穷 人民币 商家 商人 商业 上涨 烧烤 售价 税 退还 物价 消费 消费者 销量 销售 信用 押金 优惠 优良 优质 运费 赠 赠送 涨 涨价 账号 账户 折扣 挣 租金 资金',
  '安全带 安装 保安 报警 暴雨 车库 车辆 车主 城区 窗台 大厦 灯光 登记 登录 敌人 地面 地区 地位 地下 地震 堵 二维码 法院 房屋 工程师 公寓 广场 海关 胡同 户外 机构 居民 居住 开通 客服 路人 派出所 平台 群 人口 人民 设施 社区 市民 台阶 通行 违法 违反 围 维修 位于 无效 物业 县 乡 线路 乡村 住址 住房 政府 政治 中介 中心 咨询 注册',
  '熬夜 半夜 病房 病情 充足 刺激 大脑 点心 过度 过分 过敏 汗水 好转 呼吸 恢复 盒饭 缓解 肌肉 急诊 疾病 救 救护车 减肥 精力 精神 力 量 流感 毛病 美味 浓 营养 热量 人体 抢救 身材 深度 失眠 湿 食用 手术 手指 水分 睡眠 疼痛 体力 胃 温暖 武术 消化 心理 休闲 牙齿 腰 药品 药物 医疗 医学 用力 有害 有益 中药 中医 诊断 着凉 治 治疗 门诊',
  '爱护 暗 薄 池 翅膀 虫子 宠物 大象 冻 洞 河流 湖 蝴蝶 回收 浇 降水 猴子 昆虫 陆地 梨 玫瑰 木头 农民 农业 盆 匹 气球 沙漠 沙子 晒 山区 蛇 树木 天空 天上 土地 土豆 兔子 尾巴 雾 鸭子 雨水 玉米 猪 竹子 生物 生存 生长 种子 种植 果实 节省 省 资源 缩短 缩小 损害 危害 燃烧 烧 升温',
  '玻璃 充电 电池 电动 电器 电子版 发达 发挥 发明 高科技 功能 工业 光明 光线 机器 机器人 家电 加热 键 键盘 库 连接 浏览 软件 鼠标 设备 升级 输入 搜 搜索 系统 网络 下载 显示 现代化 新型 用户 硬 硬件 智慧 智能 自动 在线 上传 关闭 退出 账号 账户 共享 应用',
  '报道 标题 标志 表面 表明 表情 采访 彩色 传播 传递 从前 大众 点赞 发布 反应 反映 反正 否定 公布 观点 广泛 好评 纪录 纪录片 经典 据 据说 可见 留言 媒体 明星 评 评价 人物 事件 事实 收看 电视台 影片 影视 宣布 宣传 引进 语气 预测 预报 预计 真实 知名 直播',
  '宝 宝贝 背景 比喻 闭幕式 博物馆 长久 长度 传 传说 传统 除夕 从前 福 风俗 富有 古 古代 古老 故乡 国画 国庆 纪念 纪念日 久远 龙 年代 年夜饭 年初 近代 元旦 生肖 神话 时期 时代 特产 特色 文学 悠久 原有 中华 中华民族 中外 周年 族 风格',
  '傍晚 包裹 长途 超速 车祸 车厢 乘务员 出席 此后 此前 此时 到达 等待 等候 丢失 短期 非洲 飞行 飞行员 高度 海外 海鲜 橘子 及 即将 急忙 架 驾驶 驾照 接待 接近 距 开水 靠近 列车 临时 路线 旅行社 迷路 欧洲 前来 前往 跑道 期间 汽油 浅 亲自 时差 宿舍 停留 铁路 往返 预约 预订 一路 一路顺风 游览 沿 迎 迎接 住宿 运输 站台',
  '背 被子 大妈 大爷 代 成年 成人 成熟 成长 儿女 夫妇 妇女 老公 老婆 姥姥 姥爷 家务 婚礼 亲朋好友 亲情 亲人 外公 外婆 子女 年纪 女子 男子 太太 大米 豆腐 豆浆 番茄 叉子 锅 火锅 黄瓜 口味 粮食 面 桃 甜品 围巾 手套 私人 熟人 同一 吸管 西餐 西装 小姐 新郎 新娘 雪糕 压岁钱 一代 幼儿园 油条 主食 煮',
  '彩色 创新 创造 创作 出版 词汇 导演 动画 独特 风格 丰富多彩 歌词 歌曲 鼓 鼓掌 工艺 广大 画面 美术 毛笔 目光 拍摄 摄影 诗 诗人 书法 赏 图画 图书 舞蹈 舞台 戏 戏剧 剧场 影视 相册 欣赏 象征 音量 优美 展出 展览 展示 展现 掌声 制造 制作 装饰 装修 姿势 形状 外形 原 圆 黑 红 灰 灰色 青 紫 五颜六色',
  '彼此 扶 恭喜 贡献 沟通 公平 共享 合 合影 合作 互动 伙 伙伴 集体 捐 联合 密切 面向 陪伴 培养 权 权利 群体 全力 劝 热心 人际 人群 人类 日用品 如同 善良 双方 谈话 团 团队 同情 外部 伟大 义务 娱乐 由此 有助于 赞成 志愿者 主人 自由 尊敬 组织',
  '必 必然 必需 必要 毕竟 避免 不利 不良 采取 差距 彻底 否定 反 反而 反复 分别 分离 奋斗 判断 根本 观念 规律 规则 合法 合理 绝对 客观 靠 凭 凭借 逻辑 矛盾 敏感 某 难得 偶然 破坏 强调 强度 强烈 其 其余 全面 力量 思考 思维 思想 损失 特殊 特征 体现 相对 相当 现状 性质 原则 因素 因而 唯一 优势 有利 有限 有力 总之 总体 最佳 阻止',
  '本 本地 本人 本质 薄 补充 不然 参考 常识 成分 出自 度 对比 反映 分类 概括 概念 纪录 记载 结合 近年来 近期 近日 具体 具有 据 类型 理由 漏 描述 模糊 名称 念 其中 其余 如何 如此 如今 如下 似乎 随后 说服 手工 四处 四周 提起 题目 特有 通常 头 现代 现象 相似 形势 形象 形容 学者 语文 意味着 意义 以来 正如 至今 最初 最佳 原',
  '表达 标题 裁判 采访 称 称为 词汇 翻 发言 发音 副 剪 较 讲述 讲座 讲究 奖励 记录 结 紧密 令 领 录 描述 秘书 明确 拼 排列 签 签名 签字 请求 请教 日历 熟练 手续 提倡 提交 提问 推荐 贴 突出 图书 写作 修改 信封 询问 演讲 以 以及 应对 语音 邮寄 邮局 邮票 注重 字母 总共 整齐 直',
  '白 保持 保留 保存 避免 变动 才 曾 曾经 充分 持续 出色 充满 长处 短处 独自 独立 纷纷 奋斗 敢于 更换 更新 刚好 个别 各自 过于 或是 或许 坚强 谨慎 尽快 尽力 进一步 将近 就业 决心 克服 乐观 连忙 连续 陆续 立即 立刻 难以 能干 认 齐 轻易 缺乏 全新 实践 实用 始终 试卷 试验 综合 挑战 完美 无关 无限 无数 需 依然 依靠 用途 运用 运气 愿 抓 抓紧 主动 专心 自从 总共 总数 足够 遵守'
];
const vocabularyThemeSets=vocabularyThemeWords.map(words=>new Set(words.split(' ')));
function assignVocabulary(reference){
  const bins=Array.from({length:100},()=>[]);
  const ranked=reference.vocabulary.map((v,i)=>{
    const preferences=units.map((unit,index)=>{
      let score=0;
      if(unit.words.includes(v.hanzi))score+=120;
      if(vocabularyThemeSets[Math.floor(index/5)].has(v.hanzi))score+=60;
      if(unit.pattern.includes(v.hanzi))score+=v.hanzi.length>1?35:5;
      if(unit.d.some(d=>d.zh.includes(v.hanzi)))score+=v.hanzi.length>1?24:4;
      if(vocabularyThemes[Math.floor(index/5)].test(v.meaning.toLowerCase()))score+=16;
      return {score,unit:index};
    }).sort((a,b)=>b.score-a.score||a.unit-b.unit);
    return {v,i,preferences,priority:preferences[0].score*4+(preferences[0].score-preferences[1].score)};
  }).sort((a,b)=>b.priority-a.priority||a.i-b.i);
  for(const entry of ranked){
    const available=entry.preferences.filter(p=>bins[p.unit].length<16);
    if(!available.length)throw Error('Vocab không thể phân bổ đủ 16 mục/ngày');
    const best=available[0].score,candidates=available.filter(p=>p.score===best);
    // Cân bằng dung lượng khi cùng điểm, rồi đổi điểm bắt đầu theo serial để
    // phần bổ trợ không dồn vào vài bài đầu chỉ vì thứ tự bảng chữ cái.
    const offset=(entry.v.serial*37)%100;
    candidates.sort((a,b)=>bins[a.unit].length-bins[b.unit].length||((a.unit-offset+100)%100)-((b.unit-offset+100)%100));
    bins[candidates[0].unit].push(entry.v);
  }
  bins.forEach(bin=>bin.sort((a,b)=>a.serial-b.serial));
  if(bins.some(bin=>bin.length!==16))throw Error('Mỗi bài học mới phải nhận đúng 16 mục từ');
  return bins;
}
function recall(v,index,pool,reference){const distractors=[];for(const other of [...rotate(pool,index+1),...reference.vocabulary])if(other.meaning!==v.meaning&&!distractors.includes(other.meaning)){distractors.push(other.meaning);if(distractors.length===3)break;}return mcq('reading','Chọn nghĩa đúng của mục từ: '+v.hanzi+' ('+v.pinyin+').',[v.meaning,...distractors],v.hanzi+' ['+v.pinyin+']: '+v.meaning+'. Đặt một câu có nghĩa và nói rõ hoàn cảnh.',index);}

function reviewRecall(v,index,pool){
  const distractors=[];for(const other of [...rotate(pool,index+1),...pool])if(other.meaning!==v.meaning&&!distractors.includes(other.meaning)){distractors.push(other.meaning);if(distractors.length===3)break;}
  return mcq('reading','Ôn từ trong tuần: '+v.hanzi+' ('+v.pinyin+').',[v.meaning,...distractors],v.hanzi+' ['+v.pinyin+']: '+v.meaning+'. Nói một câu mới không nhìn tài liệu.',index);
}

function loadMocks(){
  const mockData=JSON.parse(fs.readFileSync(path.join(root,'data/hsk5-mocks.json'),'utf8'));
  if(!Array.isArray(mockData.forms)||mockData.forms.length!==3)throw Error('Mock HSK5 cần đúng 3 đề');
  for(const form of mockData.forms){
    if(form.listening?.length!==35||form.reading?.length!==35||form.writing?.length!==2)throw Error('Mỗi đề HSK5 cần 35 nghe, 35 đọc, 2 viết');
    if(!form.provenance)throw Error('Mỗi đề luyện cần khai báo nguồn/tính chất biên soạn');
    for(const q of [...form.listening,...form.reading]){
      if(!q.prompt||!q.explanation||!Array.isArray(q.options)||q.options.length!==4||new Set(q.options).size!==4||!Number.isInteger(q.answer)||q.answer<0||q.answer>3)throw Error('Câu mock cần 4 lựa chọn duy nhất và chỉ số đáp án hợp lệ');
    }
    if(form.listening.some(q=>(q.audio||'').length<25)||form.reading.some(q=>(q.passage||'').length<40))throw Error('Mock cần audio và bài đọc có ngữ cảnh đủ độ dài');
  }
  return mockData;
}
function makeMockSet(number,mockData){
  const form=mockData.forms.find(x=>x.number===number);
  if(!form||form.listening.length!==35||form.reading.length!==35)throw Error('Mỗi đề HSK5 cần 35 nghe và 35 đọc');
  const optionsFrom=q=>[q.options[q.answer],...q.options.filter((_,i)=>i!==q.answer)];
  const listen=form.listening.map((q,i)=>mcq('listening',q.prompt,optionsFrom(q),q.explanation,i+number*3,q.audio));
  const read=form.reading.map((q,i)=>mcq('reading','阅读：'+q.passage+' 问题：'+q.prompt,optionsFrom(q),q.explanation,i+number*5));
  return [...listen,...read];
}
function mockWriting(number,mockData){
  const form=mockData.forms.find(x=>x.number===number);
  if(!form||form.writing.length!==2)throw Error('Mỗi đề HSK5 cần 2 bài viết mở');
  return form.writing.map(q=>({prompt:'Tự đánh giá đoạn văn: '+q.section+' · Viết ít nhất '+q.minCharacters+' chữ Hán. '+q.prompt+' '+q.adaptationNote,answer:'',pinyin:'',explanation:q.explanation+' Bài này không chấm tự động; tự viết rồi đánh giá 5 tiêu chí 0–2 điểm: độ dài/chủ đề, đủ ý, bố cục, ngữ pháp, chữ Hán/dấu câu.'}));
}

function build(){
  const reference=JSON.parse(fs.readFileSync(path.join(root,'data/hsk5-reference.json'),'utf8'));
  if(reference.vocabulary.length!==1600||reference.vocabulary.some((v,i)=>v.serial!==2001+i||!v.meaning))throw Error('Reference HSK5 phải đủ 1600 sense serial 2001–3600');
  const mockData=loadMocks(),bins=assignVocabulary(reference),lessons=[];
  for(let week=1;week<=20;week++){
    const weekLessons=[];
    for(let weekday=0;weekday<5;weekday++){
      const index=(week-1)*5+weekday,day=(week-1)*7+weekday+1,s=units[index],pool=bins[index];
      const lesson={day,week,title:s.title,objective:'Dùng '+s.pattern+' để trao đổi về '+s.title.toLowerCase()+'; học 16 mục từ và vận dụng qua nghe–nói–đọc–viết.',vocab:pool.map(v=>[v.hanzi,v.pinyin,v.meaning]),practice:practice(s),content:{minutes:105,kind:'lesson',grammar:[grammar(s)],dialogue:cleanDialogue(s),exercises:writing(s,week,day),quiz:[...contexts(s,index),...pool.map((v,j)=>recall(v,j+index,pool,reference))],reviewDays:spaced(day),tasks:dailyTasks(s)}};
      lessons.push(lesson);weekLessons.push(lesson);
    }
    const weeklyPool=bins.slice((week-1)*5,week*5).flat();
    for(let r=0;r<2;r++){
      const day=(week-1)*7+6+r,s=units[(week-1)*5+(r?4:1)],targets=weeklyPool.filter((_,i)=>i%2===r);
      lessons.push({day,week,title:(r?'Truy hồi và bù bài: ':'Ôn tích hợp: ')+weekNames[week-1],objective:'Truy hồi toàn bộ mục từ trong tuần, phân biệt bằng chứng và sửa lỗi trước khi học tiếp.',vocab:[],practice:practice(s),content:{minutes:105,kind:'review',grammar:units.slice((week-1)*5,week*5).map(grammar),dialogue:cleanDialogue(s),exercises:writing(s,week,day),quiz:[...contexts(s,day),...targets.map((v,j)=>reviewRecall(v,j,weeklyPool))],reviewDays:spaced(day),tasks:dailyTasks(s,true)}});
    }
  }
  function finalReview(day,title,indices,objective){const chosen=indices.map(i=>units[i]),s=chosen[0];lessons.push({day,week:Math.ceil(day/7),title,objective,vocab:[],practice:practice(s),content:{minutes:105,kind:'review',grammar:chosen.map(grammar),dialogue:cleanDialogue(s),exercises:[...writing(s,20,day).slice(0,3),paragraph(s,200,day)],quiz:chosen.flatMap((x,i)=>contexts(x,day+i)),reviewDays:spaced(day),tasks:[...dailyTasks(s,true),objective]}});}
  finalReview(141,'Tổng ôn 1: chiến lược và lỗi nền',[0,5,10,15,20],'Tóm tắt điểm yếu và chọn ba ưu tiên sửa trong đề luyện.');
  finalReview(142,'Tổng ôn 2: đọc–nghe theo bằng chứng',[25,30,35,40,45],'Đọc và nghe đoạn mới, ghi bằng chứng và điều kiện trước khi chọn đáp án.');
  for(const [day,num] of [[143,1]]){
    const s=units[50+num],quiz=makeMockSet(num,mockData),exercises=mockWriting(num,mockData);
    lessons.push({day,week:Math.ceil(day/7),title:'Đề luyện HSK5 số '+num+' · 105 phút',objective:'Luyện 35 câu nghe, 35 câu đọc và 2 bài viết mở; tình huống do ứng dụng biên soạn để luyện kỹ năng, không phải đề thi chính thức.',vocab:[],practice:practice(s),content:{minutes:105,kind:'mock',grammar:[{pattern:'Cấu trúc đề luyện HSK5',explanation:'72 câu trong 105 phút: nghe 35 (19 câu phần 1 + 16 câu phần 2; khoảng 25 phút làm và 5 phút chuyển đáp án), đọc 35 (10+10+15 câu, 35 phút), viết 2 bài mở (Q71 tối thiểu 100 chữ Hán, Q72 tối thiểu 200 chữ Hán, 40 phút). 70 câu trắc nghiệm có đáp án hỗ trợ chấm; 2 bài viết tự đánh giá theo rubric. Q71 dùng tình huống chữ thay cho bốn tranh trong dạng thi chính thức. Phần đọc ở đây chỉ luyện hiểu đoạn, chưa tái hiện dạng điền từ/điền câu; âm thanh dùng TTS và độ khó chưa được giáo viên thẩm định.',example:s.d[1].zh,pinyin:s.d[1].py,meaning:s.d[1].vi}],dialogue:cleanDialogue(s),exercises,quiz,reviewDays:spaced(day),tasks:['105 phút: làm đề liên tục. Phân bổ: nghe 25 phút + 5 phút chuyển đáp án; đọc 35 phút; viết 40 phút.','35 câu nghe: 19 câu phần đầu, 16 câu phần sau; không xem transcript.','35 câu đọc hiểu đoạn: xác định chi tiết và bằng chứng; cần luyện bổ sung dạng điền từ/điền câu với đề mẫu chính thức.','Q71: viết tối thiểu 100 chữ Hán theo tình huống kể trình tự thay cho tranh. Q72: viết tối thiểu 200 chữ Hán theo chủ đề đề luyện. Hai bài tự đánh giá theo rubric, không chấm tự động.','Sau nộp: xem giải thích 70 câu, ghi lỗi theo kỹ năng và sửa lại bài viết.','Ghi âm 3 phút tóm tắt một bài viết, kiểm tra từ nối và độ mạch lạc.']}});
  }
  finalReview(144,'Chữa đề 1: bằng chứng và lỗi diễn đạt',[50,55,60],'Đối chiếu 70 câu tự chấm và viết lại hai đoạn theo rubric.');
  finalReview(145,'Ôn tích hợp trước đề 2',[65,70,75],'Luyện chuyển ý kiến thành lập luận có điều kiện và dẫn chứng.');
  for(const [day,num] of [[146,2]]){
    const s=units[50+num],quiz=makeMockSet(num,mockData),exercises=mockWriting(num,mockData);
    lessons.push({day,week:Math.ceil(day/7),title:'Đề luyện HSK5 số '+num+' · 105 phút',objective:'Luyện 35 câu nghe, 35 câu đọc và 2 bài viết mở; tình huống do ứng dụng biên soạn để luyện kỹ năng, không phải đề thi chính thức.',vocab:[],practice:practice(s),content:{minutes:105,kind:'mock',grammar:[{pattern:'Cấu trúc đề luyện HSK5',explanation:'72 câu trong 105 phút: nghe 35 (19 câu phần 1 + 16 câu phần 2; khoảng 25 phút làm và 5 phút chuyển đáp án), đọc 35 (10+10+15 câu, 35 phút), viết 2 bài mở (Q71 tối thiểu 100 chữ Hán, Q72 tối thiểu 200 chữ Hán, 40 phút). 70 câu trắc nghiệm có đáp án hỗ trợ chấm; 2 bài viết tự đánh giá theo rubric. Q71 dùng tình huống chữ thay cho bốn tranh trong dạng thi chính thức. Phần đọc ở đây chỉ luyện hiểu đoạn, chưa tái hiện dạng điền từ/điền câu; âm thanh dùng TTS và độ khó chưa được giáo viên thẩm định.',example:s.d[1].zh,pinyin:s.d[1].py,meaning:s.d[1].vi}],dialogue:cleanDialogue(s),exercises,quiz,reviewDays:spaced(day),tasks:['105 phút: làm đề liên tục. Phân bổ: nghe 25 phút + 5 phút chuyển đáp án; đọc 35 phút; viết 40 phút.','35 câu nghe: 19 câu phần đầu, 16 câu phần sau; không xem transcript.','35 câu đọc hiểu đoạn: xác định chi tiết và bằng chứng; cần luyện bổ sung dạng điền từ/điền câu với đề mẫu chính thức.','Q71: viết tối thiểu 100 chữ Hán theo tình huống kể trình tự thay cho tranh. Q72: viết tối thiểu 200 chữ Hán theo chủ đề đề luyện. Hai bài tự đánh giá theo rubric, không chấm tự động.','Sau nộp: xem giải thích 70 câu, ghi lỗi theo kỹ năng và sửa lại bài viết.','Ghi âm 3 phút tóm tắt một bài viết, kiểm tra từ nối và độ mạch lạc.']}});
  }
  finalReview(147,'Chữa đề 2: tốc độ và độ chính xác',[10,20,30,40,70],'Phân biệt thiếu kiến thức với thiếu thời gian, sau đó lập kế hoạch vá lỗi.');
  finalReview(148,'Luyện viết mở và phản hồi',[15,35,55,75,95],'Viết hai đoạn 200 chữ Hán, tự chấm rubric và sửa một vòng theo bằng chứng.');
  finalReview(149,'Chuẩn bị đề cuối và kế hoạch duy trì',[25,45,65,85,99],'Tổng hợp sổ lỗi, nói ba phút và xác định lịch học sau khóa.');
  for(const [day,num] of [[150,3]]){
    const s=units[50+num],quiz=makeMockSet(num,mockData),exercises=mockWriting(num,mockData);
    lessons.push({day,week:Math.ceil(day/7),title:'Đề luyện HSK5 số '+num+' · 105 phút',objective:'Luyện 35 câu nghe, 35 câu đọc và 2 bài viết mở; tình huống do ứng dụng biên soạn để luyện kỹ năng, không phải đề thi chính thức.',vocab:[],practice:practice(s),content:{minutes:105,kind:'mock',grammar:[{pattern:'Cấu trúc đề luyện HSK5',explanation:'72 câu trong 105 phút: nghe 35 (19 câu phần 1 + 16 câu phần 2; khoảng 25 phút làm và 5 phút chuyển đáp án), đọc 35 (10+10+15 câu, 35 phút), viết 2 bài mở (Q71 tối thiểu 100 chữ Hán, Q72 tối thiểu 200 chữ Hán, 40 phút). 70 câu trắc nghiệm có đáp án hỗ trợ chấm; 2 bài viết tự đánh giá theo rubric. Q71 dùng tình huống chữ thay cho bốn tranh trong dạng thi chính thức. Phần đọc ở đây chỉ luyện hiểu đoạn, chưa tái hiện dạng điền từ/điền câu; âm thanh dùng TTS và độ khó chưa được giáo viên thẩm định.',example:s.d[1].zh,pinyin:s.d[1].py,meaning:s.d[1].vi}],dialogue:cleanDialogue(s),exercises,quiz,reviewDays:spaced(day),tasks:['105 phút: làm đề liên tục. Phân bổ: nghe 25 phút + 5 phút chuyển đáp án; đọc 35 phút; viết 40 phút.','35 câu nghe: 19 câu phần đầu, 16 câu phần sau; không xem transcript.','35 câu đọc hiểu đoạn: xác định chi tiết và bằng chứng; cần luyện bổ sung dạng điền từ/điền câu với đề mẫu chính thức.','Q71: viết tối thiểu 100 chữ Hán theo tình huống kể trình tự thay cho tranh. Q72: viết tối thiểu 200 chữ Hán theo chủ đề đề luyện. Hai bài tự đánh giá theo rubric, không chấm tự động.','Sau nộp: xem giải thích 70 câu, ghi lỗi theo kỹ năng và sửa lại bài viết.','Ghi âm 3 phút tóm tắt một bài viết, kiểm tra từ nối và độ mạch lạc.']}});
  }
  const course={id:'hsk5-150',name:'HSK5',description:'Khóa HSK5 150 ngày nối tiếp HSK4. Hai mươi tuần gồm 100 ngày học 16 mục từ mới (1600 mục, serial 2001–3600), mỗi tuần 5 bài mới và 2 ngày ôn; 10 ngày cuối tổng ôn, chữa lỗi và ba đề luyện. Mỗi ngày khoảng 105 phút, luyện nghe–nói–đọc–viết với giải thích tiếng Việt, hội thoại ba ngữ và truy hồi cách quãng 30–14–7–3–1 ngày. Bài viết tăng dần 100, 150 và 200 chữ Hán; đề luyện dùng 35 câu nghe, 35 câu đọc và 2 bài viết mở trong 105 phút, tham chiếu số lượng và thời gian HSK5 3.0; chưa mô phỏng đủ dạng đề chính thức. Đây là lộ trình tự học đề xuất, không bảo đảm chứng chỉ.',days:150,standard:reference.standard,vocabularyCount:1600,cumulativeVocabularyCount:3600,studyWeeks:20,exam:{minutes:105,durationSeconds:6300,listening:35,listeningMinutes:30,listeningSections:[19,16],listeningContentMinutes:25,answerTransferMinutes:5,reading:35,readingMinutes:35,readingSections:[10,10,15],writing:2,writingMinutes:40,writingMinimumCharacters:[100,200],total:72},sources:[reference.source,'https://www.chinesetest.cn/HSK/5','https://www.chinesetest.cn/syllabus'],competencies:weekNames.map(name=>'Nghe, trao đổi, đọc và viết có căn cứ trong chủ đề '+name.toLowerCase()+'.')};
  if(lessons.length!==150||lessons.some((l,i)=>l.day!==i+1))throw Error('Ngày HSK5 không liên tục 1–150');
  const maxContentChars=Math.max(...lessons.map(l=>JSON.stringify(l.content).length)),payloadBytes=Buffer.byteLength(JSON.stringify({curriculum:lessons}),'utf8');
  if(maxContentChars>48000||payloadBytes>=3.5*1024*1024)throw Error('HSK5 vượt giới hạn payload');
  fs.writeFileSync(path.join(root,'data/hsk5-150.json'),JSON.stringify({course,lessons},null,2)+'\n','utf8');
  return {days:150,studyDays:100,newVocabulary:bins.flat().length,grammarPatterns:new Set(units.map(s=>s.pattern)).size,maxContentChars,payloadBytes};
}
if(require.main===module)console.log(JSON.stringify(build()));
module.exports={build,units,assignVocabulary};

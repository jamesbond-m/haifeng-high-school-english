import type { WordOrigin } from "./wordOrigins";
import { MEMORY_PREVIEWS } from "./memoryPreviews";

type MemoryLesson = Pick<WordOrigin, "memory" | "example">;

// Each row is authored for its headword: spelling cues, meaning cues, scene, recall chain.
const rows = String.raw`
solution|solut · ion|solut 联想 solve“解开”，-ion 把动作或结果变成名词。|一大一小站在泥水两边，较大的那个正把木板搭向对岸。|把泥水看成眼前的难题，把跨过去的木板看成 solution。solut 与 solve 同源，有解开的意思，-ion 可让它成为动作或结果的名词。把过不去的问题解开，就是找到解决办法。|illustration
solve|solv · e|抓住 solv 的“松开、解开”，末尾 e 一起记住。|两个人俯身对着一幅尚未拼完的风景拼图，手边有散开的拼块。|从散开的块里找到合适的一块，填上缺口，就能想起 solve the puzzle。solution 是找到的办法或答案。|illustration
resolve|re · solve|先认出 solve“解决”，把 re 想成“重新、彻底”。|两户人隔院门握手，中间有人帮助沟通。|想象经过沟通解决了边界争论，记 resolve the dispute。resolve 在图中是把问题解决。|illustration
soluble|solu · ble|solu 联系 solution 的“化开”，-ble 想成“能够”。|一勺白色晶粒倒进水里，先有云状痕迹，慢慢散开。|若搅拌后看不到原先分开的晶粒，说明在水中能溶解，用 soluble in water 记可溶的。|illustration
absolute|ab · solut · e|ab 想成“离开”，solut 想成“解开”。|两个玻璃缸并排，一个鱼草繁多，另一个完全空。|用没有一件东西的这只缸，想 absolute emptiness。absolute 表示完全的。|illustration
abstract|abs · tract|abs 想成“离开”，tract 想成“拉”。|孩子面前摆着梨和苹果，两个想象泡却提取出类似的圆形图样。|从两件具体水果里只保留共有的一项属性，就得到 an abstract idea。|illustration
attract|at · tract|at 想成“朝这里”，tract 想成“拉”。|盆里的彩花盛开，几只蝴蝶从四周向花上飞。|顺着蝴蝶朝花飞的方向，记 The flowers attract butterflies。attract 是吸引到自己这边。|illustration
attraction|attract · ion|attract 是“吸引”，-ion 把吸引的动作或力量变成名词。|多位来访者举起相机，面向冲过岩壁的大瀑布。|attract 的核心动作是把人吸引过来，-ion 形成名词。图中把人和镜头都引过去的瀑布就是 a tourist attraction。|illustration
contract|con · tract|con 想成“向一起”，tract 想成“拉”。|桌上有写好的文书，两人隔着纸握手。|把双方约好并能按文本执行的事项说成 a contract。|illustration
extract|ex · tract|ex 是“向外”，tract 是“拉”。|研究人员用夹具从岩样里分离出一小块结晶。|ex- 是向外，tract 带有拉的意思。把混在矿石中的东西取出来就是 extract a crystal。|illustration
subtract|sub · tract|sub 想成“从下面拿走”，tract 想成“拉”。|桌上摆了几块立方体，大人把其中一块拿离桌面。|先数总共有几块，再拿走一块，记 subtract one。subtract 就是从原有的量中减去。|illustration
construct|con · struct|con 是“一起”，struct 想成“堆放、搭建”。|几位工人在溪上一起将长木梁抬到桥架上。|从支架到桥面把零件拼成可用的桥，就是 construct a bridge。|illustration
construction|con · struct · ion|先用 con + struct 想到“搭在一起”，-ion 表建造过程或结果。|前景砌到一半的砖墙后有钢架和在起吊东西的塔机。|construct 是建造，-ion 形成过程名词。砖、钢架和起重机都属于 construction 现场。|illustration
destroy|de · stroy|de 想成“拆开”，stroy 联系 structure“搭好的结构”。|树干横倒过去，压断小棚的一部分，下面露着横七竖八的木条。看倒树让原来完整的棚子无法继续使用。|倒树把棚架压垮 → destroy（摧毁）|illustration
instruct|in · struct|in 想成“装进脑子里”，struct 想成“搭出条理”。|向导站在队伍前面，用手指向山里接下来要走的方向。|交代别人一步步怎么做，记 instruct the group to follow the trail。|illustration
instruction|in · struct · ion|instruct 是“指导”，-ion 把指导内容记成名词。|两只碗并排，大人用手示范该怎样搅，另一个人观察后在自己碗里照做。指向下一步具体要做什么。|instruct（指导）→ instruction（操作指示）|illustration
structure|struct · ure|struct 想成“搭建”，-ure 把搭成的东西记下来。|桌上摆着桥梁模型，三角形支条接在桥面两边。|顺着每根支条和相邻木条的接点看，整个搭成并能托住桥面的方式就是 structure。struct- 有搭建的意思。|illustration
obstruction|ob · struct · ion|ob 想成“挡在前面”，struct 想成“堆起来”，-ion 表这件事或挡住的东西。|倒木占满山路，骑手不得不停车，把自行车抬到木干上方。|那根阻止车继续走的东西就是 an obstruction（实物障碍）。|illustration
inspect|in · spect|in 把目光带到“里面”，spect 是“看”。合在一起，就是打开表面，往里仔细看。|修车人用小灯照着自行车轮上方，靠近逐处查看。|用灯照出平时看不清部位并仔细检查，记 inspect the wheel。|illustration
inspection|in · spect · ion|inspect 是“仔细检查”，-ion 记成检查这件事。|修车工站在升起的车底，仰头检查各处零件。|按位置查看从哪儿漏油、哪儿损坏，可叫 a vehicle inspection。|illustration
respect|re · spect|re 想成“再一次”，spect 想成“看”。|大家沿树荫围成一圈，目光朝向正在说话的长者。|把在别人说话时朝向他、等他说完这两个动作连起来，记 show respect。respect 就在这些把他人看重的举动里体现出来。|illustration
suspect|su · spect|su 想成“从下面、暗处”，spect 想成“看”。|泥脚印一路从屋里延到椅子下面，狗正从椅下看出来。|尚未证实，但有脚印这种线索，I suspect the dog did it。suspect 表示怀疑。|illustration
prospect|pro · spect|pro 想成“向前”，spect 想成“看”。|孩子望着行李和帽子，头顶画出想去度假的海滩。|行程在未来，这个令人期待的可能性就是 the prospect of a trip。|illustration
retrospect|retro · spect|retro 想成“向后”，spect 想成“看”。|头发花白的人坐在山坡上，手里拿着一张印有人像的照片。|人还在现在，视线却顺着旧照片向后回到从前，用 in retrospect 记“回头看”。|illustration
spectator|spect · ator|spect 是“看”，-ator 想成“做这个动作的人”。|看台上的人靠在栏杆后，跑者在另一边的跑道上冲刺。|把目光从参赛者移向看比赛的人，记 a spectator。|illustration
telescope|tele · scope|tele 是“远”，scope 想成“看、观察的镜子”。|有人把细长镜筒架在三脚架上，对准空中的月亮。|tele- 是远，-scope 与看有关。用镜筒把很远的月亮看得更清楚，工具就是 telescope。|illustration
microscope|micro · scope|micro 是“微小”，scope 想成“观察的镜子”。|人在镜筒前低头观察，桌上是装着很小样本的容器。|micro- 是小，-scope 与看有关。让肉眼看不清的东西变大可辨，就是 microscope 的用途。|illustration
telephone|tele · phone|tele 是“远”，phone 想成“声音”。|桌上有一台带圆拨号盘的机器，一根卷线连着她放在耳边的听筒。隔远了还能听见对方声音，就是这个词的构词线索。|tele（远）+ phone（声音）→ telephone（电话）|illustration
television|tele · vision|tele 是“远”，vision 是“看见的画面”。|沙发上的人面对发亮的屏幕，屏幕里能看到海里的动物。坐在家里也能看到远处拍摄的影像。|tele（远）+ vision（看）→ television（电视）|illustration
photograph|photo · graph|photo 想成“光”，graph 想成“画、写下”。|镜框里留着一家人的样子，旁边放着一台照相机。机器把那一刻拍下来，留下画框里的这张照片。|photo（光）+ graph（记录）→ photograph（照片）|illustration
geography|geo · graphy|geo 是“地球、土地”，graphy 想成“描绘、记录”。|大人拿着地球仪，孩子们桌上摆平面地图或立体地形模型。把世界各处的位置和地貌作为研究对象。|geo（地球）+ graphy（记述）→ geography（地理学）|illustration
biography|bio · graphy|bio 想成“生命、人生”，graphy 想成“写下来”。|女子与老人交谈，桌上摊开的册子按页排着不同年龄的人像。|bio- 是生命，-graphy 与书写有关。把从童年到老年的生平写成一本书，就是 a biography。|illustration
signature|sign · ature|先认出 sign“签字”，其余词尾连在后面记。|送货人员拿着资料板，女子正用笔在板上写字。|sign 是签字，signature 指签出来的手写名字。签收那一下可以记 put your signature here。|illustration
signal|sign · al|先抓住 sign“标记”，把 -al 连起来记成传递消息的标记。|跑者蹲在各自的起跑线上，旁边的人把手臂高举。|大家还没跑，因为要等给出起跑的 signal。用这个容易看见的动作记 a starting signal，表示启动某件事的信号。|illustration
assign|as · sign|as 想成“朝向”，sign 想成“给某物做标记”。|做翻修的人手里有工具，居中的人分别指向两侧。|如果他决定每个人负责哪一部分，可说 assign tasks to the workers。|illustration
assignment|assign · ment|assign 是“分派”，-ment 把分派的任务变成名词。|教师把材料递给学生，桌上有图纸和一座桥梁模型。|assign 是布置任务，-ment 表示任务本身。图中老师交代要做的项目可以叫 an assignment。|illustration
resign|re · sign|把 re 想成“退回”，sign 想成“签字”。|女子把一张文件交到主管手中，桌旁已装好一箱个人物品。|假设文件写的是她主动离开职位，就可说 resign from a job。|illustration
resignation|re · sign · ation|resign 是“辞职”，-ation 把行为记成名词。|办公室里一人抱着装私人物件的盒子，把一张信纸交给桌旁的人。|把装好的物品和递交的辞职信连起来，从 resign 记 resignation。|illustration
design|de · sign|de 想成“把想法落下来”，sign 想成“线条、标记”。|工作台上摆着零件和工具，墙上的草图画出椅子外形。有了事先考虑好的样式，零件才知道怎样做成成品。|先想好椅子的样式与做法 → design（设计）|illustration
designate|de · sign · ate|先看 sign“标记”，-ate 想成“做这个动作”。|球队围在一起，一位穿深色衣服的人伸手朝其中一名队员递东西。|假想递给他的是队长袖标，这一指一递就是 designate him as captain，指定他当队长。|illustration
significant|sign · ificant|抓住 sign“标志”，后半截连起来记“能说明问题的”。|屋顶的重心下是一根粗柱，旁边较小物件不能承担它的用途。|借没有柱就很难撑住大片屋顶，说明它有 significant importance。significant 指重要或有明显影响。|illustration
insignificant|in · significant|in 想成“不”，significant 是“重要的、显著的”。|一名徒步者站在岩块面前，和占满画幅的巨石相比显得很小。|借这个比例记 insignificant，指小到影响不大或不重要。|illustration
compensate|com · pens · ate|pens 抓住“称量”这个动作，com 把两边放到一起比较，-ate 让整词表示行动：称一称差了多少，再补回来。|送货人向女子递来东西，地上有摔破的盆栽。|假设是送货时碰坏了盆，如今给钱补损失，记 compensate her for the damage。|illustration
expense|ex · pense|ex 想成“向外”，pense 想成“付出钱的分量”。|顾客在商店收银台打开钱包，柜台上摆着许多硬币。|沿钱从自己的钱包出去考虑这一笔花费，记 a shopping expense。|illustration
expensive|ex · pens · ive|把 expense“费用”先认出来，-ive 想成“有这种特点的”。|柜台展着项链，旁边堆着一摞摞金币，顾客看着柜台。借需要很多钱才能买到的形象记。|项链配上很多金币作价钱线索 → expensive（昂贵的）|illustration
suspension|sus · pens · ion|sus 想成“从下方托着”，pens 想成“悬挂”，-ion 表状态。|暴雨打在港口外，旅客和行李仍留在候船厅。|设想船班因此暂时停航，从 suspend service 记 a suspension of service。|illustration
depend|de · pend|de 想成“向下”，pend 想成“挂”。|两人在门边望向外面的乌云，伞都已经在手边。能不能按计划出门取决于接下来是否下雨。|出门这件事要看天气条件 → depend（取决于）|illustration
dependent|depend · ent|depend 是“依靠”，-ent 把它记成一种状态。|雏鸟张嘴等着成年鸟把刚找来的虫喂到巢里。|雏鸟不能自己找食，They're dependent on the adult bird。dependent on 表示依赖。|illustration
independent|in · depend · ent|in 是“不”，depend 是“依靠”，-ent 表状态。|女子一个人在厨房备饭，锅和食材都在她面前。|depend 是依靠，independent 强调能自己安排、自己完成。图里独自做饭可用来联想 live an independent life。|illustration
independence|in · depend · ence|in 是“不”，depend 是“依靠”，-ence 把状态变成名词。|轮椅使用者在能近身的台面前，自己准备食物。|dependence 是依靠，independence 表示自主。图用能自己做饭来提示自立。|illustration
export|ex · port|ex 是“向外”，port 是“搬、运”。|码头的人扛着箱货走上船，另一个箱子被吊索吊向甲板。|ex- 是向外，port 在这里和搬运有关。把货从本国装船往国外运就是 export；码头这个地点也能帮你记字形。|illustration
portable|port · able|port 是“携带”，-able 是“能够”。|旅人在营地手提灯行走，灯没有接到固定墙线。|port 带有携带的意味，-able 提醒可以。一只随人带走的灯是 a portable lamp。|illustration
report|re · port|re 想成“回来”，port 想成“带、搬”。|桌前站着的人给围坐成员看一张有柱形和圆图的纸，其他人听她讲解。整理后拿出来说明发现的材料就是报告。|把几组数据整理出来向同事说明 → report（报告）|illustration
support|sup · port|sup 想成“在下面”，port 想成“托住、搬住”。|孩子蹬自行车，大人跟在后面，手扶着座位或车架防止失衡。先用手托稳，再联想到给人帮助。|扶稳车子让孩子继续骑 → support（支持）|illustration
porter|port · er|port 是“搬、携带”，-er 想成“干这个活的人”。|旅馆门外，工作人员把箱子放上专用推车，客人站在旁边。|沿着箱子从门外运进旅馆，记 a hotel porter 是帮忙搬送行李的人。|illustration
portfolio|port · folio|port 是“携带”，folio 想成“一页页纸”。|桌边的人展开有图片、版式和色块的册子，展示给对面的人。|把自己设计过的项目汇集在一册供面试查看，这本作品集就是 portfolio。|illustration
transmit|trans · mit|trans 是“跨过去”，mit 是“送”。|屋上天线与远处的信号设备之间用几条弧线相连。|trans- 提示跨过去，mit 有发送的意思。顺弧线想把信号从这头送到另一头，记 transmit a signal。|illustration
transmission|trans · miss · ion|trans 是“跨过去”，miss 与 mit 都想成“送”，-ion 表过程。|两台设备以一根线相连，线上和屏幕上点着发光的小点。|把亮点想成信息从一台设备送到另一台，从 transmit（传输）记到 transmission。|illustration
submit|sub · mit|sub 想成“向下面”，mit 想成“送、交”。|办公桌两侧坐着两人，其中一人把文件送到对方伸出的手。|从手上有自己的材料，到把材料正式交给收件方，记 submit the documents。submit 在这里是提交。|illustration
submission|sub · miss · ion|submit 的 mit 换成 miss，再接 -ion。|学生在桌边把蓝色资料夹递给坐着的成人。|submit 是提交，从学生手里正式交出的作业或这次动作就是 submission。|illustration
admit|ad · mit|ad 是“朝里”，mit 是“送、放行”。|大人蹲到孩子眼前，孩子低头，身后是翻倒的花盆和泥。|想象孩子终于说是自己碰倒的，记 admit that he knocked it over。admit 在这里是承认自己做过某件事。|illustration
admission|ad · miss · ion|ad 想成“进去”，miss 想成“放行”，-ion 表名词。|展厅入口保安站在绳栏旁，来者正往内走。|用查票后才能跨过绳栏记 admission to the museum，指准许入场。|illustration
permit|per · mit|per 想成“通过”，mit 想成“放行”。|兔子站在打开的花园门边，小乌龟朝门内走。|挥手放它进门相当于允许进入，记 permit someone to enter。permit 在这里作动词表示允许。|illustration
permission|per · miss · ion|permit 的 mit 换成 miss，再接 -ion。|站在脚凳上的孩子想要够罐里的点心，先抬头看旁边的大人。把问了之后得到她同意的这一件事记作 permission。|permit（允许）→ permission（获得的许可）|illustration
omit|o · mit|o 想成“留在外面”，mit 想成“送走、放过”。|做饭的人把菜放入锅，台面还有没加进去的配料。|假设食谱允许略去那味配料，记 omit an ingredient。omit 是省略。|illustration
dismiss|dis · miss|dis 是“分开”，miss 想成“送”。|离桌者挥手转身走开，站在桌边的人还想继续说。|把没继续考虑对方提议就放下的动作记成 dismiss the idea。|illustration
commit|com · mit|com 想成“全部一起”，mit 想成“交出去”。|夜里蒙面者翻过窗，手把一件东西收进袋中。|在新闻或侦探故事里，这类入室偷窃可用 commit a crime 来表述。commit 在这里是犯下。|illustration
commitment|com · mit · ment|commit 是“投入、承诺”，-ment 把它记成名词。|园丁穿雨衣蹲在菜畦边维护遮架，雨水仍落下来。|即使下雨也持续照料她答应负责的工作，表现出 commitment。|illustration
promise|pro · mise|pro 想成“往前、预先”，mise 想成“送出”。|两个孩子面对面勾住伸出来的小指。用拉钩时给对方一个将来会做到的保证来记 promise。|拉钩说好一定会做到 → promise（承诺）|illustration
compromise|com · promise|com 想成“共同”，promise 是“承诺”。|两个孩子从两边伸手，一起分盘里的三明治。|设想两人都想吃一整个，最后各让一点分着吃，这个两边都能接受的办法就是 compromise。|illustration
predict|pre · dict|pre 是“事先”，dict 是“说”。|人站在门边按住衣物架，远处乌云正向房子这边堆过来。|pre- 是在前，dict 与说有关。看向乌云，在还未下雨时说接下来会下雨，记 predict the weather。|illustration
prediction|pre · dict · ion|predict 是“预测”，-ion 把提前说的话记成名词。|撑橙伞的人望向黑云，画面左边的天空仍亮。|根据看见的乌云说等会会下雨，记 make a prediction。predict 是预测的动作。|illustration
contradict|contra · dict|contra 是“相反”，dict 是“说”。|女人摊开双手，镜子却显出她背后交叉的手指。|设想嘴上保证却在背后做不守信用的手势，后一个信号会 contradict 她说的话。|illustration
dictionary|dict · ionary|抓住 dict“说、词语”，后半截当作装词的柜子记。|孩子摊开厚厚的图文书，拿放大镜仔细看书页。把这个翻找的动作联想到查词：找到一个词，看它是什么意思。|翻书查一个词的写法和意思 → dictionary（词典）|illustration
indicate|in · dic · ate|in 想成“指向这里”，dic 想成“指出、说出”，-ate 表动作。|一名徒步者抬起手，指向远处山峰的方向。|手臂伸出去把方向指给同伴看，这个让信息变清楚的动作就是 indicate。|illustration
education|e · duc · ation|e 想成“向外”，duc 想成“引导”，-ation 表过程。|大人给孩子们展示地球仪，桌边还摆着用来学习的拼块和书。通过讲解和练习让人知道更多。|在老师的引导下逐步学会知识 → education（教育）|illustration
introduce|intro · duce|intro 是“向里面”，duce 想成“引导”。|第三人站在两个初次见面的人中间，抬手示意双方握手。用把一个人带到另一个人面前、告诉他是谁来记。|让原来不认识的两人见过面 → introduce（介绍）|illustration
introduction|intro · duct · ion|intro 是“向里面”，duct 想成“引导”，-ion 表过程或内容。|两名刚到的人站在餐桌边，其中一位伸手朝围桌的人比画。|想象他说 Let me introduce my friend，把这位朋友带入大家的交谈。-tion 形成 introduction，指这段把人介绍给彼此的话。|illustration
produce|pro · duce|pro 想成“向前、向外”，duce 想成“引出”。|工坊里有人转动陶轮塑形，身后的人把一批碗从炉前取放。|pro- 提醒向前，duce 有引领的意思。把泥带过塑形和烧制两步，最后把碗做出来，这就是 produce bowls。|illustration
production|pro · duct · ion|pro 想成“向外”，duct 想成“引出”，-ion 记整个过程。|自行车车架依次放在长线上，工人分别站在不同工位操作。|沿生产线看零件怎样逐道加上去，直到整车做完。produce 是生产，production 是这个过程。|illustration
reduce|re · duce|re 想成“往回”，duce 想成“带、引”。|女子从同一锅食物分给两只盘子，其中一只的份量较小。|要少装一点时可以说 reduce the portion。把较小那一盘当作调整后的量，reduce 就是减少大小或数量。|illustration
reduction|re · duct · ion|reduce 的 duce 换成 duct，再接 -ion。|人物将纸和纸盒放进回收桶，旁边是一堆还要分类的垃圾。|reduce 是减少，reduction 是减少量或过程。用回收后送去填埋的垃圾变少来记。|illustration
conduct|con · duct|con 想成“一起”，duct 想成“引导”。|白衣实验人员一人看显微镜，一人记录，桌上分开放了样本。|从分工、观察到笔记，可说 conduct a study。conduct 表示组织并开展。|illustration
conductor|con · duct · or|conduct 是“引导、传导”，-or 想成执行者或工具。|乐手看向中央举双手的人，有人随拍子执弓。|谁决定乐队的速度和何时进入，谁就是 a conductor。|illustration
inject|in · ject|in 是“向里面”，ject 想成“投、推”。|医护在患者肩侧拿好针筒，针尖朝向上臂。|in- 是向里，ject 与送入有关。图里用针筒把液体送入身体，对应 inject。|illustration
injection|in · ject · ion|inject 是“注射”，-ion 表动作或一剂注射。|医护人员用针筒靠近坐着的男子的上臂。|inject 是注入，-ion 形成名词。顺着针筒靠到皮肤的动作来记 an injection 就是一次注射。|illustration
reject|re · ject|re 想成“退回”，ject 想成“扔、投”。|有人托起小碗想给女子，她抬手并把脸转向另一边。|从对方送来到她选择不收，记 reject an offer。|illustration
rejection|re · ject · ion|reject 是“拒绝”，-ion 表这件事。|一人递礼盒，另一人朝他举掌、身体转开。|reject 是拒绝，-ion 让它成为名词。图里的手势就是 a rejection of the offer。|illustration
project|pro · ject|pro 是“向前”，ject 想成“投”。|溪上架桥的人把梁和木板分工搬到一起，桥还没搭完，需要大家按步骤做。用为一个明确目标持续做的一组工作记。|大家配合把小桥搭完的一项工程 → project（项目）|illustration
protect|pro · tect|pro 想成“在前面”，tect 想成“盖住、遮挡”。|手上先戴厚手套，再碰玫瑰带刺的枝条。手套在手和刺之间挡住可能的伤害。|用厚手套挡住花刺 → protect（保护）|illustration
protection|pro · tect · ion|protect 是“保护”，-ion 把动作或保护措施变成名词。|孩子站在雨里，伞面把头顶的雨流引到两侧。|protect 是保护，-ion 形成名词。看伞挡住直落的雨，记 protection from the rain。|illustration
prevent|pre · vent|pre 是“提前”，vent 想成“到来”。|楼梯脚处加了栅栏，小孩站在外侧，大人在旁边蹲着。|先看到孩子可能爬上楼，再看栅栏把这件事拦在发生之前，记 prevent the child from climbing。prevent 就是预先挡住。|illustration
review|re · view|re 是“再一次”，view 是“看”。|读者手里摊开一本书，旁边有麦克风和其他几本书。|想象她读完后通过话筒谈故事哪里写得好，记 a book review。review 是读过或体验过以后给出的评论。|illustration
interview|inter · view|inter 是“在彼此之间”，view 是“看”。|两人隔桌坐，桌后的人边看材料边发问，对面来客专注回答。|雇用前面对面问答 → interview（面试）|illustration
subscribe|sub · scribe|sub 想成“在下面”，scribe 想成“写”。|门口住户从送刊物的人手中接本子，门垫边还有同款刊物。|想象她按期付费、定期收到刊物，记 subscribe to a magazine。|illustration
subscription|sub · script · ion|subscribe 的 scribe 换成 script，再接 -ion。|送刊物的人站在门口，把一本杂志交给住户。|一次办理后按期收到新刊，这项持续的订阅叫 magazine subscription。|illustration
describe|de · scribe|de 想成“把细节写下来”，scribe 想成“写、画”。|小孩对着柜台后的人张开手比画，上方小画面显示他想说的是一个蓝书包。把颜色、物件等特点说清就是 describe。|用语言讲出书包长什么样 → describe（描述）|illustration
description|de · script · ion|describe 的 scribe 换成 script，再接 -ion。|两人交谈，一人头上浮着带斑点的小狗图案，另一位持本。用把小狗的外观逐项说清让别人想出来记。|describe（描写）→ description（描述）|illustration
prescribe|pre · scribe|pre 是“事先”，scribe 是“写”。|医生在诊室检查患者手臂，患者看着医生手里的物品。|假设诊察后医生决定给药，可以说 prescribe medicine。prescribe 在这里指开药。|illustration
prescription|pre · script · ion|prescribe 的 scribe 换成 script，再接 -ion。|医生从桌边递一张写好的纸，旁边摆着药瓶。|prescribe 是开药。图里交给患者并可凭其取药的处方叫 prescription。|illustration
bicycle|bi · cycle|bi 是“两个”，cycle 想成“转动的圈”。|骑车者的脚在踏板附近，车前后各有一个轮子。数清这一前一后两个车轮。|bi（两个）+ cycle（轮）→ bicycle（自行车）|illustration
recycle|re · cycle|re 是“再一次”，cycle 想成“绕一圈”。|有人从装满瓶子的筐边取瓶，正把它放进机器投料口。|re- 提醒「再一次」，cycle 是循环。瓶子从收集筐进入机器，经过处理成为可再用的原料，这就是 recycle 的思路。|illustration
biology|bio · logy|bio 是“生命”，-logy 是“研究的学问”。把两块合成一句话：研究生命怎样运转。|人物凑近显微镜看样本，旁边还有叶片与用彩块标出的细胞模型。用观察生物和细胞理解这门学科。|bio（生命）+ -logy（研究学科）→ biology（生物学）|illustration
entrepreneur|entre · preneur|entre 想成“走进去”，preneur 想成“接手、承担的人”。两块连起来：走进机会里，把事情接过来干的人。|一位穿围裙的人把小面包店的门打开，柜台上是自己店里的货。|用决定开张并经营这家店的场景记 an entrepreneur，指负责创办和经营事业的人。|illustration
psychology|psycho · logy|psycho 想成“心里、心理”，-logy 是“研究的学问”。|两人看着带图形的卡片，桌边有脑模型和计时器。|想象通过观察注意力和反应来研究人怎样思考，记 psychology，也就是心理学。|illustration
anthropology|anthropo · logy|anthropo 想成“人类”，-logy 是“研究”。|研究者坐在制陶者旁交谈，周围摆着许多做好的器皿，孩子也在看。|想象她记录一家人怎样做陶和传后代，从研究人类及文化的活动记 anthropology。|illustration
ecology|eco · logy|eco 想成“共同居住的家”，-logy 是“研究”。|观察者伏在池边看芦苇，水下也画着鱼与植物。|把水上和水下的生物、环境当作相互影响的系统来研究，就是 ecology。|illustration
technology|techno · logy|techno 想成“技术、手艺”，-logy 是“成体系的学问”。|机械臂的夹爪伸到台面零件上方，旁边的人用平板查看。用机器和系统帮助完成精确工作作为技术的例子。|借机械臂和数字设备完成原本手工的操作 → technology（技术）|illustration
rainbow|rain · bow|rain 是“雨”，bow 想成“弯弓”。|山谷上空在雨幕后出现从红到绿蓝的彩色拱弧。|rain 是雨，bow 指弓形。雨中天空划出像弓的彩带，就是 rainbow。|illustration
breakfast|break · fast|break 是“打破、结束”，fast 在这里想成“禁食”。|清早阳光照到桌上，孩子面前有一碗食物、一盘水果和一杯饮料。把夜里没吃东西之后的第一顿想成早餐。|break（打破）+ fast（禁食）→ breakfast（早餐）|illustration
cupboard|cup · board|cup 是“杯子”，board 是“木板”。|墙上的柜门打开，人正从搁板上取杯子，旁边还有叠放的盘和碗。记厨房里收餐具的柜。|cup（杯）+ board（木板）→ cupboard（橱柜）|illustration
waterproof|water · proof|water 是“水”，proof 想成“挡得住、穿不过”。|雨滴从蓝色外套面前斜落，徒步者仍穿着外套走在湖边。|water 是水，-proof 表示防得住。看雨落到外套上，想象它挡住水不让渗进去，得到 a waterproof jacket。|illustration
waterfall|water · fall|water 是“水”，fall 是“落下”。|宽宽的水流突然越过岩壁，向下冲出白色水雾。|water 是水，fall 是落下。跟着水到岩边突然向下，合起来就是 waterfall。|illustration
earthquake|earth · quake|earth 是“大地”，quake 是“震动”。|道路裂开，旁边的房屋倾斜，碎石掉在街中。|earth 是地面，quake 是剧烈抖动。图中的裂地和建筑倾斜可联想到 an earthquake。|illustration
greenhouse|green · house|green 想成“绿色植物”，house 是“房子”。|雪盖着外面的地，玻璃屋里却有一排枝叶繁茂的植株。|把 glass house 里仍能长得 green 的植物记进 greenhouse（温室）。|illustration
deadline|dead · line|dead 想成“过了就没机会”，line 是“一条线”。|学生赶到桌前递材料，接收的一边旁有快走完的沙漏。|假设沙漏走完就不再收，用 meet the deadline 记赶在截止时间前交上。|illustration
brainstorm|brain · storm|brain 是“脑子”，storm 是“风暴”。|多个人围桌举起不同积木方案，桌面散着各种形状。|让每个人先想一种搭法再一齐拿出来，大家就在 brainstorm ideas。|illustration
forecast|fore · cast|fore 是“在前、提前”，cast 是“投出去”。|有人指向地区天气图上的云雨符号，观众对着地图看。|fore- 表示提前。根据现在掌握的信息为各地说明之后的天气，就是 a weather forecast。|illustration
environment|en · viron · ment|en 想成“围在里面”，viron 想成“转一圈”，-ment 把周围这一圈记成名词。|溪流底下能看见鱼和石子，两岸是树林，水与河岸植物互相联系。把一处生物生存所依赖的周围条件记。|包围鱼与林地的水、岩石和植被 → environment（自然环境）|illustration
relaxation|re · lax · ation|re 想成“松回来”，lax 想成“松的”，-ation 表过程或状态。|人物舒展开躺在树间吊床上，目光朝平静的湖。|relax 是放松，-ation 把它变成过程或状态名词。用吊床支住全身的感觉记 relaxation。|illustration
abandon|a · band · on|抓住 band“乐队”，把整个词想成“乐队还在，自己走了”。|雪地上的汽车掀着引擎盖，两个人拎包沿路走远。|车坏后把它留在原地，人也不再回来管它，抓住 abandon a car 的动作。|illustration
butterfly|butter · fly|butter 是“黄油”，fly 想成“飞”。|花中央停着两片黄色大翼，边缘有深点，中间连着一条细身和触角。用鲜明的翅形认蝴蝶。|颜色鲜明的两片翅张在花上 → butterfly（蝴蝶）|illustration
beginner|begin · n · er|begin 是“开始”，-er 想成“做这件事的人”；连接处多写一个 n。|泳池中小孩双臂伸向前，靠浮具撑住身体，身边的大人随时扶着他。用刚开始学、还需要帮忙的人记。|begin（开始）+ -er（人）→ beginner（初学者）|illustration
remember|re · member|re 想成“重新”，member 想成“成员”。|人物手里拿着旧照片，头上方浮着孩子在海边堆沙堡的画面。旧事因为一张照片重新回到脑海。|看到旧照片，想起海边往事 → remember（想起）|illustration
forget|for · get|get 是“得到”，把 for 想成“给丢到远处去”。|人物拉开外套两侧找口袋，脑海小图里浮着一把钥匙。想起它应该带来、却不在手边，联想到忘带。|找口袋才想起钥匙没带 → forget（忘记）|illustration
understand|under · stand|under 是“下面”，stand 是“站立”；想成站到问题的底下看支撑它的原因。|孩子拿着拼图块，对着桌上的空位比形状，大人在旁看。把突然弄明白这块应该放哪儿的时刻想成 understand。|从看不出位置到明白怎么拼 → understand（理解）|illustration
invisible|in · vis · ible|in 是“不”，vis 想成“看见”，-ible 是“能够”。|空中浮着一顶帽与几件衣物，却看不到穿戴者。|visible 是可见，in- 表示否定。用只看到衣物看不到人记 invisible。|illustration
visible|vis · ible|vis 想成“看”，-ible 是“能够”。|近处红船在水上很清楚，远处的山影隐在雾里。|用是否看得见的对照记 The boat is still visible。visible 描写眼睛可见的。|illustration
visual|visu · al|visu 想成“看见”，-al 想成“与它有关”。|孩子坐在投影机旁，看墙上投出来的大块彩色图形。|闭眼就会失去这部分信息，用眼睛接收的色彩和形状都是 visual 信息。|illustration
vision|vis · ion|vis 是“看”，-ion 把看到的能力或画面变成名词。|人物举眼镜面对远山，镜片里的山比周围景物清楚。|借镜片让她看清远处的差别记 improve vision，也就是改善视力。|illustration
video|vid · eo|vid 想成“看”，把 eo 连起来记成画面不断滚动。|两个人靠在沙发上看平板，屏幕里能见到飞行的动物。把平板正在播放的连续画面记成 video。|平板里正在播放的一段影像 → video（视频）|illustration
vivid|viv · id|viv 想成“活”，-id 连起来记成“像活的一样”。|橙围巾挂在一排灰黑衣物中，饱和的颜色格外亮。|用很容易在暗色中看清的橙色记 a vivid colour。|illustration
survive|sur · vive|sur 想成“越过”，vive 想成“活”。|风折断的树干和碎枝之间，一株小绿苗仍挺立。|用倒木和活着的小苗作对照，记 Some plants survive the storm。survive 表示经历危险后仍活下来。|illustration
survival|sur · viv · al|survive 是“幸存”，去掉末尾 e 接 -al，记成活下来的结果。|人在远山雪地里搭起帐篷，点着火并把食物放在旁边。|用遮风地点、热源和食物保障活下来，记 winter survival。|illustration
revive|re · vive|re 是“重新”，vive 是“活”。|空着的旧椅子还在前方，后边的木工房已经重新聚起做活的人。|让曾经停下的工作重新有人做，从重新活起来记 revive the workshop。|illustration
revival|re · viv · al|revive 是“复苏”，去 e 接 -al，把过程或结果变成名词。|园丁用水壶浇一截旧树桩旁的鲜绿新芽。|从以为枯死到重新长芽，用 a revival of growth 记生长恢复，也可用于文化复兴。|illustration
vital|vit · al|vit 想成“生命”，-al 是“与它有关”。|园丁把水浇到刚长叶的小苗根部。|设想这株苗缺水就活不了，Water is vital for the plant。vital 是非常重要、不可缺的。|illustration
vitamin|vit · amin|vit 联系“生命”，amin 想成一粒补充营养的小药片。|孩子手里一片橙，桌上还有一碗蔬果与坚果。|用橙子常供给维生素 C 记 a vitamin，即身体少量需要的维生素。|illustration
provide|pro · vide|pro 想成“提前”，vide 想成“看见”。|一人把毯子和食物递给坐在旁边的人，东西正从帮助者手中交出去。用让别人获得所需要的资源记。|把别人所需的食物、保暖物交给对方 → provide（提供）|illustration
provision|pro · vis · ion|pro 是“提前”，vis 是“看见”，-ion 记成准备的措施或物资。|长队前有人从大锅把食物舀到来者递过的碗里。|从 provide meals（提供饭食）记这项集中的食物供应 the provision of meals。|illustration
benefit|bene · fit|bene 想成“好”，fit 想成“给人做点好事”。|一个人在屋外做伸展，旁边停着自行车，后面是日光下的坡地。|用经常骑车可能带来的体能改善来记 a benefit of cycling。benefit 指做完一件事后得到的好处。|illustration
beneficial|bene · fic · ial|bene 是“好”，fic 想成“做出”，-ial 表性质。|园丁对着一盆叶子下垂的花浇水，另一盆植株挺立。|想象水量合适就能改善长势，Watering is beneficial to the plants。benefit 是好处。|illustration
manufacture|manu · fact · ure|manu 想成“手”，fact 想成“做”，-ure 把整套制作记起来。|工厂里一串自行车架沿生产线走，工人和机械臂陆续加零件。|从部件到多数相同成品在线上组装，记 manufacture bicycles。|illustration
manual|manu · al|manu 想成“手”，-al 是“有关的”。|人在磨豆器上用手转曲柄，另一手扶器具。|动作由手提供力量，记 a manual coffee grinder。manual 在这里指手动的。|illustration
manipulate|mani · pul · ate|mani 想成“手”，pul 联想 pull“拉”，-ate 表动作。|高个子操控着几根线，女人的胳膊和购物动作都跟着线走。|把看得见的提线移到人与人之间，记 manipulate 是暗中操纵别人做事。|illustration
maintain|main · tain|main 想成“一只手”，tain 想成“握住”。|园丁在烈日下给花圃灌水，还把伞遮到花上。|用浇水与遮阳把植物保持在良好状态，记 maintain the garden。|illustration
maintenance|main · ten · ance|main 想成“手”，ten 想成“稳住”，-ance 把持续照料记成名词。|修车人检查架上的轮和链条，周围摆着多种工具。|日常检查、清理和调整让车能一直骑，叫 bicycle maintenance。|illustration
retain|re · tain|re 想成“留下”，tain 是“握住”。|工人用工具修整原有厚木门，周围是新装修用料。|把可以继续用的原门留在新房里，可说 retain the original door。retain 就是保留。|illustration
retention|re · tent · ion|retain 的 tain 换成 tent，再接 -ion。|剖面露出植物的根，周围的土壤里还有许多蓝色水点。|想象浇水后泥土没有把水全部放走，从 retain（留住）记 water retention。|illustration
contain|con · tain|con 想成“收在一起”，tain 想成“握住、装住”。|打开的木盒中分格放了线轴，盒盖也插有剪刀和针具。|问盒子里装了什么，The box contains sewing tools。contain 表示某东西把其他物件装在里面。|illustration
container|con · tain · er|contain 是“容纳”，-er 想成“做这个动作的东西”。|带蓝边盖子的透明盒放在台面上，里面装着一层米粒。|contain 是容纳，-er 指用来做这件事的物件。把米留在盖好的盒子里面，记 a food container。|illustration
obtain|ob · tain|ob 想成“朝着目标”，tain 想成“抓住”。|顾客到柜台，从员工手中接过一件小凭证或钥匙。|从原来没有到办理后拿到，记 obtain a pass。|illustration
attention|at · tent · ion|at 想成“朝向”，tent 想成“拉紧、伸向”，-ion 记成状态。|桌旁的男孩托着脸，目不转睛看大人演示会冒出材料的小火山。视线和心思都集中在那件事。|目光和心思都落在小火山上 → attention（注意）|illustration
extend|ex · tend|ex 是“向外”，tend 想成“伸展”。|两个人把餐桌的两端往外拉，中间可以再加入一块板。|从现有长度继续向外展，记 extend the table。|illustration
expand|ex · pand|ex 是“向外”，pand 想成“展开”。|碗里的发面鼓起，高过原来盛放的边线。|用同一团面慢慢占更大空间来记 The dough expands。expand 表示扩大。|illustration
expansion|ex · pans · ion|expand 的 pand 换成 pans，再接 -ion。|老房旁已经搭出向外延伸的木框架，地基旁有人在忙。|expand 是扩大，expansion 是增加出来的范围或过程。旧屋长出新一间就是 expansion。|illustration
explain|ex · plain|ex 想成“向外展开”，plain 想成“平的、清楚的”。|一个人指着桌上的行星模型，小孩正看着他和各个小球。|借看得见的模型，把行星怎样绕太阳转讲清楚，就是 explain how planets move。plain 的「明白」可以帮你记住这个讲解动作。|illustration
explanation|ex · plan · ation|explain 的中间部分记成 plan，再接 -ation。|大人指着打开的钟壳内的齿轮，小孩俯身顺着手指看。|explain 是讲明白，把齿轮为什么一起转讲清楚后，这番话就是 an explanation。|illustration
explode|ex · plode|ex 是“向外”，plode 想成“砰的一声”。|深色夜空中烟花从一点向四面射开，湖里有放射形的倒影。|在心里把小亮点突然放大成向外散开的火星，记 Fireworks explode in the sky。explode 的画面就是突然爆开。|illustration
explosion|ex · plos · ion|explode 的 plode 换成 plos，再接 -ion。|人们远隔栏杆看石坡上瞬间腾起白尘和飞石。|explode 是爆开，-ion 表发生的事件。这次迅速向外散开就是 an explosion。|illustration
expose|ex · pose|ex 是“向外”，pose 想成“放”。|人把手臂从伞影中伸出去，阳光照在露出的手上。|跟着手从遮住到被照到的位置变化记 expose skin to sunlight。|illustration
compose|com · pose|com 是“一起”，pose 是“放”。|男子在钢琴旁，一手试弹，面前有待写的乐谱。|把一个个音先弹出来，再按顺序写成曲子，记 compose music。|illustration
composition|com · pos · ition|com 是“一起”，pos 是“放”，-ition 把组合过程或作品变成名词。|大罐子从下到上分别装着石、沙、土和植物。|逐一指出其中有什么、按什么比例放到一起，就是它的 composition。|illustration
oppose|op · pose|op 想成“对面”，pose 是“放”。|几个人牵成一排站在施工设备与树林之间，手朝设备伸出。|用面对机器表示不让工程继续的姿势，记 oppose the project，反对这个项目。|illustration
opposite|op · pos · ite|op 是“对面”，pos 是“放”，-ite 连起来记。|两名背包者在岔路处背对背前进，一个向左，一个向右。看路线从同一点往背离的两头伸开。|一个朝左、另一个朝右 → opposite（相反的）|illustration
propose|pro · pose|pro 是“向前”，pose 是“放”。|人物指着桌上的城镇模型，几位听众面朝着他。|若他把某项建设办法拿出来请众人考虑，记 propose a plan。|illustration
proposal|pro · pos · al|propose 去 e 接 -al，记成被摆出来讨论的方案。|一个人站在小镇模型边，其他人围坐，看他解释建议。|propose 是提出一个想法，proposal 是那项建议。用桌上仍等待大家讨论的方案来记。|illustration
dispose|dis · pose|dis 想成“分开、送走”，pose 是“放”。|有人把手中的物件投进专门标识的分类桶。|从自己手里把废物送到应去的地方，记 dispose of waste。|illustration
disposal|dis · pos · al|dispose 去 e 接 -al，记成处理或处置这件事。|工作人员把整只垃圾桶推向垃圾车倾倒处。|沿垃圾由存放到最终送走的流程，记 waste disposal。dispose of 是处置。|illustration
position|pos · ition|pos 想成“放”，-ition 把放下的地点或姿态记成名词。|女子把盆栽放到沙发旁的小桌上，正在调整它的位置。|看盆从手里挪到有灯的位置。The plant is in a new position 说的是它现在具体所在的地方。|illustration
deposit|de · posit|de 想成“向下”，posit 想成“放”。|租车窗口两侧的人正交接东西，一辆待骑的自行车停在外面。|借租车想象先付一笔押金，还车后退回。pay a deposit 说的是先交这笔保证金。|illustration
posture|post · ure|post 想成“摆放”，-ure 把摆出的样子记下来。|人在桌前写字，画面从侧面显示她背靠直椅、脚踩地面。|看写字时背、肩和腿的位置，把身体保持的坐姿记成 posture。|illustration
postpone|post · pone|post 是“在后面”，pone 想成“放”。|雨水打在窗外，一家人在门边把户外衣物收好。|原定今天出门，遇雨另约一天，就叫 postpone the outing。post- 带出时间往后。|illustration
impose|im · pose|im 想成“压到上面”，pose 是“放”。|通路前横着栏杆，守卫在一侧让背包客停下。|用通行受管理方强制加上的条件记 impose a restriction。|illustration
impact|im · pact|im 想成“冲到上面”，pact 想成“撞紧”。|儿童在新游乐场玩耍，成年人坐树下看，地方变得热闹。|借新增设施让多人开始到这里活动的变化记 a positive impact on the neighbourhood。|illustration
impress|im · press|im 想成“压进去”，press 是“按压”。|制作者端出装饰好的高蛋糕，桌边的人前倾去看。|把蛋糕摆上桌便让大家眼前一亮，可说 The cake impressed everyone。impress 表示让人留下鲜明好印象。|illustration
impression|im · press · ion|impress 是“留下印象”，-ion 把留下的痕迹变成名词。|来客走进门，主人端东西迎上去，近处摆着花和座椅。|把刚进门时看到的花、听到的招呼合成第一感觉，就是 a first impression。|illustration
express|ex · press|ex 是“向外”，press 是“压、挤”。|几人围坐听，正说话的女子边讲话边摊开手掌。|用语言和手势把心里的东西传出来，可说 express an opinion。express 是表达。|illustration
expression|ex · press · ion|express 是“表达”，-ion 指表达的内容或表现。|小孩举着心形物递向大人，大人蹲下来伸手接。|express 是表达，expression 可以是外显的情感。用递出心形物来表示感谢，就是 an expression of thanks。|illustration
depress|de · press|de 是“向下”，press 是“压”。|人物托腮望着大雨，桌边放着还没带出去的野餐篮。|想象雨取消了计划、心情沉下去，可以说 The weather depresses her。|illustration
depression|de · press · ion|depress 是“向下压”，-ion 表状态或结果。|一个人坐着低头，头上是阴云示意，另一人准备坐近。|用暗云象征持续低落的心情，联想到 depression。图中姿势不用于判断是否患病。|illustration
compress|com · press|com 是“向一起”，press 是“压”。|两只手把黄海绵往中间挤，水滴到水槽里。|从海绵原先蓬松到挤成更紧更小的一团，用 compress the sponge 记压缩。|illustration
progress|pro · gress|pro 是“向前”，gress 想成“迈步”。|孩子能从泳池边向前游，教练在池沿蹲着看。|借离开池边、自己划出一段来记 make progress in swimming。progress 指比原先多会了一点或做得更好。|illustration
gradual|grad · ual|grad 想成“台阶、一步”，-ual 表特点。|一排小苗沿同一条土带由矮到高，有的刚冒芽。|一格比一格只大一点，把这种慢慢增长叫 gradual growth。|illustration
graduate|grad · uate|grad 想成“台阶”，-uate 连起来记成走完一个阶段。|穿毕业袍戴学位帽的人拿着卷起的证书，背后是学校建筑。|用帽子和毕业证书认出 a university graduate。graduate 既能指完成学业的人，也能作动词表示毕业。|illustration
graduation|grad · uation|graduate 的词尾换成 -uation，把毕业这件事记成名词。|戴学位帽的学生在台上领证，台下有人拍手。|graduate 是完成学业，graduation 是毕业或毕业典礼。把证书从台上交到学生手中作为记忆动作。|illustration
degree|de · gree|gree 想成“一阶”，de 连在前面一起记。|穿学位袍的毕业生走上台，从校方人员手上接过卷起的文件。用完成高等学业得到的资格来记。|走上毕业台获得的学术资格 → degree（学位）|illustration
ingredient|in · gred · ient|in 是“进去”，gred 想成“迈步”，-ient 把走进去的成分记起来。|女子把切好的胡萝卜倒入锅，桌上还有分碗摆放的其他材料。|从倒进锅的一样追到其他准备下锅的东西，每种都叫 an ingredient。配方的材料就是好几种 ingredients。|illustration
aggressive|ag · gress · ive|ag 想成“朝着对方”，gress 想成“迈进”，-ive 表倾向。|狗贴近铁门向外警戒，外面的来客身体转离。|借不断冲门吠叫、似要冲向人的表现，记 aggressive behaviour。|illustration
congress|con · gress|con 是“一起”，gress 想成“迈步、走”。|许多人分席坐成半圆，主持人站在前方讲台。|借议员在固定厅堂审议和投票的场景记 Congress，即国会。|illustration
congratulate|con · grat · ulate|con 想成“一起”，grat 想成“高兴”，其余词尾连起来记动作。|一人拿花给穿学位服的毕业者，两人在户外面对面笑。|用送花祝贺毕业这一刻记 congratulate someone on graduating。congratulate 是对取得的好结果道喜。|illustration
connect|con · nect|con 是“一起”，nect 想成“系、绑”。|女子弯腰靠近桌上并排放着的电脑和投影机，墙上有投出的画面。|想让电脑上的画面送到投影机，就要把两台设备接在一起。con- 有「一起」的意思，connect the laptop to the projector 是连接这两台设备。|illustration
connection|con · nect · ion|connect 是“连接”，-ion 指连接这件事或连接关系。|画中跑者上方有发亮的脑部图样，线条把运动和脑图联系起来。|connect 是把两端接起来，connection 是形成的联系。用两处之间的线想运动与大脑活动的关系。|illustration
collect|col · lect|col 想成“一起”，lect 想成“挑、拿”。|孩子在海边挑出不同颜色的石子，已经把不少集中放在前面的木盘。|从岸边拾拢到同一木盘 → collect（收集）|illustration
collection|col · lect · ion|collect 是“收集”，-ion 记成收集到的一组东西。|玻璃柜中分层摆着贝壳、海星等物品，人物又放上一个。|collect 是收集，-ion 把聚起来的东西说成名词。每次多一件，最后整柜就是 a collection of shells。|illustration
select|se · lect|se 想成“分出来”，lect 想成“挑”。|女子在水果摊前举起一只桃，眼前还有许多颗可选。|先比较一筐果子，再挑出手里的这一只，记 select a peach。select 是挑选。|illustration
selection|se · lect · ion|select 是“选择”，-ion 把选择或选出的东西变成名词。|顾客在一大堆水果前左右拿起比较，拉着空购物篮。|select 是挑选，selection 是挑选过程或可选择的东西。a selection of peaches 可指摊位上可挑的一批桃。|illustration
elect|e · lect|e 想成“挑出来”，lect 是“选择”。|几个人在社区式会议里举手，前方站着一位候选人。|当参加者投票选她负责一项职务，就可以说 elect a leader。|illustration
election|e · lect · ion|elect 是“选举”，-ion 表整个过程。|人们排队到桌前，把写好的一张纸投进箱子。|elect 是选出，-ion 形成名词。多人投票来选负责人的活动就是 an election。|illustration
intelligent|intel · lig · ent|把 intel 想成“一眼看出里面的线索”，lig 想成“联系起来”，-ent 表特点。|孩子低头拼几何图块，旁边的大人睁大眼看着拼图。|用图块要转向、找空隙才能拼上的任务，联想 intelligent 指善于理解和解决问题。intelligence 是这种理解与判断的能力。|illustration
intelligence|intel · lig · ence|intelligent 的结尾换成 -ence，把聪明的能力记成名词。|孩子转动桌上的立体拼块，旁边三位大人等着看。|先判断形状能放在哪，再试着解出拼图，这种理解和解题能力就是 intelligence。intelligent 用来形容有这种能力。|illustration
different|dif · fer · ent|dif 想成“分开”，fer 想成“带”，-ent 表状态。|孩子两手各拿一只手套，一只颜色鲜明、带条纹，另一只深色，指头伸开。对比两边就能看出不同。|条纹和深色，两件不一样 → different（不同的）|illustration
difference|dif · fer · ence|different 的结尾换成 -ence，把不同之处记成名词。|两个杯子花纹很像，一个有把手，另一个看不到把手。找出相似物件之间只有这处不一样。|两只杯子是否有把手的区别 → difference（差异）|illustration
prefer|pre · fer|pre 想成“放在前面”，fer 想成“带”。|桌上蛋糕在一边，另一边是水果，人伸手去拿水果。两样都摆着，主动选择更喜欢的一样。|两种相比，手伸向更喜欢的水果 → prefer（更喜欢）|illustration
preference|pre · fer · ence|prefer 是“更喜欢”，-ence 把偏好的倾向变成名词。|女子向两种饮品中的一杯伸手，另一杯仍在旁边。|prefer 是更喜欢，preference 是显出的偏好。借选一杯留下另一杯来记。|illustration
refer|re · fer|re 想成“回去”，fer 想成“带”。|女子边讲话边把手向自行车的位置一指，同行者望过去。|若她谈话中提到那辆车，就可以说 refer to the bicycle。refer to 在这里表示提及某人或某物。|illustration
reference|re · fer · ence|refer 是“参考、提及”，-ence 把所指向的资料或关系记成名词。|演说者讲到一处时向坐在听众中的人伸手。|假如台上顺带提起那位听众或她的工作，便可说 make a reference to her work。|illustration
transfer|trans · fer|trans 是“跨过去”，fer 是“带”。|女子倾斜大锅，把食物从锅口倒向台面上的绿色容器。|trans- 提示跨过去，fer 和搬运有关。跟着食物从原来的锅到新容器，记 transfer food from one container to another。|illustration
transformation|trans · form · ation|trans 想成“换到另一种”，form 是“形状”，-ation 表过程。|枝条下挂着蛹，一只橙黑相间的蝴蝶在旁张开翅膀。|从蛹到有翅的蝴蝶，连 form（形态）都变了，用 transformation 记彻底的变化。|illustration
reform|re · form|re 想成“重新”，form 是“形状、形式”。|大厅改为用排队栏杆指引，职员把来客分别导向柜台。|re- 表示再，form 是形成。重新安排服务流程以解决旧问题，可以说 reform the system。|illustration
inform|in · form|in 想成“装进脑中”，form 想成“成形的信息”。|窗口后的人指向刚驶来的车，带行李的人顺着手转头。|从不知道车在哪到知道该去哪上车，记 inform the passenger。inform 是告知对方需要的信息。|illustration
information|in · form · ation|inform 是“告知”，-ation 把告知的内容变成名词。|游客围着立体地形图，有人指给他们看道路和山谷。那些能告诉他们怎么走的内容是 information。|地图告诉人的路线和地形 → information（信息）|illustration
uniform|uni · form|uni 是“一个、统一”，form 是“形状、样式”。|三名搬运员穿相同颜色、相近剪裁的衣帽，在车边分工接箱。用可以认出属于同一工作队伍的穿着记。|同一队的人穿同样款式 → uniform（制服）|illustration
form|form|把 form 想成一个让东西成形的模具。|小孩向天上指，大片云在其他云旁弯成似兔子的样子。把看出的特定轮廓和样式叫一种 form。|同样是云，能呈现不同的形态 → form（形式、类型）|illustration
format|form · at|先认出 form“形式”，at 连起来记成统一的版式。|两块屏幕展示同类相片，一个是多列图阵，另一个排成竖页。|内容相近、呈现方式不同，每一种安排叫 a format。|illustration
formation|form · ation|form 是“形成”，-ation 表过程或成形的结果。|草丛间的水面变硬，冰上有从中心展开的细晶纹。|form 是形成，-ation 把自然变化做成名词。借水面结冰记 the formation of ice。|illustration
immigration|im · migr · ation|im 想成“进来”，migr 想成“迁移”，-ation 表过程。|一家人拿着行李箱走进新屋，旁边有搬来的箱子。|如果他们为长期居住而迁入另一个国家，这一过程就是 immigration。migrate 是迁移。|illustration
migrate|migr · ate|migr 想成“迁、移动住处”，-ate 表动作。|成群鸟在山谷上方沿同一方向飞，下面有雪地和远水。|顺着队列想季节变化时往合适地区飞，Birds migrate。|illustration
migration|migr · ation|migrate 去 e 接 -ion，记整个迁移过程。|提箱的一家人走过村舍，方向是远处楼群的城市。|借从原住处迁去城市长期生活的路线记 rural-to-urban migration。|illustration
emigrate|e · migr · ate|e 想成“出去”，migr 想成“迁居”，-ate 表动作。|旅客带着行李沿舷梯登船，有人在码头挥别。|e- 提示向外，migrate 是迁移。若人离开本国去国外定居，就是 emigrate。|illustration
cooperate|co · operate|co 是“一起”，operate 想成“做事、操作”。|两人各托着一块大石板一端，共同抬向花圃。|co- 是共同，operate 是做事。分担重量抬到正确位置就是 cooperate。|illustration
cooperation|co · oper · ation|co 是“一起”，oper 想成“工作”，-ation 表过程。|几个人在树林里一齐用力抬动一棵倒下的树。|把每个人同时向同一方向用力连起来，记 cooperation，也就是合作。|illustration
interrupt|inter · rupt|inter 是“在中间”，rupt 想成“打断、破开”。|两人面对面谈话，一人还在做手势，另一人已经伸手插话。|把说话想成一条还没走完的线，中途被切断就是 interrupt。rupt 有破开的意象，别人在说时插进来就是打断。|illustration
interruption|inter · rupt · ion|interrupt 是“中断”，-ion 指中断这件事。|家人坐沙发读书，孩子和狗这时从另一处凑过来。|把读书的连续过程想成被中途打断，记 an interruption。|illustration
erupt|e · rupt|e 是“向外”，rupt 是“破开”。|火山口一股红热的熔质和灰突然冲向天。|从山口内部冲出到空中，用 The volcano erupts 来记火山喷发。|illustration
eruption|e · rupt · ion|erupt 是“喷发”，-ion 指喷发事件。|火山口往上喷火光、灰烟，红色岩浆沿两侧下流。|erupt 是猛地喷出，eruption 是这一事件。沿锥体找到物质突然喷出的地方来记。|illustration
disrupt|dis · rupt|dis 是“分开、打散”，rupt 是“破开”。|倒树横在铁路上，前方的火车已停住，路边有人察看。|打断原本按时前进的运行，记 A fallen tree can disrupt rail services。|illustration
uncomfortable|un · comfort · able|un 是“不”，comfort 是“舒适”，-able 连起来记状态。|背包客坐到长凳上，一手撑腰，眉头皱起。|comfortable 是身体觉得舒服，un- 让它变为相反感受。用扶腰调整坐姿的动作记 feel uncomfortable。|illustration
disappear|dis · appear|dis 想成“离开、消失”，appear 是“出现”。|湖上雾已经把远处船遮得只剩一点轮廓。再一厚些，原本可见的船就会不见。|dis-（离开）+ appear（出现）→ disappear（消失）|illustration
discover|dis · cover|dis 想成“拿开”，cover 是“盖子、覆盖”。|背包人拨开叶丛，眼前露出原本被遮住的瀑布。瀑布早就在那里，直到现在才被看见。|走出树丛，第一次看见瀑布 → discover（发现）|illustration
uncover|un · cover|un 想成“解除”，cover 是“覆盖”。|工人掀起木地板，底下露出正在漏水的管子。|cover 是盖住，un- 把盖住的动作反过来。揭开遮挡后找出漏点，就是 uncover the problem。|illustration
encourage|en · courage|en 想成“给里面装上”，courage 是“勇气”。|成人蹲到孩子一样高，在泳池边抬手同戴泳帽的孩子交谈。|courage 表示勇气，en- 带出给予。用教练让孩子更有信心下水记 encourage someone。|illustration
discourage|dis · courage|dis 想成“拿走”，courage 是“勇气”。|人物在门里看见外面下大雨，自行车仍停在外面。|如果雨让人打消骑车的念头，The rain discouraged him from cycling。|illustration
empower|em · power|em 想成“给……装上”，power 是“力量、权力”。|轮椅使用者沿带扶手的斜坡自己上到门口，迎接者站在上面。|改掉台阶阻挡，使原来不能独自进门的人能自行进门，用 empower 记赋予行动能力。|illustration
enlarge|en · large|en 想成“使它变成”，large 是“大”。|桌上人物拿着一张小照片，墙上有同一只狗的放大画面。|large 是大，en- 引出使变成。小照片变大版就是 enlarge a photo。|illustration
enrich|en · rich|en 想成“使它变得”，rich 是“丰富、富有”。|孩子往有房屋、树木和小溪的模型上再添一些小物件。|每补一处原来没有的小景，模型就多一层细节，用 enrich the scene 记使内容更丰富。|illustration
overlook|over · look|over 是“越过上面”，look 是“看”。|桌上留着一串钥匙，人物提起箱子已经走向门口。|目光跟着人出了门，忘了查看桌上钥匙，记 overlook the keys。这里 overlook 表示疏忽漏看。|illustration
overload|over · load|over 是“超过”，load 是“负荷、装载”。|手推车上箱包叠得很高，人正在努力让车维持平衡。|over 是超过，load 是负载。装到车难以承受就叫 overload the cart。|illustration
overtime|over · time|over 是“超出”，time 是“时间”。|夜色透过办公窗，许多桌已熄灯，还有一人在台灯下工作。|over 提示超过，time 是时间。正常时段过去后仍在干，可说 work overtime。|illustration
outcome|out · come|out 是“出来”，come 是“来”。|园丁从菜畦出来，手里有满满一篮新收下的蔬菜。|把照料、浇水等在前的工作与收成直接连起来，记 the outcome of the work。|illustration
income|in · come|in 是“进来”，come 是“来”。|做陶器的人伸手接过递来的钱，桌上还放着陶壶和碗。|用 in 和 come 的顺序记法，把卖陶器换来的钱想成「进到手里」。做这份工作赚的钱就是 income。|illustration
correct|cor · rect|cor 想成“把它合回去”，rect 想成“直、正”。|孩子把小块放进拼图留出的缺口，大人坐在一旁看着。小块的边形与空位对应，放对了可以说 correct。|拼图块对上预留的位置 → correct（正确的）|illustration
library|libr · ary|libr- 源自拉丁语 liber「书」，librarian 是在 library 里管理图书的人。用两词里共同的 libr- 想起一排排书。|女孩站在柜台前，柜台两边是一排排高书架，还有人在桌边读书。用这个「有许多书，也能借阅」的地方记 library。|书架和借阅柜台 → library（图书馆）|illustration
bedroom|bed · room|bed 是“床”，room 是“房间”。|画中央是一张铺着被子的床，边上有衣柜，床前还有拖鞋。把床当作辨认这个房间的线索。|bed（床）+ room（房间）→ bedroom（卧室）|illustration
paint|paint|把 paint 的整词贴到颜料罐上，抓住“蘸一下、涂上去”的动作。|蓝色凳子旁有一只开盖的罐子，刷头和垫布上都沾了蓝色。用罐里这种给表面上色的材料记名词 paint。|刷子蘸的那罐蓝色材料 → paint（油漆、颜料）|illustration
use|use|把 use 想成工具开关上的启动标签。|看剪刀和礼盒上的缎带。她把剪刀派上用场，用它剪缎带，这个动作可以说 use the scissors。|拿工具来做一件事 → use（使用）|illustration
cut|cut|把字母 t 想成一把落下的刀，整个 cut 配合咔嚓的切断声记。|刀锋落在苹果上，砧板左边已经有几片切开的苹果。把完整的果子用刀分开，就是 cut。|用刀把苹果分成片 → cut（切）|illustration
wake|wake|把 wake 想成闹钟上的“叫醒”按钮，和张开眼的动作一起记。|女孩在床上坐起来，伸开双臂，窗外有日光，猫还趴在被子上。从躺着睡，到坐起来活动，就是 wake up。|从睡着变成醒着 → wake（醒来）|illustration
juice|juice|把 juice 的整词写在榨汁机出口，盯住水果变液体的过程。|双手挤着半个橙子，橙黄色的液体正滴进杯子。玻璃杯里接的是橙汁。|橙子挤出的液体 → juice（果汁）|illustration
really|real · ly|real 是“真的”，-ly 把它变成表达程度或判断的词。|围着围巾、戴着毛线帽的孩子抱紧双臂，站在结冰的水边。说 It’s really cold，就是用 really 加强 cold 的程度。|冷得抱紧双臂 → really cold（非常冷）|illustration
river|river|把 river 的整词沿着一条弯曲蓝线写，连着水流记。|水从石桥下面穿过，两岸有草，近处几只鸭子正浮在水面。沿两岸之间的水道往远处看，可以认出一条河。|有两岸、在桥下流过的水道 → river（河）|illustration
horse|horse|把 horse 的整词挂在马鞍旁，和蹄声一起记。|草地上的棕色动物长着长鬃和长尾，旁边的人正伸手碰它的背。这是马。|草地上有鬃毛、长尾的动物 → horse（马）|illustration
lunch|lunch|把 lunch 想成中午饭盒上的大标签。|两个人在明亮的户外坐着吃饭，桌上摆着盘子和沙拉。把这顿白天吃的正餐和 midday meal 连起来记。|白天坐下来吃的一顿正餐 → lunch（午餐）|illustration
tall|tall|把 tall 开头的 t 想成高高伸出的身影，其余字母站在脚边。|门口两个人并排站着。左边那个人的头接近门框上缘，比右边的人高出一截。看垂直向上的差距，记 tall。|人的头在同一参照物上更高 → tall（高的）|illustration
coat|coat|把 coat 想成包在衬衣外面的一层外壳，整词放在衣领标签上。|门外是雪，屋里的人正在穿一件盖到腿上的橙色衣服。这件套在里面衣服外面的是 coat。|外穿又盖过腰的大衣 → coat（外套、大衣）|illustration
fast|fast|把 fast 想成加速键上的单词，按下后画面立刻快进。|同一条路上，一个人步行，另一个骑自行车，骑车人的围巾被带向身后。把两种移动速度放在一起看。|骑车比步行走得快 → fast（快速的）|illustration
quickly|quick · ly|quick 是“快的”，-ly 让它描述动作怎样发生。|女孩俯身追前面滚动的球，双腿分开跑，头发甩向身后。用 quickly 说明她追球时动作做得很快。|quick（快的）+ -ly（怎样做）→ quickly（很快地）|illustration
activity|act · iv · ity|act 是“行动”，-ity 把动作和活跃状态变成名词。|桌上摆着泥坯和碗，几个大人和孩子正在一起动手做陶艺。做陶艺是这群人正在参加的 activity。|act（做）→ 大家正在做的事 → activity（活动）|illustration
without|with · out|with 是“带着”，out 是“在外面”，联想把原本带着的东西留在外面。|门外的人用手摸口袋，钥匙却还放在门内的小桌上。图上把人和他缺少的东西放在门的两边。|人在门外，钥匙没带 → without（没有、不带）|illustration
picture|pict · ure|pict 想成“画”，-ure 把留下来的画面记成东西。|孩子双手举起有海岸和屋子的画，下面桌上还有画笔和颜料。这些风景被画进纸里，成了一张 picture。|纸上保留下来的海岸风景 → picture（图画）|illustration
nothing|no · thing|no 是“没有”，thing 是“东西”。|冰箱门打开，里面的架子一层层都空着。想找吃的，却连一样也没有。|no（没有）+ thing（东西）→ nothing（什么也没有）|illustration
worker|work · er|work 是“工作”，-er 是“做这件事的人”。|戴护目镜的人坐在工作台前，手里拿着零件和工具，桌面还有待加工的金属件。用正在做活的人记 worker。|work（工作）+ -er（做的人）→ worker（工人）|illustration
rainy|rain · y|rain 是“雨”，-y 想成“带着这种特点”。|黄色伞下的人走在湿路上，地上有水洼，还照得出伞下的人影。这些线索说明画的是个下雨天。|rain（雨）+ -y（带有这种特征）→ rainy（下雨的）|illustration
skirt|skirt|把 skirt 的整词沿裙摆写一圈，和展开的轮廓一起记。|站在椅子旁的人提起蓝色衣物的一角。它从腰间垂下，向下展开成一整片裙摆。|从腰间垂下的蓝色裙摆 → skirt（裙子）|illustration
arrive|ar · rive|rive 联想 river“河”，ar 想成“靠过去”；整词想成船靠到目的地。|列车停在站台，拿着包的乘客正从车门下来，有人张开手迎接他。看到走完一程、踏上目的地站台的时刻。|从车上下来，已经到了站 → arrive（到达）|illustration
teacher|teach · er|teach 是“教”，-er 是“做这个动作的人”。|大人坐在树旁举起植物，孩子们围坐，有人伸手举手。正在带他们认识植物的大人就是 teacher。|teach（教）+ -er（做的人）→ teacher（教师）|illustration
writer|writ · er|write 是“写”，去掉末尾 e 接 -er。|人物坐在堆着草稿和书的桌子前，把内容写进本子，已经改过的纸团放在旁边。用持续写作和改稿的人记。|writ(e)（写）+ -er（人）→ writer（作家）|illustration
reader|read · er|read 是“读”，-er 是“做这个动作的人”。|扶手椅里的人把一本书摊在膝上，目光落在纸页上。看在做读书这件事的人。|read（阅读）+ -er（人）→ reader（读者）|illustration
driver|driv · er|drive 是“驾驶”，去 e 接 -er。|公交车前排，穿制服的人双手扶方向盘，客人都坐在身后。管着车怎样行驶的那一位是 driver。|drive（开车）+ -er（做的人）→ driver（司机）|illustration
singer|sing · er|sing 是“唱”，-er 是“做这个动作的人”。|舞台上有人弹钢琴，穿长裙的人站在话筒前。话筒前用嗓音表演的是 singer。|sing（唱歌）+ -er（表演的人）→ singer（歌手）|illustration
dancer|danc · er|dance 是“跳舞”，去 e 接 -er。|舞台上人用一只脚踮起，另一只腿和长裙从侧边伸开，胳膊也举起。指正用身体姿势表演的这个人。|dance（跳舞）+ -er（人）→ dancer（舞者）|illustration
farmer|farm · er|farm 是“农场”，-er 想成“在这里干活的人”。|戴帽的人提着桶在谷仓边喂鸡，远处围栏围住了农地。用他在农场做的事来记 farmer。|farm（农场）+ -er（从事的人）→ farmer（农民）|illustration
gardener|garden · er|garden 是“花园”，-er 是“照料这里的人”。|戴手套的人在花坛里翻土种苗，附近已有成片花和叶。指在这片花园里动手照料植物的人。|garden（花园）+ -er（人）→ gardener（园丁）|illustration
cleaner|clean · er|clean 是“清洁”，-er 可以是执行者，也可以是干这件事的用品。|室内大厅有人握着拖把拖亮地砖，附近停着装清洁用品的小车。用负责打理干净的人记。|clean（打扫）+ -er（人）→ cleaner（清洁工）|illustration
manager|manag · er|manage 是“管理”，去 e 接 -er。|店里有人在整理商品，中央的人拿记录板看货架、打手势安排。用负责店里事务的人记 manager。|manage（管理）+ -er（人）→ manager（经理）|illustration
designer|design · er|design 是“设计”，-er 是“做这件事的人”。|工作桌上有布、剪刀和图样，人物在假人身上调整红裙的形状。把确定服装外形的工作和人连起来。|design（设计）+ -er（人）→ designer（设计师）|illustration
painter|paint · er|paint 是“画、涂刷”，-er 是“做这件事的人”。|画架上有一幅水果画，人物正把笔尖朝画布放去，旁边颜料和果盘都在。看把真实物件画出来的人。|paint（画）+ -er（人）→ painter（画家）|illustration
scientist|scien · tist|scien 联系 science“科学”，-tist 想成“从事研究的人”。|带实验衣的人通过显微镜看样本，旁边还放玻璃器皿和培养皿。用做科学观察与实验的人记。|science（科学）+ -ist（从业者）→ scientist（科学家）|illustration
artist|art · ist|art 是“艺术”，-ist 想成“从事它的人”。|戴帽的人在画架前拿着笔，画布上的色块对着眼前的沿水街景。看这个把景色做成作品的人。|art（艺术）+ -ist（从事者）→ artist（艺术家）|illustration
journalist|journal · ist|journal 想成“记录事情的刊物”，-ist 是“从业的人”。|户外一人举着话筒采访路人，身边的摄像机正对着他们。|journal 可以联系新闻记录，-ist 指从事某类工作的人。拿话筒提问、收集材料的这位就是 journalist。|illustration
pianist|pian · ist|piano 是“钢琴”，去 o 接 -ist。|舞台上一个人坐在大钢琴旁，双手伸到键盘位置。|piano 是钢琴，-ist 指做事的人。图中用双手弹键的人就是 a pianist。|illustration
musician|music · ian|music 是“音乐”，-ian 想成“从事这个领域的人”。|台上穿长裙的人一手握琴，一手拉弓，观众都朝她看。把在演奏音乐的这一位记下来。|music（音乐）+ -ian（人）→ musician（音乐家）|illustration
visitor|visit · or|visit 是“拜访”，-or 是“做这个动作的人”。|背包客走进摆有雕塑的大厅，入口工作人员转身迎接。用临时到这里参观的人记 visitor。|visit（到访）+ -or（人）→ visitor（访客）|illustration
tourist|tour · ist|tour 是“游览”，-ist 想成“参与的人”。|带背包的人停在观景路边，举起相机对着远处的城堡拍照。把从别处来游览景点的人记住。|tour（游览）+ -ist（人）→ tourist（游客）|illustration
actor|act · or|act 是“表演”，-or 是“做这个动作的人”。|幕布打开，披斗篷戴王冠的人站在聚光灯里，正伸手表演。图里的人是在扮演人物。|act（表演）+ -or（从事者）→ actor（演员）|illustration
actress|act · ress|act 是“表演”，-ress 帮你锁定女性角色。|帷幕里一位穿长礼服的女子伸臂扮演角色，下面是来看演出的观众。看是在舞台上表演的人。|act（表演）→ actress（女演员）|illustration
director|direct · or|direct 是“指导、指挥”，-or 是“执行者”。|人物坐在会议桌中间，正朝周围几位开口和比画，大家转头听。用对工作定方向、作决策的人记 director。|direct（指导）+ -or（人）→ director（主管）|illustration
operator|operat · or|operate 是“操作”，去 e 接 -or。|戴安全帽的人坐在驾驶室里握着操纵杆，窗外吊着一根钢梁。|从操纵杆追到钢梁的移动，operate 这台起重机的人就是 operator。|illustration
generator|generat · or|generate 是“产生”，去 e 接 -or。|夜里小屋窗内亮灯，房外橙色设备有电线接向屋边。|generate 表示产生。假设屋内的电由这台机子供给，图中橙色设备就是 generator。|illustration
printer|print · er|print 是“打印”，-er 可以指执行这个功能的机器。|桌边的机器从平口吐出带海景的纸，使用者伸手接。把电子内容做成纸页的设备是 printer。|print（打印）+ -er（机器）→ printer（打印机）|illustration
computer|comput · er|compute 是“计算”，去 e 接 -er。|人物坐在显示器和键盘前，手正放在输入设备上。把能处理信息、再在屏幕上显示结果的整套机器记住。|用键盘输入、从屏幕看结果 → computer（计算机）|illustration
calculator|calculat · or|calculate 是“计算”，去 e 接 -or。|桌上摊着记账纸和零钱，人物用手指连续按一块有小键的设备。用能帮人快速算出数的小机器记。|calculate（计算）+ -or（装置）→ calculator（计算器）|illustration
airport|air · port|air 是“空中”，port 想成“交通工具停靠的港”。|几个人提着行李隔着大窗户看飞机，窗外是停机坪。等飞机、上下飞机的这个地方就是 airport。|air（航空）+ port（供出发抵达的一站）→ airport（机场）|illustration
seaport|sea · port|sea 是“海”，port 是“港口”。|港湾里有集装箱船，岸上的起重机向甲板吊运箱货。|sea 是海，port 是港。海运船只靠岸装卸的地点就是 seaport。|illustration
classroom|class · room|class 是“班级、上课”，room 是“房间”。|学生在成排座位上看，老师拿地球仪站在黑板前。能开一堂课的这间房是 classroom。|class（班级、课）+ room（房间）→ classroom（教室）|illustration
bathroom|bath · room|bath 是“洗澡”，room 是“房间”。|镜子下有洗手池，屋里还有浴缸和用玻璃隔开的淋浴区。把洗澡设备所在的那间屋子认成 bathroom。|bath（洗澡）+ room（房间）→ bathroom（浴室）|illustration
notebook|note · book|note 是“笔记”，book 是“本子、书”。|空白的线圈本摊在台灯下，边上有支铅笔。拿它写下零散的想法和记录。|note（笔记）+ book（本子）→ notebook（笔记本）|illustration
textbook|text · book|text 想成“课文、教学正文”，book 是“书”。|桌上摊着大开本书，页面有按主题排列的植物图，旁边还有显微镜。借课堂用它系统学习某门课程记。|text（课程文字）+ book（书）→ textbook（教科书）|illustration
bookshelf|book · shelf|book 是“书”，shelf 是“架子上的搁板”。|人物站到高书架前，把手伸向排着书的一层，下面还有许多同样的搁板。指专门放书的一层架。|book（书）+ shelf（架板）→ bookshelf（书架）|illustration
bookshop|book · shop|book 是“书”，shop 是“商店”。|书架排满了书，有人把一摞书拿到柜台，柜台后的人正接过来。用售书柜台提示这个地方是书店。|book（书）+ shop（商店）→ bookshop（书店）|illustration
homework|home · work|home 是“家”，work 是“要做的事”。|餐桌一边有碗和杯子，孩子在自家桌边翻着练习页写字，书包在旁。学校交待的任务现在带回家做。|home（家）+ work（任务）→ homework（家庭作业）|illustration
housework|house · work|house 是“房子、家屋”，work 是“工作”。|客厅一人推着吸尘设备清扫地面，另一人整理衣服和篮子。把照料屋内环境的一组事务记住。|house（家）+ work（要做的事）→ housework（家务劳动）|illustration
workplace|work · place|work 是“工作”，place 是“地方”。|窗边办公区里，有人在电脑前坐着，也有人在会议桌旁。|work 是工作，place 是场所。把办公桌、电脑和会议桌都框在一起，整个用于工作的地方就是 a workplace。|illustration
worldwide|world · wide|world 是“世界”，wide 是“广的”。|地球周围画出不同地方的种植、工作和生活场面。|world 是世界，wide 表示范围广。让视线从地球的一侧转到另一侧，记 worldwide 表示遍及世界的。|illustration
sunlight|sun · light|sun 是“太阳”，light 是“光”。|阳光穿过低窗落在木地板上，猫躺在那一条暖色光带里。|sun 加 light 就是太阳照来的光。地板亮处和椅子的影子把光线画出来，记 The cat is lying in the sunlight。|illustration
sunrise|sun · rise|sun 是“太阳”，rise 是“升起”。|太阳刚从远山背后探出，橙光沿湖面拉成长条。|sun 是太阳，rise 是升起。太阳从地平线上露出来的这一刻就是 sunrise。|illustration
sunset|sun · set|sun 是“太阳”，set 想成“落下、安放”。|海边天色由亮转暖，橙色太阳已经只有上半轮在水平线以上。看圆盘渐渐落到海平面以下。|sun（太阳）+ set（落下）→ sunset（日落）|illustration
moonlight|moon · light|moon 是“月亮”，light 是“光”。|圆月的光在湖面拉成银色长带，小船停在岸边。|moon 是月亮，light 是光。从夜空一路追到照亮水面的小片光，就是 moonlight。|illustration
raincoat|rain · coat|rain 是“雨”，coat 是“外套”。|孩子头顶套着黄色连帽外衣，两只手露出来，雨点落在衣服和水洼上。是外套挡住了打下来的雨。|rain（雨）+ coat（外套）→ raincoat（雨衣）|illustration
toothbrush|tooth · brush|tooth 是“牙齿”，brush 是“刷子”。|手里有个长柄小工具，一端排着短刷毛，下面就是洗手池。认出把刷毛伸进嘴清洁牙齿的工具。|tooth（牙）+ brush（刷子）→ toothbrush（牙刷）|illustration
toothpaste|tooth · paste|tooth 是“牙齿”，paste 是“糊状物”。|一只手拿着牙刷，另一只手把一条膏体从管子里挤到刷毛上。看被挤出来的膏体。|tooth（牙）+ paste（膏）→ toothpaste（牙膏）|illustration
handbag|hand · bag|hand 是“手”，bag 是“包”。|人坐着把带拎绳的包摊开，里面装着眼镜等随身小物。看这只可用手拎着走的包。|hand（手）+ bag（包）→ handbag（手提包）|illustration
headache|head · ache|head 是“头”，ache 是“疼”。|坐沙发的人用手按住两侧太阳穴，眼睛微闭，眉头紧皱。看手扶的是头，感到的则是痛。|head（头）+ ache（疼痛）→ headache（头痛）|illustration
football|foot · ball|foot 是“脚”，ball 是“球”。|球员正用脚踢球，球朝球门飞，守门员伸手去扑。看「用脚踢球进门」的运动。|foot（脚）+ ball（球）→ football（足球运动）|illustration
basketball|basket · ball|basket 是“篮子”，ball 是“球”。|跑道旁的球场上，有人跳起来把球送到篮筐边，其他球员看着球。用打进篮筐的球赛来记。|basket（篮筐）+ ball（球）→ basketball（篮球运动）|illustration
volleyball|volley · ball|volley 想成“未落地就击回”，ball 是“球”。|沙地球场上，队员在高网两侧同时跳起来，伸手击打空中的球。用用手隔网击球的比赛来认。|用手把球打过高网 → volleyball（排球运动）|illustration
keyboard|key · board|key 想成“一颗颗按键”，board 是“板”。|显示器前的手指放在一行行小键上，旁边另有鼠标。看用来按键输入文字的板。|key（键）+ board（板）→ keyboard（键盘）|illustration
supermarket|super · market|super 想成“超大的”，market 是“市场”。|购物者推着车在过道上走，左边是新鲜蔬果，右边是整排包装食品。能在同一处自选许多商品的是 supermarket。|super（大的）+ market（市场）→ supermarket（超市）|illustration
underground|under · ground|under 是“在下面”，ground 是“地面”。|剖面图上街道和房屋在最上面，车和车位分布在街道下好几层。抓住所在位置低于地面。|under（在下）+ ground（地面）→ underground（地下的）|illustration
policeman|police · man|police 是“警察”，man 是“男子”。|身穿制服的男子站在斑马线上，一手示意车停下，让背书包的孩子过街。这个指挥交通的人就是 policeman。|police（警察）+ man（男子）→ policeman（男警察）|illustration
upstairs|up · stairs|up 是“向上”，stairs 是“楼梯”。|孩子踩在台阶上，楼梯的扶手一路斜向画面高处。顺着台阶往上走，就是 go upstairs。|up（往上）+ stairs（楼梯）→ upstairs（往楼上）|illustration
postcard|post · card|post 想成“邮寄”，card 是“卡片”。|海边的红邮筒前，有人拿着一张画有风景的硬卡片，要把它投进去。把可邮寄的风景卡记成 postcard。|post（邮寄）+ card（卡片）→ postcard（明信片）|illustration
writing|writ · ing|write 是“写”，去掉 e 接 -ing，把注意力放在持续进行的动作上。|桌面摆着摊开的本子，坐着的人一手扶纸、一手落笔。重点看笔在纸上留下内容的过程。|writ(e)（写）+ -ing（动作）→ writing（书写）|illustration
reading|read · ing|read 是“读”，-ing 把读的过程记成一项活动。|女孩蜷坐在橙色扶手椅里，双手摊开一本书，眼睛朝向书页。看的是她正在做的动作。|read（读）+ -ing（活动）→ reading（阅读）|illustration
waitress|wait · ress|wait 在这里想成“侍候、服务”，-ress 提醒你这是女性。|桌旁戴围裙的人正把一盘菜放到客人面前。用她在餐桌旁上菜的工作来记 waitress。|waiter 的服务工作 + 女性后缀 -ess → waitress（女服务员）|illustration
something|some · thing|some 是“某个、一些”，thing 是“东西、事情”。|孩子把手伸进一个有叶片图案的袋子里，袋口只露出一点东西，一时还看不清是什么。|some（某个）+ thing（物）→ something（某样东西）|illustration
holiday|holi · day|holi 联想 holy“神圣的”，day 是“一天”。|海滩上撑着遮阳伞，大人靠着椅子休息，孩子在沙地上玩。把这段放下日常工作和学习的时间记成 holiday。|海滩上休息和玩耍的一段假期 → holiday（假期）|illustration
lucky|luck · y|luck 是“好运”，-y 想成“带着这种特点”。|人刚赶到公交车门边，一只脚已经踏上台阶，门还开着。把「刚好赶上」这一刻记成 lucky。|及时赶上还没关门的公交车 → lucky（幸运的）|illustration
yourself|your · self|your 是“你的”，self 是“自己”。|人坐在镜子前，镜里看到的还是她本人。把自己放到画中这个位置，镜中看到的「你自己」就是 yourself。|your（你的）+ self（自己）→ yourself（你自己）|illustration
student|stud · ent|stud 联系 study“学习”，-ent 想成“做这件事的人”。|教室里，课桌上摊着书，坐在桌后的人举手看向站着的老师。正在课堂上学习的人是 student。|study（学习）→ 正在学习的人 student（学生）|illustration
aeroplane|aero · plane|aero 想成“空气”，plane 想成“展开的平面机翼”。|跑道上方的大飞机机头抬起，两翼展开，下面还能看见起落架。用离开跑道升空的整架飞行器记 aeroplane。|从跑道升空的有翼交通工具 → aeroplane（飞机）|illustration
exciting|excit · ing|excite 是“使兴奋”，去 e 接 -ing，表示能引起这种感受的。|跑道边的观众举起双手，运动员正冲向终点线。让观众激动地站起来挥手的这场比赛，就是 exciting。|excite（使激动）+ -ing（能带来这种感受）→ exciting（令人兴奋的）|illustration
sometimes|some · times|some 是“某些”，times 是“时候、次数”。|桌上大多数碗里装着同样的食物，只有靠近她手边的那一份换成了有叠层的点心。借这一份特例来记「有时会换一种」。|许多次里有少数几次不同 → sometimes（有时）|illustration
newspaper|news · paper|news 是“新闻”，paper 是“纸”。|戴眼镜的人在桌边双手摊开很大的纸页，版面排着多张照片。用这份印在纸上翻阅的新闻记 newspaper。|news（新闻）+ paper（纸）→ newspaper（报纸）|illustration
thursday|thurs · day|Thursday 的 Thurs- 联系北欧雷神 Thor 对应的古英语神名，day 是「日」。|手指点着横排七格中的第四格。按这幅图从星期一开始数，第四天是 Thursday。|一周从周一数到第四格 → Thursday（星期四）|illustration
tuesday|tues · day|Tuesday 的 Tues- 源自古英语的神名 Tīw，day 是「日」。|手指点在七列里的第二列。按从星期一开始的顺序看，第二天就是 Tuesday。|从周一数到第二列 → Tuesday（星期二）|illustration
sunday|sun · day|Sun 是太阳，day 是日，Sunday 的旧名就是「太阳之日」。|大人和孩子围着院子里的桌子吃饭，旁边放着自行车。把这段轻松的家庭时光与 Sunday 连在一起记。|一家人院中聚餐的周日画面 → Sunday（星期日）|illustration
australian|australi · an|Australia 是“澳大利亚”，去末尾 a 接 -an，表示相关的人或事物。|画上有澳大利亚的轮廓，树下还有袋鼠和考拉。先认出 Australia，再用 Australian 描述与这个地方有关的事物。|Australia（澳大利亚）+ -an（与之有关）→ Australian（澳大利亚的）|illustration
japanese|japan · ese|Japan 是“日本”，-ese 把国家连到居民、语言和相关事物。|樱花下有拱桥、水池和木屋，画的是一座日式庭园。用 Japanese garden 把「日式的」和这种画面连起来。|Japan（日本）+ -ese（所属关系）→ Japanese（日本的）|illustration
clothes|cloth · es|cloth 是布，clothes 是穿在身上的衣服，clothing 可统称衣物。|孩子一手举起衬衫，另一手举起毛衣，背后的衣柜里还挂着许多件。clothes 指这一类可以穿的东西。|衬衫、毛衣和衣柜里的衣物 → clothes（衣服）|illustration
strong|strong|用 strong 和 strength「力量」互相提醒，同一个「有力」的概念，有形容词和名词两种写法。|两个人抬着一张大沙发。看他们怎样用身体和手臂托住沙发的重量，用这个用力的动作记 strong。|能用力抬重物 → strong（强壮的、有力的）|illustration
body|body|把 body 写成衣架上的四个字母，再给衣架添上躯干和四肢。|站在垫子上的人把双臂展开，双腿也分开站稳。从头到脚的整个形体就是 body。|从头到脚的整个形体 → body（身体）|illustration
month|month|month 联系 moon“月亮”，看月亮圆缺一轮来记时间。|看窗边的人翻起挂历的一页。日历上的很多天装在同一页里，翻过一页可以联想到进入下一个月。|翻过一张月历 → month（一个月）|illustration
let|let|把 let 画在一扇打开的门上，抓住“放行”的感觉。|门边的大人把手伸向花园里的小路，孩子正从敞开的入口跑进去。把大人的动作读成 let the child go in：让孩子进去。|大人让孩子进花园 → let（允许、让）|illustration
born|born|把 born 想成新生儿手环上的标签，和第一次来到世界的画面绑定。|病床上的人抱着襁褓里的小宝宝，身边的人也低头看着宝宝。眼前的小宝宝刚来到这个世界，可以连着 was born 和记。|一个新生命来到世上 → born（出生）|illustration
minute|min · ute|minute 早期与「小的一部分」有关。一分钟是把一小时分成六十份后的小一份。|锅旁放着一只小沙漏，坐在旁边的人正等着，眼睛朝锅的方向看。一分钟是这样一小段能等过去的时间。|看沙漏，等短短一段时间 → minute（分钟、片刻）|illustration
even|even|把 even 想成平常范围外又被圈进来的一层。|人群中央，白发老人也抬起手跳舞。说 even he is dancing，就是把「连他也在跳」作为一个出乎意料的细节。|连白发老人都在跳舞 → even（甚至、连……都）|illustration
also|al · so|so 联想“这样”，al 联想 all“也算进来”，用加进同一组的动作记。|树下的孩子手里已经拿着水果，大人又伸手递给他一个。可以用这幅图记 also 的「还」：手里有一个，还拿到一个。|前一项之外再添一项 → also（也、还）|illustration
elephant|ele · phant|把 elephant 的长词形想成大身躯，ph 的声音连到伸出来喷气的长鼻子。|水边一大一小两只动物都有扇形耳朵和伸下来的长鼻子。长鼻子是这幅图里认出大象的线索。|扇形耳朵和长鼻子 → elephant（大象）|illustration
from|from|把 from 放在箭头起点，先找事情从哪里出发。|背书包的孩子正从敞开的门迈上外面的台阶。看他的脚步从哪里开始，门口就是 from 指出的起点。|从门里迈出来 → from（从、来自）|illustration
town|town|把 town 写在小地图中央，想成比乡村集中、比大城紧凑的一片街区。|跨河的桥边挨着许多带屋顶的房子，中间还有一座尖顶建筑。画里是许多房屋和道路组成的一个城镇。|一片有人居住的街区与房屋 → town（城镇）|illustration
child|child|把 child 绑在矮矮的小书包上，用小孩踮脚够桌子的动作记整词。|坐在积木旁的小朋友正在往积木塔上加一块，大人坐在他旁边。画里体形较小、正在搭积木的是 a child。|搭积木的小朋友 → child（儿童）|illustration
kind|kind|把 kind 想成手心里的一枚暖标签，抓住体贴别人的举动。|坐在长椅上的孩子裹着围巾，站着的人弯下身帮他把围巾拢好。这个照顾人的举动可以说是 kind。|看到别人需要照顾，就伸手帮忙 → kind（体贴的）|illustration
why|why|把 why 当成箭头上游的问号，用“追原因”的动作记。|孩子指向一株垂下叶子的植物，旁边的大人蹲下来察看。顺着孩子的手指，可以问这株植物为什么垂下来了。|看到植物蔫了，追问原因 → why（为什么）|illustration
hat|hat|把 hat 开头的 h 想成帽架，把整词放到帽顶。|浇花的人头顶戴着有一圈宽檐的草编帽，帽檐伸到脸的前方。看头顶这个物件。|戴在头上、带宽檐的帽子 → hat（帽子）|illustration
chips|chip · s|chip 想成“从整体切出的小片、小块”，-s 表许多。|盘子里裹面糊的鱼旁边，堆着粗切成条的金黄土豆。英国常说 fish and chips，图里的 chips 就是这些薯条。|炸鱼旁边金黄的粗薯条 → chips（英式英语的炸薯条）|illustration
keep|keep|把 keep 的两个 e 想成紧挨着的小格子，手把东西护在格子里不让丢。|孩子跪在打开的木箱前，手里拿着玩具熊，箱内也放着其他玩具。把想留下的东西收在箱里，可以用 keep。|把玩具收起来留着 → keep（保留、保存）|illustration
left|left|把 left 放在左手手背，再让这只手朝左边指路。|沿小路往前走的人背对着我们。她的红色提包垂在画面的左侧，也就是她自己的左手边。|红包所在的一侧 → left（左边的）|illustration
put|put|把 put 想成“手拿起—移动—松开”的短动作。|进门的人把收起来的伞往门旁的伞桶里放。看伞从手边到桶里的这个放置动作。|把伞放进门边的桶 → put（放、安置）|illustration
hotel|hotel|把 hotel 的整词挂在陌生城市的一座楼上，和临时领钥匙的场景一起记。|拖着行李箱的人走到大厅柜台前，柜台后的工作人员正接待他。用「带行李到前台办入住」来认 hotel。|行李箱到了住宿前台 → hotel（酒店）|illustration
side|side|把 side 写在盒子的侧面，绕着盒子摸一圈记位置。|孩子站在橙色柜子旁，猫在柜子顶上。对照两个位置，孩子贴着柜子的竖直一侧，那一面就是 side。|孩子靠着柜子的那一面 → side（侧面）|illustration
pretty|pretty|把 pretty 想成贴在精致礼物上的赞美标签，连着第一眼的喜爱记。|河边小屋有红瓦和淡色墙，岸边草木映着清水，石桥在后面把两岸连起来。用这个赏心悦目的景色记 pretty。|让人一眼觉得好看的景色 → pretty（漂亮的）|illustration
too|too|把两个 o 想成已经装满的两个圆碗，再多添一勺就溢出来。|孩子身上的外套大到肩线滑下来，袖口伸过手，衣摆快碰地了。too big 说的是尺寸大过了合身的程度。|外套大到明显不合身 → too big（太大了）|illustration
glass|glass|把 glass 想成透亮杯壁上的标签，先透过材料看见后面的手。|手套夹着一块透明板。透过它仍能看见山和树，但板上也反出一道亮光。用这块材料记 glass。|能透过去看景，也会反光的材料 → glass（玻璃）|illustration
once|once|把 once 联想到 one“一”，再加一次发生的动作记。|蹲在岸边的孩子朝水面掷石，近处只有一处激起的涟漪。把这个单独的动作记成 throw it once。|只数这一个动作 → once（一次）|illustration
sock|sock|把 sock 写在包住脚尖的小布袋上，和穿进鞋前的动作一起记。|孩子坐在床上，正往脚上套一只条纹袜，旁边还放着另一只。图中一只袜子就是 a sock。|脚上那一只条纹袜 → sock（短袜）|illustration
letter|letter|把 letter 想成装进信封的一页文字，让整词随信封走。|桌上有个打开的信封，坐在桌边的人双手展开里面的纸。这一页是别人寄来的信。|打开信封读里面的纸 → letter（信）|illustration
bad|bad|把 bad 看成品质检查台上的不合格标签。|碗里舀起一勺深色食物，面前的人皱着眉，一只手还朝外推。用这个「觉得不好」的反应记 bad。|皱眉、推开眼前的东西 → bad（差的、不好的）|illustration
nose|nose|把 nose 写在脸中央凸出的小屋顶上，和吸气、闻香的动作绑定。|女孩闭上眼睛，把白花举到鼻子尖前。嘴巴没碰花，用来闻花香的是鼻子。|花朵停在用来闻气味的部位前 → nose（鼻子）|illustration
head|head|把 head 想成站在身体最上端的指挥室。|孩子用两只手把红色毛线帽往头上拉。帽子盖的是眼睛、耳朵上方那一整部分。|毛线帽戴着的身体部位 → head（头部）|illustration
yesterday|yester · day|day 是“一天”，yester 把它拉回今天前面那一格。|前景的孩子坐在水边，看着天边的太阳，头顶的回想画面里却是放风筝的一幕。可借画里前后两个时刻记「昨天发生的事」。|今天坐着想起前一天的事 → yesterday（昨天）|illustration
o'clock|o' · clock|o'clock 来自 of the clock，用在整点数后面。|桌上圆钟的长针竖在十二点的位置，短针向右指三点。两根针合起来读 three o'clock。|分针在十二点，时针在三点 → three o'clock（三点整）|illustration
or|or|把 or 放在岔路中央，左边一个选择，右边另一个选择。|端菜的人在两只不同的碗里各拿一样食物，坐着的人得挑一份。把两边用 or 接起来，就是「这个，还是那个」。|两碗之间作选择 → or（或者、还是）|illustration
pet|pet|把 pet 印在小动物的项圈上，把词和被照料的伙伴绑在一起。|孩子在沙发上把小猫抱在怀里，旁边还有它的窝和碗。家里饲养陪伴人的动物是 pet。|一起住，还给它准备窝和碗 → pet（宠物）|illustration
stop|stop|把 stop 的 t 想成横在路上的栏杆，整词挡在前进方向。|骑车的人在积水前双脚着地，自行车没继续往前走。用原来在动、现在停住的变化记 stop。|骑到水洼前停下 → stop（停止）|illustration
english|eng · lish|eng 联系 England“英国”，-lish 让你想到与英国相关的人或语言。|教室挂着世界地图，老师手里还举着一辆红色双层巴士的模型。借这个和英国有关的线索记 English 表示英语，也可表示英国的。|England（英格兰）→ English（英语、英格兰的）|illustration
front|front|把 front 写在一辆车的车头，和朝前行进的方向一起记。|画面朝向观众的是客车的挡风玻璃和两盏车灯，车身向后延伸。看车头最先向前的那一端。|车辆前灯和挡风玻璃在这一端 → front（前部、正面）|illustration
night|night|把 night 的 i 想成黑夜里的一盏小灯，用周围的黑暗衬出它。|两个人坐在露台上，天空深蓝，能看见月牙和许多星星。用这个入夜后的时段记 night。|月牙星光下的时段 → night（夜晚）|illustration
ask|ask|把 ask 放进一个向别人伸去的问号气泡。|岔路上，背包客停下来朝另一个人比画，对方抬手指路。把这次开口求信息的动作记成 ask for directions。|在岔路上向人问路 → ask（问）|illustration
jacket|jack · et|把 jacket 想成一件长度到腰附近、能拉开前襟的短外套。|门边的人正在穿红色短外套，衣摆只到腰胯附近。用这种短而穿在最外层的衣服记 jacket。|外穿的短夹克 → jacket（夹克）|illustration
jeans|jean · s|把 jean 绑到蓝色牛仔布上，-s 和两条裤腿一起记。|木椅靠背上搭着一条蓝色长裤，能看见口袋和粗布的纹理。用这条蓝色牛仔裤记 jeans。|椅背上那条蓝色牛仔裤 → jeans（牛仔裤）|illustration
fire|fire|把 fire 的 i 想成燃起的小火苗，周围字母被它照亮。|家人围着石头壁炉，里面的木柴上窜起橙色的火焰。看壁炉中央这团正在燃烧的火。|壁炉里的火焰 → fire（火）|illustration
sister|sister|把 sister 写在家庭合照里与你同辈的女孩旁边，沿关系线记。|沙发上两个女孩挨在一起，旁边还有大人。用家里两个女孩之间的关系记 sister：她可以是姐姐，也可以是妹妹。|同一家庭里的女同胞 → sister（姐姐、妹妹）|illustration
winter|winter|把 winter 的整词写在结霜的窗玻璃上，连着寒冷季节记。|树枝光秃秃的，草地和屋顶都盖着雪，两个孩子穿厚衣服堆雪人。雪人所在的寒冷季节就是 winter。|穿厚衣、堆雪人的季节 → winter（冬季）|illustration
doctor|doc · tor|doc 想成“懂知识、能指导”，-tor 想成“做这件事的人”。|穿白衣的人把听诊器贴在坐着的人胸前。用「给病人检查身体」这个看得见的动作认出 doctor。|用听诊器检查病人的人 → doctor（医生）|illustration
pizza|piz · za|把两个 z 想成奶酪拉出的锯齿丝，围绕圆饼记整个词。|圆饼已经切成几块，有人提起一片，融化的芝士从尖角拉出细丝。看这一整轮圆饼来记 pizza。|切成扇形片、带芝士的圆饼 → pizza（比萨饼）|illustration
pair|pair|把 pair 的两个相伴字母组想成并排的一左一右。|长椅上并排放着同款手套，有两只，可以分别戴在两只手上。两件配成一组，就是 a pair。|两只手套配在一起 → pair（一双、一对）|illustration
price|price|把 price 写在货品挂着的价签上，让数字随商品晃动。|水果摊前，老板递出一篮水果，另一边是顾客。顺着这个交易场景问 How much?，问的就是获得这篮水果要付多少钱。|买水果须付的金额 → price（价格）|illustration
last|last|把 last 放在队伍末尾，让整词守住最后一个位置。|货架大部分已经空了，顾客伸手去拿上层仅剩的一个面包。摆在架上、最后留下来的那个就是 the last one。|货架上只剩最后一个 → last（最后的）|illustration
listen|listen|把 listen 的 t 想成一根保持安静的手指，配合竖耳朵的动作记。|白发老人伸手说话，旁边孩子把身子倾向他，专注看着对方。停下来把注意力放在对方的话上，就是 listen。|面对说话的人专心听 → listen（听、倾听）|illustration
poor|poor|把 poor 的两个 o 想成两个空空的碗，放到缺少钱粮的场景里。|一家人挤在简朴的屋里，围着木桌吃一顿简单的饭。把这幅生活条件有限的画面当作 poor 的记忆线索。|生活资源有限 → poor（贫穷的）|illustration
gym|gym|把短短的 gym 挂在器械房门上，用一组连续锻炼动作记住它。|前面的人在蹬健身车，后面还能看到其他器材和一排哑铃。这是大家专门来锻炼的场所。|健身车和哑铃所在的锻炼场所 → gym（健身房）|illustration
guitar|guitar|把 guitar 横放到六根弦上，用拨弦的手势绑定整词。|坐在椅子上的人一只手搭着长琴颈，另一只手在琴身圆孔边拨弦。这件有长琴颈和琴弦的乐器是吉他。|手按长琴颈、另一手拨弦 → guitar（吉他）|illustration
sun|sun|把 sun 的 u 想成接住阳光的小碗，整词放进天上的亮圆球。|沙堡和海浪上方，天空有一个明亮的橙色圆盘。光照在沙滩上，沙堡立面也有亮暗两侧。|海滩上空发光的圆盘 → sun（太阳）|illustration
angry|angr · y|angr 联系 anger“怒气”，-y 让这种情绪贴到人身上。|骑车人站在自行车旁，身子绷着，手握成拳，眉头皱起。用紧握的拳和脸上的表情记 angry。|皱眉握拳的情绪 → angry（生气的）|illustration
spring|spring|把 spring 想成从地下弹起的小弹簧，让“弹起”带出新芽。|画里树枝开着浅色花，泥土里也有一排排嫩芽，旁边的人正在照料花苗。开花、发芽是图中指向春天的线索。|枝头开花，土中新芽冒出 → spring（春天）|illustration
band|band|把 band 想成把几位乐手拢在一起的一条带子。|舞台上中间有人唱歌，两边有人打鼓、弹吉他。几位演奏者合在一起，就是一支 band。|歌手、鼓手、吉他手组成一队 → band（乐队）|illustration
east|east|把 east 绑到日出方向，用早晨第一束光定位。|山谷前的人面向刚从地平线上升起的太阳，影子拖在身后。以日出的方向来记 east。|面对太阳升起的方向 → east（东方）|illustration
banana|ba · na · na|把重复的 na、na 想成并排两根弯弯的香蕉，用节奏记字母次序。|一只手托住弯弯的黄色水果，另一只手把皮往下剥，露出里面浅色的果肉。|分几瓣剥开黄皮的弯果子 → banana（香蕉）|illustration
camera|camera|把 camera 放到取景框上，用“对准—按下—留下画面”串起整词。|坐在窗边的人把小机器举到眼前，对准趴在窗台上的猫。用这台拍猫的器具记 camera。|举到眼前、对准猫拍照的机器 → camera（照相机）|illustration
menu|menu|把 menu 想成选餐的入口，手指在上面点出要吃的菜。|顾客摊开一份印着多道菜照片的册子，旁边的服务员拿着本子等他点菜。顾客拿的是 menu。|供点餐时挑选菜品的册子 → menu（菜单）|illustration
girl|girl|把 girl 写在角色卡上，和一个女孩的声音、动作一起记。|扎着辫子、穿蓝裙的小孩跪坐在地垫上，举着一个小玩具逗猫。用画中这个和猫玩的小女孩记 girl。|蹲坐着逗猫的女孩 → girl（女孩）|illustration
answer|answer|把 answer 想成送回问号的一块拼图。|教室里，老师拿着苹果，桌前的孩子举起手想说话。老师发问后，他接下来给出的回应，就是 an answer。|问题提出后给出的回应 → answer（回答、答案）|illustration
line|line|把 line 的 i 和 l 想成笔直的细线，沿笔尖划过的路径记整词。|一只手按住尺子，另一只手让铅笔尖沿尺边走。纸上留下的那一道笔迹就是 a line。|铅笔顺着尺子留下的线 → line（线条）|illustration
door|door|把 door 的两个 o 想成门上的圆窗，整词装到门框里。|人物的手抓住把手，把棕色门板推开，门后露出明亮的走廊。看这块能开合的门板。|把走廊与屋内隔开的活动门板 → door（门）|illustration
smile|smile|把 smile 里的 i 想成一张笑脸的鼻子，两边字母跟着嘴角轻轻扬起。|小孩抬头看着白发老人，两人的嘴角都翘了起来。嘴角的动作就是 smile。|嘴角向上扬 → smile（微笑）|illustration
room|room|把 room 的两个 o 想成室内并排两盏灯，四周用墙围起来。|从开着的门往里看，床和书桌都在有窗的同一个空间内。由墙和门围出的这一间就是 a room。|一扇门后的一间室内空间 → room（房间）|illustration
rest|rest|把 rest 里的 t 想成供手臂搭上的小靠架，整词跟着放松动作记。|背包客靠着树干坐下，腿伸在地上，背包也放在身旁。用走路暂时停下来、身体放松的姿势记 rest。|把背包放下，坐一会儿 → rest（休息）|illustration
aunt|aunt|把 aunt 写在家庭关系图上，连到父母同辈的女性长辈。|红头发的大人蹲下张开双手，女孩伸着胳膊迎过去。借这个见到亲人的动作记 aunt，可以指父母的姐妹，也可指与叔伯舅等成婚的女性。|和孩子亲近的女性长辈 → aunt（姑妈、姨妈等）|illustration
watch|watch|把 watch 想成眼睛旁不断走动的时针，强调花时间盯着变化。|两个人趴在湖边栏杆上，目光都朝向水里正在游的鸭子。持续盯着鸭子的动静，就是 watch the ducks。|把目光留在游动的鸭子身上 → watch（观看、注视）|illustration
fine|fine|把 fine 想成检查后盖在合格物品上的小印章。|穿浅蓝衣服的人坐在诊床上，对着医生露出笑容并抬起手。可以把她的状态用 I’m fine 来表达。|在诊室表示自己感觉不错 → fine（好的、健康的）|illustration
boat|boat|把 boat 的 o 想成坐人的空间，a 想成竖起的小帆，拼成一条小船。|湖水上漂着一只木船，坐着的两个人用桨在船的两侧划水。用这个在水上靠桨移动的小船记 boat。|两个人用桨划的小船 → boat（小船）|illustration
card|card|把 card 放到手掌大小的硬纸片上，连着抽出卡片的动作记。|超市柜台前，顾客手持蓝色小卡片靠近付款机，旁边放着装菜的篮子。看她用来付钱的物件。|放到付款机旁的小卡片 → card（卡片）|illustration
afraid|a · fraid|把 fraid 联想 fright“惊吓”，前面的 a 让你进入这种感受。|小狗只从椅子后面探出头，前景有一台吸尘器。借它躲着观察吸尘器的姿势来记害怕。|躲在椅子后不敢出来 → afraid（害怕的）|illustration
start|start|先抓住里面的 star“星”，把 t 想成把星发射出去的开关。|画纸大部分还空着，小孩刚在纸上涂第一片蓝色，颜料盘就在手边。抓住从空白到第一笔的时刻。|画纸上刚有第一笔 → start（开始）|illustration
hospital|hospit · al|hospit 想成“接待、照顾”，-al 连成一处专门照护病人的地方。|画面有带护栏的病床、床边的医护人员和监测设备。人物是在这个地方接受医疗照护。|病床和医护人员所在的地方 → hospital（医院）|illustration
life|life|把 life 的 i 想成直立的人，放到一条从出生延伸的时间线上。|几个人坐在窗边的餐桌旁，狗躺在脚边，平常的饭菜摆在桌上。用这一幕日常起居来记 life 的「生活」。|围着桌子吃饭的一段日常 → life（生活）|illustration
centre|centr · e|centr 想成“中央那一点”，末尾 e 连着记住英式拼写。|把视线从圆桌边沿向里移。椅子围在四周，一瓶花正好放在桌面中间。|从圆桌四周往里到花瓶的位置 → centre（中心）|illustration
magazine|mag · azine|mag 想成“把多种内容装起来”，azine 想成一册能翻页的小库房。|椅子上的人翻着一册有彩色图片的读物，茶几上还摞着类似的册子。用这种可以一册册翻读的刊物记 magazine。|茶几边翻阅的图文刊物 → magazine（杂志）|illustration
practise|pract · ise|pract 想成“动手做”，-ise 把它变成持续训练的动作。|大人蹲在拉小提琴的孩子旁边，右侧摆着谱架。把它当成排练时反复做同一动作的一幕。|跟着谱和指导反复拉琴 → practise（练习）|illustration
city|city|把 city 写在密密麻麻的楼群上，和道路交织的全景绑定。|路口有电车、汽车和成群过街的人，路两侧向远处排着密集的高楼。把这种人、路和楼都密集的地方记成 city。|高楼之间有密集交通与行人 → city（城市）|illustration
boring|bor · ing|bore 是“使厌烦”，去 e 接 -ing，表示会引起这种感受的。|桌上摊着许多相似的硬币，清点的人托着一边脸打哈欠。用这个「重复做得没劲」的反应记 boring。|数相似的硬币数到打哈欠 → boring（无聊的）|illustration
finish|finish|把 finish 印到终点带上，用动作做到末尾的那一刻记整词。|山水拼图几乎铺满桌面，孩子正把手伸向最后还要拼合的地方。剩下的部分接上，整件事就完成了。|把拼图的最后部分接合 → finish（完成）|illustration
station|stat · ion|stat 想成“站住、停留”，-ion 把停靠的地点记成名词。|列车靠近有顶棚的站台，戴帽的人带着箱子等在站台边。车停、人上下的地方就是 station。|列车靠站、乘客带行李候车 → station（车站）|illustration
tomorrow|to · morrow|把 to 想成“走向”，morrow 想成“下一个早晨”。|房间里已经是夜色，孩子在床上往旅行包里装东西，想到的却是太阳升起的画面。把眼下的夜晚之后那一天叫 tomorrow。|今晚准备，日出后的下一天 → tomorrow（明天）|illustration
fourth|four · th|four 是“四”，-th 把数量变成顺序。|从冷饮车窗口往后数：蓝裙第一，黄衣第二，绿裙第三，拿着甜筒的橙衣孩子是第四。|four（四）+ -th（顺序）→ fourth（第四）|illustration
today|to · day|把 to 想成“镜头对准”，day 是“一天”，聚焦正在经历的这格。|两个人正在露台摆这顿饭的桌子，桌面、椅子和客人都在同一个当下。把面前正在发生的一天叫 today。|to·day（这一天）→ today（今天）|illustration
plane|plane|把 plane 想成平展的机翼，和空气托起它的感觉一起记。|机身和两侧的机翼已经离开跑道，起落架还没收起。用从跑道起飞的这架飞机记 plane。|跑道上方刚升空的飞机 → plane（飞机）|illustration
london|lon · don|lon 联想 long“长”，don 联想钟声“咚”，拼成记城市的声音画面。|桥上有红色双层巴士，河的另一边还有议会大厦和钟楼。把这几处地标放在一起，认出 London。|泰晤士河边的钟楼和红巴士 → London（伦敦）|illustration
france|france|把 France 与法国地图、巴黎铁塔绑成一张旅行卡。|野餐的人坐在河岸上，远处能看见埃菲尔铁塔。用巴黎的铁塔作地标，想起它所在的国家 France。|埃菲尔铁塔所在的国家 → France（法国）|illustration
rome|rome|Rome 联想 roam“漫步”，用在古罗马街头漫步的画面记这座城。|城里有一座弧形石墙，墙上叠着好几层拱门，是罗马斗兽场。用这个地标记 Rome。|斗兽场所在的城市 → Rome（罗马）|illustration
mister|mister|把 Mister 连到称呼牌 Mr.，想成叫住一位男士的礼貌开场。|两位穿西装的人见面握手。把这个正式打招呼的场面和男子的称呼 Mister 连起来记，写在姓氏前常用 Mr。|正式称呼一位男子 → Mister（先生）|illustration
october|octo · ber|oct- 的词源意象是「八」，October 在早期罗马历对应第八个月，现代是十月。|画里有橙红树叶和收下来的大南瓜。用秋日这两样醒目的东西记 October。|红叶和南瓜的秋日画面 → October（十月）|illustration
africa|afri · ca|把 Africa 想成非洲地图上展开的一幅草原全景。|地球仪中央有一大块橙红色陆地，上方隔着地中海，东南海面还有一座长岛。把中央这块大陆与 Africa 连起来。|地球仪上位于地中海南面的大陆 → Africa（非洲）|illustration
pig|pig|把 pig 的 p 想成卷卷的尾巴，连着圆鼻子和拱土动作记。|围栏边的动物有圆鼻盘和卷尾，脚边的地面还沾着泥。用圆鼻盘和卷尾来认 pig。|泥地里长着圆鼻盘的动物 → pig（猪）|illustration
our|our|our 联想 ours“属于我们”，用一群人共同护住东西的动作记。|几个人站成一家人，在身后同一栋房子前合影。以他们共同说话的角度称这栋房子为 our home。|一家人共同说「我们的家」→ our（我们的）|illustration
job|job|把 job 想成招聘板上一个等人站进去的小方格。|柜台后的人一边处理柜台上的书，一边接待排队的人。把她在这里承担的工作职责叫 job。|在柜台值守、处理书和访客 → job（工作、职位）|illustration
kitchen|kitch · en|把 kitchen 想成锅铲碰锅沿的叮当声传来的房间。|人在案板前切胡萝卜，侧面炉灶上的锅还冒着热气。用切菜、煮饭都在这里发生来认 kitchen。|案板和炉灶所在的做饭空间 → kitchen（厨房）|illustration
when|when|把 when 放到时间轴上来回移动的问号旁。|乘客站在列车旁，一个低头看手腕，另一个看向站台上的钟。可以用这幅图来问 When does the train leave?。|看表问发车时间 → when（什么时候）|illustration
north|north|把 north 的 n 放到指南针上端，再沿箭头向地图上方走。|地球仪上方有一大片接近极区的白色地带，旁边还摆着指南针。沿地球仪朝北极的一端记 north。|沿地球仪指向北极的一边 → north（北方）|illustration
sugar|sugar|把 sugar 连到撒下白色晶粒的动作，再用甜味固定整词。|一勺白色小颗粒正撒向冒着热气的杯子，旁边还有盛着同样颗粒的罐。用这些给饮料加甜的颗粒记 sugar。|勺中撒进饮料的白糖颗粒 → sugar（糖）|illustration
husband|hus · band|hus 联想 house“家”，band 联想 bond“纽带”，用成家的伴侣关系记。|两个人在花拱门下穿着婚礼礼服相拥。站在新娘对面的男方，在婚姻关系中是她的 husband。|婚礼画面中的男性配偶 → husband（丈夫）|illustration
animal|anim · al|anim 想成“有生命、会动”，-al 连着记成活物。|草丛里有兔子，水边有鸭子，后面还有羊。三者样子不同，都是 animal 这个词可以指的一类生物。|兔子、鸭子和羊属于同一大类 → animal（动物）|illustration
thirsty|thirst · y|thirst 是“渴”，-y 表处在这种状态。|一个徒步者坐在山路石头上，伸手去接同伴递来的水瓶。想喝水的感觉就是 thirsty。|thirst（口渴）+ -y（有这种感觉）→ thirsty（口渴的）|illustration
pen|pen|把 pen 的 p 想成笔杆上鼓起的笔帽，用笔尖留下墨迹记整词。|笔盒摆在桌上，手里拿着一支有笔尖的书写工具，正沿纸上的花枝描画。图里手握的那支就是 pen。|笔尖贴纸描画的工具 → pen（笔）|illustration
leave|leave|把 leave 想成树叶 leaf 离开枝头飘走的画面，注意整词写成 leave。|拎着箱子的人背对着门口，沿小路越走越远，另一个人还站在房门处。看从原来的地方走开的动作。|带行李走出家门 → leave（离开）|illustration
window|win · dow|把 win 联想“赢来一块光”，dow 想成墙上打开的方洞。|室内的人碰着窗框，窗扇打开，薄窗帘飘起来，外面能看见山水。这个在墙上开出的透光口是 window。|带窗框、让光和风进屋的开口 → window（窗户）|illustration
ride|ride|把 ride 想成跨坐之后随交通工具前进的动作。|车手坐在自行车车座上，双手扶车把，一脚踩在踏板上。通过这个骑在车上移动的动作记 ride。|坐在自行车上踏着走 → ride（骑）|illustration
leg|leg|把 leg 的 l 想成一条直立支撑，连接脚和身体记。|坐在石头上的人蜷起一条腿，另一条伸直。从大腿到小腿能看清弯起与伸直的区别。|从髋部延伸到脚上方的肢体 → leg（腿）|illustration
tomato|to · ma · to|把两头的 to 想成两片吐司，中间 ma 夹一片红番茄，用夹心顺序记字母。|砧板上一个红果完整地放着，另一个被切开，能看到里面成圈排开的种子。用这两个剖面记 tomato。|红色外皮和切面里的小种子 → tomato（番茄）|illustration
try|try|把 try 的 y 想成尝试时面前的两条岔路，选一条先做起来。|男孩起跳，把球投向篮筐。球还在空中，可以看出他在努力投进，结果仍待揭晓。|先投出球，看看能不能进 → try（尝试）|illustration
restaurant|rest · aurant|先认出 rest“休息”，再把后半段绑到端来饭菜的场景。|坐在铺桌布的桌边的是用餐的人，站着的人端盘上菜。大家付钱来这里吃饭。|客人坐着用餐，服务员上菜 → restaurant（餐馆）|illustration
bus|bus|把 bus 想成一辆腹部很长、装着许多座位的大车。|一排乘客正从前门登上同一辆大车，车身有很多侧窗和座位。用大家依次上车的画面记 bus。|多人排队搭同一辆公共车 → bus（公共汽车）|illustration
father|father|把 father 放到家庭树中父亲的位置，连着照顾和陪伴的场景记。|自行车旁的大人蹲到孩子身前，帮她整理头盔。把这个帮孩子出发前戴好头盔的人记成 father。|自行车旁照顾孩子的爸爸 → father（父亲）|illustration
foot|foot|把 foot 的两个 o 想成鞋里的脚趾轮廓，整词放到腿的最下面。|海边有一只赤脚踩在沙上，旁边还留下一个带脚趾轮廓的脚印。能踩出这个印的是 foot。|在沙滩留下脚印的部位 → foot（脚）|illustration
airplane|air · plane|air 是“空气”，plane 想成带平展机翼的飞行器。|画里机翼把客机托在跑道上方，机头朝上，起落架仍伸在机腹下。用这个正在起飞的画面认飞机。|air（空气）+ plane（飞机）→ airplane（飞机）|illustration
french|fren · ch|把 French 接到 France“法国”的旅行卡上，专门记相关语言和事物。|货架上有长棍面包，窗外是埃菲尔铁塔。用两个法国线索把 French 和 France 勾在一起。|France（法国）→ French（法国的）|illustration
him|him|把 him 放到动作箭头落在的那位男性身上。|女孩拿着绿色盒子伸向坐着的男孩。用 She gives it to him 描述这个动作，him 指收到东西的男孩。|把盒子给他 → to him（给他）|illustration
p.m.|p. · m.|把 p.m. 固定在中午十二点之后那半圈钟面上。|一家人围桌吃饭，窗外的天已经被夕阳染成橙色。把这顿晚饭放到一天的时间线上，它处在 p.m.。|中午过后直到午夜前 → p.m.（午后、晚间时段）|illustration
beginning|begin · n · ing|begin 是“开始”，加 -ing 时连接处再写一个 n。|跑道上的人单膝靠地，两手撑在起跑线旁，眼前的跑道还没跑。从预备迈出第一步的位置记 beginning。|begin（开始）+ -ing → beginning（开端）|illustration
dirty|dirt · y|dirt 是“污垢、泥土”，-y 是“带着这种东西”。|门内的靴子上有泥，瓷砖上还留着一串棕色脚印。看泥把表面弄脏后的状态。|dirt（泥、污垢）+ -y（沾着）→ dirty（脏的）|illustration
grammar|gramm · ar|gramm 想成“写出的字句”，把 -ar 连成安排它们的规则。|桌上有不同形状的拼块，还有形状对应的空位。把图当作比喻：单词像拼块，grammar 像决定它们怎样组合的规则。|拼块要按规则放，词也按规则组成句子 → grammar（语法）|illustration
that|that|把 that 写在手指伸向远处的箭头末端。|小孩从画面左边伸手指向远些的窗边，那里放着一只碗。用 that bowl 指他正在指的、离自己较远的那只碗。|手指向较远的那只碗 → that（那个）|illustration
ticket|tick · et|tick 想成“打勾、核准”，-et 想成一张小纸片。|车门旁工作人员伸手接过乘客递上的小纸片。这张在上车时交验的凭证，就是 ticket。|上车要给工作人员检查的票 → ticket（车票、入场券）|illustration
third|third|把 third 贴到领奖台的第三个位置，和三个脚印的顺序一起记。|画面近处的跑者前面还有两位跑者。顺着他们前进的方向数，排在这两人之后的跑者是 third。|第一、第二之后的顺序 → third（第三）|illustration
maths|math · s|把 math 想成数字、图形和计算共同使用的工具箱，末尾 s 一起记。|老师扶着算盘，学生正拨珠，桌上还有立方体、球和锥体。数数和认识形状都能带出 maths。|用算盘数、看不同几何形状 → maths（数学）|illustration
second|second|把 second 放到第一名后面的下一个脚印上，再连到时钟的小刻度。|领跑的人张开双臂冲到红带前，另一位紧随其后，远处还有别的跑者。紧跟头名的那个位置就是 second。|在第一名之后、其他人之前 → second（第二）|illustration
floor|floor|把 floor 的两个 o 想成并排铺在脚下的圆形地砖。|孩子跪在屋里的木板上，把积木一块块放在下面。支撑孩子和这些积木的室内平面就是 floor。|积木落在室内的木地面上 → floor（地板）|illustration
farm|farm|把 farm 想成围起田地和牲畜的一片生产生活区域。|背景有红色谷仓、围栏和奶牛，近处种了成片的菜，有人提篮从田里走过。种植和养牲畜都发生在这里。|菜地、牛和谷仓组成的生产场所 → farm（农场）|illustration
low|low|把 low 的字母都想成贴近地面的矮小轮廓，与高高伸展的 tall 对照。|孩子要蹲下才能摸到靠近地面的那一层架子。看这层板离地板多近，用距离来记 low。|架子接近地板 → low（低的）|illustration
painting|paint · ing|paint 是“画”，-ing 可以把绘画活动或画出的作品记成名词。|沙发上方挂着一幅有雪山、湖和森林的作品，旁边的人抬头看它。画框里的是画出来的风景。|paint（用颜料画）+ -ing → painting（绘画作品）|illustration
map|map|把 map 铺到桌面，想成把很大的地方缩到小纸上。|两名徒步者面前摊着一张纸，上面画出弯曲的道路和水域，背后的山谷与图上相呼应。用纸上缩小的地形记 map。|把道路、河流和地形画在纸上 → map（地图）|illustration
move|move|把 move 的两个中间字母想成一组滚动轮子，让整词从原位滑开。|房间里的人双手搭在椅背上，把椅子往窗前推。椅子从原先的位置换到新位置，就是 move。|把椅子推到窗边 → move（移动）|illustration
send|send|把 send 放在离开发件人手掌的箭头上。|顾客把纸包交到柜台另一侧，那里的人伸手接件，背后还放着其他包裹。看让包裹从自己手里交出去送往别处的动作。|把包裹交给邮局寄出去 → send（寄送）|illustration
sixty|six · ty|six 是“六”，-ty 在这里记成“十个一组”。|橙子在托盘上排成六横排，每排有十个。把「六个十」的摆法和 sixty 放在一起记。|six（六）+ -ty（整十）→ sixty（六十）|illustration
list|list|把 list 的 l 想成竖直清单的边线，每一条内容都靠着它排队。|提篮的人一手拿着画有面包和蔬果的纸，边看边在摊上挑东西。纸上一项项要买的东西是清单。|把要买的东西一项项列出 → list（清单）|illustration
meet|meet|把 meet 中相邻的两个 e 想成从两侧走来、在中间碰面的人。|两个人从画面左右两边走向彼此，在楼门前伸手问候。两条动线在这里碰到一起，就是 meet。|从两边走来，在门口碰面 → meet（见面）|illustration
stay|stay|把 stay 的 t 想成拦住离开脚步的小栏杆，整词停在原位。|人物在有床和风景窗的房间里打开行李箱，把衣物放到床上。带了随身东西来，在这个地方暂时住下，可以说 stay。|把行李摊在临时住处 → stay（停留、暂住）|illustration
food|food|把 food 的两个 o 想成端在你面前的两个餐盘。|桌上有一碗碗菜和水果，家人围桌准备用餐。能被人拿来吃的这些东西都可以叫 food。|一桌可用来吃的东西 → food（食物）|illustration
music|music|把 music 写在一串连续音符下，连到有节奏、有旋律的声音。|站在中间的人用弓拉小提琴，旁边几个坐着的人听他演奏。用乐器发出的有组织的声音记 music。|小提琴演奏出来的旋律 → music（音乐）|illustration
fridge|fridge|把 fridge 与 refrigerator“冰箱”连成一张长标签和短标签。|大门敞开的柜子里分层放着瓶装饮料和绿叶菜，门架里还放着瓶子。靠制冷保存这些东西的电器是 fridge。|分层冷藏饮料和蔬菜的柜子 → fridge（冰箱）|illustration
website|web · site|web 想成“网络”，site 是“地点”。|电脑屏幕显示一张大的建筑照片，还有一排小图片区块。看屏幕上可浏览的页面来记 website。|web（网络）+ site（站点）→ website（网站）|illustration
china|china|把 China 写在中国地图上，再用长城和城市生活固定地点。|画里的城墙沿起伏的山岭向远处延伸，隔一段就有一座敌楼。用长城这个地标记它所在的国家 China。|长城所在的国家 → China（中国）|illustration
question|quest · ion|quest 想成“寻找”，-ion 把想寻找答案的事变成名词。|课堂上，一个孩子抬起手看着老师，老师转身看向她。把这个「举手想问一件事」的动作连到 question。|举手提出心里的疑问 → question（问题）|illustration
village|vill · age|vill 想成“一群住所”，-age 把相聚的一片房屋连起来。|水边聚着一些矮房子，周围是草地、田野和树，从这里望不到密集高楼。用这一小片聚落记 village。|田野旁聚在一起的一些住家 → village（村庄）|illustration
news|new · s|抓住 new“新的”，把 news 想成刚发生、刚传来的事情。|桥边有人拿着话筒面向摄像机，摄像师在近处取景。用记者把现场发生的事报道出去的画面记 news。|现场记者报道刚发生的事 → news（新闻、消息）|illustration
word|word|把 word 想成由字母抱成的一小组，作为一单位表达意思。|女孩一手举着画有苹果的卡片，还指向书里同样的苹果图。把说出来称呼这件东西的 apple 举成一个 word。|给图中的苹果配上它的名称 → word（单词）|illustration
dark|dark|把 dark 当成把亮度旋钮往下转的动作结果。|走廊没亮灯，小孩只靠手电照出地上的一小片明亮区域。光圈外还看不清，这就是 dark 的感觉。|手电光圈之外看不清的走廊 → dark（昏暗的）|illustration
see|see|把 see 的两个 e 想成两只睁开的眼睛，视线朝前伸出去。|女孩和猫一起朝窗外看，天空清楚地横着一道彩虹。用「眼睛捕捉到窗外彩虹」这个结果来记 see。|从窗里看见彩虹 → see（看见）|illustration
potato|po · ta · to|把 potato 分成 po-ta-to 的节奏，用从泥土挖出的三块土豆配三拍。|园艺叉插在松土里，旁边已翻出一颗表面还沾着泥的块茎。看泥土中挖出来的这一颗。|从土里翻出的带泥块茎 → potato（土豆）|illustration
my|my|把 my 写在自己的掌心，用手指回自己的东西。|女孩一只手抱着玩具熊，另一只手指着自己。从她的角度说，就是 my teddy bear。|说话人把手指向自己 → my（我的）|illustration
later|late · r|late 是“晚的”，-r 在这里把时间再往后推一点。|厨房里，水池边还堆着盘子，一家人已经坐在饭桌旁。把洗盘子放在吃饭之后，就可以说 I’ll do it later。|眼下先吃饭，之后再洗 → later（后来、稍后）|illustration
soon|soon|把 soon 的两个 o 想成相隔很近的两个时间点，中间只差一点。|大人已经端着摆好的餐盘走向桌子，孩子坐在桌边等。这件事再等一点点就会发生。|端着盘子已经走近 → soon（很快、不久）|illustration
umbrella|umbr · ella|umbr 想成“阴影”，ella 想成随手撑开的一小片。|雨里的人和狗蹲在同一片橙色伞面下，周围水花四溅。用头顶这件能挡雨的物件记 umbrella。|撑开后遮住头顶的挡雨物 → umbrella（雨伞）|illustration
after|after|把 after 放在已经过去的标记后面，用时间队伍的位置记。|桌上剩下一只空盘，孩子伸手去拿洗手池旁的牙刷。用先看到吃过饭的盘子、再看到拿牙刷的动作记 after。|吃完饭以后刷牙 → after（在……之后）|illustration
around|a · round|抓住 round“圆的、绕圈”，a 连到身边这圈动作。|人们面向火堆，分散坐在它的四周。火是中间一点，座位绕着这一点排开。|四周都有人，火在中间 → around（围绕）|illustration
by|by|把 by 想成作品旁指向创作者的署名箭头。|转盘前的人双手扶着湿泥坯。说 a bowl made by her，by 就指出是谁用手做了这只碗。|顺着碗找到做它的人 → by（由）|illustration
smell|smell|把 smell 的两个 l 想成从东西上升起的两缕气味。|面包上方画着弯曲的热气，旁边的人闭眼抬起鼻尖。图里闻到的是气味，鼻子负责感知。|鼻子闻到刚出炉面包的气味 → smell（气味）|illustration
grandparent|grand · parent|parent 是“父母之一”，grand 把关系再往上一辈推。|白发长辈和小女孩坐在长椅上，一起看手中的照片。用隔着一代的家庭关系记 grandparent。|grand（跨一代）+ parent（父母）→ grandparent（祖父母或外祖父母中的一位）|illustration
friendly|friend · ly|friend 是“朋友”，-ly 在这里想成“像朋友一样的”。|门外的人端着一篮东西，门里的人伸手相迎。用欢迎别人靠近的态度来记 friendly。|friendly 的 friend 想起像朋友一样迎接 → friendly（友好的）|illustration
wide|wide|把 wide 的 w 想成向两边张开的双臂，抓住横向距离。|两个人并排抬着桌子从敞开的双门经过。门口左右两边的间距够大，桌子才能这样通过。|双门拉开，留出很大的横向距离 → wide（宽的）|illustration
fly|fly|把 fly 的 y 想成分开的翅膀，让整词随翅膀离地。|一只燕子张开两翼，身体整只离开地面，在树梢上方掠过。图里重点看翅膀和空中的位置。|伸开翅膀在空中移动 → fly（飞）|illustration
cold|cold|把 cold 的 o 想成结冰的嘴，和呼出白气、缩起身体的感觉记。|雪地上的人戴毛线帽，裹着外套，把围巾拢到脸边。用身体把自己裹紧的姿势记 cold。|风雪中围巾裹住脸 → cold（冷的）|illustration
children|child · ren|先认 child“孩子”，-ren 把单个孩子变成一群，整词一起记复数。|沙堡旁有好几个小孩，有的挖沙，有的给塔顶插旗。一个是 child，围在一起的几个是 children。|child（一个孩子）→ children（多个孩子）|illustration
trousers|trou · sers|把 trousers 分成两段，分别贴在两条裤腿上，最后 s 随成对的裤腿记。|镜子前的人从腰到脚穿着一件分成两条裤管的衣物。看清一条裤子在下面分成两条腿。|腰部相连，下方分成两条裤腿 → trousers（裤子）|illustration
coffee|cof · fee|把两个 f 想成两缕热气，两个 e 想成杯边排着的咖啡豆。|杯子里有深色饮料，画面左侧还摆着深色小豆子，有人正往杯里倒奶。用豆子和杯里的饮料记 coffee。|烘焙豆子泡出的深色饮料 → coffee（咖啡）|illustration
shoe|shoe|把 shoe 放在脚印外沿，想成脚外面的一层保护壳。|坐在长椅上的人弯腰给一只脚穿鞋，另一只鞋放在地上。把单数 shoe 和正在套到一只脚上的物件连起来。|套在一只脚上的那件 → shoe（鞋）|illustration
bike|bike|把 bike 与 bicycle 的双轮画面绑到同一辆车上，记作更短的日常叫法。|骑车人坐在车座上，前后各有一个轮子，前面架着装东西的篮子。用这辆两轮交通工具记 bike。|图中的两轮脚踏车 → bike（自行车）|illustration
little|little|把 little 中的两个 t 想成两把大尺子，中间的东西只占一点点。|小猫蜷起来，只占一只手掌那么大的地方。手掌提供了尺度，一眼能看出猫的体形小。|小到一只手能托住 → little（小的）|illustration
sweet|sweet|把 sweet 的两个 e 想成糖带来的两只笑眼，连到入口的甜味。|女孩咬草莓，旁边还有金黄色糖浆从勺上滴下来。用舌头尝到的这一类味道记 sweet。|草莓与糖浆联想到甜味 → sweet（甜的）|illustration
morning|morn · ing|morn 想成“破晓”，-ing 连着记醒来后开始的一段。|窗外明亮，穿睡衣的孩子坐在餐桌边，桌上摆着碗和杯子。用一天刚起床就吃早饭的时段记 morning。|起床后在晨光里吃早饭 → morning（早晨）|illustration
outside|out · side|out 是“外”，side 是“边、面”。|一人还坐在门里，门外草地上有孩子和球。站在房间里看，花园在门的另一边。|out（外）+ side（一侧）→ outside（在外面）|illustration
pasta|past · a|把 pasta 想成一团面被压平、拉长，再变出不同形状。|餐桌中间一大碗螺旋形短面，拌着碎菜和酱料，旁边放着叉子。看碗里拌菜的面食。|螺旋形短面和酱汁 → pasta（意大利面食）|illustration
black|black|把 black 覆到一张纸上，想成所有光都被吞进去的颜色。|长椅前靠着两把收起的伞，一把浅色，一把深得近乎不反光。左边那把深色的是 black。|椅边两把伞中最深的颜色 → black（黑色的）|illustration
tiger|tiger|把 tiger 的条纹画到整词字母上，用猫科猛兽的扑击锁定它。|溪边的动物长着橙色毛和一道道黑纹，圆脸朝向我们。看得最清楚的辨认线索是身体上的条纹。|橙毛配黑色条纹的大猫 → tiger（老虎）|illustration
christmas|christ · mas|Christ 联系“基督”，mas 连成庆祝的节日名。|家人坐在装饰过的常青树旁，树上点缀小灯，地上摞着扎丝带的礼物。用这一幕记圣诞节。|装点圣诞树、一起拆礼物 → Christmas（圣诞节）|illustration
desk|desk|把 desk 放在一块能摊开书本、让手臂伏上去的桌面上。|小孩坐在一张桌子后面，摊开书在上面写字，笔筒和台灯就在手边。看用来学习的这张桌。|能放书、台灯和笔筒的书桌 → desk（书桌）|illustration
tell|tell|把 tell 的两个 l 想成说话者和听话者，消息从一个人走到另一个人。|背书包的孩子站在大人面前，一边说一边用手比画，大人俯下身听。这个把消息说给另一个人的动作可以用 tell。|把事情说给听的人 → tell（告诉）|illustration
course|course|把 course 想成沿学习路线铺下的一串站点。|几个人各坐在陶轮旁动手做坯，背景的架子摆着陶罐。把同一门技能的一次次学习连起来，就是一门陶艺课。|学做陶器的一套课程 → course（课程）|illustration
beach|beach|把 beach 写在海水刚退下的沙面上，用波浪反复擦到字边的动作记。|孩子在沙地堆城堡，身后就是海浪和浪边的湿沙。沙地和海交接的这一带是 beach。|海浪拍到的那一带沙地 → beach（海滩）|illustration
below|be · low|抓住 low“低”，be 把对象放到较低的位置。|墙上挂着一幅风景，猫躺的木搁板比画框低。With the cat below the picture，可以说猫在画框下面。|猫在画框的更低处 → below（在……下方）|illustration
wife|wife|把 wife 放到婚姻合照中的女性伴侣旁边，沿关系线记称呼。|婚礼花拱下，穿婚纱的人与穿深色礼服的人相拥。从婚姻关系来看，她是对方的 wife。|婚礼中新郎的女性配偶 → wife（妻子）|illustration
there|t · here|先认 here“这里”，前面 t 像把手指伸出去，把地点指到那边。|大人把手指向门边的靴子，猫和人还留在画面这边。顺着手指指到的地方，就是 there。|指向离说话人稍远的所在 → there（在那里）|illustration
drive|drive|把 drive 想成手握方向盘、双脚控制速度的一套动作。|从车内看，驾驶者双手在方向盘旁，前面的路透过挡风玻璃展开。用操作方向盘让车前进来记 drive。|在方向盘后控制车辆 → drive（驾驶）|illustration
face|face|把 face 放到头部朝向别人的一面，上面排好眼睛、鼻子和嘴。|孩子对着浴室镜子，两手碰着镜中面孔同样位置的脸颊。眼睛、鼻子、嘴所在的正面是 face。|镜子里从额头到下巴的正面 → face（脸）|illustration
road|road|把 road 的 o 想成车轮，整词铺成让轮子通行的长带。|蓝色汽车沿着有白色车道线的弯道向远处开。让车辆通行的长形地面就是 road。|汽车循着白线开的那条路 → road（道路）|illustration
hot|hot|把 hot 的 o 想成烧红的炉口，t 像伸向炉口又缩回的温度探针。|冒热气的碗前，女孩把勺抬近嘴边，吹着尝。热气和吹凉的动作都在提示温度高。|汤要吹一吹才入口 → hot（热的）|illustration
blue|blue|把 blue 铺到晴空和海面上，用抬头看天的动作固定颜色。|同一幅图里的伞布和一双雨靴用了相近的蓝色，白墙把这种颜色衬得很清楚。|蓝雨伞和蓝雨靴共有的颜色 → blue（蓝色的）|illustration
tonight|to · night|night 是“夜晚”，to 把镜头定到今天接下来的这一个夜晚。|晚饭摆在桌上，窗外已经升起月亮，家人还围坐着。把这段正在到来的夜晚称为今晚。|to·night → 今天入夜的这一段 → tonight（今晚）|illustration
internet|inter · net|inter 想成“彼此之间”，net 是“网”。|地球上亮线在各处交会，外圈的人各自使用电脑或手机。把亮线看成让不同地方的设备能互相联系的网络。|inter（彼此之间）+ net（网）→ internet（互联网）|illustration
taxi|taxi|把 taxi 放到车顶招牌上，连着招手上车和按程计费的动作记。|街边停着一辆带顶灯的车，车门打开，一位提袋的人正要坐进去。用临街上车受载的这辆车记 taxi。|打开后门供人临时搭乘的车 → taxi（出租车）|illustration
february|feb · ru · ary|把 February 分成三段读记，再用中间常被漏写的 r 勾住二月数字牌。|圆盘被分成像一年月份一样的扇区，盘上能看见冬夜、春花等不同季节。用整圈帮助定位 February，是从一月起的第二个月。|一年这张圆盘上的第二个月 → February（二月）|illustration
lose|lose|把 lose 的 o 想成从口袋破洞里滚走的小东西，注意这里只有一个 o。|公园里的人低头摸口袋，长椅上却落着一件小物。用原本带在身上、现在找不到来记 lose。|手摸口袋，物件却落在原处 → lose（丢失）|illustration
your|your|先抓住 you“你”，r 把归属关系连到你面前的东西。|一人靠着衣架伸手示意，另一人伸手去取挂着的衣服。从示意的人开口，就可以说 your coat，表示是你那件。|把衣服指给它的主人「你」→ your（你的）|illustration
star|star|把 star 的 t 想成星光伸出的光芒，整词随夜空亮点记。|人物仰起望远镜，对着夜空许多不动的小亮点。看那些散在天空的光点。|望远镜对着的夜空小亮点 → star（星）|illustration
art|art|把 art 写在画笔、雕塑和舞台共同围起的展台上。|靠窗的位置摆着画架和雕像，两种作品都能看见。绘画和雕塑在同一屋里，给 art 两个直观的例子。|画架上的画与旁边的雕塑 → art（艺术）|illustration
break|break|把 break 的中间想成一道裂口，连着整体变两段的动作记。|有人伸手去捡地上的碎瓷，原先一个碗已成许多片。通过一整件变碎的结果记 break。|一整件瓷器碎成许多片 → break（打破）|illustration
egg|egg|把 egg 的两个 g 想成挨在一起的蛋黄，外面画上壳。|母鸡在草窝旁，窝里有几枚浅色椭圆，还有破壳出来的小鸡。图里还没破壳的椭圆就是 egg。|鸡窝里尚完整的蛋壳 → egg（蛋）|illustration
year|year|把 year 想成绕过四季、回到原处的一大圈日历。|同一棵树的一圈被画成开花、绿叶、落叶和积雪。把这四种季节画面转满一圈，就是一年。|春夏秋冬转完一圈 → year（年）|illustration
free|free|把 free 的两个 e 想成门锁打开后并肩跑出来的人，先抓“没有束缚”。|街边摊位的人把一只热汤碗递给来人，桌边看不到付钱的动作。把这种给人取用的饭食记成 free food。|不收费就能领到的一碗汤 → free（免费的）|illustration
museum|muse · um|muse 想成“让人思考、欣赏的东西”，-um 记成集中展示的馆。|室内有玻璃穹顶、中间陈列着大恐龙骨架，参观者站在底座旁仰看。能来观看陈列物的地方是 museum。|供人参观收藏和展品的地方 → museum（博物馆）|illustration
shop|shop|把 shop 的整词挂在有柜台和货架的门口，连到选货付款。|门大开，顾客走到柜台前，后面的架子摆满各式面包。用到这里选东西购买来记 shop。|柜台与成排待售面包 → shop（商店）|illustration
weekend|week · end|week 是“一周”，end 是“末尾”。|一家人把毯子铺在湖边野餐，旁边放着篮子和食物。把这段一周末尾的休闲时间和 weekend 连起来。|week（一周）+ end（末尾）→ weekend（周末）|illustration
sweater|sweat · er|sweat 是“汗”，把 -er 想成穿上运动会让人暖到出汗的衣服。|窗外是雪，人物正把一件绿色针织上衣套过头顶。看衣料上的织纹，记用来保暖的毛衣。|雪天把针织上衣套上身 → sweater（毛衣）|illustration
mother|mother|把 mother 放在家庭关系树的母亲位置，用亲子联系锁定称呼。|大人在车后的孩子身边快步跟着，双手还扶向自行车一侧。用这个陪孩子学骑车的场面记 mother。|扶着孩子学骑车的妈妈 → mother（母亲）|illustration
tired|tir · ed|tire 是“使疲倦”，-ed 让疲倦落到承受的人身上。|穿登山鞋的人靠倒在沙发上，登山包还搁在身边，双臂放松垂下。用做事后身体没劲了的姿势记 tired。|背包一放，人就瘫坐下 → tired（疲倦的）|illustration
spain|spain|把 Spain 放到西班牙旅行卡上，用地图和弗拉明戈舞台连住地点。|人物手里捧着小地球，背景有白房子和传统风车。用拉曼恰风车的造型联想西班牙。|传统风车指向西班牙的风景 → Spain（西班牙）|illustration
play|play|把 play 当成开始游戏的按钮，按下就进入有趣的活动。|三个小孩围坐，地垫上撒着彩色积木，他们手里也拿着不同形状。用自由地搭积木这件事来记 play。|孩子拿积木搭着玩 → play（玩耍）|illustration
pool|pool|把 pool 的两个 o 想成水面的两圈涟漪，整词放到水池边。|有人在有直边、铺着瓷砖的水里游泳，池边还有躺椅和台阶。用边界和供泳者下水的台阶认 pool。|有边沿和台阶供人游的水池 → pool（游泳池）|illustration
before|be · fore|fore 想成“前面”，be 把对象放到前面的位置。|桌上的餐具和食物都已摆好，孩子还在水池前洗手。用洗手先于开饭的顺序理解 before。|洗手发生在开饭以前 → before（在……之前）|illustration
wonderful|wonder · ful|wonder 是“惊叹、奇妙”，-ful 想成“充满”。|一家人坐在湖边，孩子伸手追一只蝴蝶，周围是山水和花。用这段让人由衷高兴的相处时光记 wonderful。|让人觉得高兴、忍不住赞叹 → wonderful（极好的）|illustration
white|white|把 white 写在一张未落墨的纸上，连着整片明亮洁白记。|挂钩上并排有浅色衬衣和深色外套，一浅一深。看左边那件衬衣实际呈现的颜色。|深外套旁浅得近白纸的颜色 → white（白色的）|illustration
large|large|把 large 写在气球表面，随气球膨胀让整行字越撑越开。|两只狗站在同一个小碗旁边，一只狗的站高和身体宽度都远超过另一只。用这个尺寸差认 large。|与小狗并排时体形大得多 → large（大的）|illustration
hour|hour|把 hour 写在钟面的一大段上，看分针完整绕一圈。|桌边放着有长短针的时钟，人物还坐在那里翻书。想一想长针完整转一圈的那段时间。|时钟长针转完整一圈 → hour（小时）|illustration
married|marri · ed|marry 是“结婚”，y 变 i 接 -ed，记成婚姻已经建立的状态。|沙发上两人挨坐，桌上放着一张婚礼照片。照片提供了配偶关系的线索。|已经举行婚礼、结为配偶 → married（已婚的）|illustration
full|full|把 full 的两个 l 想成容器两侧，内容物一直装到边沿。|篮里的苹果已经堆高到提手下面，旁边还放着一颗装不进去的果子。看容器几乎没有空位的状态。|苹果装到篮沿以上 → full（满的）|illustration
europe|europe|把 Europe 写到欧洲地图上，串起几个熟悉的城市定位整片区域。|地球仪上方有一片高亮区域，南面隔着地中海就是非洲北缘。用亮色指认 Europe。|地中海北面高亮的区域 → Europe（欧洲）|illustration
happen|happen|把 happen 想成原本空白的时间轴上突然冒出的一件事。|阳台上花盆已经倒下，泥土和花散在地上，旁边的小孩张开手。用眼前出现的一件事记 happen。|花盆倒了一事出现在眼前 → happen（发生）|illustration
number|number|把 number 放在数物体的小格子上，数字随一件件东西增加。|孩子看着桌上的苹果，伸出手指帮助数。把数出来的值当成 number。|用手指数苹果得到一个数 → number（数）|illustration
take|take|把 take 绑到手从原处拿走物体的动作上。|门外还湿着，穿外套的人伸手去握门边伞桶里一把伞的把手。把东西拿在手上，就可以用 take。|伸手把伞拿起来 → take（拿）|illustration
enjoy|en · joy|en 想成“进入、获得”，joy 是“快乐”。|人物躺在树间吊床上，把两手枕在头后，腿也伸开。用身体放松、正在享受时光的样子记 enjoy。|躺吊床享受这段时光 → enjoy（享受）|illustration
january|jan · uary|jan 联想一位看门人，uary 连到新年大门，门牌写着一月。|窗外树木有雪，家人正把盒子里的节日装饰收起来。把这个年初收拾上一年节庆饰品的画面和 January 连起来。|节日刚过的新年开头 → January（一月）|illustration
hobby|hob · by|把 hobby 想成工作之外留给自己的一小块快乐时间。|人物坐在家里的桌子旁，把零件装到帆船模型上。把愿意在空闲时间做的这件事记为 hobby。|有空时制作喜欢的船模 → hobby（业余爱好）|illustration
stand|stand|把 stand 的 t 想成人伸直身体站在地面的样子。|车里有人坐在座位上，中间的人双脚踩着地板，身体直立，手捉住吊环。对照坐姿，就认出 stand。|双脚着地直起身体 → stand（站立）|illustration
must|must|把 must 想成道路上唯一放行的必经门。|骑车的人到入口停住，守在门边的人把手中的头盔朝她伸过去。把画面读成 You must wear a helmet：进入前必须遵守这个要求。|入口要求戴头盔才能继续 → must（必须）|illustration
sky|sky|把 sky 的 y 想成抬向上方的两只手，整词铺在头顶的广阔区域。|躺在草坡上的人仰面看着层叠白云，云的后面是大片蓝色的空间。头顶这片空间是 sky。|草坡仰面看见的蓝天白云 → sky（天空）|illustration
about|a · bout|把 about 想成话题中心外的一圈发言气泡。|两个人拿着贝壳面对面，上面的想象画面还画出了海边。可以说 they are talking about the beach，把 about 连到正在谈论的话题。|谈话围绕贝壳和海边 → about（关于）|illustration
sandwich|sand · wich|sand 联想沙滩，wich 联想 witch“女巫”，借一个沙滩野餐的画面记名称。|盘子里两块三角形面包夹着绿叶和红色菜片，旁边的饭盒敞开着。看两片之间夹馅的结构。|两片面包中间夹着馅 → sandwich（三明治）|illustration
slow|slow|把 slow 的两个端点拉远，让中间移动的东西花很久才走完。|乌龟趴在小径近处，四肢短短地、贴着地面，一小步一小步往前。记它移动时的速度。|乌龟挪得很慢 → slow（缓慢的）|illustration
make|make|把 make 想成双手把材料变成新东西的过程。|木工坐在工作台边，用工具组装椅子的部件，桌上还留着木屑。用把散木料做成椅子的过程记 make。|散木料逐渐变成一把椅子 → make（制作）|illustration
every|every|把 every 想成盖章员走遍整排物品，不跳过任何一个。|一群孩子围成一圈，大人正在分发水果，几只小手各伸向自己那一份。用一个一个都算进去的意思记 every。|每个孩子都各有一份 → every（每个）|illustration
quiet|qui · et|把 quiet 想成一只手缓缓压低声音旋钮。|墙边的人伸指靠近嘴，斜对面有人盖着毯子睡在沙发上。用这个压低声音的提醒来记 quiet。|有人睡着，其他人轻声 → quiet（安静的）|illustration
add|add|把 add 的两个 d 想成新推来的两小车东西，加入原来的那一堆。|切过的胡萝卜从案板滑进蓝锅，锅里本来就有别的菜。用原有一锅，再添一种材料记 add。|往已有的材料里再放一点 → add（添加）|illustration
fact|fact|把 fact 想成经核实后放到桌面的实物证据。|孩子撑着门往外看，门外雨线清楚，地面也被打湿。It is raining 是眼前能看到、能核实的事。|雨线和湿地能证实发生了什么 → fact（事实）|illustration
nice|nice|把 nice 连到让人放松、乐于接受的感受。|几个人坐在湖边草坪的毯子上，桌布上摆着食物，周围有花和日光。用这一幅让人感觉舒适愉快的景象记 nice。|风景与野餐让人舒服 → nice（令人愉快的）|illustration
flower|flow · er|flow 想成“流出”，把花瓣想成从芽里流出来的一圈颜色。|黄花占据画面中间，花瓣张开，一只蜜蜂落在中央，底下还有叶片。认出蜜蜂正在采访的花。|蜜蜂停在有花瓣的黄花上 → flower（花）|illustration
cloudy|cloud · y|cloud 是“云”，-y 想成“带着、布满”。|湖面上方被相连的灰云盖住，天边亮光也被挡住许多。用可见的天空大多被云包住来记 cloudy。|cloud（云）+ -y（多这种特征）→ cloudy（多云的）|illustration
important|im · port · ant|port 想成“带、承载”，其余部分把它变成一种分量很重的性质。|雨里的人一边护着头，一边把纸件紧紧搂在胸前，避免直接淋湿。用这种特意保护一样东西的动作记 important。|冒雨也要护住这份文件 → important（重要的）|illustration
house|house|把 house 的整词放进屋顶、墙和门围成的轮廓中。|小径通向有屋顶、门窗的独栋房屋，门前有人站着交谈。看供人居住的整栋建筑。|有屋顶门窗、可以居住的整栋房屋 → house（房子）|illustration
lady|lady|把 lady 想成礼貌称呼牌，贴到一位成年女性面前。|室内有人站起，把扶手椅让给穿蓝衣的女士。用请她就坐时的礼貌称呼记 lady。|礼貌地称呼图中的女士 → lady（女士）|illustration
piano|piano|把 piano 的 i 想成落在键盘上的手指，整词随黑白琴键排开。|孩子坐在琴凳上，两手按着一排琴键，黑色琴盖高高抬起。用琴键和三角琴体辨认 piano。|坐着按下黑白琴键演奏 → piano（钢琴）|illustration
market|market|把 market 想成许多买卖摊位围成的热闹场地。|露天摊位沿街并排，桌面堆着蔬果，卖家把装好的货交给提篮的顾客。许多摊主和顾客集中交易的地方就是 market。|并排摊位上买卖蔬果 → market（集市）|illustration
hill|hill|把 hill 的两个 l 想成向坡上走的脚步，整词贴在圆缓的小山上。|一条弯曲的小路沿缓坡向上，最高处只有一棵树。用这块比周围地面高起的圆缓地形记 hill。|小路绕到单棵树所在的坡顶 → hill（小山）|illustration
late|late|把 late 想成你到达时，时钟已越过约定刻度。|教室里的人已低头写字，背包客才出现在门口。把到门口的时刻和课堂开始的时刻放在一起比。|课堂已经开始才到 → late（迟到的）|illustration
age|age|把 age 放到生日蛋糕旁，每过一年多添一根蜡烛。|长椅上从小孩坐到白发长辈。年龄表示各自从出生到现在经过的时间，图里四人处在人生不同阶段。|小孩到白发长辈经过的年数不同 → age（年龄）|illustration
cake|cake|把 cake 的 a 想成切出的一角，整词写在松软甜点的表面。|桌上是有奶油夹层的点心，上面还有草莓，女孩正拿着叉子。用顶部和侧面交替的夹层识别蛋糕。|草莓点缀的奶油夹层点心 → cake（蛋糕）|illustration
sound|sound|把 sound 的 ou 想成发声时张开的嘴，声波从中向外扩散。|墙边吊钟下面有弯曲小线，孩子转头，把手靠近耳朵。图里的线帮助我们想到耳朵听到的钟声。|敲钟后耳朵听到的东西 → sound（声音）|illustration
nationality|nation · al · ity|nation 是“国家”，-al 连到归属，-ity 把身份记成名词。|机场柜台前有人递证件，身后排着带行李的人。可借护照上标记所属国家的信息来记。|nation（国家）→ nationality（国籍）|illustration
ruler|rule · r|rule 想成“规则、标准”，-r 指执行者或工具。|孩子一手按住长条工具，另一手沿边缘画线。这个既能辅助画直线、也可用来量长度的工具是 ruler。|沿尺边画直线 → ruler（尺子）|illustration
open|open|把 open 的 o 想成留出的开口，整词跟着门板向两侧分开。|两扇窗已经分到两旁，薄窗帘往屋里飘，外面的景色也露出来了。用窗口没有被合上的状态记 open。|窗扇分开，光和风都能进来 → open（敞开的）|illustration
true|true|把 true 想成陈述与实际完全重合时亮起的勾。|门边的猫正站起来够门把手，孩子上方的小画面里也是同一动作。想法和眼前实际发生的事对得上，就可以说 true。|想到的事被眼前所见证实 → true（真实的）|illustration
back|back|把 back 放到人的背后，再沿来路退回去，连起后部和返回。|人坐在椅子上，一手碰向腰后的部位，那个部位和椅背相对。身体背朝椅子的这一面是 back。|坐下时朝着椅背的身体一面 → back（背部）|illustration
gray|gray|把 gray 的 r 想成搅拌棒，把黑和白轻轻搅在一起。|海边的人穿深外套，颈间的围巾介于浅白和深黑之间。看围巾本身那种中间色。|不白也不黑的围巾颜色 → gray（灰色的，美式常用拼法）|illustration
anyone|any · one|any 是“任意”，one 想成“一个人”。|花园大门敞开，有老有少，也有人坐轮椅等在门口。把欢迎对象放到眼前所有人，就可以用 anyone。|任何一位到门口的人都可以 → anyone（任何人）|illustration
beautiful|beauti · ful|beauty 是“美”，y 变 i 接 -ful，想成“充满”。|花圃里粉花开得很密，池水倒映石边与树。用能让人驻足欣赏的花、水与倒影来记。|beauty（美）+ -ful（有这种特点）→ beautiful（美丽的）|illustration
tooth|tooth|把 tooth 的两个 o 想成并排咬合的小块，整词放到嘴里那排硬齿上。|孩子张开嘴，牙医把检查工具伸到嘴边，口内露着一排白色小块。挑其中一颗来说，就是 a tooth。|口内一排白色牙里的其中一颗 → tooth（牙齿）|illustration
relax|re · lax|re 想成“松回来”，lax 想成“松”。|吊床里的人把身体往下靠，双手枕在头后，周围没看到忙碌的动作。看肩和腿放松的样子。|躺下，让身体从绷紧到松下来 → relax（放松）|illustration
summer|summer|把 summer 的两个 m 想成两座热得冒气的小山，整词放进炎热季节。|大家在户外小水池里玩水，戴遮阳帽，树叶浓密。热天玩水的场景用来记夏季。|阳光下下水消暑的时节 → summer（夏天）|illustration
group|group|把 group 的 ou 想成一圈聚在一起的人，外围画一道共同边界。|几位骑行者在同一张野餐桌旁休息，自行车也并排放在近处。把聚到一起的人当成一个整体。|数人聚到同一桌 → group（组、群）|illustration
member|member|把 member 想成群体里各有名字的一张席位卡。|队员穿着同款球衣，围成一圈肩挨肩。单独指其中一位，就是 a member of the team。|站进队伍里的其中一个人 → member（成员）|illustration
fish|fish|把 fish 的 f 想成尾鳍摆动的轮廓，整词随水中身体前进。|荷叶下面，有几只身体细长、长鳍和尾巴的动物在水里游。用水里能辨出的鳍和尾巴记 fish。|靠鳍和尾在水里游的动物 → fish（鱼）|illustration
daughter|daughter|把 daughter 放到家庭树中父母向下连接的女孩旁。|穿黄裙的女孩坐在两位家长中间。站在图中父母的角度，她是他们的 daughter。|从父母角度称呼女孩 → daughter（女儿）|illustration
sheep|sheep|把 sheep 的两个 e 想成蓬松卷毛，整词裹进白色毛团。|草地上一大一小两只动物都长着卷曲的白毛，低头贴近草地。借草地和羊毛认出 sheep，单复数同形。|草地上长卷毛的动物 → sheep（绵羊）|illustration
school|school|把 school 的两个 o 想成两间并排教室，把整词放到校门上。|几位孩子坐在课桌后，站在前面的大人拿地球仪讲解。用师生上课的这个地方记 school。|有课桌和老师的上课场所 → school（学校）|illustration
always|al · ways|al 联想 all“全部”，ways 想成每次走的路，全都指向同一结果。|玩具火车一圈又一圈绕过同一条轨道，每一圈都经过同一个弯。把每一次都出现的情况记成 always。|每跑一圈都经过那道弯 → always（总是）|illustration
usually|usual · ly|usual 是“惯常的”，-ly 让它描述事情发生的规律。|上班的人走在常见的湖边小路上，脚边还有一辆停着的自行车。用这幅图来说明平时走这条路这样一种日常习惯。|多数日子都沿熟悉的小路走 → usually（通常）|illustration
history|hi · story|先认出 story“故事”，hi 想成向过去的人打招呼。|大人给孩子们举起旧陶器，地上还摆有石器和其他器物。借这些留下来的东西了解过去的生活，就是了解 history。|从陶器和旧器物了解过去 → history（历史）|illustration
friday|fri · day|fri 联想到女神的名字，day 是“日子”，把她固定在每周第五格。|夕阳透进办公室，桌前的人把文件拿到包旁，周围同事也在离开。把一周工作快结束的下班画面和 Friday 连起来。|周末以前的那一天 → Friday（星期五）|illustration
feet|feet|foot 的两个 o 在复数里换成两个 e，把双脚并排来记。|沙滩上的人坐着，两只脚都伸在身前。看两只脚一起出现，foot 的不规则复数是 feet。|foot（一只脚）→ feet（两只或更多）|illustration
wash|wash|把 wash 的 w 想成晃动的水波，整词跟着水流冲走脏污。|双手伸到水龙头下，水流和细小泡沫在指间。用水和泡沫把手洗净的动作就是 wash。|在流水下把手洗干净 → wash（洗）|illustration
sofa|sofa|把 sofa 的 o 想成柔软圆坐垫，整词靠到宽大的软椅上。|两个人坐在同一件绿色软垫家具上，家具两边各有扶手。可以让不止一个人一起坐下的是 sofa。|带软垫和扶手的长座位 → sofa（沙发）|illustration
interesting|interest · ing|interest 是“吸引兴趣”，-ing 表示事物能带来这种感觉。|展台上摆着一只张翼的展品，周围的人凑近看，还用手指向它。重点是大家注意力被吸过去的反应。|让参观者停下脚步凑近看 → interesting（有趣的）|illustration
rice|rice|把 rice 的 i 想成一粒竖起的米，整词撒进饭碗。|锅里是煮好的白色米粒，案板上还撒着一些未下锅的米。用下锅前后都是由许多小粒组成辨认 rice。|锅里的米饭和桌上的生米 → rice（米）|illustration
area|area|把 area 想成地图上被绳子圈住的一片范围。|从高处看，一条道路围出中间有房屋和树的小片地方，外面才是大片田野。用边界圈住一片空间记 area。|被道路围出的一片地方 → area（地区、区域）|illustration
clean|clean|把 clean 想成擦布经过以后留下的一条亮面。|水池边的白色盘子立成一排，表面看不到菜渣和污斑。用洗过以后表面干净的样子记 clean。|餐盘表面看不到污渍 → clean（干净的）|illustration
business|busi · ness|busi 联系 busy“忙”，-ness 把忙的事务记成名词。|卖水果的人把一袋货交给买家，摊面还陈列着其他待售水果。把一单单买卖连起来，是摊主经营的生意。|摊主反复做的买卖 → business（商业、生意）|illustration
walking|walk · ing|walk 是“走路”，-ing 把持续走的动作记成活动。|两人沿湖边小道并排迈步，脚边没有车轮，也没有跑步时腾空的姿势。用双方在走路的动作记 walking。|walk（走路）+ -ing（活动）→ walking（步行）|illustration
name|name|把 name 当成贴在人或东西身上的称呼牌。|游乐场里有几个孩子，一位大人抬手朝其中一人打招呼。想象叫出那人自己的称呼，就能让他知道在叫谁。|人群中能专门叫到这个人的称呼 → name（名字）|illustration
often|often|把 often 放到反复亮起的记录格上，次数多但允许空格。|一个人沿弯曲的小道走，地面上还有许多脚印。用这条经常有人走的路记不止偶尔才做的事。|熟悉的小径上常常有人走 → often（经常）|illustration
dollar|doll · ar|doll 是“玩偶”，ar 想成摊位上标出的价钱，用玩偶卖一美元记货币。|买东西的人把绿色纸币递到柜台，旁边还有找钱的设备。用这张用来付款的钱联想一美元能买东西。|购物时交出的一种货币 → dollar（美元）|illustration
it|it|把 it 想成指回刚才那件东西的小箭头。|两个人看着地上的红球，一个伸手指球，另一个弯腰捡。前面已经知道说的是球，可说 Pick it up。|用 it 指刚提过的球 → it（它）|illustration
baby|baby|把 baby 放到摇篮的小名牌上，连到初生、需要照料的生命。|大人坐在摇椅里抱着襁褓，旁边有带栏杆的婴儿床。用需要被抱着的年幼孩子记 baby。|裹在襁褓里被抱着的小孩 → baby（婴儿）|illustration
rabbit|rabbit|把 rabbit 的两个 b 想成并排竖起的长耳朵，整词跟着后腿跳动。|草地里的动物耳朵长，后腿粗，嘴边碰着一片绿叶。长耳朵是图里最醒目的辨认线索。|竖长耳朵的草地小动物 → rabbit（兔）|illustration
water|water|把 water 的 w 想成水面波纹，整词随清澈液体流进杯子。|有人用透明水壶往玻璃杯倒液体，小孩托腮看着。玻璃杯里清澈的液体就是 water。|从透明壶里倒进杯的清水 → water（水）|illustration
half|half|把 half 的 h 想成两边一样的分隔架，沿中间切出两份。|三明治被分成两块，盘子上留一块，手里拿着另一块。把整个东西等分成两份，其中一份就是 half。|等分两份，拿起其中一份 → half（一半）|illustration
knife|knife|把 knife 的 k 想成带刃和柄的轮廓，开头 k 写着但读音不发出来。|面包切成几片，砧板前摆着有尖刃和手柄的工具。看能切开面包的是哪一件。|切面包用的带刃工具 → knife（刀）|illustration
thanks|thank · s|thank 是“感谢”，末尾 s 让整词成为日常一句致谢。|两个人面对面，一人向另一人递出小物件。可把接到东西时的一句「谢谢」放回这个交接动作里。|接到东西后开口谢人 → thanks（谢谢）|illustration
dangerous|danger · ous|danger 是“危险”，-ous 想成“带着这种性质”。|峡谷间的木桥有的木板歪斜，桥下面是乱石和急水。用坠落的后果理解 dangerous。|桥板不稳，下方有急水 → dangerous（危险的）|illustration
message|mess · age|mess 联想 messenger“信使”，把送来的内容包进小信封。|一个人从信封中抽出有生日蛋糕图案的卡片。卡片是纸，托它传给人的祝福是 message。|经卡片送到收件人手里的内容 → message（消息）|illustration
sea|sea|把 sea 的字母沿海浪排开，镜头拉远到望不到对岸的水面。|岸边是沙和岩石，蓝色浪花向外一直伸到视野尽头，远处还有帆船。用海浪和宽广水面记 sea。|帆船与海浪所在的大片咸水 → sea（海）|illustration
bread|bread|把 bread 中的 read“读”变成早餐时边读书边吃的线索。|砧板上有一整块烤过的面包，前端切下几片，切面能见到细小气孔。用整块和切片一起认 bread。|带气孔的切片和原来那一整块 → bread（面包）|illustration
between|be · tween|tween 想成“两端之间”，be 把对象放进去。|猫坐在两个物体夹出的窄缝里，一边是橙色沙发，另一边是浅色墙。想清两个参照物和夹在中间的位置。|猫在沙发和墙之间 → between（在……之间）|illustration
far|far|把 far 的 f 和 r 想成相隔很远的两个端点，用长长路线连接。|背包客站近处，最高的雪峰在湖和好几层山之后。看人和那座山之间隔了多远。|越过整片山谷才到的距离 → far（远）|illustration
eighteen|eigh · teen|eigh 联系 eight“八”，-teen 记成“十再加几”。|烤盘里的小蛋糕排成三行，每行六个。沿行数过 6、12、18，最后的数就是 eighteen。|eight（八）+ -teen（十几）→ eighteen（十八）|illustration
time|time|把 time 想成钟表滴答推动的一条连续带子。|沙漏放在碗边，孩子趴着等。上半部的沙逐渐落到底部，提示有一段时间正在过去。|沙从一边流到另一边的过程 → time（时间）|illustration
company|com · pan · y|com 是“一起”，pan 想成“面包”，用围桌分面包的伙伴记。|店面里有人装配自行车，有人搬箱子，货架上也备着各种零件。把共同制作、销售自行车的组织记为 company。|一群人共同经营自行车业务 → company（公司）|illustration
dance|dance|把 dance 想成脚下不断换位置的节拍线。|有人打鼓，另两人抬起手、一脚离地。把他们随着节奏做出的身体动作记为 dance。|跟着鼓点抬手和迈步 → dance（跳舞）|illustration
favorite|favor · ite|favor 想成“偏爱”，-ite 把偏爱落到选中的对象上。|架上放着不同的玩具，孩子只把其中那只毛绒兔抱在怀里。借选出的那一个理解最喜欢。|许多玩具里最想抱住的那只 → favorite（最喜欢的）|illustration
tea|tea|把 tea 放到杯里慢慢舒展的叶子旁，连到浸泡动作记。|有人拿着带壶嘴的茶壶，往杯里倒浅棕色的热饮。用一壶冲好、倒进杯里的饮料记 tea。|从茶壶倒进杯的饮料 → tea（茶）|illustration
change|change|把 change 想成同一格里旧样子退出、新样子走进来。|桌上一边是散放的花枝，另一边人物已经把几支花整理到瓶口。用从散放变成有排列的花束来想 change。|同一批花从散开到插好 → change（改变）|illustration
australia|austral · ia|austral 想成“南方”，-ia 把它连成一片地方。|袋鼠旁放着一个地球仪，仪上把南半球一块陆地涂成黄色。把袋鼠和高亮大陆连起来认 Australia。|地球仪上高亮的澳洲大陆 → Australia（澳大利亚）|illustration
ready|read · y|借 read“读”作联想：说明已读过，工具也都摆好，只等行动。|孩子已经背好书包、提好盒子，身上穿着出门的衣服，正站在门边。东西齐备，下一步就能出发。|书包提好，站在门口可以出发 → ready（准备好的）|illustration
idea|idea|把 idea 的 i 想成脑海里亮起的小灯，整词放进思考气泡。|人物看着空空的阳台，头顶的思考画面里已经摆满盆栽。那个「可以把阳台布置成这样」的想法是 idea。|脑海里先有了盆栽阳台的样子 → idea（主意）|illustration
draw|draw|把 draw 想成笔尖拉着线条前进。|桌旁的孩子一手按着素描本，一手用笔描线，旁边趴着画中那只猫。用笔勾出猫的样子叫 draw。|用笔把身边的猫勾在纸上 → draw（画）|illustration
down|down|把 down 的 w 想成低低的谷底。|小孩在滑梯上往下滑，背后高处是滑梯入口，双脚朝低处的沙地伸去。顺着这个从高到低的方向记。|从滑梯顶滑向地面 → down（向下）|illustration
machine|mach · ine|把 machine 的中段想成咔嚓转动的零件。|工人站在一台大装置旁，两件金属部件上下对着，中间夹着待加工的材料。靠装置的运动完成加工。|用机械动作加工材料的设备 → machine（机器）|illustration
get|get|把 get 放在手掌刚接到东西的那一刻。|坐着的人把扎着缎带的礼物往孩子手边递，孩子伸出双手去接。从孩子角度，她得到这件礼物。|伸手接到别人递来的东西 → get（获得）|illustration
but|but|把 but 想成句子走到这里突然转弯。|小小的旅行箱和旁边敞开的巨型箱子放在一起，大小反差很强。可把这幅图读成 One is small, but the other is huge。|小箱说完，转到巨型箱子 → but（但是）|illustration
red|red|把 red 写进熟透番茄的鲜亮外皮。|气球颜色鲜亮，篮子里的果实用了相近的颜色。用气球与果实共有的颜色认 red。|气球和果实的红色 → red（红色的）|illustration
conversation|con · vers · ation|con 是“一起”，vers 想成“转”，-ation 是过程。|小桌两人面对面，其中一人一边开口一边比画，另一人看向她。图里的两人正在相互交换话语。|面对面有来有往地说话 → conversation（交谈）|illustration
dinner|dinner|把 dinner 放到一天较正式、较丰盛的一餐桌上。|一家人围在铺满盘子的餐桌旁，落地窗外已经是夜色。用这一桌多人在晚上一起吃的正餐记。|夜晚一家人坐下吃的正餐 → dinner（晚餐、正餐）|illustration
bring|bring|把 bring 的箭头朝向说话人所在的地点。|门口的来客把一篮水果递给屋里的人。顺着篮子从外面到了主人面前这个方向来记。|来访时把水果带到这里 → bring（带来）|illustration
reason|reason|把 reason 放在结果下面，像撑住结果的一根梁。|骑车人在停止的车轮旁蹲下察看，同行的人也停住。他看的是能说明为什么不能继续骑的地方。|轮边找到解释停下来的原因 → reason（原因）|illustration
asia|asia|把 Asia 写在亚洲地图上，连起中国、日本和印度定位。|地球仪上有一大片黄色陆地，从最东边延伸到大陆内部，南面还连着突出的半岛。从球面辨认 Asia。|地球仪上被标黄的亚洲区域 → Asia（亚洲）|illustration
colour|col · our|把 colour 的 ou 两个字母看成调色盘上相邻的颜料格。|孩子拿着不同颜色的颜料罐，桌上还有红蓝黄三块。三个物件可以形状相近而 colour 各不相同。|红、蓝、黄是不同的颜色 → colour（颜色）|illustration
eye|eye|把两端的 e 想成眼皮，中间 y 想成眼睛的视线。|女孩脸上最醒目的是睁大的眼睛，目光正落在花上的蝴蝶。用看东西的部位记 eye。|注视蝴蝶时看东西的部位 → eye（眼睛）|illustration
afternoon|after · noon|after 是“之后”，noon 是“正午”。|家人在户外吃点心，太阳已经偏向天边。借这种过了正午、暮色还没完全到来的时段记。|after（过后）+ noon（正午）→ afternoon（下午）|illustration
t-shirt|t- · shirt|T 是衣服展开的形状，shirt 是上衣。|床上铺着一件蓝色短袖上衣，从上看两袖伸向左右，和衣身一起接近大写 T。|展开的短袖上衣像大写 T → T-shirt（T恤）|illustration
end|end|把 end 挂在路走不下去的尽头。|骑车人面前的铺装小路止于水边，前面没有同一条路继续延伸。用可以走到的最后一点来记。|这条小路走到水边就到头 → end（末端、尽头）|illustration
delicious|delici · ous|delici 想成“令人愉悦的滋味”，-ous 表充满这种特点。|女孩从碗里舀了一勺，闭眼微笑，勺子刚离开嘴边。用尝到好味道的反应记 delicious。|尝一勺以后露出的满意笑容 → delicious（美味的）|illustration
fill|fill|把两个 l 想成容器边，把里面一点点填到顶。|人物把水壶朝杯子倾斜，细水流进杯中，液面快到杯口。用把空位逐渐装上东西的变化记。|往杯里倒到液面接近杯口 → fill（装满）|illustration
become|be · come|be 是“处于某状态”，come 是“走来”，联想走进新状态。|枝旁留着薄薄的蛹壳，一只展开翅的蝴蝶已爬出来。借它从原来的样子变成另一种样子记。|从蛹的阶段变成蝴蝶 → become（变成）|illustration
up|up|把 u 想成托起东西的双手，p 像被举高的旗。|女孩伸手追向松开的气球，气球比手更高，仍朝天空走。顺着从低处往高处的方向看。|气球往比手更高的位置飞 → up（向上）|illustration
world|world|把 world 的 o 想成地球，其他字母围住各处生活。|深色星空里有一颗蓝色球体，能看到完整的海洋和大陆。用整颗我们居住的地球来记 world。|海洋和各大陆所在的整个地球 → world（世界）|illustration
drink|drink|把 drink 连到杯口倾斜、液体流入口中的动作。|人物把玻璃杯举到嘴边，头向后微抬。用水从杯里入口这个动作记 drink。|把杯中水送进嘴里 → drink（喝）|illustration
mexico|mex · ico|把 Mexico 写在墨西哥地图与仙人掌旅行卡上。|地球仪上，美国南方、连向中美洲的那一片涂成橙红色。用紧贴美国南侧的位置辨认 Mexico。|美国南边高亮的国家 → Mexico（墨西哥）|illustration
grey|grey|把 grey 的 e 想成涂灰的一格颜料，与 gray 对照记拼法。|靠窗的小猫蜷在浅色坐垫上，毛色比坐垫深，又比旁边靠枕浅。目光放在中间的灰调。|猫毛介于浅坐垫和深靠枕之间 → grey（灰色，英式常用拼法）|illustration
much|much|把 much 放在一大堆不逐个数的物质旁。|人物从大袋里往碗里倒食物，碗里已经积了不少。用看一份食物总体多不多来想 much。|碗里有相当多的食物 → much（许多）|illustration
learn|learn|把 learn 的 ear“耳朵”认出来，联想听进去还要练会。|水中孩子扶着浮板前进，大人在后面扶住他。原先还需要协助，逐渐知道怎样游就是 learn。|从扶浮板练习到逐渐掌握游泳 → learn（学习）|illustration
south|south|把 south 放在指南针 S 端，用与 north 相对的方向定位。|球面画着箭线，向下经过南美洲，延伸到白色极地。顺着箭头指到南极的方向记 south。|沿球面朝南极的方向 → south（南方）|illustration
can|can|把 can 想成能力门被推开的那一刻。|戴头盔的孩子已经在车座上向前骑，大人留在后面。用 I can ride a bike 表示自己有能力骑。|自己会骑车，能做到 → can（能、会）|illustration
hey|hey|把 hey 放进举手招呼的短气泡。|近处的人举高手臂朝路远处挥，希望对方注意。把此时喊出的招呼和 hey 连起来。|挥手并喊一声引起注意 → hey（嘿）|illustration
cola|cola|把 cola 的 o 想成杯里冒起的气泡。|有气泡的深棕色饮料倒进装冰块的玻璃杯，杯中浮起泡沫。用加冰后还冒气泡的深色汽水记 cola。|冰块间冒泡的深棕色汽水 → cola（可乐）|illustration
shower|show · er|show 联想“展示”，-er 想成喷头给你展示一阵雨。|墙上方的喷头向下洒水，小隔间的瓷砖被整片水线打湿。用从上方喷洒下来洗身体的用品记 shower。|站在向下洒水的喷头下冲洗 → shower（淋浴）|illustration
tree|tree|把 t 想成主干，两个 e 想成两侧展开的树冠。|画面一棵粗树干直立，枝条向外展，整片叶子在上方像张开的伞。用树干、树枝、树叶三个部位认 tree。|粗树干支起许多枝叶 → tree（树）|illustration
build|build|把 build 想成材料一块块向上累积。|吊车把长梁悬在砖墙上方，工人还在现场，屋顶没有合上。看材料怎样逐步变成一栋房子。|把砖墙、梁和屋顶逐步搭起来 → build（建造）|illustration
man|man|把 man 连到角色卡上的成年男子轮廓。|湖边长椅旁站着一位留胡子的成年男子，手里还拎着外套。用画中这位成人记 man。|长椅旁站着的成年男子 → man（成年男子）|illustration
early|ear · ly|ear 联想“耳朵”，用别人未醒、你已听见清晨鸟声的画面记。|站台灯还亮着，远处天空刚有一线晨光，乘客已经站在车门前。用日出附近就来赶车的情景记 early。|天刚亮就到站台 → early（早的）|illustration
these|these|把 these 想成手在近处圈住一组东西。|顾客把手伸向摊位近处的一堆苹果。她说 these apples 时，要指的是眼前这几个苹果。|手边的这几只苹果 → these（这些）|illustration
favourite|favour · ite|favour 是“偏爱”，-ite 把偏爱落到所选对象。|架子上摆了许多玩具，女孩闭着眼，只把小熊搂紧。她从很多玩具中最喜欢这一只。|从一架玩具里选中最喜爱的熊 → favourite（最喜欢的）|illustration
adult|adult|把 adult 放到成长阶梯顶端的成人角色旁。|游泳池边，大人牵着套了泳圈的孩子。图中需要照顾小孩的那位已经长大成人。|牵小孩下水的成年一方 → adult（成年人）|illustration
clock|clock|把 clock 的 o 想成钟面，指针在这个圆里走。|孩子抬头看向墙上的圆盘，盘面两根针朝着不同的时间刻度。它挂在墙上，提示现在几点。|墙上用指针显示时间的器具 → clock（时钟）|illustration
downstairs|down · stairs|down 是“往下”，stairs 是“楼梯”。|图中房子分成上下两层，有人踩着台阶朝较低一层的客厅走。沿楼梯走下去，就到了楼下。|down（向下）+ stairs（楼梯）→ downstairs（往楼下）|illustration
blackboard|black · board|black 是“黑色”，board 是“板”。|老师手里的粉笔在深色板面上画出大圆，学生从座位都能看到。用写在教室前面的这一整块板记。|black（黑色）+ board（板）→ blackboard（黑板）|illustration
party|party|把 party 想成大家放下各自事务，聚成欢乐的一团。|户外的树枝间挂着彩色装饰，桌上有蛋糕和礼物，几个人围坐相聚。看为庆祝而聚到一起的人。|装点院子、摆上蛋糕邀请大家来 → party（聚会）|illustration
meal|meal|把 meal 想成桌上一次完整摆好的餐食。|家人坐在同一张桌上一起吃，桌面有好几样菜。几道食物合起来，组成同一顿。|一起吃完这一桌菜的一餐 → meal（一顿饭）|illustration
chair|chair|把 chair 的 h 想成椅背与座位，整词坐到这个轮廓上。|人物拉开餐桌旁的木座位，它有靠背、一个座面，底下用腿撑住。用这些部位来认椅子。|有一人宽座面和靠背的家具 → chair（椅子）|illustration
never|n · ever|n 联系 no“不”，ever 想成“曾有一次”。|大人拿着咖啡壶，孩子碗里吃的是早餐，旁边还有果汁。用这个场景造句 I never drink coffee，never 把频率说成一次都没有。|一次也不喝咖啡 → never（从不）|illustration
middle|middle|把两个 d 想成两边的界标，让 i 站在它们中间。|过道右边和左边都有房门，一只橙色箱子放在地毯的中央。用离两侧都还有距离的位置记 middle。|橙箱摆在走廊中央 → middle（中间）|illustration
cool|cool|把两个 o 想成在凉风里松开的嘴，体会舒适低温。|傍晚的窗打开，白窗帘飘进屋，椅子上的人坐在窗边。借窗里吹进不热也不冻的风来记 cool。|开窗感到微凉的风 → cool（凉爽的）|illustration
september|sept · ember|把 sept 联想一队小士兵，在九月开学门口集合。|几个背书包的孩子走向校门，树上刚有一部分叶子转黄。借秋季开学的这个画面想到 September。|背新书包入校、树叶初黄的月份 → September（九月）|illustration
easy|eas · y|eas 联系 ease“轻松”，-y 表这种特点。|孩子坐在一张拼图前，几块大块拼片能放进清楚可见的轮廓里。用很快看出放哪儿来记 easy。|形状一比就知道怎么拼 → easy（容易的）|illustration
thing|thing|把 thing 想成暂时没贴具体名称的一件物体。|桌上散着锅、勺、滤篮和杯子。想指其中某一件却没说它的具体名称，可以用 a thing。|锅勺杯中任意一件物品 → thing（东西）|illustration
mouth|mouth|把 mouth 的 ou 想成张开的口形。|牙医检查时，孩子把嘴张得很大，从外面能看到里面的牙。脸上能张开让人看见牙的开口是 mouth。|牙医检查前张开的部位 → mouth（嘴）|illustration
study|study|把 study 连到坐下查看、思考、反复练习的一套动作。|戴耳机的人伏在桌上，桌面摊着纸和几本书，正在查读和记录。用专心弄懂学习材料的动作记。|读书、查资料、做笔记 → study（学习）|illustration
anything|any · thing|any 是“任意”，thing 是“事物”。|玩具篮里有熊、车、积木等几种东西，大人把手指向整篮。说 Choose anything，就是篮子里哪一样都能选。|any（任意）+ thing（东西）→ anything（任何物品）|illustration
player|play · er|play 是“参与游戏或运动”，-er 指人。|球场上，穿球衣的人踩着球，另外几位队员也在跑动。从场地里指向其中一位，就是 a player。|play（参加比赛）+ -er（人）→ player（运动员）|illustration
forty|for · ty|for 联系 four“四”，-ty 想成十个一组，注意四十不写 u。|桌上有四个烤盘，盘里各有两排小面包。借四盘每盘十个的分组方式记 forty。|四个十相加 → forty（四十）|illustration
chocolate|choco · late|把 choco 连到可可色块，late 想成放学后才拆开的甜点。|桌面有掰开的棕色方块，两个人正把各自的一块送到嘴边。用巧克力块的颜色和掰开的形状记。|能掰成小方块的棕色甜食 → chocolate（巧克力）|illustration
size|size|把 size 写在一大一小两件衣服之间的尺子上。|同一画面摆着一小一大两个行李箱。对比它们占多少空间，说的就是两件东西的 size。|把两只箱子并排比大小 → size（大小）|illustration
small|small|把 small 的两个 l 想成高尺子，旁边物体只到它们脚边。|桌面有两个花纹相近的碗，左边的碗在右边那只旁边显得只有一点大。借这对碗记 small。|和大碗放在一起显得个头小 → small（小的）|illustration
sport|sport|把 sport 连到有规则、需要身体活动的比赛场地。|草场上分成两方，前面有人踢球，球门前还有防守的人。用大家按规则比赛的活动来记 sport。|分队踢一场球赛 → sport（体育运动）|illustration
exam|exam|把 exam 想成 exam paper 上等待作答的空格。|学生分坐在不同课桌，低头写卷子，老师在旁巡视，钟挂在墙上。用规定时间交卷的场面记 exam。|在规定时间内各自答题 → exam（考试）|illustration
cow|cow|把 cow 的 o 想成奶桶，放到农场挤奶场景里。|围栏里的黑白动物低头吃草，身体下方还能看到乳房。花纹和乳房是图里能抓住的线索。|草地上低头吃草的黑白奶牛 → cow（母牛）|illustration
ball|ball|把 ball 的 b 想成握柄旁一个圆球，两个 l 像挡住滚动的栏杆。|孩子在草地上跳起来，双手朝空中的橙色圆物伸去。可以扔出去也能接回来的圆物叫 ball。|正在空中被人接的圆球 → ball（球）|illustration
picnic|pic · nic|pic 联想 picture“风景画”，nic 联想 nice“美好”，拼成在风景里吃饭。|一家人把毯子铺在湖边树下，篮子和食物直接摆在毯子上。用带食物到户外吃的这个活动记 picnic。|铺毯子，把饭带到户外吃 → picnic（野餐）|illustration
begin|be · gin|gin 联想起跑枪的一声“砰”，用第一步启动记整体。|乐团指挥在大家面前举起双臂，周围是准备演奏的乐手。抓住指挥发出信号、音乐将起的时刻。|举手发出开演信号 → begin（开始）|illustration
enough|enough|把 enough 想成容器里刚好达到需要的那道线。|桌上已经有几道菜，锅里还有食物，大人正在给人盛。用食物够大家吃的数量记 enough。|这一锅能给桌边的人都盛上 → enough（足够的）|illustration
class|class|把两个 s 想成并排学生，把整词圈在同一课堂里。|老师在黑板旁给围桌的小朋友展示东西，孩子们一起看。把同一个时段跟同一位老师学习的这一组人记成 class。|聚在同一教室听一位老师讲解的一组人 → class（班级）|illustration
few|few|把 few 想成大托盘里零零落落的几件小物。|大碗底只落着很少几颗青豆，旁边篮子也是空空的。视线落在能一个个数过去的少量豆子上。|碗底只有几颗豆 → few（很少的）|illustration
country|country|把 country 放到地图一块完整国界内。|地球仪上有些边界用颜色分开，海与陆也用不同色块。单独指图上按国界分出的一个单位，就是 a country。|用国界从地图上划出的一块 → country（国家）|illustration
die|die|把 die 想成生命监测线停止起伏的那一刻。|裂开的泥土上，一株植物还长着绿叶，另一株只垂着干枯的茎叶。借枯死的那一株记生命结束。|原来活着的植物干枯死亡 → die（死亡）|illustration
april|ap · ril|把 April 联想到春天“打开”的花芽，把它放在四月日历格。|细雨里，园丁蹲在花地里，脚边有郁金香和其他春花。用春雨和园艺场景联想 April。|春日下雨、郁金香开花的月份之一 → April（四月）|illustration
with|with|把 with 想成把两个对象牵到一起的绳子。|白发老人和孩子牵着手沿湖边散步。用 with 说明孩子是和谁一起走的。|孩子和老人一同走 → with（和、同）|illustration
plate|plate|把 plate 的字母摊到一个扁平圆面上。|厨房里孩子双手托住一个扁平圆盘，大人要把食物放到它上面。拿来盛食物的这一片是 plate。|托在手里等着盛菜的扁圆餐具 → plate（盘子）|illustration
together|to · gether|把 to 想成“向同一处”，gether 联系 gather“聚集”。|两个人分别握着桌子的一头，正合力把桌子抬起来搬动。用两个人做同一动作记 together。|桌子两头一起抬 → together（一起）|illustration
saturday|satur · day|satur 联想到 Saturn“土星”，day 是日子，把有环星球放在第六格。|一家人带着篮子在户外花摊选花，旁边还放着他们的包。把周末第一天的逛市集场景和 Saturday 连起来。|周末第一天去逛市集 → Saturday（星期六）|illustration
brown|brown|把 brown 写在树皮和巧克力之间，用土木色固定。|门边的狗蜷着身体，背毛和花盆都带着类似泥土的暖深色。用狗毛的色调记 brown。|狗身上近似泥土的颜色 → brown（棕色的）|illustration
spend|spend|把 spend 想成钱或时间从自己的储备里流出去。|水果摊前顾客朝摊主伸手，摊主把袋装水果交出来。顾客为拿到这袋东西要付出去钱。|把钱花在水果上 → spend（花费）|illustration
autumn|autumn|把 autumn 想成树叶慢慢换衣、落到地面的季节。|湖边树上的叶子转成橙黄，地上还有大片落叶，人正在落叶间走。认出从夏转凉后叶子落下的这个季节。|黄叶从枝头落到小路 → autumn（秋天）|illustration
help|help|把 help 的 h 想成两个人共同抬起重物的支架。|一人双手抱箱不方便腾手，门里另一人为其把门开到一边。用别人做一点事使搬运更容易来记。|一人搬箱，另一人开门 → help（帮助）|illustration
high|high|把 high 的两个 h 想成向上伸展的高架。|人物踮起脚尖，伸直手臂去够头顶的架子。要够到比平常手伸得更高的位置。|踮脚才能伸手够到的位置 → high（高的）|illustration
soup|soup|把 soup 的 ou 想成一碗圆口热汤。|长柄勺里的液体和小菜粒正流进有纹样的碗，还能看到碗上热气。看这种可以舀起来喝的菜汤。|从勺流进碗里、可喝的汤 → soup（汤）|illustration
choose|choose|把 choose 的两个 o 想成两个选项，用手点定其中一个。|水果摊上摆着一排果子，提篮的人伸手挑其中一个。图中手只拿打算选的那一个。|从摆出的一排里挑中一个 → choose（选择）|illustration
movie|mov · ie|mov 联系 move“动”，把一张张静止画面放动起来。|观众坐在一排排椅子里，只看到他们的后脑勺，前方大屏幕上有一条飞龙。屏上的故事就是他们看的 movie。|在影院大屏上播放的故事 → movie（电影）|illustration
believe|believe|把 believe 想成把一句话接进心里、当作可信内容。|小孩站在一地碎瓷片旁解释，大人蹲下来认真听。可把这幕读成相信孩子说的事，即把他的话当真。|听完对方的解释并觉得是真的 → believe（相信）|illustration
train|train|把 train 的一排字母想成彼此连接的车厢。|乘客正走上紧挨着轨道停放的车，后面的好几节车厢顺着同一条轨道排开。用沿铁轨相连的一列车来记。|在同一对铁轨上连成一列的车厢 → train（火车）|illustration
paper|paper|把 paper 的 p 想成卷起的纸边，整词放到薄薄纸面。|孩子正折一张白纸，桌上另有几张不同颜色的平片。用能够折出清楚折痕的这种薄片认 paper。|桌上拿来折纸船的薄片 → paper（纸）|illustration
if|if|把 if 放到有条件才开启的小门上。|门外乌云密布，人物在门口撑起伞。可以说 If it rains, I’ll take an umbrella，先说可能的条件，再说做什么。|如果遇到下雨，就会带伞 → if（如果）|illustration
big|big|把 big 的 b 想成鼓起的肚子，用占满空间记大小。|女孩站到南瓜旁边，南瓜高得几乎到她胸前，其他南瓜又小许多。图把体积差放在一起给你看。|跟孩子站在一起仍显得很大 → big（大的）|illustration
hand|hand|把 hand 的 h 想成伸开的拇指与手掌，其他字母排成手指。|画里的手掌朝上张开，五根手指和掌心都清楚，掌心托着一块石头。用手指和手掌合起来的部位记 hand。|五指和掌心托着石块 → hand（手）|illustration
yellow|yellow|把 yellow 的两个 l 想成两束阳光照着柠檬。|椅边卷伞和碗里的柠檬都呈明亮的暖黄色。把伞和水果两个不相干物件用共同色彩连起来。|柠檬和雨伞共有的亮色 → yellow（黄色的）|illustration
rich|rich|把 rich 想成储藏室里资源满到溢出的状态。|门前停着几辆车，人物身后是一栋带大片花园的大宅。用画面描绘的富裕生活记 rich。|豪宅、大花园和多辆车联想到富有 → rich（富有的）|illustration
know|know|把 know 的 k 留在词首但不发音，用脑海里已有答案记。|孩子抬起一块拼图，手边刚好有能配对的空位，上方还有一个灯泡符号。把脑中认出正确位置的那刻记为 know。|已经知道这一块该放哪里 → know（知道）|illustration
cousin|cous · in|把 in 想成进入同一个大家族，cous 连到同辈孩子群。|野餐毯上，两个孩子在两位大人身边一起玩。借这个大家庭相聚的场面记父母兄弟姐妹家的孩子。|同辈亲属在一起玩 → cousin（堂兄弟姐妹、表兄弟姐妹）|illustration
november|nov · ember|nov 联想“新”，把新雪落到十一月日历作时间钩子。|一家人裹好外套在河边走，树上的叶子已剩不多，路面却铺满落叶。借这个深秋场景联想 November。|深秋树快落光叶子的月份之一 → November（十一月）|illustration
cafe|cafe|把 cafe 与 coffee“咖啡”放到同一张小桌上。|户外两个客人坐在小圆桌喝饮料，后方站着端托盘的人。用这样能坐下喝咖啡和点饮料的地方记。|小桌旁坐下喝杯咖啡 → cafe（咖啡馆）|illustration
live|live|把 live 的 i 想成仍在活动的人，周围放上日常住处。|同一个客厅里有人抱靠垫坐在沙发上，猫也趴在地毯上。把一家人在这里继续过日常生活想成 live here。|把这里当家住下去 → live（居住）|illustration
her|her|把 her 放在动作指向女孩的箭头末端。|孩子把装满水果的碗交到蹲在前方的女子手边。说 He gives it to her，her 就指收水果的女子。|水果递给她 → to her（给她）|illustration
quick|quick|把 quick 想成刚亮灯就弹起的动作。|女子身子向桌边猛然探出，一只手伸向倾斜的杯子。用快点出手才能赶上的动作认 quick。|看到杯子倾斜，快速伸手 → quick（迅速的）|illustration
august|au · gust|gust 是“一阵风”，把这阵风吹进八月号码格。|海边的人穿夏装，身边摆着一页海滨主题的日历，周围的季节线索是晴天和海滩。借盛夏海边假期记 August。|盛夏的海边假期 → August（八月）|illustration
germany|german · y|German 联系德国的人和语言，-y 把地图连成国家名。|画中石造门有成排柱子，顶上有四马战车雕像，是柏林的勃兰登堡门。用柏林的这座门认出其所在国家。|勃兰登堡门所在的国家 → Germany（德国）|illustration
bag|bag|把 bag 的 b 想成装满后鼓起的袋身。|沿水边走的人提着有两根提带的布袋，里面露着长面包和菜。用能够把买来的东西一起拎走的容器记 bag。|带提手、能装购物品的袋子 → bag（包）|illustration
tennis|ten · nis|把两个 n 想成隔网对打的两个人，用来回击球记运动。|球场两人分站网的两侧，近处球手举着拍，球在往网另一边飞。用有拍、有网的这局运动来记。|用球拍把球打过场地中间的网 → tennis（网球）|illustration
cat|cat|把 cat 的 t 想成翘起的尾巴，配两只尖耳朵。|带条纹的动物蜷在橙色坐垫上，尖耳朵竖着，嘴边能看见须。用尖耳、须和蜷坐的姿态认 cat。|家中坐垫上尖耳有须的小动物 → cat（猫）|illustration
place|place|把 place 放到地图上落下的定位针旁。|几个人停在湖岸树荫下，把野餐布铺在一小块草地上。要问「他们挑了哪个地方」，就用 which place。|湖边铺下野餐布的那个位置 → place（地方）|illustration
dress|dress|把 dress 的两个 s 想成垂落裙摆的弧线。|人物在镜边举着一件蓝色衣服，镜里能看到上衣和长裙连在一起。这个整体穿法和一条单独裙子不同。|上身与裙摆连成一件 → dress（连衣裙）|illustration
mouse|mouse|把 mouse 的 m 想成两只圆耳，后面拖一条细尾。|柜角的地上蹲着一只圆耳小动物，背后有细细的尾巴，眼前还有 crumbs 一样的小碎屑。看体形、圆耳和长尾。|沿着柜脚找碎屑的长尾小动物 → mouse（老鼠）|illustration
car|car|把 car 的 c 想成方向盘，整词装到四轮小车上。|房子前停着一辆蓝色轿车，后备厢掀开，一家人正往里放行李。用能载人也能装行李的自家车辆记 car。|打开后备厢放行李的轿车 → car（汽车）|illustration
spell|spell|把 spell 的两个 l 想成排字用的两根边线。|桌上的本子摊开，大人手持笔，孩子跟着看笔尖所指。把要写的词一个字母一个字母说出或写出的动作叫 spell。|照顺序写出一个词的字母 → spell（拼写）|illustration
catch|catch|把 catch 想成双手闭合，把飞来的东西留在掌心。|草地上一人抛球，对面女孩双手向上伸去，球就在她的手边。用球飞来后把它接住记 catch。|等来球碰到手，再把它接牢 → catch（接住）|illustration
love|love|把 love 的 v 想成张开的双臂，整词把珍视的人抱进来。|白发长辈跪下来拥抱孩子，孩子也把双手搂到他的脖颈后。用双向的拥抱来记亲近和爱。|张开双臂，把喜欢的人拥入怀中 → love（爱）|illustration
four|four|把 four 的四个字母各配一个小方块。|桌面的一只碗里能辨出四个橙子，前面的几个和后面那个一起数进去。把数完的结果记成 four。|橙子数出一、二、三、四 → four（四）|illustration
show|show|把 show 想成掀开遮布，把东西转向观众。|孩子用双手举起一只花碗，把碗转向蹲在对面的成人。她主动把东西拿到对方看得见的位置。|把画好的碗举起来让别人看 → show（展示）|illustration
above|a · bove|把 bove 联想“拔高”，用对象悬在参照物上方的画面记。|女孩站在草坡上，红气球在她头顶更高的地方，下面垂着线。在这里 above 说明气球相对于人在哪里。|气球悬在女孩头顶上方 → above（在……上方）|illustration
cry|cry|把 cry 的 y 想成从眼角分出的两条泪线。|玩具散在地上，小孩眼边有泪，坐着的大人抱住他。用眼泪流下来、情绪已经表露的场景记 cry。|难过得流下眼泪 → cry（哭）|illustration
buy|buy|把 buy 放到钱从你手里换回商品的箭头上。|面包店柜台里的人把面包朝顾客递出来，顾客伸手接。顾客用钱换到面包的动作叫 buy。|付钱把店里的面包买到手 → buy（购买）|illustration
short|short|把 short 想成把长绳剪掉一大截后的剩余。|桌上两支蜡烛一高一矮，小的那支从底到火苗的长度明显短得多。用相邻的两支比较。|和长蜡烛相比高度更小 → short（短的）|illustration
sentence|sentence|把 sentence 想成单词牵手走进句号围成的完整话语。|桌上三张图卡排成一行，有人物、动作和苹果。借这三格想象一句完整的话 She eats an apple，说明是谁做了什么。|主语、动作、对象组成完整的话 → sentence（句子）|illustration
wear|wear|把 wear 想成衣物稳稳留在身体上的状态。|门边孩子头上戴帽、身上穿外套、脚上套雨靴。图中的物件已经在身上，可以用 wear 来描述这个状态。|帽子、衣服、雨靴都穿戴在身 → wear（穿、戴）|illustration
day|day|把 day 想成日历里从午夜到下一午夜的一整格。|圆形画面左边是夕照，右边是星月，中间还画了时钟。把明暗从白天走到夜晚的完整循环作为一天。|天亮转为天黑的一整轮时间 → day（一天）|illustration
better|better|把两个 t 想成比较时逐级向上的台阶。|人物两手提起两个包，一个有磨损的样子，另一个显得整洁结实。对比后，可以用 better 表示更适合的那个。|两个里表现更好的那一个 → better（更好的）|illustration
into|in · to|in 是“里面”，to 是“到”，连成从外到内的方向。|猫从篮口上方扑下，前脚已经探过篮沿。看从篮子外面进入篮子里面的方向。|猫跨过篮沿从外到内 → into（进入）|illustration
visit|visit|把 visit 想成亲自走到人或地点面前，停留一段。|戴帽来客提篮走到别人门前，主人拉开门伸手欢迎。用前往别人家短时见面记 visit。|提篮到人家的门前做客 → visit（拜访）|illustration
everyone|every · one|every 是“每个”，one 指一个人。|户外野餐桌旁的人纷纷举起手，一整桌都加入了同一个动作。把桌边的人一个个都算进去，就用 everyone。|桌边每个人都一起举手 → everyone（每个人）|illustration
wrong|wrong|把 wrong 想成答案与正确位置对不上、歪到一旁。|人物举的是方方的木块，对面石座上的孔却是圆的。看两种形状合不上，从这个不匹配处记 wrong。|拿方块去填圆洞，配错了 → wrong（错误的）|illustration
problem|problem|把 problem 想成挡在目标前面、需要想办法解开的障碍。|自行车停在路边，人蹲地拿气筒处理轮胎。可把中断骑行、需要先解决的这件事叫 problem。|车胎需要处理，行程被卡住 → problem（问题）|illustration
uncle|uncle|把 uncle 放到家庭树父母同辈的男性长辈旁。|孩子站在自行车边，旁边一名大人扶车，另一名大人蹲下照顾他。以亲属关系来想，父母的兄弟或某些男性姻亲可称 uncle。|陪孩子骑车的男性亲属 → uncle（叔伯、舅舅等）|illustration
key|key|把 key 的 k 想成带齿的小杆，整词插进锁孔。|门锁露在前景，一只手拿着金属小物伸进钥匙孔。这个用来解除门锁的东西就是 key。|插进锁孔后能开门的小物 → key（钥匙）|illustration
speak|speak|把 speak 的 ea 想成张口时向外展开的声音。|两人面对面坐在餐桌旁，其中一人一边抬手比画一边开口，另一人看着听。用嘴发出话语就是 speak。|把自己的话说给对面听的人 → speak（说话）|illustration
read|read|把 read 的 ea 想成展开的书页，视线沿文字移动。|扶手椅上的人把书打开，头低向纸上的内容，灯在椅子边。看她把注意力放在书页上的动作。|用眼睛看懂打开的书 → read（阅读）|illustration
email|e · mail|e 想成“电子的”，mail 是“邮件”。|两个人各用一台笔记本电脑，几只小信封的图标从一台连向另一台。用通过设备发送的信件记。|electronic（电子的）+ mail（邮件）→ email（电子邮件）|illustration
test|test|把 test 的两个 t 想成检查目标的两端夹具。|孩子们各坐一桌低头答题，旁边老师站着，墙上有时钟。用独立作答来检查自己学到多少的场景记 test。|在规定时间内各自答题 → test（测验）|illustration
july|july|把 July 固定在七月日历，用七支想象的彩旗提示位置。|绿荫下的人带着野餐篮坐在湖边，还有人在水里玩。借这段盛夏的活动联想 July。|暑假到湖边玩水的月份之一 → July（七月）|illustration
zero|zero|把 zero 的 o 想成空圈，里面一件东西也没有。|女孩把透明罐倒过来，对着摊开的手掌，罐口没有任何东西掉下来。数手里收到的东西，共零个。|东西一个都倒不出来 → zero（零）|illustration
again|a · gain|gain 想成“得到”，把整个词联想成同一件事再得到一次。|积木散在小孩身边，他又捡起一块往上垒。把这个画面理解为倒了以后再搭一次。|原来搭过，现在又搭一次 → again（再一次）|illustration
hello|hel · lo|把两个 l 想成两个人碰面后举起的手。|花篱两边的人抬手相互招呼。把见面挥手时说出的第一声问候记成 hello。|碰面挥手打招呼 → hello（你好）|illustration
people|people|把 people 想成许多各不相同的人聚进同一画面。|湖边能看到好几个家庭和游玩者，前景后景都有人。把图中的居民和游人合起来称为 people。|在湖边活动的许多人 → people（人们）|illustration
canada|can · ada|把 can 想成罐子，里面插一片加拿大枫叶，记整张旅行卡。|湖和雪山前，一个人举起中间有红枫叶的国旗。从旗面最醒目的图案认出 Canada。|红枫叶旗所代表的国家 → Canada（加拿大）|illustration
monkey|mon · key|先认 key“钥匙”，联想猴子拿走钥匙爬上树。|树中的动物一手挂着枝条，另一手朝果子伸去，长尾在下面卷弯。用树上攀握的姿势认猴子。|长尾、用手抓树枝和果子 → monkey（猴子）|illustration
sit|sit|把 sit 的 i 想成坐到座面上的人，t 作椅背。|女孩在木长椅上，身体落在座面，双脚还着地。用站着时没有、坐下时有的座面支撑感记。|把身体重量放到长椅上 → sit（坐）|illustration
seat|seat|把 seat 的 ea 想成展开的座面，重心放到能坐的位置。|车厢中有一排带靠背的座位，靠窗的一个已经有人坐，旁边还有空的。把可坐的一处叫 a seat。|给一个人坐的位置 → seat（座位）|illustration
cup|cup|把 cup 的 u 想成杯身，p 想成旁边的杯把。|桌面有一件带把手的小容器装着热饮，下面还垫着碟子。用把手和里面能盛饮料来辨认。|有把手、可盛着喝的饮料 → cup（杯子）|illustration
film|film|把 film 想成一卷记录连续画面的薄带。|观众面对银幕，幕上狐狸正在森林里跑。把他们正在观看的这段影像故事称为 film。|在大屏幕上播放的影像故事 → film（电影）|illustration
america|america|把 America 放到美国旅行地图上，用城市和国名定位。|人物收拾旅行箱，身边地球仪上涂出一块北美地区，还有自由女神像。用雕像来辨认美国。|自由女神像所在的国家 → America（美国）|illustration
monday|mon · day|mon 联系 moon“月亮”，day 是日子，把月亮放在每周第一格。|天色刚亮，提公文包的人沿河往办公楼走。借一周开头回到工作日的情景记 Monday。|周末后开始工作的第一天 → Monday（星期一）|illustration
sweden|swed · en|把 Sweden 放到瑞典地图卡，配黄蓝旗和北欧景色。|水岸的旗杆上挂着蓝底、黄十字的国旗，远处是一片临水街区。认出旗帜对应的国家。|蓝底黄十字旗 → Sweden（瑞典）|illustration
else|else|把 else 想成已经选过的格子之外另开的一个格子。|客人面前已有一盘菜，服务员还拿着本子等她开口。可以问 Anything else?，意思是这份之外还想要别的吗？|已经有这份，还要别的 → else（其他、另外）|illustration
portugal|portu · gal|把 Portugal 先认作葡萄牙旅行卡，用欧洲西端海岸定位。|黄色电车沿有坡度的城街开，远处是河和桥。把这幅里斯本街景作为葡萄牙的记忆线索。|里斯本街上的黄色电车 → Portugal（葡萄牙）|illustration
in|in|把 in 的 i 想成站进 n 形小屋的人。|藤篮的边沿围在小猫四周，只有头和一小部分身体露出来。篮沿里面是它所在的位置。|小猫被篮子四周围住 → in（在……里面）|illustration
top|top|把 top 的 t 想成物体最上方的一条横线。|有人站到梯子上，把星星装在常青树最高一段的树梢。沿着树干一路往上，最后就到 top。|整棵树最高的那一端 → top（顶部）|illustration
purple|purple|把 purple 想成红蓝颜料混在同一调色格里。|白椅上搭着一条紫围巾，椅旁花瓶中的花也是偏紫的。用同色的布和花记紫色。|围巾与花瓣共有的颜色 → purple（紫色的）|illustration
bottle|bott · le|把两个 t 想成窄瓶颈，下面画较宽瓶身。|水杯旁立着高一些的透明容器，上部收成细颈，口比杯窄。沿瓶颈倒水，里面的水可以分给杯子。|细颈、窄口的盛水容器 → bottle（瓶子）|illustration
june|june|把 June 写在六月的一半年度标记上，连到第六格。|太阳图案外一圈分着不同季节，有下雪、开花、海滩等。按一年顺序找向夏天过渡的一段，借这个时间位置记 June。|一年走到初夏的月份 → June（六月）|illustration
turn|turn|把 turn 想成箭头拐弯，中心点保持而方向变化。|手抓住圆形门把手，手心拧动它，而把手仍留在原来的位置。看朝一个方向转动的动作。|手握住门把并绕轴转动 → turn（转动）|illustration
piece|piece|把 piece 想成从完整拼图里取出的一小块。|蛋糕上缺掉一小角，小孩正把切出来的一块拿起来。用从整个圆饼分出的单独一份记。|从整个蛋糕切下一块 → piece（一块）|illustration
pink|pink|把 pink 连到白颜料里落下一点红的画面。|窗框外伸进一枝浅色花，花瓣接近粉红。透过同一扇窗可以看到它和蓝色湖水区别很大。|花瓣浅浅的红调 → pink（粉红色的）|illustration
lesson|lesson|把 lesson 想成课程时间表的一格，里面装一个明确学习目标。|泳池边的教练伸出一条手臂，水里的孩子练习相应动作。有人带着学、集中学一段就是 a lesson。|教练示范，孩子跟着练这一课 → lesson（课）|illustration
garden|garden|把 garden 想成围起种植空间、有人照料的绿地。|屋前一块地方分成种菜的菜床和摆花的边缘，有人提壶沿路浇水。围着房屋照料花草的地方是 garden。|屋前有小路、菜床和鲜花的地块 → garden（花园）|illustration
salt|salt|把 salt 的 l 想成撒盐时细细落下的一条线。|人物把细小白粒从手指间撒进冒着热气的碗中。用做饭时加入这些小晶粒调咸味记 salt。|手里撒进汤里调咸味的白粒 → salt（盐）|illustration
until|un · til|把 until 想成动作持续走到一条终止线。|小孩站在烤箱旁等，大人戴着手套把烤盘取出。可以说 wait until the food is ready，食物做好是等待到此为止的时刻。|一直等，等到烤好的那一刻 → until（直到）|illustration
each|each|把 each 想成把整组拆开，逐个单独照到。|几个孩子排成一列，手上各拿一个水果，大人正在递给下一个。看把同一项分给每一个人。|挨个给每个孩子一个水果 → each（每个）|illustration
women|wo · men|从 woman“女人”变复数，中间 a 换成 e。|花坛边有好几位成年女性在给花培土。单独指一位用 woman，数出这好几位就用 women。|woman（一位女性）→ women（多位女性）|illustration
feeling|feel · ing|feel 是“感觉”，-ing 把感受到的状态记成名词。|人物仰靠椅背，两手枕在脑后，表情很放松。用身体姿势联想到她内心经历的感觉。|从放松的姿势想到舒畅的情绪 → feeling（感受、情绪）|illustration
bath|bath|把 bath 想成身体泡进一池洗浴水的画面。|人物在深浴缸里坐着，水面的白泡沫围在身旁。把身体泡在浴缸里洗就是 take a bath。|用浴缸里的水泡洗身体 → bath（洗澡）|illustration
nine|nine|把 nine 两端的 n 想成数数范围的栏杆，中间排九个点。|篮里能看见八个苹果。沿着篮沿数完，再想往里添一个，就是九个。|图里的八个苹果再添一个 → nine（九）|illustration
twelve|twelve|把 twelve 放到钟面最高处，和十二个大刻度成一圈记。|纸盒前后两排各放六枚颜色不同的蛋。看整盒满格时数到的总数。|两排六个，合起来 → twelve（十二）|illustration
moment|moment|把 moment 想成时间长带上被手指捏住的小小一段。|门口背书包的孩子站着，大人蹲下来系鞋带。用出门前停下来系鞋带的短短一会儿记 moment。|出门前短暂停留的一刻 → moment（片刻）|illustration
want|want|把 want 想成手从自己这边伸向希望得到的东西。|孩子的手伸向泛红的大桃子，眼睛也看着它，水果还在碗里。用东西在眼前、想拿到它的愿望记。|看着桃子伸手想拿 → want（想要）|illustration
england|eng · land|land 是“土地”，eng 与 English 联系，记英格兰这片地方。|地球仪把大不列颠岛上南侧一片区域标成红色，邻近其他部分仍是别的颜色。用岛上的位置认 England。|大不列颠岛南部高亮的地区 → England（英格兰）|illustration
think|think|把 think 的 i 想成人站在脑海岔路上，选择如何判断。|吃饭的人手托下巴，头顶想象圈里浮着一个盐瓶。可把这个状态读作 I think the soup needs salt。|脑中对眼前的汤作判断 → think（认为）|illustration
another|an · other|an 是“一个”，other 是“别的”。|人物手里已经握着一个杯子，还朝架子上的杯子伸手。看已经有这一只，又要拿一只。|已有一个，又拿一个 → another（又一、另一个）|illustration
building|build · ing|build 是“建造”，-ing 在这里记建造出的实体。|街边一座有多层楼、成排阳台和地面入口的楼房立在画面中。把搭好的整座房子叫 building。|build（建造）→ building（建筑物）|illustration
sunny|sun · n · y|sun 是“太阳”，双写 n 接 -y，表示阳光充足。|人在露台吃东西，桌椅和植物投下清楚的影子，天空里一个明亮太阳。用大片直射光认天气。|sun（太阳）+ -y（有此特征）→ sunny（阳光充足的）|illustration
swim|swim|把 swim 的 w 想成水波，两侧手臂在波里划动。|游泳者浮在蓝色水面，双臂划过前方，身后溅起水花。看身体靠自己划水前进的动作。|在水中用手脚划动前进 → swim（游泳）|illustration
science|sci · ence|sci 想成“知道、弄明白”，-ence 把求知变成系统。|桌上有显微镜、样品和试管，学生凑到目镜前观察。用借工具观察、研究现象的动作记 science。|通过观察与实验了解事物 → science（科学）|illustration
snow|snow|把 snow 的 o 想成空中飘落的一团白雪。|孩子站在院中，地上、树枝上都积了一层白色，手套前还有白点落下。把天空落下的白色冰晶记住。|从天空飘下、盖白地面的东西 → snow（雪）|illustration
slowly|slow · ly|slow 是“慢”，-ly 描述动作方式。|近处蜗牛身体贴着小路，摆动很小，背着壳向前。用它一点点挪行的方式记 slowly。|slow（慢）+ -ly（动作方式）→ slowly（缓慢地）|illustration
flat|flat|把 flat 想成楼里同一平层的一套住处。|画把同一幢楼剖开，里面的卧室和客厅分成不同住户空间。单独有起居设施的一套是英式英语的 flat。|多户楼房里的其中一套住所 → flat（公寓）|illustration
glasses|glass · es|glass 是“玻璃”，-es 让你想到眼前成对的镜片。|孩子两手扶着面前的圆镜框，书摊在眼前。看架在鼻梁上、让视线通过的两片镜片。|戴着帮助看清书页的镜片 → glasses（眼镜）|illustration
special|spec · ial|spec 想成“单独看出的一种”，-ial 表特点。|男孩打开有花纹的盒盖，里面放着一只玩偶，盒外还有其他玩具。用这件被特地放在盒里的东西记 special。|特地装起来珍视的玩具 → special（特别的）|illustration
plant|plant|把 plant 想成根留土里、茎叶朝光伸出的生命。|窗台上花盆装着土，绿茎从里面长出来，下面有几片较大的叶子。认出在土里生长的这个生命体。|从盆里长出茎和叶子的生物 → plant（植物）|illustration
meat|meat|把 meat 与 meal“餐食”并排，区分其中来自动物的可食部分。|案板上有蔬菜，厨师却从锅里夹出一块煎过的棕色食材放到盘中央。看盘中和菜配在一起的那块。|夹到盘中央、和蔬菜同桌的肉 → meat（肉）|illustration
swimming|swim · m · ing|swim 是“游泳”，双写 m 接 -ing。|泳池里有人划动双臂，水面留下长长的水花。把做这件事的活动名称记为 swimming。|swim（游）+ -ing（活动）→ swimming（游泳）|illustration
grass|grass|把两个 s 想成密密弯曲的草叶，整词铺到地面。|孩子和兔子在草地上，脚边是一片成束长出的细叶。抓住一根根窄叶，认出地面覆盖的草。|铺满脚边的细窄绿色叶片 → grass（草）|illustration
teach|teach|把 teach 与 teacher 连起来，把人拿掉，留下教会别人的动作。|大人坐在孩子旁边，弯腰做给他看怎样打鞋带，孩子也低头练。用把方法传给别人记 teach。|先示范，教孩子自己做 → teach（教）|illustration
switzerland|switzer · land|land 是“土地”，把 switzer 与瑞士雪山旅行卡绑定。|阿尔卑斯山湖旁有一列红色火车，房子旁还挂着红底白十字旗。旗帜和雪峰一起提示瑞士。|红底白十字国旗 → Switzerland（瑞士）|illustration
carry|carry|把 carry 想成物品重量始终随你一起移动。|人物提着布袋登上台阶，袋子跟着她从低处被带到上方。看同一个人拿着同一个物件移动。|拿着布袋把它带到别处 → carry（携带）|illustration
hair|hair|把 hair 的 h 想成竖起的发丝，整词放到头顶。|人在镜前用刷子理顺头后的长发，镜里还能看到黑发披着肩。用从头皮长出来、可梳理的部分记。|镜前正梳理的那一把长头发 → hair（头发）|illustration
green|green|把 green 的两个 e 想成刚展开的两片嫩叶。|孩子拿起一片叶子，衣服和周围很多草木都是相近的色调。用叶子和身上衣物的共同色调记。|叶子和上衣共有的颜色 → green（绿色的）|illustration
call|call|把 call 的两个 l 想成电话两端的人，中间有声音连接。|坐在椅子上的人把电话放到耳边，另一幅小画面里的通话对象也拿着电话。用透过电话联系远处的人记。|把电话放耳边和对方说话 → call（打电话）|illustration
cheese|cheese|把 cheese 的两个 e 想成奶酪切面上的两个小孔。|桌上有一大块带小孔的浅黄食物，旁边切出了几份薄片。用块状和薄片两个样子记奶酪。|从带小孔的黄块上切下奶酪片 → cheese（奶酪）|illustration
long|long|把 long 的 o 想成绳圈打开后向两端拉伸的起点。|人物举起彩带的一端，彩带从她手里垂下，绕过近处还通向房间另一头。比较两端隔开的距离。|彩带从室内一头伸到另一头 → long（长的）|illustration
meeting|meet · ing|meet 是“会面”，-ing 记成围绕议题聚到一起的活动。|好几个人围一张桌子坐，桌边有人抬手发言，其他人朝她看。把在同一时间集中讨论的活动记住。|meet（会面）+ -ing（活动）→ meeting（会议）|illustration
waiter|wait · er|wait 在这里想成“侍候客人”，-er 指做这件事的人。|餐厅里站着的人单手托起盘子走向桌边，客人都还坐着。用端菜给客人的工作记 waiter。|端托盘给客人上菜的人 → waiter（餐厅服务员）|illustration
bank|bank|把 bank 想成让钱安全存入并可取出的柜台。|顾客和工作人员隔柜台交接，后方有一扇圆形的金库门。结合办理钱款的柜台和存放财物的地方。|有钱款柜台和金库的机构 → bank（银行）|illustration
plan|plan|把 plan 想成行动之前先摊平的一张步骤图。|两位徒步者还没出发，正蹲在地形图旁，手指对着可能要走的区域。用先定好下一步再动身来记。|走之前先把路线想好 → plan（计划）|illustration
funny|fun · n · y|fun 是“乐趣”，双写 n 接 -y，联想笑声连着冒出。|小狗戴着一顶对它来说很大的帽子，周围孩子全在笑。用「这个样子把人逗笑了」记 funny。|狗戴上大帽子，把大家逗笑 → funny（滑稽的）|illustration
pay|pay|把 pay 想成账单与钱在柜台配对的动作。|买面包的人把手伸向商店柜台，店员在另一侧等着收取。用交易完成前顾客把钱交出去的动作记。|把买面包的钱交给店员 → pay（支付）|illustration
old|old|把 old 的 o 想成树干一圈圈年轮，连着时间留下的痕迹。|大狗和小狗靠在一起，大狗口鼻周围毛色斑白。用它和年轻小狗对比出来的年龄感记 old。|口鼻毛已经斑白的年长大狗 → old（年老的）|illustration
italy|italy|把 Italy 写到靴子形的意大利地图上，借外形定位国家。|海上地图的陆地伸出来一条长条，末端弯折，旁边还有几个岛。用一只靴子形状的半岛来认。|靴子形半岛提示 → Italy（意大利）|illustration
mistake|mis · take|mis 是“错”，take 是“拿、取”。|孩子试把方形积木塞进圆形所在的位置，旁边另有形状不同的孔。用判断出错选错孔来记。|选错了积木应该放的孔 → mistake（错误）|illustration
repeat|re · peat|re 是“再一次”，peat 想成同一拍动作。|大人举手拍掌，孩子用相近手势再做一遍。把已经做过的一拍接着做一次叫 repeat。|看一次拍手，再跟着做一次 → repeat（重复）|illustration
welcome|wel · come|wel 联系 well“好”，come 是“来”。|主人拉开门、张开手臂，门外的人提着东西到达。用她看到客人时的迎接动作和问候记。|开门又张开手臂迎接客人 → welcome（欢迎）|illustration
strawberry|straw · berry|straw 是“稻草”，berry 是“浆果”，用草垫上的红果作联想。|手从篮边拿起一只红果，外面布满细小种点，果顶还有绿色小蒂。用表面和蒂辨认草莓。|用两指捏起的红果带浅色种点 → strawberry（草莓）|illustration
sixteen|six · teen|six 是“六”，-teen 是十再加几。|托盘里的小点心排成四行四列。把每行四个、总共有四行的数目记下来。|四行四个相加 → sixteen（十六）|illustration
week|week|把两个 e 想成周末两格，整词装进七格日历。|孩子把衣服在地上分成连续几套，各套旁边都放着相配物品。把一个个日子放在一组七天里读。|七天归成一个时间单位 → week（周）|illustration
seventeen|seven · teen|seven 是“七”，-teen 是十再加几。|女孩在小碗边把彩珠排成直线。借一颗颗点数的动作记十七，其中 -teen 提醒属于十几。|seven（七）+ -teen（十几）→ seventeen（十七）|illustration
wednesday|wednes · day|把 wednes 联想智慧神，day 是日子，固定在第三格。|日历横向排开，人物把图案贴在从左往右第三个位置。按星期一开头来数，这是星期三。|从周一数到第三天 → Wednesday（星期三）|illustration
a.m.|a. · m.|把 a.m. 放在午夜以后、正午以前的半圈钟面上。|阳光刚照进餐桌旁的窗，人物端起杯子、旁边还有早餐。借这个中午前的日常时刻认 a.m.。|中午之前的早餐时段 → a.m.（上午）|illustration
new|new|把 new 贴到刚拆封、第一次出现的东西上。|桌上有一个刚打开的纸箱，人物手中的水壶亮亮的，旧水壶放在边上。对比刚从包装拿出的样子。|刚打开包装拿出来的水壶 → new（新的）|illustration
cooking|cook · ing|cook 是“烹饪”，-ing 表过程。|人物在炉边用铲翻锅里冒热气的蔬菜，案板上还放着切完的食材。把原来的食材做成熟饭菜的过程是 cooking。|cook（做饭）+ -ing（活动）→ cooking（烹饪）|illustration
family|family|把 family 放进家庭合照的外框。|沙发上有孩子、父母一辈和白发长辈，大家坐得很近。用从不同辈分合成的亲属群体来记 family。|几代亲属坐在同一张沙发上 → family（家庭）|illustration
example|ex · ample|把 ex 想成“拿出来”，ample 连到整类里的一个样本。|篮里摆着几种水果，大人拿起一只橙红水果给孩子们看。用其中一个让大家明白这一类是什么样。|从一篮里挑一个给大家作说明 → example（例子）|illustration
december|dec · ember|把 dec 与十进制的十联系，再让两个额外小格把号码推到十二。|家人围着装饰过的常青树，窗外地面和树上有雪，树下还有礼物。借圣诞节的时间联想十二月。|下雪时装点圣诞树的月份 → December（十二月）|illustration
metre|metre|把 metre 写在标准米尺上，用长度实物记单位。|桌边的人把手臂向两侧伸直，像是在比画一段长度。借手与手之间的距离来体会一米长度的数量级。|用伸开的双臂想象一段约一米的长度 → metre（米）|illustration
hate|hate|把 hate 想成两手把讨厌的东西远远推开的动作。|人物皱眉后退，捏着一只滴水的袜尖，把它举得离身体很远。用这种强烈排斥的反应记 hate。|皱眉把湿袜子推远 → hate（非常讨厌）|illustration
sleep|sleep|把两个 e 想成合上的双眼，整词伏到枕头上。|小猫把身体蜷成一团，眼睛闭着，头靠在前脚边。用闭眼休息、没在清醒活动的状态记 sleep。|蜷在暖气旁闭眼睡着 → sleep（睡觉）|illustration
table|table|把 table 的 t 想成桌面和桌腿的侧影。|一家人围坐，食物摆在中央横平的木面上，下面有腿撑起来。用大家放饭菜在上面的家具记 table。|有腿支撑、能放饭菜的平面家具 → table（桌子）|illustration
join|join|把 join 想成分开的两根线接上同一个结。|围裙队伍朝从画外走来的人张开手欢迎，队伍里空出一处。可把从外面走进原来一组人的动作记成 join。|站进已经在一起的那组人 → join（加入）|illustration
useful|use · ful|use 是“用途”，-ful 是充满。|桌下很暗，手电的亮光照出掉在地面的钥匙。抓住亮光在当下实际帮人完成了一件事。|use（用途）+ -ful（有）→ useful（有用的）|illustration
like|like|把 like 想成目光愿意停留、手愿意靠近。|人物靠着窗台的坐垫读书，猫在身边，姿势很自在。用愿意安静地花时间做的这件事联想 like。|乐意在窗边坐着读书 → like（喜欢）|illustration
note|note|把 note 想成将重要一点从长篇内容中单独记下。|交谈的人面前摊着纸和书，对面还在讲话。可以想到把谈话重点简短记到纸上，方便事后再看。|把要记的内容用几字写下来 → note（便条、笔记）|illustration
fall|fall|把两个 l 想成向下滑落的长线。|小孩抬头，红果已离开树枝，悬在半空，下面是草地。顺着果子从树枝往地面落的方向看。|苹果脱离树枝向地面落 → fall（落下）|illustration
thirty|thir · ty|thir 联系 three“三”，-ty 记十个一组。|三个盘子各放两行橙子，一只盘子能数到十个。用三组十个相加记 thirty。|三盘，每盘十个 → thirty（三十）|illustration
best|best|把 best 放在比较台阶的最高一级。|台面有几块烤出来的点心，人物专拿起颜色和形状最理想的那一个。用几样里挑出最好的来记 best。|几件里挑质量最满意的一件 → best（最好的）|illustration
any|any|把 any 想成手指可落在任意选项上。|大人用手指着装满书的书架，小孩还没拿定其中一本。可说 You can choose any book，这里哪一本都行。|书架上任意一本都可以挑 → any（任意的）|illustration
shopping|shop · p · ing|shop 是“购物”，双写 p 加 -ing。|超市里有人推着购物车，从菜架上挑选要带走的东西。选购商品这件事就叫 shopping。|shop（购物）+ -ing（活动）→ shopping（购物）|illustration
alphabet|alpha · bet|alpha 和 beta 联想最前两字母，代表整套字母队伍。|孩子和大人把不同形状的彩块排成一行。把彩块当作比喻，想象 A 到 Z 也各有固定的位置。|把一套字母按顺序排开 → alphabet（字母表）|illustration
address|ad · dress|dress 联想“装扮”，把地点穿上精确的门牌衣服。|送货人提着纸箱走向一栋房屋的前门。能让包裹送到这一户的地点信息是 address。|把包裹送到哪一户所需的位置 → address（地址）|illustration
win|win|把 win 的 w 想成高举双臂庆祝。|跑道上领头的人抬起双手，第一个冲过红带，其他人仍在身后。|率先冲过终点 → win（获胜）|illustration
grow|grow|把 grow 想成同一株苗在刻度尺前不断长高。|园丁蹲在地上，小苗从土里伸出，旁边同类的向日葵已长得很高。比较从矮苗到高株的变化。|从小苗长成更高的植株 → grow（生长）|illustration
box|box|把 box 的 o 想成盒里的空间，b、x 组成封住的边。|桌上有个打开的纸质容器，四面竖起，里面用填料包住几只杯子。|用四周的纸板装住物件 → box（盒子）|illustration
fun|fun|把 fun 放到让人自愿笑着参与的活动中。|三个孩子在水洼里跳，水花溅起来，几个人都面带笑容。用他们觉得好玩的一刻记。|踩水时觉得好玩 → fun（乐趣）|illustration
beard|beard|先认 ear“耳朵”，想胡须从耳侧延到下巴的路线。|人物对着镜子打理下巴和脸颊附近的毛发，头发在镜像里是另一块。看脸下半部的毛。|长在下巴和脸颊上的胡须 → beard（胡须）|illustration
wet|wet|把 wet 的 w 想成沾在表面的水波。|蹲在水边的孩子从脚边提起一只袜子，水还从袜尖滴下来。|袜子沾水，还会滴水 → wet（湿的）|illustration
money|money|把 money 想成交易中能换回商品的一套凭证。|货摊前，顾客把小物件递给摊主，摊主把装好的食物递过来。以付款一方的手为线索想 money。|用来换到货物的支付物 → money（钱）|illustration
agree|agree|把 agree 的两个 e 想成面对同一方向点头的人。|两个人从两侧举起同一块带叶片图案的布，边看边交谈。把双方最后都选中同一块布的情形记成 agree。|两人对同一个选择点头 → agree（同意）|illustration
now|now|把 now 放在时间轴上正在闪动的光点。|孩子在桌边指向眼前的餐盘，食物已经盛好，热气正冒出来。把图上这一刻叫 now。|就在食物摆到面前的这一刻 → now（现在）|illustration
real|real|把 real 想成手能确认、事实能支持的对象。|草地前有玩具兔，远处有一只正在跑的活兔。用会自己蹦走的那一只和玩具相对照。|会自己跑的是活兔 → real（真实的）|illustration
someone|some · one|some 是“某个”，one 指一个人。|隔着门玻璃能看见一道人影，室内的人还看不清是谁。可以说 Someone is at the door。|门外有人，身份还不知道 → someone（某人）|illustration
hear|hear|先认 ear“耳朵”，声音进入它便能听见。|人物在床上转向开着的窗，窗外枝头有鸟。想象鸟声传进屋，耳朵接收到声音就是 hear。|窗外的鸟声传进耳朵 → hear（听见）|illustration
please|please|把 please 想成请求前放上的一块柔软垫子。|餐桌上一人朝水壶伸手，另一个人把壶举起。可以礼貌地问 Pass the water, please。|请对方递水时加上的礼貌用语 → please（请）|illustration
hard|hard|把 hard 想成工具敲上去却不容易变形的材料。|孩子在沙地上摸一块石头，旁边的沙松散、容易拨开。用石块顶着手指、很难压变形来记。|和软沙并排的一块硬石 → hard（坚硬的）|illustration
terrible|terr · ible|terr 想成“惊惧、不安”，-ible 让事情带出强烈坏感受。|一碗深色食物还冒着热气，尝的人却皱眉往后仰，伸手推开。用强烈嫌弃的反应记。|糟得刚尝就想推开 → terrible（糟糕的）|illustration
feel|feel|把两个 e 想成伸出去的两只手指，连接内外感受。|炉火旁的大人把毯子裹到孩子身上。接触毯子后身体能感到暖，可说 feel warm。|身体感受到毯子带来的暖意 → feel（感到）|illustration
toy|toy|把 toy 想成小手能够操作、用来玩耍的物件。|孩子坐在地毯上推一辆小汽车，旁边还有布兔。都是用来玩的物件。|缩小的汽车和布兔都能拿来玩 → toy（玩具）|illustration
so|so|把 so 想成手势把程度拉到眼前这么高。|人面对冒着厚厚热气的汤，身体后仰，还举手挡在面前。可说 It’s so hot，so 加强「热」的程度。|汤热到人向后让开 → so（这么、如此）|illustration
climb|climb|把 climb 的 b 想成身后的背包，写着但不发音。|背着包的人手抓高处石块，脚踩下方的岩面，身体沿斜坡往上。|手脚一起把身体带到更高处 → climb（攀登）|illustration
bird|bird|把 bird 的 b 想成展开的一侧翅膀。|枝头有只动物用尖嘴衔着食物，身上有羽毛，旁边是雏鸟的巢。|有羽毛、会衔食回巢的动物 → bird（鸟）|illustration
game|game|把 game 想成规则围起的一段挑战。|两个孩子坐在棋盘两侧，手边还有小棋子和骰子。看按规则轮流玩的一局。|按轮次移动棋子的活动 → game（游戏）|illustration
single|single|把 single 放到独自站着的一件物品上。|圆桌上摆着一支点亮的蜡烛，桌的其他位置没有第二支。|一整张桌上只有这一支 → single（单个的）|illustration
park|park|把 park 想成城市里留给散步休息的一片绿地。|树荫、草地、小径和水边分成可散步、可坐下放松的公共空间。用图中多人活动的绿地来记。|给人散步、野餐、玩耍的绿地 → park（公园）|illustration
boy|boy|把 boy 的 o 想成角色卡上的男孩头像。|孩子跪在沙坑里，把沙装进桶里留作城堡的一部分。用图里正在堆沙堡的男孩子记 boy。|跪在沙坑里堆城堡的男孩 → boy（男孩）|illustration
chicken|chick · en|chick 是“小鸡”，-en 连着记成鸡这种动物。|谷仓门边有两只鸟，一只低头啄地，头上能看见鸡冠。抓住鸡冠和在地上啄食的样子。|戴鸡冠、在地上啄食的家禽 → chicken（鸡）|illustration
milk|milk|把 milk 的 i 想成倒进杯中的一条白色液流。|孩子端起有叶片图案的壶，向透明杯里倒白色液体。就看杯中慢慢升高的白色饮料。|从壶里倒出白色奶液 → milk（牛奶）|illustration
and|and|把 and 想成把两张卡片系到同一根绳上的结。|野餐篮里看得见面包，画边和篮旁还有可以搭配的食物。用 and 把两样都带上的东西连接起来。|面包和另一样东西都装上 → and（和）|illustration
most|most|把 most 想成总盘子里最大的一份。|街上雨线很多，画里许多行人撑着伞，仍有少数人露在雨里。用人数多的一边想 most people。|撑伞的人占场景里的大多数 → most（大多数）|illustration
story|story|把 story 想成从开头沿事件走到结尾的一条线。|长辈向围坐的孩子比画，上方浮现森林里的人物和连续发生的情景。看她正在把一段经历讲出来。|把人物发生的事讲给别人听 → story（故事）|illustration
other|other|把 other 放到已指过的那一件之外。|人物已经拿着一只有图案的手套，桌上还摆着另外几只不同颜色的。指除了手里这只以外的。|手里那只之外的手套 → other（其他的）|illustration
apple|apple|把两个 p 想成苹果两侧鼓起的果肉，l 想成果梗。|砧板上有整个红果和一半切面，切开的浅色果肉里可见深色种子。|红果切开，果肉中可见籽 → apple（苹果）|illustration
chinese|chin · ese|Chin 联系 China，-ese 连接人、语言和相关性质。|人物掀开竹蒸笼，里面有一排冒着热气的面食。把这幅蒸笼里的食物和 Chinese food 联系起来。|竹蒸笼里的中式面食 → Chinese（中国的）|illustration
air|air|把 air 放到看不见却能鼓起气球的内容物里。|窗扇开着，白窗帘向屋里飘起来，人物的头发也被吹动。空气看不见，帘子能看出它在流动。|从吹动的窗帘感到空气 → air（空气）|illustration
because|be · cause|cause 是“原因”，整个词把后面内容接成原因。|雨点绕着黄色外衣的孩子落下，孩子撑起红伞。可说 She opened her umbrella because it was raining。|撑伞这件事是因为下雨 → because（因为）|illustration
team|team|把 team 想成几个人握住同一根目标绳。|几位穿统一球衣的人站成圈，把手叠到中央。为赢下同一场比赛而一起努力的这一组，就是 team。|同队球员把手叠在一起 → team（队）|illustration
right|right|把 right 想成拼图放到对应位置后严丝合缝。|桌面拼图中留着空位，孩子的拼片边缘对上了缺口。用形状能对上的那个选择记。|选到能严丝合缝的拼片 → right（正确的）|illustration
difficult|dif · fic · ult|dif 想成“不顺”，fic 想成“做”，用做事被阻力挡住记。|人提着沉大的箱子往高台阶上搬，身子向前用力。用提着重物还要爬台阶记这件事做起来难。|提大箱子上台阶很吃力 → difficult（困难的）|illustration
pencil|pen · cil|先认 pen“笔”，cil 想成一根细棒，把注意力转到笔芯。|画猫的人握着黄色木杆工具，旁边还放着橡皮擦。用能落下素描线条、擦掉后可重画的这支笔来记。|与橡皮搭配、用来画素描的笔 → pencil（铅笔）|illustration
somebody|some · body|some 是“某个”，body 在这里代表人。|模糊门玻璃另一边立着一个黑影，屋里的人从门口张望。知道有人，却一时看不出是谁。|门外看不清身份的一个人 → somebody（某人）|illustration
person|person|把 person 放到人群里被单独圈出的一位身上。|雨中站台只有一位撑伞的人等车，其他地方没有第二个身影。用这一位独立的人记 a person。|站台上等车的一个人 → person（一个人）|illustration
street|street|把 street 的两个 e 想成街两侧并排的店面。|房屋与商店沿两侧排开，几个人从斑马线穿过，中间能让车通过。|两旁有房子，中间供行人车辆通行 → street（街道）|illustration
include|in · clude|in 是“里面”，clude 想成“关、圈住”。|打开的野餐篮里放着面包、饮料瓶和水果。用把几项都算成这只篮子的内容理解 include。|篮里有面包，也把水果和饮料算进去 → include（包括）|illustration
radio|radi · o|radi 想成“向外发射”，o 想成接收声音的小喇叭。|桌旁有带旋钮和天线的小盒子，做饭的人正伸手按它的控制处。用收听广播声音的装置记 radio。|有天线和调台旋钮的小收音设备 → radio（收音机）|illustration
post office|post office|post 是“邮政”，office 是“办事地点”，词间保留空格。|顾客把包裹交到柜台，工作人员后方有很多收件小格。借分类收发邮件和包裹的这个场所记。|post（邮政）+ office（办事处）→ post office（邮局）|illustration
ice|ice|把 ice 想成水被低温定住、能拿起的一块。|透明杯里浸着几块有棱角的透明固体。用放在水里能融化的冻水记 ice。|杯中有棱角的冷冰块 → ice（冰）|illustration
evening|even · ing|把 evening 连到白天逐渐合拢、夜色开始的一段。|一家人围着亮灯的餐桌，窗外开始变成深蓝，天边还有一弯月亮。用白天结束后这段时间记。|天已暗下、晚饭正开始的时段 → evening（傍晚、晚上）|illustration
everything|every · thing|every 是“每一个”，thing 是“事物”。|柜子空了，衣物整齐地塞进摊开的行李箱。可说 Everything is in the suitcase，把原先要拿的都算进去。|every（每一）+ thing（物）→ everything（一切）|illustration
west|west|把 west 放到日落一侧，用太阳归去的方向定位。|人物的影子朝近处拉长，太阳正在远方的地平线处落下。日落的一方可作为 west 的方向线索。|面对太阳落去的方向 → west（西方）|illustration
brother|brother|把 brother 放到家庭合照里同辈男孩的关系线上。|画上有几个家人在同一张野餐毯上，其中一个男孩坐在大人之间。借家庭场景想象从兄弟姐妹角度叫他哥哥或弟弟。|同一家庭中的男性同胞 → brother（兄弟）|illustration
mountain|mount · ain|mount 想成“向上攀登”，ain 把镜头拉到巨大山体。|湖畔人物面前高高升起一座岩石峰，峰顶有雪，树线在更低的位置。用明显隆起的山体记。|比湖岸高出许多的有雪山峰 → mountain（山）|illustration
than|than|把 than 放在比较尺的中间，左右摆比较对象。|男孩和女孩背靠背站，身高一看就能比较。说 He is taller than she is，than 引出「比谁」。|身高较高，再补上比较对象 → than（比）|illustration
warm|warm|把 warm 想成掌心靠近热杯却不烫的舒适感。|窗外有雪，屋里的人靠上点着的炉火，腿上还盖了毯子。用让身体从冷转为舒服的温度记。|炉火和毯子让人温暖 → warm（温暖的）|illustration
future|future|把 future 放在时间带前方还没有走到的路段。|孩子在土里种下一株小苗，头顶的回想样式图却显示一棵高大的树。用还没成真、在以后才会有的事记。|今天种下苗，以后长成树 → future（未来）|illustration
german|german|把 German 连到 Germany 地图卡上的人和语言。|人物端着有奶油和樱桃的蛋糕，柜旁还摆着德国的黑红金三色旗。用国旗定位 German。|黑红金三色旗所指的国家 → German（德国的）|illustration
all|all|把 all 的两个 l 想成框住整组东西的两边。|野餐桌边坐着好几个人。可以按顺序指一圈，把桌边每个人都包含进 all of them。|从第一位数到最后一位，全都算 → all（所有的）|illustration
come|come|把 come 的路线画成朝观察者所在位置靠近。|来客沿路走向打开的家门，门里的人正朝她招手。从招手的人所在的地方看，对方是朝这里而来。|来客走向说话的人 → come（来）|illustration
eat|eat|把 eat 的 ea 想成张口接住食物，t 连到咽下的动作。|女孩双手捧着西瓜，牙齿已咬进红色果肉。用把食物送到嘴里咬下的动作记。|对着瓜瓤张嘴咬下 → eat（吃）|illustration
carrot|car · rot|car 是“小车”，rot 联想 root“根”，用车装橙色根的画面记。|手扒开泥土，地下露着一根上粗下细的橙色根，上面还连着绿叶。|泥里挖出的尖长橙色菜根 → carrot（胡萝卜）|illustration
near|near|把 near 的 ear 想成说话时不用大声也听清的近距离。|站台和一排街边小店隔着很窄的一段路，走几步就能过去。用两处距离小来记。|小店离车站几步远 → near（在……附近）|illustration
parent|parent|把 parent 放到家庭树中孩子向上连接的两位之一。|大人蹲在门边，正替要出门的孩子扣上外套。用承担照顾孩子责任的父母一方来记。|帮孩子穿好衣服的父母一方 → parent（父亲或母亲）|illustration
famous|fam · ous|fam 联系 fame“名声”，-ous 表带着很多这种特点。|走在红毯上的人四周围着摄影师，镜头都朝向她，后面还有许多观众。用到哪里都容易被认出记。|大家都认识并争相拍的人 → famous（著名的）|illustration
just|just|把 just 想成只圈住眼前这一点，不再向外加。|桌上盘中饼干还很多，孩子手里只挑起一片，另一只手也抬起来。可以说 Just one，即仅仅一个。|从一盘里只拿一个 → just（仅仅）|illustration
birthday|birth · day|birth 是“出生”，day 是“日子”。|家人围着孩子鼓掌，桌上有一排蜡烛插在蛋糕上。用这顿庆祝出生日期的聚会记。|birth（出生）+ day（日子）→ birthday（生日）|illustration
butter|butter|把 butter 写在从奶制成的淡黄软块旁。|吐司上放着卷起的一片浅黄脂肪，后面碟子里还放着一整块。温热吐司上能抹开的是 butter。|把浅黄的黄油抹在吐司上 → butter（黄油）|illustration
college|col · lege|col 想成“一起”，lege 联想“学习的一群人”。|教学楼的玻璃窗后有人在学习，走廊和门口也有带书的年轻人。把中学毕业后可以去继续学习的院校联想到 college。|青年学生继续学习的院校 → college（学院）|illustration
close|close|把 close 想成两边向中间合拢，直到入口不见。|雨落在窗外，人物双手按着窗框往里合。把两边的空隙合到一起是 close。|握窗框把窗合上 → close（关上）|illustration
off|off|把 off 的两个 f 想成接口分开后留下的两段。|门在背后开着，小狗却已经穿过门沿小路向前跑。用 be off 联想离开先前待着的位置。|小狗从门边跑开 → off（离开）|illustration
wait|wait|把 wait 的 i 想成站在时钟旁暂不离开的人。|候车棚里有人对着空空的公路坐着，行李还放在脚边。所等的车没有来，只能留在原地。|车没到，人在站棚继续等 → wait（等待）|illustration
under|under|把 under 放到桌面下面的阴影里。|猫身上方是桌面，左右能看到垂下的桌腿。对同一张桌子说位置，可以用 under the table。|猫躺在桌面较低的一侧 → under（在……下面）|illustration
italian|itali · an|Italy 的 y 变 i，接 -an，表示与意大利相关。|厨师在港湾边揉擀面团，桌上有长面，远处水道停着小船。借意式面食与水城风景联想 Italian。|Italy（意大利）→ Italian（意大利的）|illustration
on|on|把 on 的 o 想成落到平台上的球，n 像支撑架。|红苹果放在桌面上，桌面从下方托住它，碗则摆在桌下。听到 on the table 时看苹果。|苹果接触并放在桌面上 → on（在……上）|illustration
personal|person · al|person 是“个人”，-al 表有关。|徒步者打开自己的随身包，能看见眼镜、水壶和日常小物。用属于她个人的东西来记 personal。|person（人）+ -al（有关）→ personal（个人的）|illustration
possible|poss · ible|poss 想成“能”，-ible 想成“可以做到”。|孩子站到小凳上，把手伸向原本很高的架子。站得高了，原先够不到的地方现在有机会够到。|加一个凳子就有办法够到 → possible（可能的）|illustration
cent|cent|cent 联想到“一百”，把一元切成一百分的小格。|作交易时，柜台上摆了小额现金，买家伸手在交付。把一美元拆成一百小份，每一份就是一 cent。|一美元的一百分之一 → cent（分）|illustration
say|say|把 say 放到已经从嘴里说出的具体内容上。|户外桌边的男子双手比画，正在向对面人开口。say 可以引入他实际说出来的内容。|把想说的那句话说出来 → say（说）|illustration
lot|lot|把 lot 想成许多东西聚成的一大批。|摊边人两手各提满满一筐果子，旁边车上仍摆满了其他果子。可以说 a lot of fruit。|提满两筐还剩许多 → a lot（大量）|illustration
grandfather|grand · father|grand 把辈分往上推，father 是父亲。|白发长辈和小孩蹲在泥地旁种苗，另一位大人陪在身边。把这位隔了一辈的男性长辈记为 grandfather。|grand（隔一代）+ father（父亲）→ grandfather（祖父、外祖父）|illustration
dear|dear|把 dear 的 ear 想成愿意认真听亲近之人说话的耳朵。|白发长辈和孩子一起看照片，长辈把照片紧贴在胸前。dear 可用来称呼或描述心里很珍爱的人。|把亲人的照片贴紧胸口 → dear（亲爱的）|illustration
sorry|sorry|把 sorry 的两个 r 想成低下的肩膀，连着后悔动作记。|杯子倒在桌边，另一个孩子身上有泼湿的痕迹。把其中一人低头表示抱歉的情境和 sorry 连起来。|弄洒饮料后向对方道歉 → sorry（抱歉的）|illustration
ear|ear|把 ear 放到头两侧的听觉入口，形状像弯起的小壳。|孩子听树枝上的鸟叫，用手拢在靠近的一侧耳后。用收进声音的身体部位记。|用来听鸟叫的那一侧部位 → ear（耳朵）|illustration
healthy|health · y|health 是“健康”，-y 表这种状态。|人在湖边迈开步子慢跑，背挺直，两手有节奏地前后摆。用有体力、能保持运动的状态作联想。|health（健康）+ -y（有）→ healthy（健康的）|illustration
laugh|laugh|把 laugh 的 gh 联到呼出气时的 f 音，用开怀动作记住特殊拼写。|几个人围着餐桌，有人仰头张开嘴，旁边的人也笑起来。由好笑的事让人出声笑。|同一桌的人张嘴出声笑 → laugh（笑）|illustration
find|find|把 find 想成搜索箭头终于停到目标上的一刻。|人物掀开沙发垫，夹缝里露出一件原先看不见的小物。用终于看到在找的东西记 find。|翻开垫子，找到了东西 → find（找到）|illustration
sell|sell|把 sell 的两个 l 想成卖家与买家，中间交换商品和钱。|水果摊上站在陈列品后的人把一份货递给来买的人。站在摊主的角度，这笔生意是把东西卖出去。|摊主把货交给顾客换取价钱 → sell（卖）|illustration
walk|walk|把 walk 的 l 当作腿的线条，写着但不发音。|两个人沿湖边路并排前进，手臂自然摆动，脚一前一后落地。抓住不紧不慢一步步向前。|沿湖边小路用脚步前进 → walk（走）|illustration
as|as|把 as 放到一个人戴上的角色帽旁。|博物馆里有人站在恐龙骨架旁指给游客看。他在这里担任讲解员，可以说 She works as a guide。|说明担任的身份或角色 → as（作为）|illustration
run|run|把 run 的 n 想成一跃离地的拱形路线。|人物沿河快速迈步，双脚一度都离开地面，胳膊也摆得高。和从容散步比较，动作更快。|快速迈步，身体有短暂腾空 → run（跑）|illustration
light|light|把 light 的 i 想成发光的小灯。|窗口射进斜斜的亮束，照到椅子和地毯，房间暗处则没被照亮。认出让物体显出亮处的东西。|窗进来的光照亮室内一块地方 → light（光）|illustration
look|look|把两个 o 想成并排两眼，主动转向目标。|人物趴在窗边，眼睛的方向正对着枝上的鸟。look at 表示主动把目光朝鸟转过去。|让视线朝停在枝上的鸟 → look（看）|illustration
first|first|把 first 放在队伍最前的脚印上。|红色终点带前，跑在最前面的运动员展开双臂，后面还有几个人没到。|第一个越过终点的名次 → first（第一）|illustration
language|language|把 language 想成一群人共用的声音与符号桥。|两个人面对面说话，各自上方都想到了同一只苹果。两人能用同一套词和规则，让对方明白指的是什么。|用共同的词表达同一个意思 → language（语言）|illustration
busy|busy|把 busy 的 s 想成在多件任务之间来回穿梭。|厨房里，炉灶和案板都放着要处理的东西，人物一边做菜一边伸手拿材料。借事情一件接一件记。|锅需要照看，菜也等着处理 → busy（忙碌的）|illustration
write|write|把 write 的 w 想成笔尖在纸上来回行进。|孩子低头在大线圈本上落笔，纸面已经留下一道笔迹。把内容借笔落到纸面。|笔在纸上留下写出的内容 → write（写）|illustration
spanish|span · ish|把 Spanish 连回 Spain，-ish 表与该地有关，留意词干写 span。|画里两人坐在铺着彩砖的院子面对面交谈。语言本身听不见，可以用这幅西班牙风格的场景联想他们在用西班牙语聊天。|Spain（西班牙）→ Spanish（西班牙语）|illustration
dog|dog|把 dog 的 d 想成摇尾小狗侧影，连到吠声和奔跑。|孩子手里牵着一根绳，绳的另一端连在一只竖起尾巴的小动物身上。用家人带着出门遛的这只动物记。|孩子牵绳带出门的小狗 → dog（狗）|illustration
wine|wine|把 wine 的 i 想成长杯柱，把葡萄汁变酒的过程接进来。|瓶子旁立着高脚杯，杯里有深红色液体，桌面还摆着一串葡萄。把葡萄和杯中的酒连起来。|用葡萄酿成、盛在高脚杯里的饮料 → wine（葡萄酒）|illustration
talk|talk|把 talk 的 l 想成两个说话者之间竖着的话筒，写着但不发音。|两个人隔着低矮篱笆面对面，一边比画一边交谈。用两人交换话语来记 talk。|隔着篱笆聊起来 → talk（交谈）|illustration
office|office|把 office 想成文件、电脑和办事人员集中工作的房间。|几张桌子上各有电脑，有人对着屏幕坐着，还有人站在打印设备边。用日常处理工作的室内场所来记。|办公桌、电脑和打印设备所在的地方 → office（办公室）|illustration
pants|pant · s|把 pants 的 s 随两条裤腿记，连到美式叫法。|衣架上只有一件深色衣物，腰部相连、下面分为两管，鞋摆在它的底下。|从腰往下分成两条裤腿 → pants（裤子，美式用法）|illustration
friend|friend|把 friend 想成你遇到困难时愿意坐到身边的人。|两个人在湖边靠着长椅坐，一起分食点心，彼此转头交谈。借相处时放松亲近的感觉记 friend。|愿意一起聊天、分享食物的人 → friend（朋友）|illustration
sure|sure|把 sure 想成检查多次后稳稳落下的确认勾。|登山者在岔口朝一条路明确地指了一下，身旁的人在看图。可把带路的人对方向有把握的状态记成 sure。|心里有把握，能指出走哪条路 → sure（确信的）|illustration
very|very|把 very 想成把程度旋钮明显向上调的手。|窗外积雪很厚，窗里的孩子裹着围巾和毯子，还捧着热杯子。说 very cold 时，用 very 让「冷」的程度更强。|雪天冷得裹紧毯子 → very cold（很冷）|illustration
dancing|danc · ing|dance 去 e 加 -ing，表示舞动的活动或过程。|鼓手在一侧打鼓，中间两人各抬起一只脚、举着手臂，裙摆也旋了起来。用随鼓点动身体来记 dancing。|danc(e)（跳舞）+ -ing（活动）→ dancing（跳舞）|illustration
more|more|把 more 想成原有那堆旁边又推来一堆。|碗已经在桌边的人手里，另一人拿勺正要从大碗再盛一点。把已有一份之后想多要一些记为 more。|手里已经有一碗，还再盛一些 → more（更多）|illustration
book|book|把两个 o 想成展开的两页，b 像封面折边。|孩子坐在椅中双手展开印有图画的纸页，身旁还摞着几本合上的。看一页页装在一起的物件。|能双手摊开翻读的一叠装订纸页 → book（书）|illustration
home|home|把 home 想成走累后愿意回去、能安顿自己的地方。|孩子从敞开的门走进屋，家人蹲下来迎接，宠物也留在客厅。用回到熟悉的住处、家人在等的感觉记 home。|进门被家人迎接的地方 → home（家）|illustration
date|date|把 date 放到日历上被笔圈出的那一格。|两人对着一张挂历，手同时指向其中一格。那一小格对应年、月和日里的某一天。|日历上指出的那一天 → date（日期）|illustration
club|club|把 club 想成因共同爱好聚起的一圈人。|屋里不同桌上都摆有棋盘，几组人围着下棋或聊天。相同爱好让他们常在这里聚集。|爱下棋的人定期聚到一起的组织 → club（俱乐部）|illustration
hundred|hundred|把 hundred 想成十条各有十格的长条排成方阵。|孩子把彩色小方块排成一个大方阵。借图里的排法想一想：十排，每排十块，总数就是一百。|十乘十得到一百 → hundred（一百）|illustration
toilet|toilet|把 toilet 放到卫生间中那件供人排泄的固定器具旁。|墙边是一件有白色座圈和水箱的陶瓷洁具，盖子已经打开。这件洁具本身就是 toilet。|有座圈和冲水箱的卫生洁具 → toilet（马桶）|illustration
grandmother|grand · mother|grand 把辈分上推一层，mother 是母亲。|白发长辈坐在椅子上拥住女孩，另一位成年女性靠在身边。用家庭里隔了一辈的女性长辈来记。|grand（隔一代）+ mother（母亲）→ grandmother（祖母或外祖母）|illustration
japan|japan|把 Japan 写到日本列岛地图上，用海上的岛链定位。|地球上亚洲大陆往东的狭长岛链被涂成橙红。沿这一串岛屿辨认国家。|亚洲东部海面上高亮的岛链 → Japan（日本）|illustration
lion|lion|把 lion 的 o 想成雄狮围着脸的一圈鬃毛。|草原上并卧着两只大猫，左边雄兽头和脖子周围是一圈浓密的鬃毛。用这圈鬃毛辨认 lion。|颈边有宽大鬃毛的大猫 → lion（狮子）|illustration
exercise|exer · cise|把 exercise 想成让身体或能力反复动起来的任务。|湖畔两个人张开手臂训练，后面还有人在小路上跑步。把这些让身体活动起来的练习记成 exercise。|拉伸与跑步等身体锻炼 → exercise（运动）|illustration
wall|wall|把两个 l 想成竖起的墙柱，中间填满砖。|砌砖的人把一块块红砖排成一条直线，已有部分堆起好几层。由砖块构成长而高的隔挡。|砖一层层叠成竖直的隔挡 → wall（墙）|illustration
some|some|把 some 想成从整堆里圈出未精确计数的一部分。|果篮里苹果满满的，站在旁边的人只用双臂拿起其中几个。用一整篮里的部分数量来记。|从一篮苹果里拿出一些 → some（一些）|illustration
interested|interest · ed|interest 是“兴趣”，-ed 让状态落在人身上。|孩子双手托脸望着大人整理盆苗，眼睛始终朝着植物。用眼睛追着自己想了解的事情记 interested。|想了解怎样种苗，目不转睛地看 → interested（感兴趣的）|illustration
which|which|把 which 想成在已摆出的选项间来回的问号。|两件颜色不同的外衣被举起来，选衣的人正在两件之间打量。可用 Which coat? 问具体选哪件。|在明确的两件里问哪一件 → which（哪个）|illustration
way|way|把 way 想成通向目标的一条路线。|大人和孩子并排坐着折纸，大人做出折痕，孩子在自己的纸上照样进行。用做同一件事的一种步骤来记。|跟着示范把纸折起来的方法 → way（方法）|illustration
arm|arm|把 arm 的 r 想成弯起的肘，连接肩和手。|女孩把手伸向头顶的水果，从肩膀到手腕都抬高，末端的手想够果子。看在肩和手之间伸出的部位。|伸向树上果子的上肢 → arm（手臂）|illustration
woman|wo · man|把 woman 放到成年女性的角色卡，单数中间写 a。|花丛旁戴宽檐帽的成年女性，一手提壶给红花浇水。用画中正在浇水的成年人来记。|花园里提壶的成年女性 → woman（成年女性）|illustration
next|next|把 next 想成当前格旁边紧挨着的后一格。|柜台前有个顾客在买面包，另一位站在她身后等候。等当前这位结束，就到后面那一位了。|当前客人之后轮到的人 → next（下一个）|illustration
bookstore|book · store|book 是“书”，store 是“店”。|书架围着店面，店员把书递给提篮的顾客，台面上也摆着书可选。用选书、买书的商店记。|book（书）+ store（商店）→ bookstore（书店）|illustration
police|police|把 police 放到负责维护公共秩序的一组制服人员旁。|几位穿制服的人围在一位坐着的人身旁，身后停着执勤车辆。用这些一同到场处理情况的人员记。|穿制服、乘执勤车辆到现场的一组人 → police（警察）|illustration
young|young|把 young 想成成长时间轴上离起点不远的位置。|一只体形很小的幼猫靠在大猫胸前，眼睛和脸都显得稚嫩。用大小猫在一起形成的年龄对比记。|刚长不久、依偎着成年猫的小猫 → young（年幼的）|illustration
photo|photo|把 photo 接回 photograph，用短标签替换长标签。|人物手中小纸片印着一只狗，旁边篮子里躺着真正的小狗。把纸上留下的这一幕和 photograph 联系起来。|纸片上拍下来的狗 → photo（照片）|illustration
everybody|every · body|every 是“每个”，body 在这里代表人。|野餐桌边的人接连抬起手臂。把坐在桌边的所有人都算进去，开口可以说 everybody at the table。|一桌人一个个全算上 → everybody（每个人）|illustration
orange|orange|把 orange 写到圆橙外皮上，从果皮接到同名颜色。|孩子在剥带橙色外皮的圆果，桌上放着几瓣已经剥开的果肉。用能一瓣瓣分开的水果认 orange。|剥皮后能分成瓣的橙色水果 → orange（橙子）|illustration
cinema|cine · ma|cine 想成“活动影像”，ma 连成放映的场所。|许多观众坐在一排排红椅上，前面那一整面是放影像的大银幕。看影片的这个场所叫 cinema。|在排椅前用大银幕放电影的地方 → cinema（电影院）|illustration
match|match|把 match 想成把两方摆到一起相对比试。|两位网球手站在球网两侧，一个刚伸拍准备打球，另一个在对面等着。用双方对着打的一场比赛记 match。|网两侧互相较量的一场比赛 → match（比赛）|illustration
dining-room|dining- · room|dining 是“用餐”，room 是“房间”，保留中间连字符。|一家人围着桌子用餐，餐桌上方有吊灯，椅子都朝向摆满饭菜的桌面。看饭菜专门端到这里一家人一起吃。|dining（用餐）+ room（房间）→ dining-room（餐厅）|illustration
need|need|把 need 想成完成任务前必须补上的缺口。|岩石下的人伸手，坐在高处的同伴把水瓶递向他。把水当作当下少不了的东西记 need。|途中必须补上水才好继续 → need（需要）|illustration
hungry|hungr · y|hungr 联系 hunger“饥饿”，-y 表处在这种状态。|孩子看着刚端来的一大碗饭，双手还搭在肚子前，身子已经朝碗探过去。用现在想吃东西的状态记。|看见食物，肚子想吃 → hungry（饥饿的）|illustration
ago|ago|把 ago 放在从现在向左倒退的时间箭头上。|人物站在树边看手里的旧照片。借照片想象它不是现在拍的，而是在此刻往前数的一段时间拍的。|从现在往回数一段时间 → ago（以前）|illustration
fruit|fruit|把 fruit 想成植物花后长出的可食果实集合。|碗里放着苹果、橙子、香蕉和小浆果，孩子正伸手挑一个。把这一类随手可吃的果实归到 fruit。|同一碗里的苹果、香蕉和橙子 → fruit（水果）|illustration
son|son|把 son 放到父母向下连接的男孩旁，与 sun 的太阳声作联想。|小男孩在路上牵着两位成年人的手。用父母称呼自己的男孩时的关系来记 son。|以父母的角度称呼图中的孩子 → son（儿子）|illustration
over|over|把 over 的路线画成从障碍上方越过去的一道弧。|马的四只脚离开地面，整个身体正在木栏上方。顺着马的运动，是从栏杆一边越到另一边。|从木栏上方越过去 → over（在……上方、越过）|illustration
vegetable|veget · able|veget 想成“生长的植物”，后半段连成食用类别。|画里篮中有胡萝卜和绿叶菜，人物在水池旁把菜叶拿起来清洗。用下锅做菜前洗的这些食材记。|洗净待烹调的胡萝卜与绿叶菜 → vegetable（蔬菜）|illustration
maybe|may · be|may 是“可能”，be 是“是、存在”。|门外一边有深色乌云，另一边仍有阳光。看不出接下来一定会怎样，可以说 Maybe it will rain。|眼前有乌云，接下来也许会下雨 → maybe（也许）|illustration
they|they|把 they 想成指向另一组人或物的复数箭头。|好几个背书包的孩子排队上车，大人站在身后招手。站在画外，可以用 they 一起指那几个孩子。|用他们指那一群上车的孩子 → they（他们）|illustration
many|many|把 many 放到可以一个个数、却数量很多的一堆。|桌上碗里、篮子里、桌角全摆着苹果。看数量多到几处都堆着。|不同容器里都有许多苹果 → many（许多）|illustration
cook|cook|把两个 o 想成两口锅，整词架到灶火上。|厨房的人用长勺搅着炉上冒热气的锅，砧板旁还有准备下锅的菜。看在火上把食材做熟的动作。|搅动加热中的锅，把饭做熟 → cook（烹调）|illustration
away|a · way|way 是“路”，a 联想到沿路离开当前地点。|门边的人挥手，自行车上的人背对着她沿路往远处走。观察两人之间的距离变长。|从门边出发，越骑越远 → away（离开）|illustration
salad|salad|把 salad 想成凉食材在碗里翻拌的一整盘。|透明碗里是拌在一起的绿叶、小番茄和黄瓜，插着两把拌菜用的长柄工具。看生菜和其他配料混在一起。|把各种生蔬菜拌在一起的一碗菜 → salad（沙拉）|illustration
out|out|把 out 的 o 想成围墙，箭头从里面穿门出去。|人物已把脚伸过门槛，猫还留在室内，前面是开放的花园。对留在屋里的一方来说，人正在往外走。|跨过门槛走出室内 → out（向外、在外）|illustration
excited|excit · ed|excite 去 e 接 -ed，把兴奋落在人身上。|车停在帐篷旁，两个孩子举着手朝空地跑，尾门边的大人还在收行李。用刚到营地就雀跃起来的状态记。|刚到营地，高兴得举手跑开 → excited（兴奋的）|illustration
invite|in · vite|in 是“进来”，vite 联想到发出邀约。|主人把房门撑开，面向门外带东西来的两人伸手相迎。把把别人请到家里来的动作记成 invite。|开门欢迎被请来的客人 → invite（邀请）|illustration
phone|phone|phone 想成“声音”，与 telephone 的远距离通话相连。|人物站在洗手台前，手里举着一台亮屏的小设备，旁边图案显示它在响。抓住拿在手里的通信设备。|会响、能联系别人的手持设备 → phone（电话）|illustration
miss|miss|把两个 s 想成错开的两条路线，彼此擦过没碰上。|人物在站台边追着挥手，客车已经朝远处开走。车在原地时没赶到，等跑到时已经错过。|跑到站台才看到车离开 → miss（错过）|illustration
travel|travel|把 travel 想成行李陪着人跨过许多地点的路线。|一名背包旅客踩上列车，站台上的人挥手送别。借运用交通工具从这里动身去别处来记。|带包上列车，动身去另一个地方 → travel（旅行）|illustration
follow|follow|把两个 l 想成前后排列的两个人，后者沿前者脚印走。|大人沿林间小径先走，孩子在背后踏着同一条路前进。看前后两个人的顺序。|沿着前面那个人的路线走 → follow（跟随）|illustration
american|americ · an|America 去末尾 a，接 -an，表示美国相关。|一家人在水边野餐，河对岸能看到自由女神像。用美国地标联系表示国家归属的形容词。|America（美国）+ -an（与之有关）→ American（美国的）|illustration
russian|russi · an|Russia 去 a 接 -an，把国家连到人和语言。|桌上几只大小不同的彩色套娃并排摆着，大套娃打开后可以套进小的。把 Russian nesting dolls 当作俄罗斯的联想。|Russia（俄罗斯）→ Russian（俄罗斯的）|illustration
weather|weather|把 weather 想成每天天空换上的一套状态。|画里人在湖边撑伞迎风走，树和雨线都朝一边倾斜。把风、雨等当时外面的状况合起来叫 weather。|看风和雨当时是什么样 → weather（天气）|illustration
twice|twice|twi 联系 two“二”，把同一动作做两遍来记。|圆面团上已有两处星形印记，手边拿着的正是星形压模。用两道印子联想同一动作做了两次。|同一星模压了两下 → twice（两次）|illustration
sing|sing|把 sing 的 i 想成站在话筒前的人，声音拉出音高。|有人站在钢琴边张嘴发声，坐着的人用手按钢琴键伴奏。图里站着用嗓音唱出旋律的是 sing。|跟着琴声用嗓音唱旋律 → sing（唱）|illustration
university|uni · vers · ity|uni 想成“合成一体”，vers 想成“各种方向”，-ity 连成整体。|教学楼外有背包和拿书的人，门边还聚了一群穿学位礼服的人。借课堂和毕业典礼所在的校园记 university。|学生上课、取得学位的高等院校 → university（大学）|illustration
give|give|把 give 的箭头从自己手中指向别人。|孩子把用蝴蝶结扎好的礼物递向坐着的长辈，长辈伸手接。看礼物从孩子手里转交的动作。|把礼物从自己手里交给别人 → give（给）|illustration
shirt|shirt|把 shirt 放到有领口、袖子和前襟的上衣轮廓上。|衣柜前的人抬手扣蓝色上衣的领口，正面还能看到一列扣子。借衣领和前排扣子认 shirt。|有衣领、前面能扣上的上衣 → shirt（衬衫）|illustration
britain|britain|把 Britain 放到英国地图旅行卡上，与 British 性质标签相接。|地球仪上把欧洲大陆西北方向的一座大岛标成红色，旁边另有岛屿。用大不列颠岛的轮廓记 Britain。|欧洲大陆西北方向标红的岛 → Britain（大不列颠、英国）|illustration
giraffe|gir · affe|把两个 f 想成一高一低的树枝，长颈鹿伸颈够高处叶子。|草原上的动物脖子伸得很高，嘴够到树的高枝，身上还布满花斑。借长颈够到树叶来认。|长脖子伸向高枝叶片 → giraffe（长颈鹿）|illustration
behind|be · hind|hind 想成“后部”，be 把目标放到后侧。|树干挡住大部分身体，女孩只从侧面探出眼睛和脸。被整个树干遮住的位置在树后。|身体遮在树干背后 → behind（在……后面）|illustration
cheap|cheap|把 cheap 的 ea 想成摊开的价签，数字比同类小得多。|水果摊有人递出一篮东西，客人准备付款。借这桩交易想象如果付的钱少于预期，就说便宜。|一篮蔬果只需花不多的钱 → cheap（便宜的）|illustration
great|great|把 great 的 ea 想成向两边拉大的赞赏手势。|几个人在明亮的湖里玩水，岸上还有铺开的野餐物品。对这段很开心的经历，可以说 We had a great time。|玩水体验特别棒 → great（极好的）|illustration
rain|rain|把 rain 的 i 想成垂落的一条雨线。|雨伞罩住孩子，上方是一条条斜雨线，脚下是被打湿的路和水洼。沿从天到水洼的方向看。|天上打下来、落到水洼里的水 → rain（雨）|illustration
good|good|把 good 的两个 o 想成满意评价的两只笑眼。|店员端出刚烤好的面包，顾客看到时微笑。用她对面包的正面评价记 good。|对颜色和香味都满意 → good（好的）|illustration
both|both|把 both 想成左右各一个对象，双手同时圈住。|孩子拿着南瓜，面前的小狗也把鼻尖凑过来。说 They are both looking at the pumpkin，就把孩子和狗一起算上。|孩子和狗这两个都关注南瓜 → both（两者都）|illustration
inside|in · side|in 是“里面”，side 是“一面、区域”。|皮包拉开，能看到包内夹层露出的钥匙，包带留在外面。顺着开口朝包内指。|in（在内）+ side（一侧）→ inside（在……里面）|illustration
eraser|eras · er|erase 是“擦去”，去 e 接 -er，表示工具。|手里方块擦过铅笔画的小鸟，旁边散着擦下来的细屑。用轻擦后石墨痕迹变浅来认。|erase（擦掉）+ -er（工具）→ eraser（橡皮擦）|illustration
trip|trip|把 trip 想成从出发到回来的一段行程。|旅客走下列车，沿小路去往面前的海岸。用从上车到到达海边的这一趟行程记 trip。|乘车去海边的一趟行程 → trip（旅行）|illustration
one|one|把 one 对应到桌上独自放着的一个点。|白碗里只有一只红苹果，苹果四周整圈都空着。数一样东西得到的就是一。|盘里单独摆着一只苹果 → one（一）|illustration
british|brit · ish|Brit 联系 Britain，-ish 表与它相关。|家人用餐的窗外能看到伦敦钟楼、桥与红色巴士。用这些英国地标联想到表示所属的形容词。|Britain（英国）→ British（英国的）|illustration
bed|bed|把 b、d 想成床头床尾，中间 e 想成躺下的人。|猫蜷在厚被子和大枕头前，木杆在它头后围成靠背。顺着猫所躺的平面认出用来睡觉的家具。|铺了被子和枕头供人躺睡 → bed（床）|illustration
same|same|把 same 想成两张透明图完全叠合。|两人站在水边，各穿一件黄色雨衣、一双蓝靴，两套衣服的颜色和款式对得上。|两件雨衣和雨靴分别一致 → same（相同的）|illustration
during|dur · ing|dur 想成“持续”，把时间画成一条带。|台上演奏者仍在奏乐，台下的人正坐着听。说 during the concert 时，指从开演到结束之间的这段。|乐曲还在演奏的那段时间 → during（在……期间）|illustration
cloud|cloud|把 cloud 的 ou 想成天空中相连的圆软团。|蓝天中有一大片边缘蓬松的白团，树和草地都在它下面。看天空上方聚起来的一团。|蓝天上那团白色的东西 → cloud（云）|illustration
alive|a · live|live 是“活着”，a 让人处在这种状态。|盆上伸出崭新的绿色叶片，地上却铺有枯黄掉落的旧叶。用还在继续长绿叶的盆苗记 alive。|仍有新鲜叶、还在生长 → alive（活着的）|illustration
circle|circ · le|circ 想成“环绕”，用笔尖回到起点记。|孩子用圆规一边定在纸上，另一端转过一周画出闭合的边。看圆规围固定点画出的形状。|沿着同一个中心转一圈留下的圆 → circle（圆）|illustration
pardon|pardon|把 pardon 想成听漏后礼貌举起的小问号。|洗衣机旁，有人把手拢到耳边朝说话的人倾身。借噪声旁没听清的反应想起礼貌请求重说。|没听清对方的话，请再说一遍 → pardon（请再说一遍）|illustration
succeed|suc · ceed|ceed 想成“走”，suc 想成跟着目标向前。|一人站上最高的岩尖，举起双手，另一位仍在较低处向上爬。用完成了原定登顶目标来记。|努力向上直到登顶 → succeed（成功）|illustration
easily|easi · ly|easy 的 y 变 i 接 -ly，描述轻松的方式。|孩子只用一只手就拉开桌下的抽屉，身体没往后使大力。用无需费力便能打开的动作记。|easy（容易）+ -ly（做法）→ easily（容易地）|illustration
bit|bit|把 bit 想成从饼干边咬下来的一小口。|大盘子上只留下窄窄一角点心，旁边的餐叉比它还长。用吃掉大部分后剩下的一小点记。|盘上剩余的一小块点心 → bit（一点）|illustration
typing|typ · ing|type 去 e 加 -ing，指持续键入。|人物坐在屏幕前，手放在一排键上。看把字通过键盘送到屏幕的动作。|typ(e)（打字）+ -ing（活动）→ typing（打字）|illustration
male|male|把 male 放到生物分类卡的雄性一栏。|两只野鸭一前一后游，左边那只头部是鲜绿，另只披棕色杂纹。以常见绿头鸭为例，用绿头那只认雄鸭。|绿头鸭里前方亮绿头的一只为雄性 → male（雄性的、男性的）|illustration
album|album|把 album 想成把多首歌收进同一册封面的盒。|人物在家中把手伸向唱机，旁边还有一摞唱片。由一张唱片能收录一组作品记 album。|收在一起供播放的一组音乐作品 → album（音乐专辑）|illustration
burn|burn|把 burn 想成火焰把材料逐渐消耗掉。|石头壁炉里，几段木柴边有橙色火焰往上跳。看木头在火中逐渐消耗的状态。|柴火上不断跳动火焰 → burn（燃烧）|illustration
knock|knock|把两个 k 想成碰到门板弹回的指节，注意开头 k 不发音。|屋外的人面对着木门，把手抬到门板旁，门还关着。进屋前用手碰响门板，让屋里听见。|抬手打在门板上作信号 → knock（敲）|illustration
ski|ski|把 ski 的两端想成脚下细长滑雪板。|雪坡上的人脚下踩两片长板，两手各拿雪杖，身后扬起积雪。动作跟着斜坡从高到低滑行。|站着用长板沿雪坡滑下 → ski（滑雪）|illustration
sneaker|sneak · er|sneak 是“悄悄走”，-er 想成让脚步轻的鞋。|运动包边放着一只带鞋带的低帮鞋，底厚而平。用适合走跑的这种鞋记 sneaker。|运动包旁带软底与鞋带的鞋 → sneaker（运动鞋）|illustration
bell|bell|把 bell 的两个 l 想成悬挂铃体的绳线。|车手右手靠近车把上会发声的小圆件，旁边画了表示响动的短线。图里小圆件发出叮声提醒路人。|装在车把上能按响的小铃 → bell（铃）|illustration
bright|bright|把 bright 想成调高灯光后显出的清晰和鲜亮。|窗户透进金黄日光，孩子抬手挡在眼睛上方，桌上也有清楚的光影。记让人必须眯眼的亮度。|阳光照到眼前很耀眼 → bright（明亮的）|illustration
boss|boss|把两个 s 想成待处理的两叠任务，交到负责人桌上。|工作台旁的人穿着围裙，中间那位朝工友和货架比画，其他人面朝他听。用负责安排活儿的人记 boss。|在工作台边给团队分派活儿的人 → boss（老板、主管）|illustration
violin|vi · olin|把 violin 想成下巴夹琴、右手拉弓的姿势。|乐器夹在肩和下巴之间，另一手把弓横放在弦上。看弓和弦相接的方式。|夹在肩头用弓拉弦的乐器 → violin（小提琴）|illustration
rude|rude|把 rude 想成没有礼貌垫子、直撞他人的言行。|小孩只顾跑出门，旁边拎着袋子的长辈在门口腾不出手。借没顾到对方的举动联想不礼貌。|有人需要帮忙却只顾自己走 → rude（粗鲁的）|illustration
glove|g · love|先认 love“爱”，联想给怕冷的手一个温暖拥抱。|人物一手把橙色物件往另一只手上拉，五个手指各有套进去的地方。看它盖住手的形状。|套住手掌和手指的衣物 → glove（手套）|illustration
complete|com · plete|com 想成“全部”，plete 想成“填满”。|巨幅拼图的地面和山脉已连成一片，天空还空着一块，有人举着拼片去补。再也没有空缺时就完成了。|把最后一片填进去让整图齐全 → complete（完成）|illustration
kiss|kiss|把两个 s 想成两个人靠近时微弯的嘴角。|大人弯下身，嘴唇轻轻碰向盖被子的小孩的额头。记通过嘴唇接触表达亲近的动作。|在孩子额头亲一下 → kiss（亲吻）|illustration
space|space|把 space 想成物品间留出的空白。|左右两辆自行车停在架子两端，中间还有空位和一根没人用的支架。能再容纳一辆车的是 space。|两辆车之间可以再停车的空位 → space（空间）|illustration
pronounce|pro · nounce|pro 想成“向外”，nounce 想成“说”。|大人把手指放在下颌附近，孩子看着她张嘴学发音。留意嘴的开合怎样变成具体的声音。|按一定口型把词说出声 → pronounce（发音）|illustration
ability|abil · ity|abil 联系 able“能”，-ity 把能做事的性质变成名词。|孩子已经坐在车上往前骑，大人留在后面，没有伸手扶车。现在能够独立做这件事，就有相应的能力。|able（能做）→ ability（已经会做的能力）|illustration
recorder|record · er|record 是“记录”，-er 指执行者或设备。|采访者把一只带圆头的设备伸到说话人近前。用收下这段讲话、之后能再听的设备来记。|record（录下）+ -er（装置）→ recorder（录音机）|illustration
along|a · long|long 是“长”，联想沿长线的方向前进。|两个人走在河边的小径上，小径和水流往远处延伸的方向大致相同。把路线贴着河走记成 along the river。|顺着河岸的方向前进 → along（沿着）|illustration
madam|madam|把 madam 对称的字母想成两边礼貌让路的手势。|餐桌旁的服务员弯身把托盘端向女客人。想到他开口称呼她时可以礼貌地叫 Madam。|服务员对女客人的礼貌称呼 → madam（女士）|illustration
missed|miss · ed|miss 是“错过”，-ed 表过去已发生。|公交车在前方已经离站，背包客还在站台边伸手想追。事情已经发生，用 miss 的过去式 missed。|车已开走，人晚到一步 → missed（错过了）|illustration
gold|gold|把 gold 的 o 想成发出金色光泽的戒圈。|工匠举起一枚黄色金属戒指，桌面也有同样有光泽的饰件。借制作珠宝的金色金属来记 gold。|做戒指的金黄色贵金属 → gold（金）|illustration
pronunciation|pro · nunc · iation|联系 pronounce，注意变成名词后写 nunc，不保留 noun。|孩子盯着大人的嘴，自己也张口模仿。注意这个词实际从嘴里出来的声音，用名词 pronunciation。|pronounce（发音这个动作）→ pronunciation（发出来的读法）|illustration
training|train · ing|train 作动词是“训练”，-ing 表持续过程。|陶轮旁一个人带着另一人动手，两人都在练手怎样捏住泥坯。用学习技能时指导与练习的过程记 training。|有人示范，一边重复练手法 → training（培训）|illustration
slice|slice|把 slice 想成刀沿侧面划过、切出薄层。|砧板上有整条面包，刀旁已经切出一片，能看到薄薄的断面。看从一个整体切出的这一片。|用刀从面包上割薄薄一片 → slice（薄片）|illustration
diet|diet|把 diet 想成每天餐盘累计起来的习惯。|人前面摆着鱼、蔬菜和其他食物。借这一桌看平日经常吃哪些类食物，合起来就是日常饮食。|日常食物的整体搭配 → diet（日常饮食）|illustration
dutch|dutch|把 Dutch 连到荷兰地图上的居民和语言卡。|成排的窄屋临着运河，自行车从拱桥上经过，后方有座风车。把运河和风车连到荷兰的地域特色。|荷兰运河街景与风车 → Dutch（荷兰的）|illustration
less|less|把 less 想成从原有一堆里取走一部分后的量。|两杯饮料并排，有人用手从上方捏起一点糖。把两杯的加糖量比较，加糖少的那份就可说 less sugar。|两杯相比，其中一杯加糖更少 → less（更少）|illustration
army|army|先认 arm“手臂”，联想许多人持装备组成军队。|穿统一制服的一群人站在地面车辆旁。看这些在陆地上组成部队的人员。|同一支陆地部队的制服和车辆 → army（军队、陆军）|illustration
broken|brok · en|联系 break，词干改写成 brok 再加 -en，记破坏后的状态。|玻璃容器倒在地上，旁边撒满透明碎片，扫帚和簸箕等着清理。看容器破掉后不能恢复原状的状态。|break（打破）→ broken（已经破碎的）|illustration
forest|for · est|把 est 联想“最多的一片”，用树木密集到遮光记。|画里高树从溪边一直排到山谷深处，人物只占很小一块。把大片连在一起、长满树的区域记住。|整片山谷里树木密集 → forest（森林）|illustration
sausage|sausage|把 sausage 想成把调味肉末装成长袋子的食物。|圆烤炉上有几根长条卷肉，人物拿夹子去翻，旁边还烤着蔬菜。认出肠衣裹出的细长形状。|烤炉上能一根根夹起来的长条肉食 → sausage（香肠）|illustration
organize|organ · ize|organ 想成各有功能的部分，-ize 表使它成为。|岸边的人手上分拿着椅子、毯子和篮子，走在前面的人指向准备摆放的地方。看不同物件和人怎样按安排就位。|把人和野餐用具安排到位 → organize（组织）|illustration
donkey|don · key|先认 key“钥匙”，借驴背上挂钥匙串的画面记。|围栏边的动物有两只特别长的耳朵，背上两边挂着小篮。用长耳和驮篮子的外形记。|长耳朵、背上驮篮的动物 → donkey（驴）|illustration
wild|wild|把 wild 放到无人圈养、自由生长的场景里。|几只鹿在溪流和树林之间吃草，画中没有围栏或喂食的人。用动物在自然环境里自行栖息来记 wild。|在森林和野地里自行觅食 → wild（野生的）|illustration
social|soci · al|soci 想成“同伴”，-al 表与之相关。|广场边有人一起搬动长椅，另一些人围着桌子交谈。看这些需要人与人接触、一起做的活动。|人在公共场所相互来往 → social（社会的、社交的）|illustration
hole|hole|把 hole 的 o 想成被挖空的圆口。|孩子把袜子举起来，手指伸向脚底织物缺失的位置。底色透过这个开口露出来。|袜子布上能伸进手指的破口 → hole（洞）|illustration
euro|euro|把 euro 连到 Europe 地图上的统一货币标签。|欧洲风情的面包摊上，顾客手向收款方向递出小物。用买面包时付款想到欧洲多国使用的货币。|在欧洲多国购物会用到的货币 → euro（欧元）|illustration
bookcase|book · case|book 是“书”，case 是“箱柜”。|孩子抬手把一本书放到站立的多层木架上，其他几层也排着书。它专门用来收放书。|book（书）+ case（柜、架）→ bookcase（书柜）|illustration
rule|rule|把 rule 想成大家行动时必须对齐的一条直线。|池边孩子们跑起来，旁边大人抬手让他们停。把这个提醒理解为泳池边禁止跑的一项规则。|管理者要求每个人遵守的规定 → rule（规则）|illustration
brush|brush|把 brush 想成许多细毛集中在柄端，来回带走或涂上东西。|一只手拿着有硬毛的工具在鞋底来回蹭，泥点落到盆里。靠成排刷毛清掉泥土的工具是 brush。|顺着鞋底来回刷泥的有毛工具 → brush（刷子）|illustration
proud|proud|把 proud 想成做好一件事后抬起的胸口。|大人把手搭在孩子肩上，两人一同欣赏桌上做好的帆船模型。看完成作品后很有成就感的表情。|看着亲手做出的模型而自豪 → proud（自豪的）|illustration
simple|sim · ple|sim 想成“单一”，把多重步骤收成一条线。|孩子面前的拼图只有几片大块，旁边的另一盒却满是细小拼片。对照容易看出做法的那一份来记。|几块大拼片，比一盒小拼片好处理 → simple（简单的）|illustration
yet|yet|把 yet 放在通向“到目前为止”的时间线终端。|孩子蹲在玻璃烤箱门前，透过门还能看见留在里面的蛋糕。问 Is it ready yet?，意思是到现在做好了吗。|还在烤箱里，问到这会儿好了没有 → yet（还、已经）|illustration
jewelry|jewel · ry|jewel 是“珠宝”，-ry 记成相关物品集合。|打开的小盒分出几格，里面摆着项链、戒指、耳饰和手链。把这些佩戴的饰品合成一类。|项链、耳饰和戒指一起算 → jewelry（珠宝首饰，美式拼法）|illustration
distance|dis · tance|dis 想成“分开”，把两点拉开后的间隔量出来。|湖边两个人分隔在画面的左端和右端，中间隔着一长段草地。用这段从人到人的间隔记 distance。|比较两人站的位置隔多远 → distance（距离）|illustration
refuse|re · fuse|re 想成“推回”，把对方递来的要求退回去。|另一人递来蛋糕，坐着的人转过脸，用抬起的手把食物拦在身外。用明确不接受来记。|别人递来，自己摆手回绝 → refuse（拒绝）|illustration
lazy|laz · y|把 lazy 想成明明能做却把动作拖住的状态。|地上有待收的衣物和扫把，人物却横躺在沙发上休息。用活儿摆在眼前却暂不想动的画面记。|衣物等着收，人还懒得起来 → lazy（懒惰的）|illustration
scary|scar · y|scare 去 e 接 -y，表示会引发惊吓的。|墙上树枝投出伸展的大影子，床上的人抱紧抱枕盯着它。图里的影子让人害怕。|让人缩在床上盯着看的影子 → scary（吓人的）|illustration
grandson|grand · son|grand 把子女关系往下一代延伸，son 是男孩子女。|两位白发长辈弯身拥抱一个小男孩，成年家人站在身边。站在长辈角度，可以管男孩叫 grandson。|grand（隔一代）+ son（男性后代）→ grandson（孙子、外孙）|illustration
anywhere|any · where|any 是“任意”，where 是“地点”。|公园里同时有树边草坪、长椅和远处空地，来的人还没停下。可说 You can sit anywhere，意思是哪处都可以。|any（任意）+ where（地方）→ anywhere（在任何地方）|illustration
flag|flag|把 flag 想成一块挂到高杆上随风扬起的布。|杆顶系着一片有横条纹的布，风把它吹向一边。图上飘着、用来代表某个地方或组织的是 flag。|绑在杆上随风伸开的标志性布片 → flag（旗）|illustration
marry|marry|把 marry 的两个 r 想成并排交换的两枚戒指。|花拱门下的两人穿着礼服，握着对方的手，亲友站在两侧。把成为彼此配偶的这个仪式同动词 marry 连起来。|在亲友见证下结为配偶 → marry（与……结婚）|illustration
seventh|seven · th|seven 是“七”，-th 把数量变成顺序。|从已经坐在滑梯顶的孩子往后数，接着是梯上的两位，再数到地上的队尾。穿黄衣站在最后的孩子排第七。|seven（七）+ -th（顺序）→ seventh（第七）|illustration
natural|natur · al|natur 联系 nature“自然”，-al 表有关。|清溪穿过长苔藓的石头，从高处往下淌，周围是树和草。用不用人为搭建就形成的自然环境记。|溪水、岩石和树自有其生长与流动 → natural（天然的）|illustration
gardening|garden · ing|garden 是“园艺种植”，-ing 表活动。|人物蹲在屋边花坛，手用小铲处理土和苗，旁边放着浇水壶。用亲手照料花草的活动记。|garden（花园）+ -ing（活动）→ gardening（园艺）|illustration
surfing|surf · ing|surf 想成“浪”，-ing 表活动。|人站在窄板上，膝盖弯着保持平衡，板贴着卷起来的浪前行。看让海浪带自己走的水上运动。|surf（冲浪）+ -ing（活动）→ surfing（冲浪运动）|illustration
user|us · er|use 去 e 接 -er，表示使用的人。|人物坐在桌边拿着平板和笔，眼睛盯着屏幕。指正在用这台设备的那一位。|use（使用）+ -er（人）→ user（使用者）|illustration
metro|metro|metro 联系 metropolis“大都市”，记大城市中的轨道交通。|列车停在拱形隧道里的站台，乘客从站台上车。用在城市地下运行的列车认识 metro。|拱顶地下站里上车 → metro（地铁）|illustration
save|save|把 save 想成把即将失去的东西拉回安全线内。|船边的人俯身把手伸给落水的人，要把对方拉到安全的一侧。把从危险里救出来的动作记住。|从水中把人拉到安全处 → save（挽救）|illustration
jewellery|jewel · lery|jewel 是“珠宝”，英式集合拼法后半写 llery。|首饰盒盖打开，里面分别挂着耳饰、项链和一个带宝石的戒指。一起记作珠宝首饰。|把各件首饰放在专用盒里 → jewellery（珠宝首饰，英式拼法）|illustration
plastic|plastic|把 plastic 想成材料受热后可以塑成不同外形。|瓶子、饭盒和水杯的颜色、形状各不相同，下面还摆着小颗粒。用能做成多种轻巧容器的材料记。|多种容器都能用这种材料制成 → plastic（塑料）|illustration
towards|to · wards|to 是“到、向”，-wards 强化方向。|弯腰的人伸手朝路径另一端的小狗，小狗也面对着她。towards 用来说明动作朝哪个方向。|把手伸向小狗所在的一边 → towards（朝向）|illustration
broccoli|brocc · oli|把 broccoli 两个 c 想成并排的小树冠。|砧板上有一团深绿圆花头，切小后能看到粗茎像树干一样在下头分叉。用像树冠的小花球辨认。|有小树冠形花球的绿菜 → broccoli（西兰花）|illustration
strange|strange|把 strange 想成走入熟悉场景却看到不合常规的一幕。|桌前的人睁大眼睛看茶壶，壶嘴附近有一小枝像植物的东西。用「平常那里不会出现这种东西」的惊讶来记。|茶壶出现不寻常的细节 → strange（奇怪的）|illustration
latest|late · st|late 是“晚”，-st 表最高程度，强调时间上最靠后。|人物看着手中发亮的新款手机，抽屉里还摆着好几种旧设备。相比抽屉中的老款，她手里那件出现得更晚。|和许多旧款对照，眼下最新的一款 → latest（最新的）|illustration
snake|snake|把 snake 的 s 想成长身在地面弯曲前进的路线。|绿色动物沿棕树枝弯成数圈，能看见从头到尾是一条长长的身体，没有腿。用这种绕枝的外形认。|长条、无脚、绕在枝上的动物 → snake（蛇）|illustration
wardrobe|ward · robe|ward 想成“保管”，robe 是“衣袍”。|柜门被打开，衣服并排挂在一根横杆上，顶上也叠着衣物。看专门收挂衣服的柜子。|挂衣杆与叠衣搁板所在的衣柜 → wardrobe（衣柜）|illustration
hometown|home · town|home 是“家乡归属”，town 是“城镇”。|拖箱回到熟悉街边的人和老人拥抱，旅行车停在身旁。用人的角度想回到自己成长的地方。|home（家）+ town（城镇）→ hometown（家乡）|illustration
smart|smart|把 smart 的 art 想成巧妙办法，遇事迅速找到合适方案。|孩子蹲在柜子前，手边有块磁铁，柜下掉进缝里的小物被牵出来。借不用把柜移开就想出办法来理解 smart。|用小磁铁取出难拿的东西 → smart（聪明的）|illustration
mother-in-law|mother- · in- · law|mother 是“母亲”，in-law 表通过婚姻形成的亲属关系。|婚礼服饰的人和一位白发女性相拥，新郎站在旁边。借婚姻新建立的家庭关系理解配偶的母亲。|mother（母亲）+ in-law（姻亲）→ mother-in-law（岳母、婆婆）|illustration
goat|goat|把 goat 的 g 想成弯角，联到在山石上攀跳的动物。|山坡动物有向后弯的角、僵硬的短胡须，站得住岩石边。用弯角和下巴须认山羊。|岩坡上有弯角和胡须的动物 → goat（山羊）|illustration
clear|clear|把 clear 想成拿走挡在视线前的雾幕。|两个圆镜头同对山峰，左面的山脊和雪线分得清，右面只看见模糊色块。形状能看得分明的那边就是 clear。|在镜头里看得清山脊细节 → clear（清晰的）|illustration
blog|b · log|log 是“日志”，b 连到 web 的尾部，想成网络日志。|笔记本电脑上有连续排列的图片和文章区域，人物拿手机看，桌边还有一篮食材。借网上一篇篇更新的文章理解 blog。|把照片和文字定期发到网上的页面 → blog（博客）|illustration
digital|digit · al|digit 是“数字”，-al 表有关。|人物把相机抬到眼前，取景框屏幕立即显示对面的花。用电子设备把照片存成可查看的画面记 digital。|经电子设备记录、立刻显示的影像 → digital（数字技术的）|illustration
polite|polite|把 polite 想成说话前把粗硬边角磨圆。|车厢里一位年轻人站起来，手朝空座伸出，身旁有拄拐的人。把主动让座的礼貌行为作为线索。|给有需要的人让座 → polite（有礼貌的）|illustration
energy|en · ergy|ergy 想成“工作”，整词连到让动作能发生的动力。|孩子从一块彩色方墩跳向另一块，两臂张开，双脚离地。用身体有力、还能继续活动来记 energy。|有力气接连跳过几块墩子 → energy（精力）|illustration
government|govern · ment|govern 是“治理”，-ment 把治理连到机构。|几个人围在桌边商议，中央是成片建筑的规划模型。把作公共事务决策、治理一地的机构想成 government。|govern（治理）+ -ment（机构）→ government（政府）|illustration
organise|organ · ise|organ 想成功能部分，-ise 是另一拼法的组织化动作。|草地上有人提篮，有人移动椅子，中间的人伸手指挥各自去哪里摆。组织就是把不同人的事情排得能配合。|分工摆桌椅、准备食物 → organise（组织，英式常用拼法）|illustration
correctly|correct · ly|correct 是“正确”，-ly 描述方式。|孩子正把一小块拼图放进桌上唯一合适的空隙，大人在一旁看。把位置放对是 correctly 说明的做法。|correct（正确）+ -ly（以这样的方式）→ correctly（正确地）|illustration
fair|fair|把 fair 想成同一把尺量所有人的安排。|一张桌边坐了几个孩子，大人正从同一只蛋糕切出一份一份分给大家。每个孩子都得到合理的一份，是 fair。|分蛋糕时给每个人合理的份量 → fair（公平的）|illustration
vacation|vac · ation|vac 想成“空”，-ation 把日程空出来记成一段。|水边搭着帐篷，一家人坐在露营椅上，脚旁还有装东西的野餐篮。用离开日常工作上学安排的这一段记。|去湖边露营休息的一段时间 → vacation（假期）|illustration
traveler|travel · er|travel 是“旅行”，-er 指人。|拖着橙箱的人刚从列车下来，肩上还背了包，站台长长向远处延伸。看在不同地点之间走的那个人。|travel（旅行）+ -er（人）→ traveler（旅行者）|illustration
tool|tool|把两个 o 想成握柄两侧的连接点，靠工具传递手的力。|椅子旁的人用手里的工具处理椅腿，地上还放着锤子、钳子等。借这些帮助完成维修的小器材记 tool。|帮人修椅子的用具 → tool（工具）|illustration
ankle|ankle|把 ankle 放到小腿与脚相接的关节上。|徒步者把一只鞋脱在一边，用手握住脚和小腿连接的部位。用伸手按的那个关节认 ankle。|小腿下端与脚相接处 → ankle（脚踝）|illustration
cereal|cereal|把 cereal 想成早餐碗里谷物做成的小片。|壶中的牛奶倒进装有黄白小片的碗里。用早餐中常倒牛奶来拌的谷物片记。|在碗里加牛奶一起吃的谷物 → cereal（早餐麦片）|illustration
insect|in · sect|sect 想成“分段”，观察身体分成头胸腹。|女孩靠近一片叶子，叶上停着一只有触角和细腿的甲虫。甲虫是图里可拿来认昆虫的一例。|叶子上有触角的甲虫 → insect（昆虫）|illustration
frenchman|french · man|French 是“法国的”，man 是“男子”。|埃菲尔铁塔的对岸，一名男子站在带法国三色旗的街边。借法国地标和旗帜，把他作为 Frenchman 的记忆画面。|French（法国的）+ man（男子）→ Frenchman（法国男子）|illustration
alone|al · one|al 联想 all，one 是“一”，联想整个范围里只有一个。|屋里只有一个人坐在椅子上，身旁的空地上没有第二个身影。把只有自己在场的状态记为 alone。|宽敞房间里只有一人 → alone（独自的）|illustration
competition|com · petit · ion|com 是“一起”，petit 想成“追求”，-ion 是过程。|两位选手同时伸手向前冲向同一条红带。都想在对方之前到达，为同一个名次争先。|为同一条终点线争先 → competition（竞争）|illustration
beef|beef|把 beef 与 cow 的餐盘关系连起来。|蓝锅里炖着一块块深色肉，厨师拿勺把一块舀到上方。把「肉来自牛」作为 beef 和其他肉的区分。|锅里炖的牛肉块 → beef（牛肉）|illustration
discuss|dis · cuss|dis 想成“分开”，cuss 想成“敲、碰”，用把问题敲开来看记。|几个人围在桌子旁，手朝桥的模型比画，相互看着说话。用对一件事一起交流看法来记。|把桥模型放在中间，一起谈怎么做 → discuss（讨论）|illustration
snack|snack|把 snack 想成正餐之间伸手拿的一小份。|孩子在湖边歇脚，手里拿小块食物吃，身边没摆一桌正餐。用短时间吃的一点东西记。|歇脚时吃的一小份食物 → snack（零食）|illustration
ketchup|ketch · up|up 想成倒举的瓶口，用红酱缓缓流出的动作记整个词。|手里倒扣着红瓶，红色酱汁挤在薯条旁边的盘面。把蘸薯条的这种红酱认成 ketchup。|从瓶中挤到薯条边的番茄酱 → ketchup（番茄调味酱）|illustration
model|model|把 model 想成把真实大物缩到手掌中。|人物把小桥拿在手上，前方的溪水上横跨着一座实际的木桥。手中那件用小比例表现真桥的结构。|手里的小桥还原远处的真桥 → model（模型）|illustration
photocopier|photo · copi · er|photo 想成“光”，copy 去 y 换 i 接 -er，指复制设备。|敞开的设备盖下有一片平玻璃，放上去的文件能在下方输出口再出现一份。用这种把纸面内容复制下来的机器记。|photo（照相）+ copier（复制机）→ photocopier（复印机）|illustration
mail|mail|把 mail 想成集中装进邮袋、准备投递的一批内容。|邮递员背着带子很宽的邮包，在门口把纸件和包裹递给主人。由邮政送到家门口的这些物件叫 mail。|邮递员送到门口的信件和包裹 → mail（邮件）|illustration
weak|weak|把 weak 想成支撑线很细、稍用力就弯下。|人物斜靠在沙发上，身边还有另一人照看，连坐直也不太有精神。用身体没什么力气记 weak。|需要别人照顾、身体没力气 → weak（虚弱的）|illustration
invent|in · vent|in 想成“带进来”，vent 想成“来到”，让新东西来到世界。|画里的人用长杆够树上位置很高的果子。设想他从「手够不着」想到做一件能摘高果的工具，就是 invent 的方向。|从遇到难题到想出一种新工具 → invent（发明）|illustration
stadium|stadi · um|把 stadium 想成跑道和看台围起的大空间。|看台围成巨大的一圈，满座人群都朝着中央有线条的球场，四周有高灯照明。用能容纳大赛和观众的场地记。|球场加包围它的一圈看台 → stadium（体育场）|illustration
pupil|pupil|把 pupil 放到老师面前还在学习的孩子旁。|教室前方有人在讲解，坐在课桌后的孩子举起一只手准备回答。用在学校课堂学习的那个孩子记。|举手等待老师点名的小学生 → pupil（小学生）|illustration
lost|lost|lose 变为 lost，记东西脱离掌握以后的状态。|徒步者站在林间岔路口，地图已经打开，脚步却停在两条路之间。用一时找不准自己位置和走向的状态记。|到了岔口认不出该走哪条路 → lost（迷路的）|illustration
thousand|thousand|把 thousand 想成十个“一百”方阵叠到一起。|透明盒里彩珠按层排列。借这一层层的排法想象每层一百颗，十层合起来是一千。|十个一百 → thousand（一千）|illustration
god|god|把 God 放到宗教信仰图中被尊奉的神圣中心。|画中人独自跪在山坡上，双手合起，朝着云间照下的光。用这幅祈祷场面联想他祈求的对象。|朝天合手祈祷 → God（上帝）|illustration
part-time|part- · time|part 是“一部分”，time 是“时间”。|店里的人把工作围裙交给一个背着日常背包的人。借这个换身份的动作想象他只在部分时段来上工。|part（部分）+ time（时间）→ part-time（兼职的）|illustration
certainly|certain · ly|certain 是“确定”，-ly 用于肯定地回应或陈述。|人物指向窗外的太阳，手里还拿着墨镜。她可以依据眼前的阳光肯定地说 It’s certainly sunny。|眼前确有太阳，因此说得很肯定 → certainly（无疑）|illustration
vocabulary|voc · abulary|voc 想成“词、声音”，把整词想成脑中储词柜。|头部的剖面被画成许多小格，每一格存着熟悉的物件图标。把每格的图换成自己会说的那一个词，合起来就是词汇。|头脑里知晓的一组词 → vocabulary（词汇、词汇量）|illustration
cigarette|cigar · ette|cigar 是“雪茄”，-ette 想成“小型”。|浅色烟灰缸里放着一支白纸包的小卷，一端是浅棕色过滤嘴。把这两部分合在一起辨认 cigarette。|卷纸包住、末端有过滤嘴的烟 → cigarette（香烟）|illustration
danger|danger|把 danger 放到安全线外可能造成伤害的位置。|徒步者一只脚到了岩崖边，下方有碎石掉落，身后的人急着伸手。地面边缘不稳，人可能受伤。|脚下临着会掉落的崖边 → danger（危险）|illustration
hardworking|hard · work · ing|hard 想成“用力”，working 是“工作着”。|天边已经是橙色晚霞，园丁仍蹲在菜畦间，手边的菜篮装了不少。用到了傍晚还在认真劳作来记。|hard（努力地）+ working（工作）→ hardworking（勤奋的）|illustration
indoor|in · door|in 是“里面”，door 是“门”，联想门以内的活动。|泳池四周被窗墙围住，头顶还有透明屋顶，水里的人依然能游泳。看游泳区域是在建筑里面。|in（内）+ door（门）→ indoor（室内的）|illustration
electric|electr · ic|electr 想成“电”，-ic 表有关。|桌上有一台风扇，插头连着墙上插座，女孩头发被风吹起。先沿电线找到给风扇供能的来源。|插上电才运转的风扇 → electric（电的）|illustration
convenient|con · veni · ent|con 是“一起”，veni 想成“来”，-ent 记状态。|乘客还坐在车窗边，手机线已经接在座位侧面的接口。手边就能充电，不用离开座位另找电源。|座位旁能直接充电 → convenient（方便的）|illustration
downtown|down · town|town 是“城镇”，把 down 想成朝商业中心去的日常方向。|高楼与店铺沿街靠得很密，电车从交汇的街道穿过，有人沿街走。城市最集中热闹的一带就是 downtown。|电车经过高楼和商铺密集的区域 → downtown（在市中心）|illustration
war|war|把 war 想成两个有组织力量对抗的地图。|开阔山谷两边各有成列旗帜和人群。借历史画里的对峙联想不同集团之间的大规模武装冲突。|山谷两侧的对立队伍 → war（战争）|illustration
career|career|把 career 想成跨许多年逐站展开的职业路线。|画面像一段台阶，低处从洗菜准备做起，高处已经在厨房主持工作。把同一行内多年走过的路记成 career。|从入行到承担更多职责的职业历程 → career（职业生涯）|illustration
lonely|lone · ly|lone 是“独自”，-ly 让独处带上情绪。|一人坐在长椅这边，看其他几个人在远处围成一组。借想加入却自己待着时的感受记 lonely。|看到有人相伴，自己却孤单 → lonely（孤独的）|illustration
puppy|puppy|把 puppy 的两个 p 想成幼犬软软垂下的耳朵。|一只小狗蜷在大狗的前腿边，比大狗小了好几圈。用需要依偎着睡的小狗来记。|挨在成年狗身边的幼犬 → puppy（小狗）|illustration
style|style|把 style 想成不同人做同件事留下的独特笔触。|画架上和旁边的作品常出现同样的橙色大花、粗轮廓和色块。把不同作品里常出现的表现方式认作一种风格。|几幅画共有的笔法和配色 → style（风格）|illustration
taste|taste|把 taste 放到食物碰舌后出现的感觉上。|孩子闭眼把勺送到嘴边，面前是一碗橙红色的汤。taste 是借舌头知道这口汤是什么味道。|舌头尝到的汤的味道 → taste（味道）|illustration
jump|jump|把 jump 的 u 想成先下蹲蓄力，再向上弹起的路线。|孩子双腿收起、双脚离地越过水洼，狗还在岸边。看脚从地面弹起来的那一刻。|从水洼这边蹬地腾空 → jump（跳）|illustration
record|re · cord|cord 想成“心、记忆”，re 想成“带回来”。|桌上并排着树苗的几张图，从小苗到花开，看得出不同阶段。把经过一次次保存下来就是 a record。|按阶段留下植物变化的资料 → record（记录）|illustration
assistant|assist · ant|assist 是“协助”，-ant 指人。|修车的人手边需要零件，另一人捧着工具盒站在一旁交给他。用帮主要工作者做配合的人记。|assist（协助）→ assistant（助手）|illustration
clearly|clear · ly|clear 是“清楚”，-ly 描述表达或看见的方式。|左侧玻璃能看清鸟的眼睛和羽毛，右侧蒙着雾，只分出大色块。用清楚辨认细节的那边记。|clear（清楚）+ -ly（方式）→ clearly（清楚地）|illustration
swedish|swed · ish|Swed 联系 Sweden，-ish 表相关。|桌后旗杆上是蓝底黄十字旗，家人坐在红色小屋外用餐。用国旗提示瑞典，再记有关瑞典的形容词。|Sweden（瑞典）→ Swedish（瑞典的）|illustration
curry|curry|把 curry 想成锅里香料与食材煮出的浓香酱汁。|大碗里是黄色浓汁裹着菜块，勺子盛起一口，旁边摆了白米饭。用浓汁配米饭的菜式记。|舀到米饭旁的香料浓汁菜 → curry（咖喱菜）|illustration
nurse|nurse|把 nurse 连到照护病人、连续留意身体情况的动作。|病床旁穿蓝制服的人由近处把药杯或小物递给患者，照看他做完。记在病人床边提供护理的人。|病床旁帮病人料理的人 → nurse（护士）|illustration
fan|fan|把 fan 想成举着喜爱对象牌子的人。|看台上系球队围巾的人高举双手，眼睛朝场内的球员。图中他在场外为喜欢的队喝彩。|穿球队颜色为运动员加油的人 → fan（球迷）|illustration
vase|vase|把 vase 的 v 想成瓶口两侧向外张开的轮廓。|窗前的小桌摆着竖直的玻璃容器，几根郁金香的茎穿进瓶口。它装水并托住花枝。|用水和窄瓶口撑住鲜花的容器 → vase（花瓶）|illustration
saw|saw|把 saw 的 w 想成一排锯齿。|木工一手按木板，另一手把有一排小齿的刀具搭着木板来回切。看一串齿怎样咬进木头。|有锯齿、可来回切木头的工具 → saw（锯）|illustration
trainer|train · er|train 是“训练”，-er 指人。|前面的人伸一只手过头顶做侧弯，身后的人对着她做出相同姿势。指导和示范训练的人是 trainer。|train（训练）+ -er（做的人）→ trainer（教练）|illustration
till|till|把 till 想成时间线上一条“到这里为止”的栏杆。|顾客提包停在面包店门前，店员从门里出现。用 wait till the shop opens 表示一直等到门终于打开。|从等待开始，一直到开门才结束 → till（直到……为止）|illustration
divorced|divorc · ed|divorce 去 e 接 -ed，记婚姻解除后的状态。|两个人背朝不同方向，身后是带柱子的法院式建筑。借彼此分开的方向联想婚姻关系已经结束。|婚姻已经解除，两个人各走一边 → divorced（已离婚的）|illustration
meaning|mean · ing|mean 是“表示”，-ing 把表示的内容变成名词。|大人拿起苹果图卡，桌上也摆着一个真实苹果，孩子对照看。词说出来时在说什么事物，就是 meaning。|mean（意思是）+ -ing → meaning（意思）|illustration
spaghetti|spagh · etti|把两个 t 想成并排细长面条，整词放进盘中。|叉子从盘中卷起一束细长的面，几根面条还从叉上垂到红酱里。看即使卷起来仍长长成线的面。|一根根细长、能绕在叉上的面 → spaghetti（意大利细面）|illustration
garlic|garlic|把 garlic 放到一整头可剥成多瓣的辛香调料旁。|砧板上有一整头白皮蒜，人物正在按碎分下来的一瓣。看一头能分成几个小瓣的形状。|白皮围成一头，拆开有一瓣瓣 → garlic（大蒜）|illustration
control|con · trol|把 control 想成手里握住设备的调节杆。|风筝飞在高处，人在下面握紧线，稍一收放就能改变它的位置。用手里的线把远处风筝稳在一定范围。|手握风筝线调整航向 → control（控制）|illustration
olympics|olymp · ics|Olymp 联系奥林匹克名称，把 -ics 连到大型运动会。|体育场中央有不同队伍走过，远处有火炬，旗上还有五环。把这几个仪式标记放在一起认出赛事。|运动员队伍、火炬与五环同场 → Olympics（奥运会）|illustration
supper|supper|把 supper 放到天色已暗、睡前的一餐桌上。|窗外有月牙和星光，家人还围坐餐桌，桌上摆着几道菜。用这顿在晚上吃的饭记 supper。|月亮已经升起才围桌吃的饭 → supper（晚饭）|illustration
serious|seri · ous|把 serious 想成事情重到让人收起笑容。|天花板破开，水滴不断落下，地面已经积水，人物扶着头。用需要尽快处理的严重程度来记。|水已经淹到地面，情况很重 → serious（严重的）|illustration
comfortable|comfort · able|comfort 是“舒适”，-able 表能带来这种感受。|人物靠在厚软椅背上，脚能放到软凳，腿还盖着毯子。观察身体各处都有人或物托住后的放松状态。|comfort（舒适）+ -able（能带来）→ comfortable（舒适的）|illustration
active|act · ive|act 是“行动”，-ive 表有这种倾向。|一人在跑步，另一人蹬自行车，两个人都沿湖边向前。用身体正在不断活动来记 active。|act（行动）→ active（爱活动的、活跃的）|illustration
climbing|climb · ing|climb 是“攀登”，-ing 表活动。|一人手抓岩壁上的凸块、抬膝往上，下面的同伴拿着绳。观察从低处用手脚逐级到高处的动作。|climb（攀爬）+ -ing（活动）→ climbing（攀岩）|illustration
tour|tour|把 tour 的路线画成经过多个观看点的一圈。|带路的人站在石拱下比画建筑，戴帽的几名游客跟着看。用一站一站由人带着参观的行程来记。|跟着讲解者走访几处景点 → tour（游览）|illustration
apartment|a · part · ment|part 是“部分”，-ment 记成建筑里分出来的居住单元。|楼房被剖开，能看到一处有床、起居处和做饭空间。大楼中的这一套住宅可以叫 apartment。|同一栋楼里的独立住户空间 → apartment（公寓）|illustration
among|among|把 among 想成一个对象置身多个人或物组成的群体中。|人物站在高高的向日葵中间，前后左右都能看到花盘。用身在一大群花里的位置记 among。|站在好几株向日葵之间 → among（在……中间）|illustration
toast|toast|把 toast 想成面包靠热后变脆变金黄的状态。|烤面包机旁的盘子里有几片表面金黄的面包，边缘比普通切片更焦。用加热烤脆之后的切片记。|面包片进机器烤到两面金黄 → toast（烤面包片）|illustration
couch|couch|把 couch 的 ou 想成宽软坐垫，能坐也能蜷卧。|两人各从一端靠着黄色软垫，中间还能留出位置，沙发脚下是茶几。看能容几人坐着或躺下的家具。|茶几后能并排坐几人的长软座 → couch（长条沙发）|illustration
field|field|把 field 想成篱笆划出的大片户外土地。|羊群散在围栏内的一大片绿草地上，远端有农舍。把有边界的开阔田地记成 field。|有围栏、能放牧的一大片地 → field（田地）|illustration
online|on · line|on 是“接上”，line 是“线路”。|一个人坐在电脑前，屏幕同时显示几位远方通话的人。大家借网络同在一场对话里。|接入网络后在屏幕上和人交流 → online（在网上的）|illustration
armchair|arm · chair|arm 是“手臂”，chair 是“椅子”。|人物坐在一把软椅里，手臂能分别搭在左右突出的支撑上。看椅子为什么叫有扶手的椅子。|arm（手臂）+ chair（椅子）→ armchair（扶手椅）|illustration
since|since|把 since 想成从过去某点拉到现在的起点钩。|人站在大树旁，旁边淡淡的叠影提示这棵树曾经还是小苗。可说 It has grown since then，从那时长到现在。|以过去的小苗阶段为起点，说到现在 → since（自……以来）|illustration
church|church|把 church 放到基督教信众聚集礼拜的建筑上。|石建筑正面有彩色玻璃和尖拱入口，右侧还立着带钟楼的塔，两个人朝入口走。用这种礼拜场所来记。|带高塔、供人礼拜的建筑 → church（教堂）|illustration
firefighter|fire · fight · er|fire 是“火”，fight 是“对抗”，-er 指人。|画中有红色消防车，穿防护服的人朝火焰举着喷水管。用处理火灾的人记消防员。|fire（火）+ fighter（对抗的人）→ firefighter（消防员）|illustration
palace|palace|把 palace 想成住宅被放大到有大厅、庭院的王室居所。|人物穿着带白边的长袍，站在宽阔石栏后，四周是高柱和整齐园景。把王室所在的宏伟建筑和宫苑连起来记。|华丽高柱、台阶与宫苑所在 → palace（王宫）|illustration
bridge|bridge|把 bridge 想成把分开的两岸搭接起来的一段路。|轮廓成拱的石桥跨在两岸之间，小船从中央拱洞的水面过去。看这道把断开的路接起来的建筑。|水从下面过，人从上面跨两岸 → bridge（桥）|illustration
eating|eat · ing|eat 是“吃”，-ing 表过程。|孩子拿着勺子往嘴边送，桌上碗里还有食物。把不断舀起来入口的过程记住。|eat（吃）+ -ing（活动）→ eating（进食）|illustration
tip|tip|把 tip 想成短短一句就能点到关键的小箭头。|大人指给孩子看番茄怎样用细绳绑在支架上。能马上用在园子里的小办法就是 tip。|告诉别人一种扶住番茄枝的实用做法 → tip（实用建议）|illustration
path|path|把 path 想成许多脚反复走出的窄路线。|人物走在两边都是树的窄土路上，路一直通向开阔的草地。看这条窄路只为人步行留下的位置。|林间通往外面的窄土路 → path（小路）|illustration
system|sys · tem|把 system 想成许多部分用线连起、彼此影响的整体。|把房屋当成剖面，可以看到地下设备和把各层连起来的一段段管道。各部分配合，整栋房子才能得到供应。|设备和管路连起来共同起作用 → system（系统）|illustration
northeast|north · east|north 是“北”，east 是“东”，方向在两者之间。|地图左上有方向标，路线从画面较低处往右上延伸。地图以北朝上时，右上是北和东之间。|north（北）+ east（东）→ northeast（东北方）|illustration
centimetre|centi · metre|centi 是“百分之一”，metre 是“米”。|两根手指夹着一颗很小的方块，用那个约一个指尖宽的边长来体会一厘米。|centi（一百分之一）+ metre（米）→ centimetre（厘米）|illustration
balloon|ball · oon|ball 是“球”，把 oon 想成吹气后鼓出的两片圆轮廓。|孩子手里牵一根细线，线另一头连着漂在空中的黄色圆囊。用充气后鼓成圆的东西记。|牵线才不会飘走的充气圆囊 → balloon（气球）|illustration
successful|success · ful|success 是“成功”，-ful 表取得这种结果。|做饭的人从烤箱取出烤成金棕色的食物，旁边的人拍手。用预期的作品顺利做出来的样子记。|success（成功）+ -ful（有）→ successful（成功的）|illustration
subject|sub · ject|sub 想成“放在下面”，ject 想成“放、投”，联想桌上供讨论的题目。|几个人围着显微镜看样本，桌面还有生物图和书。把大家此刻共同在观察和讨论的内容当作 subject。|他们正在讨论的那个内容 → subject（话题）|illustration
crazy|craz · y|把 crazy 想成思路轨道突然拐到不合理方向。|雪地上旁边的人穿厚鞋，前面的人却光脚踩雪，双手张开。用看起来出乎常理的做法理解 crazy。|雪这么厚还光脚走 → crazy（荒唐的）|illustration
couple|couple|把 couple 想成用同一条联系线配成的两位。|沙发上两个人依偎坐着，一起翻一本册子。用成对相伴的两个人记 couple。|肩挨着肩一起坐的两个人 → couple（一对、夫妇）|illustration
scared|scar · ed|scare 去 e 接 -ed，表示被吓到的。|窗外有闪电，小狗把大半身体藏在椅子后，只探出眼睛和鼻子。用狗受到惊吓而躲起来的状态记。|听到雷声，缩在椅子背后 → scared（害怕的）|illustration
lower|low · er|low 是“低”，-er 在这里表示比较。|大人伸手去够上层搁板，孩子却不必踮脚就能碰到较低那层。把两块板从地面量起来比较。|low（低）+ -er（比较）→ lower（较低的）|illustration
coin|coin|把 coin 的 o 想成一枚带面值的金属圆片。|孩子用指尖捏一片圆金属，准备放进猪形存钱罐的窄口。桌面上还散着几枚相似的。|能一枚枚投进罐里存起来的硬钱 → coin（硬币）|illustration
skill|skill|把两个 l 想成练习前后两条标准线，看动作越来越稳。|陶艺者用双手扶着旋转中的泥坯，把边缘捏得均匀。要重复练习才能把手使得这样稳。|做陶器时控制手法的本领 → skill（技能）|illustration
kite|kite|把 kite 的 k 想成风中展开的骨架。|孩子在海边握着细线，线的另一端是带尾带的菱形物，迎风飞在高空。结合菱形、长尾和牵线记。|靠风升起、用长线牵住的玩具 → kite（风筝）|illustration
action|act · ion|act 是“行动”，-ion 把做出的举动记成名词。|屋顶在滴水，人物把桶摆到漏点下，地上还没完全干。注意把想法变成真正做的应对。|act（做）+ -ion → action（行动）|illustration
built|built|build 的词尾 d 变 t，记建造已经做过。|人物站在刚成形的木棚旁，墙板和斜屋顶已经搭好，地上还有工具。回头描述已经完成的工作，用 built。|build（建造）→ built（已经建好、过去式）|illustration
mid-day|mid- · day|mid 是“中间”，day 是“一天”。|徒步者坐在河边石头上吃东西，太阳就在较高的天空。借一天中间的日照与午餐想 mid-day。|mid（中间）+ day（白天）→ mid-day（中午）|illustration
joke|joke|把 joke 想成开头正常、结尾突然翻转的一段话。|餐桌边的人一边张嘴一边举手说话，其他人笑得身体往后仰。用他说出的一句逗笑大家的话记 joke。|说完让整桌人都笑的一段话 → joke（笑话）|illustration
guest|guest|把 guest 放到主人特意留出的座位牌上。|屋里的人开着门招呼，门外端着一盆食物的人马上走进来。以主人角度看，到家里被接待的这一位是 guest。|到别人家被开门迎接的人 → guest（客人）|illustration
screen|screen|把 screen 的两个 e 想成并排亮起的像素格。|孩子坐在电视前，方形发亮的表面显示蓝水和鱼。看图像出现在哪个表面上。|电视上显出鱼和水的那一面 → screen（屏幕）|illustration
dishwasher|dish · wash · er|dish 是“餐具”，wash 是“洗”，-er 指设备。|橱柜下面敞开一个设备，拉出的铁架上竖着盘子，人物正在放餐具。碟子放进去由机器清洗。|dish（碟子）+ washer（清洗机器）→ dishwasher（洗碗机）|illustration
completely|complete · ly|complete 是“完整”，-ly 表程度达到全部。|壶倾在杯子上方，壶里已看不见剩下的液体。用原有东西全都倒出、没有剩余来记。|complete（完整的）+ -ly（程度）→ completely（完全地）|illustration
partner|part · ner|part 想成“共同事务的一部分”，-ner 连到承担另一部分的人。|网前两人并排站在同一侧，各自握一把球拍，眼睛都朝向来球。两个人互相配合，是双打搭档。|双打时与你站同一边的人 → partner（搭档）|illustration
badminton|bad · min · ton|把中间 min 想成小小白色羽毛球，整词绑到隔网挥拍的动作。|两个选手隔着矮网挥拍，网面上空飞的不是圆球，而是带裙形尾的羽毛球。|用拍把羽毛球打过网 → badminton（羽毛球运动）|illustration
nobody|no · body|no 是“没有”，body 在这里代表人。|房门打开，里面一排排椅子都空着。说 There’s nobody in the room，指室内没有一个人。|no（没有）+ body（人）→ nobody（没有人）|illustration
coast|coast|把 coast 想成海浪沿着陆地描出的一长条边。|一家人沿着海浪与沙地交界处走，一边是悬崖，一边是大海。陆地朝海收边的这一带是 coast。|海水拍打、陆地结束的地带 → coast（海岸）|illustration
enter|enter|把 enter 的路线画成穿过边界、停在内部。|孩子从敞着的蓝门外跨过门槛，一只脚已经落在室内。看从门外到门里的方向。|跨过门槛，从外到内 → enter（进入）|illustration
castle|castle|把 castle 的 t 想成高塔，书写保留但读音不发出。|石桥通向高大的石门，厚墙上耸着有尖顶的高塔，外面还围有水。用厚墙和高塔认出城堡。|有厚石墙、高塔与护城水域的建筑 → castle（城堡）|illustration
awful|aw · ful|aw 联系 awe“强烈惊惧”，-ful 想成充满，沿坏体验记现代常用义。|桌边的人捏住鼻子、皱眉偏过脸，前面是一碗没有吃完的汤。用一闻便受不了记 awful。|汤的气味糟得要捂住鼻子 → awful（糟糕的）|illustration
text|text|把 text 想成屏幕上字词织成的一整块。|书页上是排在一起的行文，人物用手沿页指读，头上浮出她读时想象的风景。text 指纸页上读出的文字本身。|书页上一行行写出的内容 → text（文字）|illustration
result|re · sult|sult 想成“跳出”，用过程走完后结果跳出来记。|门口狗脚边留下一串泥印，一直延伸到浅地毯上。脚踩上地毯是原因，留下的泥印是结果。|小狗走过去，地毯上留下泥印 → result（结果）|illustration
bathtub|bath · tub|bath 是“洗澡”，tub 是“盆、桶”。|水龙头正往大白缸放水，水面有泡沫和黄色小鸭。看可以在里面泡澡、两端有缸壁的容器。|bath（洗澡）+ tub（大盆）→ bathtub（浴缸）|illustration
mailbox|mail · box|mail 是“邮件”，box 是“箱子”。|门外立柱上有一只长盒，人物把信纸送到敞开的盖口。信件被放在这里供主人收取。|mail（邮件）+ box（盒）→ mailbox（信箱）|illustration
habit|habit|把 habit 想成走得次数太多、脚会自动沿着走的小路。|人物站在洗手台前清洁自己，旁边挂着平时也会用的毛巾。想成每天起身都重复做的一件小事。|每天在同一处重复做的事 → habit（习惯）|illustration
rock|rock|把 rock 想成泥土中敲不动的坚硬一块。|人物站在溪边一大块灰色巨石旁，溪水中也散着小块石头。抓住坚硬的天然块体。|溪边水冲不走的硬石块 → rock（岩石）|illustration
driving|driv · ing|drive 去 e 接 -ing，指驾驶过程。|前座的人手握方向盘，从挡风玻璃看前方弯道。用持续控制汽车方向和行进的活动记。|driv(e)（驾驶）+ -ing（活动）→ driving（驾驶）|illustration
drawer|draw · er|draw 有“拉”的线索，-er 指被拉出的储物部分。|人物拉出书桌下面的木格，一排笔和小工具随这个格子一起移到桌外。用可拉出的储物格记。|往外一拉，储物格露出来 → drawer（抽屉）|illustration
rubber|rub · ber|rub 是“摩擦”，联想能擦掉痕迹的弹性材料。|桌上有人用两只手把细圈拉长，旁边的雨靴也有类似能弯的材质。用拉开后能回缩的材料记。|细圈能拉长，松后会回缩 → rubber（橡胶）|illustration
mix|mix|把 mix 的 x 想成两股内容交叉穿入。|碗中原有蛋液和浅色材料，人物用工具搅动，两者的颜色渐渐交织。用从能分出各项到它们分不开来记。|把碗里几种东西搅到一起 → mix（混合）|illustration
electricity|electric · ity|electric 是“电的”，-ity 把这种现象或能量记成名词。|手指按到墙上开关，另一边台灯随即亮着，灯的插头接在插座上。沿电源到灯的路线想提供能量的电。|接通电路后能点亮灯 → electricity（电）|illustration
product|pro · duct|pro 想成“向外”，duct 想成“引出”。|货架上摆着一排做好的杯碗，人物把一件新成品放进去。把材料加工完成、能供人使用的东西叫 product。|做好的陶碗上架，成为成品 → product（产品）|illustration
zebra|zebra|把 zebra 的 z 想成斑马身上交错的黑白纹。|草地里的动物身形像马，从头到身上都有清楚的黑白横纹，水里还能看到条纹倒影。|全身带黑白条纹的马形动物 → zebra（斑马）|illustration
shampoo|sham · poo|把 shampoo 的两个 o 想成头顶搓出的泡泡。|淋浴头下，人物把瓶中的液体挤到手掌，头发已经湿了。用洗头前先挤到掌心的这种清洁液记。|洗头时倒在手心的清洁液 → shampoo（洗发水）|illustration
lab|lab|把 lab 接回 laboratory，用短门牌指向同一实验室。|桌边排着试管、锥瓶和显微镜，每个人在操作一种器具。用做实验和观察的专门场所记 lab。|显微镜、试管和样本所在的实验室 → lab（实验室）|illustration
surprised|surpris · ed|surprise 去 e 接 -ed，惊讶落到人身上。|打开门的人低头看到门垫上放着花束，手抬到嘴边。用没有预料到收到花而露出的反应记。|门一开，意外看到一束花 → surprised（惊讶的）|illustration
heater|heat · er|heat 是“热、加热”，-er 指设备。|坐着的人把手伸向发橙光的立式器具，窗外是雪。发热的这个装置能把人和屋子暖起来。|heat（加热）+ -er（装置）→ heater（加热器）|illustration
lawyer|law · yer|law 是“法律”，-yer 指相关专业人员。|前景的人把材料举给坐在法官席的人看，背景有天平标志。从他用证据替当事人说明情况的工作记。|law（法律）→ 从事法律工作的人 lawyer（律师）|illustration
store|store|把 store 想成货品先储在架上、再供人购买的地方。|店员站在摆满货品的柜台后，顾客拿篮子来买，墙面还排着商品。这里可以进去挑东西付款。|货架和柜台所在的零售场所 → store（商店）|illustration
wheel|wheel|把两个 e 想成轮圈内部的小轴，整词绕中心转。|修车者把圆形部件整个拿在手里，旁边自行车车架空着一个位置。装回去后它能绕中心转动。|从自行车拆下的可旋转圆件 → wheel（轮子）|illustration
item|item|把 item 想成清单上单独占一行的东西。|购物篮里已有多样东西，人物从外面单独拿起一只小容器。把篮里一件一件分别数出来。|一篮物品里单独拿得出来的一件 → item（一件物品）|illustration
receptionist|reception · ist|reception 是“接待”，-ist 指从业人员。|客人带箱子到旅馆柜台前，里面的人先和他打招呼并交接物件。负责接待来客的这位就是 receptionist。|reception（接待工作）+ -ist（从事的人）→ receptionist（接待员）|illustration
salesman|sales · man|sales 是“销售”，man 是“男子”。|一排待售自行车前，店员向顾客示范其中一辆，双方都看着车。用在店里介绍并售卖商品的男子来记。|sales（销售）+ man（人）→ salesman（销售员）|illustration
fantastic|fantast · ic|fantast 联想 fantasy“幻想”，把好到像想象成真的感觉记住。|人物吃了一口桌上的菜后眯眼微笑，举起拇指。把比普通「好」更强烈的满意感说成 fantastic。|吃一口就忍不住竖起拇指 → fantastic（极好的）|illustration
running|run · n · ing|run 是“跑”，双写 n 接 -ing。|人在湖边道路上摆动手臂，腿前后张开，一只脚刚蹬离地面。把这个连续重复的活动记为 running。|run（跑）双写 n 加 -ing（活动）→ running（跑步）|illustration
gate|gate|把 gate 想成围栏上专供进出的那一扇。|围篱中有一片可开合的木门，人物伸手把它拉开，里面是花园小路。用围栏上供人进出的门记。|打开围篱上的开口才能进去 → gate（大门）|illustration
title|title|把 title 想成文字页面最上面概括内容的那行。|闭合的书上方画着一顶象征性的王冠。标题是书封面所标明的名字，王冠也能联想到另一义「头衔」。|书封面的名字，或身份的头衔 → title（标题、头衔）|illustration
platform|plat · form|plat 想成“平”，form 想成“形体”。|几位提着箱子的乘客沿浅色边线候车，旁边火车车门和地板大致齐平。指人等车和上车的平面。|站在与列车相邻的平面上等车 → platform（站台）|illustration
parking|park · ing|park 作动词是“停车”，-ing 表活动。|三辆车并排处在白线隔出的不同格里，中间的绿车正对着一格。借车从行进到停入限定位置这件事记 parking。|park（停车）+ -ing（活动）→ parking（停车）|illustration
replace|re · place|re 想成“重新”，place 是“放”。|人物一手握着原来的深色椅子，另一手靠向桌边的另一把浅色椅子。设想把两把椅子在同一个位置换一下。|原来的位置换上一把新椅子 → replace（替换）|illustration
yard|yard|把 yard 想成屋外由围栏界定的空地。|小孩在屋门外的小片空地踢球，边上是门阶、花盆和围栏。用紧挨着住宅的户外空地记。|屋门外围起来可活动的一块地 → yard（院子）|illustration
land|land|把 land 想成从海上终于能踏稳的地方。|船上的人朝远处伸手指出岩岸，脚下是周围成片的海水。顺着手指到海水之外的固体地面。|从船上看到海岸的陆地 → land（陆地）|illustration
businessman|business · man|business 是“生意”，man 是“男子”。|货柜之间，穿西装的人和有货品的店家面对面洽谈。借讨论交易或经营事务的男子记 businessman。|business（商业）+ man（人）→ businessman（商人）|illustration
glad|glad|把 glad 想成忧虑解除后脸上展开的笑容。|两个人在门口相互张开胳膊抱住，背包还没放下。用见到盼望的人时的欢喜记 glad。|刚进门见到家人，高兴得拥抱 → glad（高兴的）|illustration
shine|shine|把 shine 的 i 想成向四周射光的小灯。|斜阳从窗户落到木地板，一带颜色被照得橙亮，猫睡在亮处。看光往里照的动作。|日光从窗口一路照进屋 → shine（发光、照耀）|illustration
pear|pear|把 pear 的 p 想成下宽上窄的梨形轮廓。|一只完整的水果下端圆大、上端收窄，另一只从中切开露出浅色果肉和种子。把完整外形和切面一起认。|下圆上窄、切面有籽的水果 → pear（梨）|illustration
day off|day off|day 是“一天”，off 是“脱离工作”，保留中间空格。|人物在湖边树间的吊床上伸腿休息，包和鞋都放在旁边。把整天不用照常上班上课的休息场景记住。|day（日子）+ off（休班）→ day off（休息日）|illustration
comedy|comedy|把 comedy 想成故事冲突总把人引向笑声的作品。|演员在聚光灯下和一把比他高好多的大伞较劲，台下观众面向夸张表演。用惹人笑的戏记 comedy。|用夸张动作把观众逗笑的表演 → comedy（喜剧）|illustration
immediately|immediate · ly|immediate 想成“没有间隔”，-ly 描述行动方式。|桌边杯子倒了，人物已拿起布朝水边赶来，孩子还坐在椅子上。看出事和应对之间几乎没有等待。|杯子一倒就拿布来擦 → immediately（立即）|illustration
freezer|freez · er|freeze 是“结冰、冷冻”，去 e 接 -er。|柜内有盒装食物和袋装菜，盒边和柜壁结着一层白霜。用能把食品冻住的设备来认。|freeze（冻结）+ -er（设备）→ freezer（冷冻柜）|illustration
rucksack|ruck · sack|ruck 想成“背”，sack 是“袋”。|徒步者把大包背在肩背上，拉紧的肩带让双手空出来。用靠肩带背在身后的容器记。|双肩承重装东西的背包 → rucksack（双肩背包）|illustration
essay|essay|把 essay 想成把一个观点试着讲清的一小篇文字。|人物把几册参考读物放在手边，在摊开的本子里继续写一篇文章。把为某个主题按条理写成的短文叫 essay。|读参考书后围绕题目写一篇文章 → essay（论说文）|illustration
pub|pub|把 pub 连到 public house 的短门牌，记社区饮酒小店。|屋里有吧台，一桌桌来客坐着喝东西聊天，右后方还有饮品柜。用饮酒和聊天的小场所记。|有吧台、可坐着喝酒聊天的地方 → pub（酒馆）|illustration
kid|kid|把 kid 想成给孩子用的轻松日常称呼。|溪边两位孩子蹲在木梯状桥的两侧，一边伸手接触木条一边玩。用随意的称呼来指其中一个。|溪边一起玩的小孩之一 → kid（小孩）|illustration
manage|manage|把 manage 想成手里任务线虽乱，最后被理顺。|人物左右手各提着一包东西，已经能一步一步走到台阶较高处。这个动作有点难，仍然成功做到了。|提着两袋东西也设法上了楼梯 → manage（设法做到）|illustration
circus|circ · us|circ 想成“圆”，用圆形表演场把节目串起。|红白条纹帐幕下面，演员在中央抛接彩球，观众围在表演场边。用帐篷和杂技表演认马戏团。|大帐篷里表演抛接和彩戏 → circus（马戏团）|illustration
fork|fork|把 fork 的 f 想成柄端分出的叉齿。|盘子前的手用餐具叉住一小块橙色食物，前端的几根尖齿清楚可见。用尖齿扎住食物来记。|能用多根尖齿扎到菜上的餐具 → fork（餐叉）|illustration
waste|waste|把 waste 想成有价值的东西没有发挥作用便流走。|水龙头开着，水直往排水口流，人物已经转身离开，谁也没用这股水。|水开着却白白流掉 → waste（浪费）|illustration
president|pre · sid · ent|pre 是“在前”，sid 想成“坐”，-ent 指人。|正式建筑的台阶有人列队，一名穿西装的人在仪式上会见来访者。借以国家名义接待宾客的场面记总统。|正式仪式中代表国家出面的人 → president（总统）|illustration
barber|barb · er|barb 想成“胡须”，-er 是相关从业者。|客人披白围布坐着，站着的人持剪刀在他的头顶修整头发。看站在椅后给人理发的人。|给坐在椅上的客人剪发的人 → barber（理发师）|illustration
asleep|a · sleep|sleep 是“睡眠”，a 表进入该状态。|夜里小孩和玩具熊躺在被子下，眼睛已经闭上，头靠着枕头。关注睡眠已经发生的状态。|已经闭眼睡着 → asleep（睡着的）|illustration
reporter|report · er|report 是“报道”，-er 指人。|摄像机旁的人伸出话筒对着被采访的人，背景能看到运动场。用提问并把所见发布出去的人记。|report（报道）+ -er（做的人）→ reporter（记者）|illustration
queen|queen|把两个 e 想成王冠两侧的亮宝石。|高背座上坐着戴王冠的女子，脚下台阶两边有人低头行礼。借这幅王室仪式中的统治者记 queen。|坐王座、受众人行礼的女性君主 → queen（女王）|illustration
teaching|teach · ing|teach 是“教”，-ing 把教学动作记成活动。|大人拿起一张纸展示折法，桌边孩子各自折手中的纸。用一人示范，其他人跟着学的活动来记。|teach（教）+ -ing（活动）→ teaching（教学）|illustration
physics|phys · ics|phys 想成“自然事物”，-ics 连到系统研究。|桌上悬着小摆，另一边的磁铁旁画出细线分布。把研究运动、磁等现象的科目记为 physics。|用摆和磁铁研究自然现象 → physics（物理学）|illustration
check-out|check- · out|check 是“核对”，out 是“离开”。|旅客带着箱子到旅馆柜台，和接待人员递交凭据。用离开前结算并交还物品的手续记。|带行李到前台结清住宿手续 → check-out（结账离店）|illustration
develop|de · velop|把 de 想成“展开”，velop 想成包裹，联想潜力从包里展出。|画中小孩已经不靠辅助小轮骑车，大人还跟在车后，拆下的小轮留在地上。用技能逐渐变强来记 develop。|从靠辅助轮到能自己骑 → develop（发展、逐步提高）|illustration
jogging|jog · g · ing|jog 是“慢跑”，双写 g 加 -ing。|湖畔有人双臂小幅摆动，穿着运动鞋沿路慢跑。和冲刺的紧张姿势相比，动作放松而连续。|jog（慢跑）双写 g 加 -ing（活动）→ jogging（慢跑）|illustration
prepare|pre · pare|pre 是“事先”，pare 想成“安排妥当”。|上山的人蹲在行李前，鞋、衣服和水瓶摊开，正要收进包里。先让出发需要的东西都齐备。|出发前把需要的东西装好 → prepare（准备）|illustration
swiss|swiss|把 Swiss 固定到 Switzerland 的地图和居民标签。|群山前小屋上有红底白十字旗，近处桌上是旅行者休息用的东西。用国旗从地理名字转到 Swiss。|Switzerland（瑞士）→ Swiss（瑞士的）|illustration
mug|mug|把 mug 的 u 想成宽深杯身，旁边添一只大柄。|热水壶前是一只带大圆把的杯子，里面还冒着热气。看可以整只手握把来喝热饮的大杯。|带把手的热饮大杯 → mug（大柄杯）|illustration
sand|sand|把 sand 想成岩石磨成许多细小颗粒后的铺面。|孩子把手中细细的浅色颗粒撒在沙堡上，周围海岸也由同样的颗粒铺满。看组成沙堡的小粒材料。|沙滩上能堆沙堡的细颗粒 → sand（沙）|illustration
diary|di · ary|di 想成“每天”，-ary 记成放记录的本子。|夜晚孩子坐在床上写本子，头顶的小画面浮出白天经历的几幕。用一天结束把当天见闻写下来的本子记 diary。|夜里记下白天发生的事 → diary（日记）|illustration
motorcycle|motor · cycle|motor 是“发动机”，cycle 联想到两轮车。|戴头盔的人坐在两轮车辆上，车身中间能看到发动机和排气部件。脚不用踩踏板就能驱动车轮。|motor（发动机）+ cycle（两轮车）→ motorcycle（摩托车）|illustration
hold|hold|把 hold 想成手指合拢后维持不松开的状态。|孩子双手夹住小碗两侧，大人从锅里往里面倒，碗得保持稳当才不会漏。看孩子握住碗的动作。|手稳稳托住碗 → hold（握住）|illustration
reception|re · cept · ion|cept 想成“接收”，-ion 记成过程或负责此事的地方。|进门后先看到宽柜台，带行李的人站在柜台外，对面有人办理接待。用客人先到这里报到记 reception。|旅客进门先去的接待柜台 → reception（接待处）|illustration
foreign|foreign|把 foreign 想成越过本国边界而来的标签。|候机厅玻璃外是飞机，旅客面前有打开的行李和旅行文件。用出境去的另一个国家来想 foreign。|旅途中前往本国之外的地方 → foreign（外国的）|illustration
earth|earth|把 earth 的 ear 想成贴近地面，听整颗星球的动静。|蓝色球体悬在黑色星空中，云层下有海洋和大陆，右边照到阳光。用这颗我们居住的行星记 Earth。|有海洋和大陆的这颗行星 → Earth（地球）|illustration
packet|pack · et|pack 是“包装”，-et 想成小一号。|坐在石头上的人撕开一个手能包住的小袋，内容物倒到另一只手里。抓住包装小、能随身带的特点。|把一点东西包成可撕开的一小袋 → packet（小包）|illustration
skateboard|skate · board|skate 是“滑行”，board 是“板”。|人物双脚踩着一块细长板，板下面有小轮子，身子在转弯时侧过去。用站在带轮板上滑行来认。|skate（滑）+ board（板）→ skateboard（滑板）|illustration
motorway|motor · way|motor 联系机动车，way 是“道路”。|图中道路平而宽，两边分成多条车道，有中央隔离带，还有跨线桥。把这种供汽车长距离快速行驶的路记住。|motor（机动车）+ way（道路）→ motorway（高速公路）|illustration
european|europe · an|Europe 是“欧洲”，-an 表相关的人或性质。|地球仪把欧洲涂成亮色，四周还围着带塔和临水的建筑景观。由地图上的 Europe 记与它有关的形容词。|Europe（欧洲）+ -an（所属）→ European（欧洲的）|illustration
pain|pain|把 pain 的 i 想成刺激身体的细针，连到不舒服信号。|坐着的人脱下一只鞋，俯身用双手捂住脚踝，脸朝疼的位置。用那个需要按住的身体部位感受到的痛来记。|脚踝不舒服时捂住的疼痛 → pain（疼痛）|illustration
definitely|definite · ly|definite 是“明确确定”，-ly 表确信地说。|沙发上的人竖起一根手指，向站在对面的同伴作答。把语气说成明确有把握，可以加 definitely。|用很肯定的语气答复 → definitely（肯定地）|illustration
mile|mile|把 mile 写到一段约一千六百米的路标上。|人在很长的乡间公路上推着滚轮测量器，路还一直弯到远处。测量道路长度时，一英里是一段距离。|沿乡间道路量出一段距离 → mile（英里）|illustration
windy|wind · y|wind 是“风”，-y 表多这种天气。|树冠往一边弯，围巾和几片叶子被吹向一处，人物抬手按住帽子。三处同方向的动静表现风大。|wind（风）+ -y（有这种特征）→ windy（风大的）|illustration
somewhere|some · where|some 是“某个”，where 指地点。|人物蹲下掀开沙发坐垫，只知道要找的东西在某处，还没确定是哪一处。用未指出具体位置记 somewhere。|some（某个）+ where（地方）→ somewhere（在某处）|illustration
moon|moon|把两个 o 想成满月和它的倒影。|夜空里的圆盘有明暗纹理，湖里还有一个随水纹波动的倒影。看天空中的本体。|映在夜里湖面的圆形天体 → moon（月亮）|illustration
such|such|把 such 想成给一类样子套上同一属性框。|店员举着一个带条纹的碗，顾客手中也是同样式的碗。可以说 such a bowl，用眼前一种样式来指「这样的碗」。|同样式的碗就是这样的碗 → such（这样的）|illustration
beat|beat|把 beat 想成比分超过对手、终点先跨过去的一刻。|棋桌一边的人笑着抬头，另一边的人低头扶额，棋局已接近结束。借一方赢下这一局记 beat。|在棋局中赢过对弈者 → beat（打败）|illustration
petrol|petrol|petro 想成“石油”，l 连着记成车辆常用燃料。|车停在加油泵旁，一根软管接着车侧的加油口，人物手持油枪。装进去的是供发动机用的汽车燃料。|从油泵加进汽车里的燃料 → petrol（汽油）|illustration
salary|salary|把 salary 放到每月固定到账的工资格里。|办公桌前，上级把写有内容的凭据递给坐着的职员。借按一段固定工作时间领到报酬的场面记。|工作后定期领取的报酬 → salary（薪水）|illustration
voice|voice|把 voice 想成每个人喉咙里发出的独特声音线。|人物站着张口说话，几位听众围坐、抬头看她，没看到发声的乐器。此时让众人听见的是她自己的声音。|人张嘴说话时发出的声音 → voice（嗓音）|illustration
king|king|把 king 的 k 想成戴冠者手中的权杖。|戴王冠的人坐在高台王座上，下面有人屈身，身边还有仪式用的权杖。抓住统治者的这些标记。|戴王冠、持权杖、坐王座的男子 → king（国王）|illustration
hope|hope|把 hope 的 o 想成远处仍亮着的一盏可能之灯。|孩子托脸望着小盆里的细芽，头顶的想象画面里已开出一株大向日葵。用想看到它长成的愿望记。|盼望盆中的小芽有一天开花 → hope（希望）|illustration
guide|guide|把 guide 想成走在前面、不断回头指方向的人。|游客面朝石拱遗迹，前面带队的那位抬手指给他们看。把带人走并介绍所见的人记为 guide。|在遗迹前引路并讲解的人 → guide（导游）|illustration
metal|metal|把 metal 想成敲击发亮、能导电的材料块。|工桌上有人立起一块能反光的薄板，旁边还有铜色管道和银色碗。同类材料可以做成片、管和容器。|有金属光泽的板、管和碗 → metal（金属）|illustration
bowl|bowl|把 bowl 的 o 想成俯看的圆口，w 想成托起的碗底。|桌上有个较深的容器，里面盛着汤，顶端整个敞开，勺子摆在边上。用能盛汤的这类圆口容器记。|用宽圆口盛一份热汤 → bowl（碗）|illustration
weekday|week · day|week 是“周”，day 是“天”，记一周常规工作学习的那些天。|通勤的人在站台上车，另一边有孩子背包朝学校方向走。把这种按正常课程和工作日程出门的一天记成 weekday。|人们照常上班上学的一天 → weekday（工作日）|illustration
mall|mall|把两个 l 想成大型商场中平行的店铺走廊。|画中扶梯连起多层，两旁各有不同店面，还有顾客来往。很多可购物的店在同一座建筑里。|多层扶梯连接一间间商店 → mall（购物中心）|illustration
hall|hall|把 hall 的两个 l 想成入口后延伸的墙。|进门后有一段长空间，侧面装着挂衣钩，还放有伞和坐凳。用刚进住宅、通向各房间的地方记。|开外门后先到的入户空间 → hall（门厅）|illustration
helpful|help · ful|help 是“帮助”，-ful 表有这种作用。|人站在小凳上才够到高柜，脚边的小狗抬头看她。小凳让原本难够到的东西可以拿，因而对她有帮助。|help（帮助）+ -ful（有）→ helpful（有帮助的）|illustration
scotland|scot · land|Scot 联系苏格兰人，land 是“地方”。|水边有座石堡，后方是宽阔山谷，堡上挂着蓝底白斜十字旗。用城堡和苏格兰旗一起认。|蓝底白斜十字旗所代表的地方 → Scotland（苏格兰）|illustration
disease|dis · ease|dis 是“不、缺少”，ease 是“安适”。|医生拿听诊器检查裹着毯子的患者。用医护正尝试了解的健康异常来理解 disease。|身体患了需要诊查的病 → disease（疾病）|illustration
noticeboard|notice · board|notice 是“通知”，board 是“板”。|墙上有一整块外框，里面钉着多张不同的材料，人物伸手把一张放上去。用公开张贴信息的板记。|notice（通知）+ board（板）→ noticeboard（布告栏）|illustration
pick|pick|把 pick 想成手指从一堆里拈出目标。|架上排着许多杯子，顾客伸手指向上层的蓝杯。用从一整排中挑出这个物件记 pick。|在杯架上选中蓝色那一只 → pick（挑选）|illustration
garage|garage|把 garage 想成汽车专用的房间。|卷门升起后能看见蓝车停在屋内，墙上挂着工具，旁边还有自行车。用可把车停到门里面的车房记。|关上卷门能存放车辆和工具 → garage（车库）|illustration
service|serv · ice|serv 想成“为人做事”，把动作变成可获得的帮助。|户外餐桌旁有人端食物去给坐着的客人，还有人从屋门走出继续送餐。把为客人完成这类事务叫 service。|为客人端盘、上菜、照料用餐 → service（服务）|illustration
classmate|class · mate|class 是“班级”，mate 是“同伴”。|同一张课桌后两个孩子一起用书本和铅笔，大人站在背后指导。用和你在同一班听课学习的人记。|class（班级）+ mate（同伴）→ classmate（同班同学）|illustration
kilometer|kilo · meter|kilo 是“一千”，meter 是“米”。|笔直的乡间小路从脚边伸到远处，路旁田地分成一段段。借这条路体会千米是量较长距离的单位。|kilo（千）+ meter（米）→ kilometer（千米）|illustration
death|death|把 death 想成生命时间线结束的状态名。|一家人蹲在树下，面对草地上的花束和小纪念物。借为逝去的生命献花来记 death。|die（死）→ death（生命结束这件事）|illustration
pop|pop|把 pop 连到 popular“流行”，像热门旋律从各处音箱跳出来。|台上有人拿话筒唱，键盘手伴奏，台下观众抬手跟着节奏。用大家容易跟唱的演出想起 pop music。|popular（大众的）→ pop（流行音乐）|illustration
worse|worse|把 worse 放到比较台阶向下的一格。|两把伞并排，一把伞面完整，另一把布破了、伞骨也向外翘。一比较就知道哪把状况更糟。|bad（差）→ worse（更差）|illustration
document|docu · ment|docu 想成“教导、证明”，-ment 记成保存内容的载体。|人从文件夹里抽出有印章和几行内容的纸，桌边还有电脑。用保存信息或凭证的纸面材料记。|文件夹里能作为记录的那张纸 → document（文件）|illustration
cricket|cricket|把 cricket 放到三柱门和球棒组成的比赛画面。|草地上戴护具的击球员挥平板球拍，身后有三根竖柱和戴手套的人。球拍与三柱门是认出板球的线索。|用平板球拍击球、身后立三柱门 → cricket（板球）|illustration
shark|shark|把 shark 的 k 想成海面露出的尖背鳍。|鱼从海底上方游过，背部有尖三角鳍，一侧排着数道鳃裂。用背鳍和长身辨认海里的鲨鱼。|海中有尖背鳍与多道鳃裂的鱼 → shark（鲨鱼）|illustration
cancel|cancel|把 cancel 想成在原定安排上画一道取消线。|外面大雨，椅子和桌子还摆在院里，一家人已把野餐毯拿回屋。借临时不办原定野餐来记。|雨把原来安排的活动取消了 → cancel（取消）|illustration
quality|qual · ity|qual 想成“怎样的”，-ity 把性质和好坏记成名词。|两把木椅放在一起，一把结构牢固，另一把松斜，还掉下了碎片。按用料和牢靠程度比较它们。|两把椅子的做工和耐用程度 → quality（质量）|illustration
international|inter · nation · al|inter 是“在彼此之间”，nation 是“国家”，-al 表相关。|桌面画着世界地图，围桌的人相互交谈，地图上有许多来自不同地方的旗帜。说明参与者来自多个国家。|inter（之间）+ national（国家的）→ international（国际的）|illustration
event|event|把 event 想成时间线上被圈出的一个发生点。|广场挂着彩饰，一些人上台表演，其他人围在近处观看。把有时间、地点和参与者的一次活动记住。|广场集中举行的一场表演 → event（活动）|illustration
however|how · ever|把 however 想成话语转到另一面时的一道弯。|登山者左边还照着阳光，右边的乌云已经压近，闪电从云里落下。可以说「左边晴朗，然而右边正打雷」。|从晴的一侧转到相反的景象 → however（然而）|illustration
present|pre · sent|pre 想成“在前”，sent 想成“在这里”，把人放到眼前。|孩子和老师排好几行站在学校前。present 作在场义时，指这些已经来到拍照地点、能在图上数到的人。|点名时就在场的人 → present（在场的）|illustration
asian|asi · an|Asia 去 a 接 -an，连到亚洲的人和事物。|地球仪把亚洲显在正面，旁边围着竹编和瓷器一类生活物件。用地球上具体地区记 Asian。|Asia（亚洲）+ -n（有关）→ Asian（亚洲的）|illustration
shape|shape|把 shape 想成沿物体边缘描出的一圈轮廓。|案板上有星形模具，面团上出现星角和圆边，另几块面团又有别的轮廓。聚焦物体边缘围出的样子。|换一种模具，边缘形状随之变 → shape（形状）|illustration
washroom|wash · room|wash 是“洗”，room 是“房间”。|门后沿长台排列着镜子和洗手盆，另一边是带门的隔间。把洗手和使用卫生设施的这个空间记为 washroom。|wash（清洗）+ room（房间）→ washroom（洗手间）|illustration
surprising|surpris · ing|surprise 去 e 接 -ing，意外感由事物带给人。|烤箱门开着，里面露出一块大得快塞满空间的面包，客人双手捂着脸。用事物超出预期、让人惊到来记。|出炉的面包大得出乎意料 → surprising（令人惊讶的）|illustration
snowy|snow · y|snow 是“雪”，-y 表带着这种特点。|屋顶都积了雪，小孩抬手接不断飘下的白色雪花。用地面和空中同时可见的积雪记 snowy。|snow（雪）+ -y（有这种特征）→ snowy（下雪的）|illustration
soda|soda|把 soda 的 o 想成从液体里不断冒起的气泡。|孩子把橙色饮料倒入透明杯，液体中有不少泡泡。用倒杯时冒泡的软饮料来记。|杯里不断冒泡的甜饮 → soda（汽水）|illustration
anybody|any · body|any 是“任意”，body 在这里代表人。|大厅门敞开，前面有孩子、大人和坐轮椅的人朝入口走。说 Anybody can come in 时，指来的人谁都可以。|不限定是谁，任何人都可以 → anybody（任何人）|illustration
ping-pong|ping- · pong|把两段分别当球落在球拍上的两次清脆声音。|两个人分站蓝色桌子两端，拿小拍把小白球打过中间的网。看球在桌两端来回弹。|桌面来回弹的小球运动 → ping-pong（乒乓球）|illustration
rent|rent|把 rent 放到“暂时使用、按期付款”的钥匙旁。|门边一人把手伸向另一人递来的钥匙，双方还拿着钱。借租住交换想一想，要定期为这间住所付的钱就是 rent。|为使用房间而交的费用 → rent（租金）|illustration
nephew|nephew|把 nephew 放到家庭树旁支向下的男孩处。|岸边长辈抱着小孩，另一个孩子站在近处和家人互动。借家庭组合，从姑姨或叔舅角度联想自己兄弟姐妹的儿子。|兄弟姐妹家的男孩 → nephew（侄子、外甥）|illustration
fight|fight|把 fight 的两个端点想成对抗双方，用碰撞行动连接。|画面的两位运动员都穿制服和护具，在裁判面前相互较量。用双方对着交手来记 fight 的核心。|两方相互交手 → fight（打斗、打架）|illustration
extremely|extreme · ly|extreme 是“极端”，-ly 表程度到很高一端。|喷泉已经结成冰柱，人物把围巾一直拉到脸上，双手蜷到身前。用极冷这一幕理解把程度拉到很高。|冻得喷泉都结冰 → extremely cold（极冷）|illustration
skateboarding|skate · board · ing|skateboard 是“滑板”，-ing 表活动。|滑板手双脚站在有轮的窄板上，沿水泥斜坡滑行，张臂保持平衡。用这类板上活动记 skateboarding。|skate（滑）+ board（板）+ -ing → skateboarding（滑板运动）|illustration
lettuce|lettuce|把两个 t 想成菜心上并排的嫩叶梗。|人在水池里清洗一棵卷着浅绿叶子的菜，旁边也有准备好的沙拉。用生吃常见的卷叶菜认 lettuce。|水池里正在洗的浅绿色叶菜 → lettuce（生菜）|illustration
ugly|ug · ly|把 ugly 想成看到不悦外形时皱起的眉。|小屋前花开得鲜艳，屋墙却斑驳、门窗很旧。用图中最不美观的那部分理解形容词。|外观斑驳、不好看 → ugly（丑陋的）|illustration
success|suc · cess|cess 想成“走”，联想一路努力终于走过目标线。|孩子举起一个小桥模型，桥上高高叠着一摞书，结构还撑住了。想象原定目标就是承重，而模型达到了。|做的桥撑得住书，达成目标 → success（成功）|illustration
jumper|jump · er|借 jump“跳”作联想，把穿上就暖到想跳的针织衣记成英式名称。|窗外下雪，人正把针织上衣从头顶往下套。看不用逐颗扣纽扣、从头套进去的毛衣。|头从领口穿过去的套头毛衣 → jumper（套头毛衣）|illustration
period|period|把 period 想成时间长带上两端括起来的一段。|浇花的人和植物之间摆了一只沙漏。用从上端第一粒沙落下到下端最后一粒落完这一段来记。|沙漏完整漏完的一段长度 → period（一段时间）|illustration
sheet|sheet|把 sheet 的两个 e 想成平铺开的一整片布。|人弯腰把一大层白布铺在床垫上，手把床边拉平。指覆盖在床垫上的整幅薄布。|拉平铺到床垫上的白布 → sheet（床单）|illustration
liter|liter|把 liter 放到容量量杯的一升刻度上。|有人把水倒进一个透明立方容器，看得见液面不断升高。借盛进去多少水来理解升是容量单位。|用来报容器能装多少水 → liter（升）|illustration
lie|lie|把 lie 的 l 想成人从站直转成水平的路线。|人平躺在草地的毯子上，背和腿都贴着地面，头略高一些。用这个水平卧姿记动词 lie。|让身体水平卧在毯子上 → lie（躺）|illustration
tower|tower|把 tower 想成细长建筑不断向上叠高。|村中屋顶普遍低矮，中央的石建筑窄而高，顶部有一圈窗。用比四周高出一截的独立建筑认 tower。|狭窄石身往上伸出屋顶线 → tower（塔）|illustration
stupid|stupid|把 stupid 想成未考虑明显后果就按错按钮的一刻。|人物把水倒到满是孔的筐里，水马上从底下漏到地板上。用盛水时选错容器的做法记。|用有孔的筐盛水，很不明智 → stupid（愚蠢的）|illustration
ever|ever|把 ever 想成扫过过去或未来整条时间线的探针。|老人打开旧箱翻看织物，头上浮着以前骑骆驼的画面。用 Have you ever ridden a camel? 问此前任何时候到底有没有做过。|从现在回看过去，有没有过某次经历 → ever（曾经）|illustration
happiness|happi · ness|happy 的 y 变 i，加 -ness，把感受变成名词。|一家人在沙发旁围着小孩和小狗，几个人都笑着朝中间聚拢。用这份很快乐满足的感受记。|happy（快乐）+ -ness（状态）→ happiness（幸福）|illustration
granddaughter|grand · daughter|grand 延伸到孙辈，daughter 是女性子女。|白发长辈坐着，怀里搂着穿蓝裙的小女孩，旁边是另一代成人。从白发老人的角度称呼女孩。|grand（隔一代）+ daughter（女儿）→ granddaughter（孙女、外孙女）|illustration
passenger|passeng · er|pass 联想“行经”，-er 指随交通工具经过旅程的人。|坐在车厢窗边的人抱着包看外面，驾驶位置还有另外一个人。乘车而由别人开车的一位就是 passenger。|别人开车，自己随车前行的人 → passenger（乘客）|illustration
article|article|把 article 想成报纸版面里单独围好的一篇。|人物在桌边翻开一本刊物，页上配着番茄照片。把这一页围绕番茄栽种等某个主题的独立内容记为文章。|刊物里围绕一个主题的一篇 → article（文章）|illustration
homepage|home · page|home 是“家”，page 是“页”，联想网站的入口之家。|电脑里显示大幅风景，下方排着通向各栏目的图标。它像进门后首先看到、可以去各处的入口。|home（起点）+ page（页面）→ homepage（网站主页）|illustration
percent|per · cent|per 想成“每”，cent 想成“一百”。|小球在盘里排成网格，其中一部分是蓝色。先想象总数换成一百，蓝色占其中多少，那个比例用 percent。|把总数看成一百，数其中占几份 → percent（百分之……）|illustration
teenager|teen · age · r|teen 是十三至十九的词尾，age 是“年龄”，-r 指人。|几名比小孩高、还背着书包的年轻人在校门附近交谈。teen 对应十三到十九岁的年龄段。|teen（十三到十九）+ -ager（该年龄的人）→ teenager（青少年）|illustration
direction|direct · ion|direct 是“指向”，-ion 把所指的趋向记成名词。|徒步者站在岔道口，抬手指向一条斜上山的路，另一条路向画面左侧。指向哪里就是 direction。|从同一处出发，往哪边去 → direction（方向）|illustration
instead|in · stead|in 是“在”，stead 想成“位置”。|桌上蛋糕和一碗水果同时摆着，人一手朝蛋糕摆开，另一手拿向水果。用用一个选项换掉另一个记。|把水果拿来代替蛋糕 → instead（代替、反而）|illustration
amazing|amaz · ing|amaze 去 e 接 -ing，表示事物令人赞叹。|表演者举着掏空的帽子，另一只手托着大把高过帽子的花，孩子瞪着眼看。用魔术突然变出花束带来的反应。|帽子里变出大花束，让人惊叹 → amazing（令人惊叹的）|illustration
housewife|house · wife|house 是“家屋”，wife 是“妻子”。|画里有人在家中的洗衣篮旁叠衣服，孩子同时在地毯上玩。借主要在家料理家务的人来记。|house（家）+ wife（妻子）→ housewife（家庭主妇）|illustration
owner|own · er|own 是“拥有”，-er 指人。|面包柜已经备好货，一人手放在店门锁上，正准备开门。借有权开店并经营这处店面来记 owner。|own（拥有）+ -er（人）→ owner（所有者）|illustration
dish|dish|把 dish 想成端到餐桌上的盛菜器皿。|手正把草莓放进一个浅浅的圆形容器，旁边还有桌布和餐具。用在桌上盛食物的这件东西记。|盛草莓的浅口餐具 → dish（盘、碟）|illustration
quite|quite|把 quite 想成程度尺上明显超过一般、但需看语境的一格。|人物把一勺汤送到嘴边，露出满意的笑。可说 It’s quite good，用 quite 调整对味道称赞的程度。|汤让人觉得相当不错 → quite（相当、颇）|illustration
gram|gram|把 gram 放到厨房秤的小单位刻度。|秤上两边各放着一些很小的东西，人物仔细比较重量。用克来报这类小物的质量。|称少量食材时用克作单位 → gram（克）|illustration
cookie|cook · ie|cook 想成“烹制”，-ie 借作小巧物件的联想。|透明罐里插着一片片圆点心，手拿起一片，能看见上面的深色巧克力粒。|罐里圆圆、嵌有巧克力粒的点心 → cookie（曲奇饼）|illustration
missing|miss · ing|miss 是“没找到、没赶上”，-ing 记对象不在应在处。|小孩把头贴到地面，朝沙发下面探，像是在找应在手边却不见了的物件。|东西应在附近却找不到 → missing（找不到的）|illustration
left-hand|left- · hand|left 是“左”，hand 是“手”，中间连字符保留。|图中人背对我们，左臂屈起，另一臂垂下。从人的朝向与我们一致这一点辨出左手侧。|left（左边）+ hand（手）→ left-hand（左侧的）|illustration
pocket|pock · et|把 pocket 想成衣服上缝出的小袋格。|孩子给挂着的深色外衣口袋里塞小东西。用缝在衣面、手能伸进去的储物小袋记。|衣服上能塞进小东西的布袋 → pocket（口袋）|illustration
total|tot · al|tot 想成“整个”，-al 把全部合到一起。|东西从购物篮边散成好几堆，人物蹲下把它们集中清点。用把各堆都算上得到总量。|所有小堆相加得出的数 → total（总的）|illustration
soldier|sold · ier|把 soldier 想成军队队列里接受训练、执行任务的个体。|穿统一迷彩制服的人从运货车辆旁抱着物资走，附近其他人也穿同类制服。用属于军队并执行任务的人记。|穿军服、随队伍执行任务的人 → soldier（士兵）|illustration
biscuit|bis · cuit|bis 想成“两次”，cuit 想成“烤”，借重复烘烤变脆记。|手里捏着一块扁圆烤点心，杯旁罐子里还有同样几片。把配茶吃的脆点心连到英式用法。|拿一块扁圆饼干配茶 → biscuit（饼干）|illustration
african|afric · an|Africa 去 a 接 -an，把国家地域关系连到非洲。|地球仪上突出的陆地旁有象、长颈鹿和稀树。用地图上的非洲和这部分草原风光联系 African。|Africa（非洲）+ -n（有关）→ African（非洲的）|illustration
gallery|gallery|把 gallery 想成沿墙连续展开的一条看画路线。|宽阔的大厅里，墙上挂着大幅画，人们分别停在各件作品前，有人坐凳上看。用可参观绘画展出的空间记。|墙上陈列作品，来客可以逐幅看 → gallery（画廊）|illustration
fat|fat|把 fat 想成食物或身体里能储能的一层油脂。|锅边的人从汤上舀起一层金黄色浮物。用烹调时浮在表层、与水分开的一层来想食物中的脂肪。|汤上浮着可以撇出的油脂 → fat（脂肪）|illustration
sale|sale|把 sale 与 sell 连起来，镜头从卖的动作转向出售活动。|摊主把一篮菜递给顾客，顾客伸手准备交付，两人正在完成买卖。以摊主角度看是一次出售。|商品收钱后转到顾客手里 → sale（出售）|illustration
skiing|ski · ing|ski 是“滑雪”，直接接 -ing 保留 i。|人物在雪坡上握着雪杖，脚踩两片长板，身后有一条雪痕。用靠长板在雪上滑行的运动记。|ski（滑雪）+ -ing（活动）→ skiing（滑雪运动）|illustration
password|pass · word|pass 是“通过”，word 是“词、口令”。|人物对着带锁的本子摆弄小钥匙。把密码想成数字设备的钥匙：写对这一串字符才准进入。|像钥匙开锁一样用一串字符获得进入权 → password（密码）|illustration
postbox|post · box|post 是“邮寄”，box 是“箱”。|街边有一只红色的立式箱，人物把信封伸向狭长投递口。写好的信放进去，由邮政收走。|post（邮寄）+ box（箱子）→ postbox（邮筒）|illustration
ending|end · ing|end 是“结束”，-ing 把末尾一段记成名词。|舞台红幕在两侧，演员共同站到前面，观众在台下看。用表演演到谢幕、故事已到最后记。|end（结束）+ -ing → ending（结尾）|illustration
helicopter|helico · pter|helico 想成“螺旋”，pter 想成“翼”。|机身悬在草地上方，顶部转动的长旋翼掠成一道宽线，草地扬起尘土。用头顶的旋翼认直升机。|靠头顶旋翼升起的飞行器 → helicopter（直升机）|illustration
untidy|un · tidy|un 是“不”，tidy 是“整齐”。|衣服甩在地上和椅背、床边，被子也散着。看物件没有放回位置形成的凌乱感。|un-（不）+ tidy（整齐）→ untidy（凌乱的）|illustration
soccer|soccer|把 soccer 放到用脚踢球入门的运动画面，与美式名称连起来。|球员用脚把黑白球踢向球门，门前还有人扑救。用这项脚踢、设球门的运动记美式英语的 soccer。|用脚踢球进对方球门 → soccer（足球运动）|illustration
boot|boot|把两个 o 想成两只高筒鞋口。|孩子走到水洼里，鞋帮一直护到小腿，不是只包住脚背。看高于脚踝的部分。|踏过浅水、能包住小腿的高帮鞋 → boot（靴子）|illustration
ring|ring|把 ring 想成头尾完全接上的小圆环。|手边的小盒盖打开，有人把一个金色圆圈套到另一人的手指。指用来戴在手指上的小圆环。|套进手指的圆形首饰 → ring（戒指）|illustration
heating|heat · ing|heat 是“加热”，-ing 记供热活动或系统。|窗外有雪，孩子把手伸向窗下的暖气片，室内依然可坐在地毯边。把给屋里输送暖意的设备和过程一起记。|heat（加热）+ -ing（过程）→ heating（供暖）|illustration
smoke|smoke|把 smoke 想成火上升起、遮住视线的一缕缕气团。|烤面包机里露出焦黑面包，灰色一缕从面包上方飘起。看浮到空中的烟。|焦面包上飘出的灰色烟气 → smoke（烟）|illustration
recording|record · ing|record 是“录下、记录”，-ing 指活动或留下的内容。|树边的人拿设备朝鸟举着，同伴抬手指向飞过的鸟。用把自然中的鸟鸣录下来、之后还能听记 recording。|record（记录声音）+ -ing → recording（录音）|illustration
non-smoking|non- · smok · ing|non- 是“不”，smoke 去 e 加 -ing。|餐厅入口有工作人员和站在外面的来客，玻璃内是用餐区。借进门时说明室内禁止吸烟的情境记 non-smoking area。|non-（不）+ smoking（吸烟）→ non-smoking（禁止吸烟的）|illustration
postcode|post · code|post 是“邮政”，code 是“编码”。|邮局格柜把邮件按不同去向分开，工作人员把一封信递向对应格子。邮编是信封上帮助选对去向的代码。|post（邮政）+ code（代码）→ postcode（邮政编码）|illustration
blonde|blonde|把 blonde 连到阳光下发丝的浅金色。|两个人沿海同走，左边人头发浅金，右边的明显更深。用这组头发色彩的对比记 blonde。|和旁边深发形成对比的金色头发 → blonde（金发的）|illustration
lend|lend|把 lend 的路线画成从你手里出发、之后再回来。|两人在花园面对面，一人把工具朝对方递出，两人正在交接。用暂时让别人用、之后要还的动作记。|把花园工具先交给别人用 → lend（借出）|illustration
sandal|sandal|把 sandal 想成鞋底加几条绑住脚的带子。|人物弯腰扣住脚背上的细带，脚趾和脚侧没有被连续的布包住。用靠几根带子固定的露脚鞋记。|有带子托鞋、脚趾露在外面 → sandal（凉鞋）|illustration
interest|inter · est|inter 想成“在其中”，用心思进入事情内部记。|女孩把放大镜伸向蝴蝶，眼睛一直跟着花上的细节。用为了多看一点而主动凑近记 interest。|拿放大镜想仔细了解蝴蝶 → interest（兴趣）|illustration
dead|dead|把 dead 想成生命时间线停止之后的状态标签。|桌上左盆叶子棕黄干垂，右盆依然枝叶柔绿。看左边那株已没有继续生长的状态。|不再生长、茎叶干枯 → dead（死的）|illustration
duck|duck|把 duck 的 d 想成水上圆身体和伸出的颈。|水里成年的动物长着扁喙，身后一串小雏跟着游，水面有倒影。用扁喙和游水的习性来认。|带一串幼雏游在水里的扁嘴鸟 → duck（鸭）|illustration
mean|mean|把 mean 想成从词句通向它所指内容的一支箭头。|女孩朝盘子伸手，男孩却把盘端在一旁。可用 Do you mean these? 核对她手势里指的意思。|从手势弄明白对方所指 → mean（意思是）|illustration
dream|dream|把 dream 想成睡眠中在脑海自动放映的小电影。|孩子躺在被窝闭眼，头顶浮出自己骑在海里大鲸背上的画面。睡着时在脑中经历的情景叫梦。|闭眼睡着后脑中出现的情景 → dream（梦）|illustration
regular|regul · ar|regul 想成“规则”，-ar 表有关。|花盆排成一列，上方管里的滴水点以相近间距排列。借从同样位置按同样间隔滴落来记 regular。|水滴按一定间隔供给各盆 → regular（有规律的、定期的）|illustration
stairs|stair · s|stair 是一级阶梯，-s 把多个台阶连成路线。|人物提包往楼上去，脚踩在一层层增高的木阶上，手旁有扶手。把连接上下层的一排台阶记住。|踩过一阶又一阶通向另一楼层 → stairs（楼梯）|illustration
accept|ac · cept|ac 想成“向这里”，cept 想成“拿取”。|一人递出有丝带的盒子，另一人把双手伸过去接住。对方给出，她愿意接。|别人递来礼盒，伸手收下 → accept（接受）|illustration
abroad|a · broad|broad 想成“广阔”，a 把脚步带出本国范围。|带箱的人站在临海小城的旅途入口，身旁能看到候机区域。借提行李去另一个国家的情景记 abroad。|从本国出发，到另一个国家旅行 → abroad（在国外）|illustration
attend|at · tend|at 想成“朝向”，tend 想成“伸向、专注”。|教室阶梯座椅坐着好几列听众，前台讲者正在说，旁边有人记笔记。用按时到场听一场讲座记。|人来到现场参加讲座 → attend（出席）|illustration
take away|take away|take 是“拿”，away 是“离开”，保留空格。|店里顾客坐在桌边吃饭，有人却手拿餐盒从敞开的门走出去。看食物被拿离店里。|take（拿）+ away（离开）→ take away（买走食用）|illustration
candy|candy|把 candy 想成糖液凝成的小甜块。|玻璃碗放满各色糖纸，近处伸开的手掌托着一块红白旋纹甜食。用小块糖果来记 candy。|掌心里一小块甜糖 → candy（糖果）|illustration
basic|bas · ic|bas 联系 base“底部、基础”，-ic 表有关。|大人扶着孩子的手在砧板上学切胡萝卜。先掌握怎么握刀、稳住食材，就是学最基础的一步。|刚学做饭先练会切菜 → basic（基本的）|illustration
public|public|把 public 想成大门向一般人群打开。|公园大门敞开，几个不同家庭和游客沿小径一同进入。用供许多人共同使用的场所记 public park。|花园向大家开放 → public（公众的）|illustration
boarding card|boarding card|boarding 是“登上交通工具”，card 是“卡片”，保留词间空格。|登机口旁站着乘务员，乘客递出一张小凭证，旁边就是机舱门。看上飞机前要交验的卡。|boarding（登机）+ card（卡）→ boarding card（登机牌）|illustration
rubbish|rubbish|把 rubbish 想成整理后筛到“丢弃”栏的一堆东西。|人掀开绿色垃圾桶，把手里不再需要的碎屑和废物倒进去。用这些要清理掉的东西记。|倒进垃圾桶里要扔的废物 → rubbish（垃圾）|illustration
restroom|rest · room|rest 是“休息”，room 是“房间”，用公共场所暂停行程的委婉名称记。|带箱的人走进一条带隔间的空间，右边排着洗手池和镜子。借机场等公共设施供人洗手如厕的区域记。|公共场所里有洗手池和厕所的房间 → restroom（公共洗手间）|illustration
midnight|mid · night|mid 是“中间”，night 是“夜晚”。|窗外月亮已经升起，钟面长针短针一同指向最高处。夜里的十二点就是午夜。|mid（中间）+ night（夜晚）→ midnight（午夜）|illustration
bar|bar|把 bar 想成顾客与调酒者之间长长的柜台。|酒吧里一人站柜台后递饮料，一人坐在高凳上伸手接。看以长柜台为中心点饮品的场所。|坐高凳在柜台前点饮料 → bar（酒吧）|illustration
choice|choice|把 choice 接到 choose 后，镜头停在被选中的结果上。|桌上有汤和沙拉，人把眼光从一个转到另一个，手也作出挑选的姿势。想想这顿选哪一份。|汤或沙拉，要作出一个选择 → choice（选择）|illustration
return|re · turn|re 是“再、回”，turn 是“转”。|图书馆柜台有人把一摞书推回工作人员手边，周围还有书架。原先从这里借的书现在交回。|把借走的书交还原处 → return（归还、返回）|illustration
properly|proper · ly|proper 是“合适的”，-ly 描述方法。|自行车旁的人把头盔戴在头上，再用两手在下巴处扣好带子。按正确方法把该扣的地方扣好。|proper（合适的）+ -ly（方式）→ properly（正确地）|illustration
northwest|north · west|north 是“北”，west 是“西”。|地图画面有方向标，群山在较靠左上的位置，旅人站在另一端。按北在上的常规读图，左上在北和西之间。|north（北）+ west（西）→ northwest（西北）|illustration
runner|run · n · er|run 是“跑”，双写 n 接 -er 指人。|湖边小路那个人弯肘跑步，脚尖离开地面，另一人不在她的跑道上。看正在进行跑步的那一位。|run（跑）双写 n 加 -er（人）→ runner（跑步者）|illustration
pork|pork|把 pork 与 pig 的餐桌关系相连。|砧板上的烤肉外圈有厚皮和脂肪，刀切开几片露出浅色肉。把供食用的猪肉记为 pork。|从烤猪肉上切下来的一片 → pork（猪肉）|illustration
drama|drama|把 drama 想成演员把冲突当场演给人看的故事。|红幕之间，两位演员穿着角色服装面对面表演，观众在舞台外往上看。用在台上演一段故事记。|演员在台上扮角色演故事 → drama（戏剧）|illustration
surprise|sur · prise|prise 想成“抓住”，用意外一下抓住注意力记。|小孩把纸箱拆开，一只原本看不见的气球突然从箱里升起来，她举手张大嘴。图里使她意外的是气球出现。|打开箱子才发现气球 → surprise（惊讶、惊喜）|illustration
case|case|把 case 想成把一组相关事实放进同一资料夹。|温室里有许多看起来正常的植物，人物却俯身检查中间那一盆垂叶的小株。把从一般情况中拿来单独看的一例记住。|在许多盆里单独检查这一盆的情况 → case（个案、情况）|illustration
spider|spider|把 spider 的 i 想成细丝，周围字母伸出多条长腿。|草叶空隙间有一张网，中间的小动物八条腿向外放开。用蛛网和八条腿认 spider。|在网中央、长八条腿的小动物 → spider（蜘蛛）|illustration
pepper|pep · per|把两个 p 想成胡椒研磨器转动的两下。|人物把深色粉粒往汤碗上方撒，手边另有调味用品。看作为调料撒进汤里的这一小撮。|汤上撒的少量胡椒粉 → pepper（胡椒粉）|illustration
allow|allow|把 allow 想成把阻拦线松开，让行动有通道。|图书馆员在柜台后和拿书的读者作交接。可以说 The library allows him to borrow books，重点是给他许可。|馆方同意把书借出去 → allow（允许）|illustration
camping|camp · ing|camp 是“扎营”，-ing 表活动。|湖边树林里撑起橙色帐篷，人物蹲地整理睡袋和其他露营用品。使用帐篷在户外暂时住下。|camp（露营）+ -ing（活动）→ camping（露营）|illustration
ant|ant|把 ant 的三个字母想成小身躯的几段。|桌面有一只小虫，细腰、触角和许多细腿都能看见，背着比自己大的碎屑。用这只小小搬运者认蚂蚁。|搬走一块比自己大的碎屑 → ant（蚂蚁）|illustration
raise|raise|把 raise 想成手从下面托物，把它主动举高。|坐在课桌后的学生把一只手从胸前抬到头顶，老师能从前面看到。看手的位置变高。|把手举到头顶上方 → raise（抬高）|illustration
set|set|把 set 想成把对象安放到选好的位置。|人物双手捧盘往桌布上放，盘子已快碰到桌面。把东西安放在选定的地方用 set。|把盘子放到桌子中间 → set（放置）|illustration
feed|feed|把两个 e 想成小嘴，等着送入食物。|孩子把食物倒入蓝碗，小猫低头在碗里吃。用拿食物给另一只动物的动作记。|往猫碗倒食物给猫吃 → feed（喂养）|illustration
pancake|pan · cake|pan 是“平底锅”，cake 是“饼”。|人物把圆而扁的饼从平锅中抛起，饼正准备翻面，旁边盘上也有做好的。|pan（平底锅）+ cake（饼）→ pancake（薄煎饼）|illustration
except|ex · cept|ex 是“向外”，cept 想成“拿”。|几个孩子都在地上的圆圈里，右边穿蓝衣的一个站在圈外。可以说 Everyone is inside except her。|全算入圈，除了还在圈外那一位 → except（除……之外）|illustration
still|still|把 still 想成时间向前走、同一状态却没改变。|窗外是月夜，孩子已在被子里，眼睛却睁着。用 still awake 表示到了该睡的时候还醒着。|天已经很晚，孩子依然醒着 → still（仍然）|illustration
fresh|fresh|把 fresh 放到刚摘下、尚未久放的果子旁。|草莓还长在叶子间，园丁正伸手摘，篮里已装了刚摘的一些。用刚离开植株的状态记。|从草莓叶间刚摘下来的果子 → fresh（新鲜的）|illustration
comma|comma|把两个 m 想成一句话里尚未走完的两段，小尾巴提示短停。|黄色几何块旁竖着一件深色弯曲形体，看起来像一道弯钩，下端拖着一点。把这个形状和句中表示短停顿的逗号连起来。|句子中间表示短停顿的弯钩符号 → comma（逗号）|illustration
professor|profess · or|profess 想成“公开讲授”，-or 指人。|恐龙骨架旁站着一位讲解者，围坐的成人学生抬头听。用这位在高等课堂讲授专业研究的人记。|在大学授课并解释专业内容的人 → professor（教授）|illustration
headphone|head · phone|head 是“头”，phone 是“声音”。|桌前正在维修一副头戴耳机，人物手中拿着一侧圆形耳罩，另一端留在桌面。用图中的一只听筒理解单数。|head（头）+ phone（传送声音的装置）→ headphone（耳机中的一个听筒）|illustration
improve|im · prove|prove 想成“结果证明”，im 联想投入改动使结果变好。|转盘上正在修出的陶碗边缘渐渐圆顺，桌边还有一些未圆整的坯。把做法练得更好、成品更顺眼的变化记住。|旧样式不够齐，经过练习变整齐 → improve（改善）|illustration
cotton|cotton|把两个 t 想成田里棉枝，枝头顶着白色纤维团。|田里成片株上有软白团，人物用手捏起一簇。看长在枝头的纤维怎样被摘下。|枝上摘下来的白色絮状纤维 → cotton（棉花）|illustration
relationship|relation · ship|relation 是“联系”，-ship 把双方相处状态连起来。|两个人挨在沙发上，其中一人的肩靠向另一人，彼此姿势自然。借相处显示的亲密感去想人之间的联系。|relate（有联系）→ relationship（人际关系）|illustration
plus|plus|把 plus 放到两堆东西中间的加号上。|购物篮里已经装了橙子和青菜，人物又把两条面包拿到篮口。借再添一项理解加号的作用。|蔬果已经在篮中，加上面包 → plus（加）|illustration
jazz|jazz|把两个 z 想成旋律临时拐出的自由折线。|小舞台上有人吹萨克斯，有人拨大贝斯，鼓手在后面伴奏。用这种小乐队现场合作表现的音乐记 jazz。|萨克斯、贝斯和鼓一起即兴演奏 → jazz（爵士乐）|illustration
kilogramme|kilo · gramme|kilo 是“一千”，gramme 是“克”。|秤的两个托盘一边装谷物，另一边放标准砝码，用平衡比较质量。公斤用来说明这堆东西有多重。|kilo（千）+ gramme（克）→ kilogramme（千克）|illustration
onion|onion|把 onion 的两个 o 想成剖面一圈圈套着的层。|砧板上一个洋葱切开，白色切面上留下多层弧线，旁边还放着整颗带纸皮的。剥开会见层层相套。|切开一颗有许多同心层的菜 → onion（洋葱）|illustration
storm|storm|把 storm 想成风、云、雨一起猛烈移动的场面。|房屋上空乌云又低又黑，雨线斜落，树也向一边倒。风、雨和黑云同时加强，正是暴风雨。|大风把树吹斜，黑云带来急雨 → storm（暴风雨）|illustration
neighbourhood|neighbour · hood|neighbour 是“邻居”，-hood 把邻近生活范围连起来。|同一条街上，几家住户门前都种了花，街角还有可停留的小空间。用邻居家一间挨一间形成的一片地记。|neighbour（邻居）→ 邻居们一起生活的街区 neighbourhood|illustration
thin|thin|把 thin 的 i 想成很细一条，与粗厚物体对照。|厨师举起一片黄瓜切片，对比另一手中完整的黄瓜，片子的厚度很小。看从侧边只剩薄薄一层。|黄瓜切成很薄的一片 → thin（薄的）|illustration
print|print|把 print 想成把图文从模板落到纸面的一次转移。|图文页从桌上机器的出纸口伸出来，人物用手接住。用把屏上的内容留到纸上去记 print。|让图文显在一张可拿走的纸上 → print（打印）|illustration
sleepy|sleep · y|sleep 是“睡”，-y 表有这种倾向。|孩子穿睡衣站在床边，眼睛半闭，抬手打哈欠。还没有睡着，身体已经需要睡了。|sleep（睡）+ -y（有这种感觉）→ sleepy（困倦的）|illustration
sick|sick|把 sick 放到身体出现不适信号的角色卡上。|人物躺在被子下，另一人端着碗来照料，床沿还靠着垫枕。用因身体不适而躺在床上来记。|身体不舒服，要人照料 → sick（生病的）|illustration
straight|straight|把 straight 想成用绷紧细线校准的路线。|孩子在同一张纸上画出一条弯线，手边又沿尺边拉出方向一致的线。对照哪条始终没有偏转。|沿尺边画出来、不弯的线 → straight（直的）|illustration
noun|noun|把 noun 放到事物名称卡片的词类栏。|老师指向桌上的苹果和地球仪。apple、globe 都是在指一种人可认识的东西，能示范名词用途。|为人、地点或事物命名的词 → noun（名词）|illustration
tablet|table · t|table 想成“平面”，末尾 t 记小巧可拿起的平板。|人坐在软椅里用一块扁平屏幕看内容，屏幕直接放在膝上。用无需另接桌面键盘也能携带的形状记。|膝上可手持的平板设备 → tablet（平板电脑）|illustration
toothache|tooth · ache|tooth 是“牙”，ache 是“疼”。|人对着一碗饭皱眉，用手捂住脸下半侧，疼痛处在牙的附近。用不能痛快吃东西的牙痛感觉记。|tooth（牙）+ ache（痛）→ toothache（牙痛）|illustration
temperature|temper · ature|temper 想成调节冷热，把刻度记录成数值。|一支温度计靠近冒热气的杯，液柱较高，另一支靠近冰块，液柱较低。通过冷热在量具上的高低记。|温度计显示物体多热或多冷 → temperature（温度）|illustration
enemy|enemy|把 enemy 想成目标与你直接对抗的一方。|石堡前蓝旗、红旗分在两边，各自跟着一组人，两组面对面。借站到对立一方的人记 enemy。|旗帜相对、双方互相敌对 → enemy（敌人）|illustration
snowboarding|snow · board · ing|snow 是“雪”，board 是“板”，-ing 表运动。|戴护目镜的人侧着身子，双脚都固定在同一块长板上，边滑边扬起雪。用一块板和滑雪双板区分。|snow（雪）+ board（单板）+ -ing → snowboarding（单板滑雪）|illustration
skate|skate|把 skate 想成脚底借窄刃或轮子顺滑前行。|人物伸臂保持平衡，鞋底有窄冰刀，在光滑冰面向前溜。用鞋底让身体沿冰面移动来记。|穿带冰刀的鞋在冰上溜 → skate（滑冰）|illustration
point|point|把 point 想成笔尖点出的一个集中位置。|一人站在餐桌旁把想法说给两位听众，手朝桌面的东西比画。point 可指他希望大家抓住的一项观点。|一段谈话中最想表达的一点 → point（观点）|illustration
none|n · one|n 联系 no，one 是“一”，合成一个也没有。|孩子把花纹容器整个斜向自己，里面空荡荡，底部也看得见。原先想找的东西一件都没了。|往容器里找，发现一个也没有 → none（一个也没有）|illustration
ocean|ocean|把 ocean 的 o 想成从地图上铺开的巨大水域。|一只小帆船被大片深蓝水面包围，地平线平直，两侧都看不到岸。用水域宽阔到望不到边记。|一艘船在看不到岸的宽广海面上 → ocean（海洋）|illustration
pleasant|pleas · ant|pleas 联系 please“使愉悦”，-ant 表带来这种感受。|两个人在树荫下靠着坐，湖面平静，脚边的草也干爽。用环境让人觉得舒服放松来记。|在舒服的树荫边坐着 → pleasant（令人愉快的）|illustration
borrow|borrow|把两个 r 想成从别人来、以后还回去的两道箭头。|外面正在下雨，来客伸手接住门中递出的伞。用接来暂时挡雨、天气好后再归还来记 borrow。|从别人那里暂时拿来一把伞 → borrow（借入）|illustration
seem|seem|把 seem 想成隔薄雾观察后形成的暂时判断。|沙发上两个人都在观察，托着脸做判断。可以想象用 It seems ... 开头，说从眼下表现看来似乎如此。|根据能看到的表现说似乎如何 → seem（似乎）|illustration
shelf|shelf|把 shelf 的 l 想成托住水平搁板的支架。|杯子和罐子排在墙上的一条长木板，人伸手够其中一个。用贴着墙承托物件的水平板记。|承着杯罐的一层板 → shelf（搁板）|illustration
portuguese|portugu · ese|联系 Portugal，-ese 指语言、人或相关性质，留意词干变形。|几个人围地球仪，老师指向伊比利亚半岛附近。找到 Portugal 后，联系那里使用的语言 Portuguese。|Portugal（葡萄牙）→ Portuguese（葡萄牙语）|illustration
anyway|any · way|any 是“任意”，way 是“方式”，联想不管走哪条路仍去做。|屋外已明显降雨，一人还是举着伞从门边往湿路上走。用条件变不利却照样出门理解 anyway。|雨下起来，仍然照样走 → anyway（即使如此）|illustration
lipstick|lip · stick|lip 是“嘴唇”，stick 是“棒”。|人物一手持小镜，另一手用一支细管把红色涂到唇上。认出涂抹的部位和拿在手里的小棒。|lip（嘴唇）+ stick（棒）→ lipstick（口红）|illustration
cooker|cook · er|cook 是“烹饪”，-er 在这里指器具。|人物站在有炉灶和旋钮的厨房设备前，锅在上面加热，下面还能打开烤制。用加热做饭的整件设备记。|cook（烹调）+ -er（装置）→ cooker（炉灶）|illustration
clothing|cloth · ing|cloth 是“布”，整词把穿戴物作为一类集合记。|箱子打开摊在床上，人物把叠好的上衣、裤子放进去。几种穿戴物件一起统称 clothing。|把要穿的各种衣物装进箱子 → clothing（衣服）|illustration
height|height|把 height 接到 high“高”的竖向量尺上。|两个小孩靠墙站，旁边大人伸手在较矮那个的头顶边比画。从地面量到头顶的距离就是身高。|量从脚底到头顶的竖直距离 → height（高度）|illustration
bake|bake|把 bake 想成食物在烤箱里被热空气包围。|戴厚手套的人从敞开的烤箱抽出一盘上色的面团。看食物放进去经过干热后变熟。|用烤箱的干热把面团做熟 → bake（烘烤）|illustration
nearly|near · ly|near 是“接近”，-ly 表程度靠近目标。|跑者用手臂伸向前方，红带就在手边，但仍留着一段小空隙。用快碰到终点还没碰到的状态记。|离穿过终点还剩一点点 → nearly（几乎）|illustration
pyjamas|py · jam · as|把 pyjamas 连到睡前换上的上衣和长裤，按三段记拼写。|女孩坐在被子上抱着布熊，身穿同样图案的宽松上下衣。用睡前和睡觉常穿的一套来记。|在床上穿的成套宽松衣裤 → pyjamas（睡衣裤）|illustration
century|cent · ury|cent 是“一百”，把它装进时间长卷。|石桥上旧式马车和现代汽车并置，像同一座桥见过时代更迭。借相隔很久的交通变化想一百年。|cent 联系「百」，一百年构成一段 → century（世纪）|illustration
score|score|把 score 想成每次有效表现留下的一道计分刻痕。|桌游双方坐在棋盘两侧，一方旁边垒着较多的计数物。用记下双方各赢了多少来记 score。|一份份加起来的比赛得分 → score（得分）|illustration
cycling|cycl · ing|cycle 去 e 接 -ing，指骑车活动。|两个人沿湖边并排踩自行车，画里能清楚看见每辆车的两个轮子。把这种运动活动记为 cycling。|cycle（骑行）+ -ing（活动）→ cycling（骑自行车）|illustration
act|act|把 act 想成想法从脑内变成外部动作的一刻。|水龙头开着，池里快积满水，人物大步过去伸手关水。用从察觉要溢出来到立刻做点什么来记。|水快溢出来就伸手处理 → act（行动）|illustration
season|season|把 season 想成一年里天气和生长特征成组变化的一段。|湖边一家人走在橙色树叶铺满的路上，头顶也挂着相同颜色的叶。秋天是全年循环中的一段。|落叶提示一年中的秋季 → season（季节）|illustration
guess|guess|把 guess 想成信息未齐时先投出一枚可能答案。|蒙眼的人把手伸进布袋摸东西，没看到是什么，要凭触感作判断。用证据有限时推测答案记。|没看到物件，凭手感猜是哪样 → guess（猜测）|illustration
timetable|time · table|time 是“时间”，table 是“表格”。|墙上格子按列排列，各格贴着不同的课程图标，旁边有一只钟。格子告诉几点做哪一项。|time（时间）+ table（表）→ timetable（时间表）|illustration
princess|princ · ess|prince 去 e 接 -ess，连到王室女性称号。|戴王冠的一男一女站在栏杆后，中间是穿礼裙的女孩。用王室家庭里的女儿来认识公主。|站在国王、王后之间的王室女儿 → princess（公主）|illustration
gramme|gramme|把 gramme 与 gram 的同一枚小砝码相连，记较长拼法。|天平一侧摆的是小砝码，另一侧托盘只够盛少量东西。借这个秤称小物的动作记质量单位。|天平测少量物体的质量 → gramme（克）|illustration
able|able|把 able 想成任务前已经具备所需本领的人。|大人在池边护看，小孩伏在水面用脚打水，手正扶着浮具。换成 able to swim，可以说明他具备做这件事的能力。|具备学来、可以做某事的能力 → able（能做的）|illustration
ham|ham|把 ham 放到腌制猪腿切出的食材牌上。|砧板上的肉被切成薄薄几片，切面粉红，未切部分留着干燥深色外层。用这类腌制猪肉记 ham。|薄切后能看见粉红色的腌制猪肉 → ham（火腿）|illustration
garbage|garbage|把 garbage 想成做完饭后集中出来的废物。|人物朝开着盖的绿色垃圾桶倒出一堆不用的菜皮和碎屑。用要丢出去处理的物品记。|倒进桶里的废弃碎屑 → garbage（垃圾）|illustration
pc|p · c|P 对应 personal“个人”，C 对应 computer“电脑”。|桌上有显示器、独立机箱、键盘和鼠标，一个人正坐在前面使用这套设备。|personal computer（个人电脑）的缩写 → PC（个人电脑）|illustration
leather|leather|把 leather 想成动物皮经过处理变成耐用材料。|工作台上有人拿厚棕色片材，旁边放着同类材料做的包和靴。用能加工成耐磨鞋包的皮料来记。|用同类棕色皮料制作靴和手袋 → leather（皮革）|illustration
truck|truck|把 truck 想成车身后方多出大货台的车辆。|大型车辆后舱敞开，能见到多箱蔬果，市场的工作人员正搬运成箱货物。把主要装货的车记住。|从大车厢卸下一箱箱货物 → truck（卡车）|illustration
toaster|toast · er|toast 是“烤面包”，-er 指设备。|厨房里的机器顶端有两个窄槽，已上色的面包片弹出来，旁边放着接面包的盘子。|toast（烤面包）+ -er（机器）→ toaster（烤面包机）|illustration
yogurt|yogurt|把 yogurt 连到牛奶变得稠酸的过程。|碗中白色稠食上撒着蓝莓、草莓，勺子舀起一口还能停在勺里。用类似奶但更稠的发酵乳制品记。|用勺舀、常配水果吃的稠奶制品 → yogurt（酸奶）|illustration
recent|recent|把 recent 想成时间轴上紧挨现在的后方一段。|烤炉旁一只面包还冒热气，另一只已经切开放着。借刚烤完留下的热气说明做这事的时间离现在很近。|离出炉那刻还没多久 → recent（最近的）|illustration
burger|burger|把 burger 想成两半圆面包夹住一份馅。|圆面包从中切开，夹进厚肉饼、菜叶和番茄片，再把上半个面包盖住。用这种夹层结构认。|圆面包中间夹肉饼和蔬菜 → burger（汉堡包）|illustration
nearest|near · est|near 是“近”，-est 表最。|走路的人伸手够面前第一张椅背，沿湖路远处还有另一把长椅。离人脚边最近的是他正在伸手的这一张。|near（近）+ -est（最）→ nearest（最近的）|illustration
candle|candle|把 candle 的 l 想成中间直立的烛芯。|桌上烛台固定着一根浅色蜡柱，顶端小火苗照亮附近，蜡沿侧面往下滴。看可点着的蜡制物。|把蜡柱顶部的灯芯点着 → candle（蜡烛）|illustration
behavior|behav · ior|behave 去 e 接 -ior，把做法变成行为名词。|孩子看见门外拎购物袋的人，先拉开门让对方过。从这个帮助人的实在举动理解 behavior。|behave（表现、举止）→ behavior（行为）|illustration
factory|fact · ory|fact 想成“做”，-ory 想成集中做事的地方。|大厂房里工人沿同一条线上安装自行车，后面的车排了一长列。一个个成品在同一处批量制造。|成排装配自行车的生产场所 → factory（工厂）|illustration
available|avail · able|avail 想成“派上用场”，-able 表能够。|一位行人走近湖边排好的自行车，架上有好几辆没人在用。借眼下就能取来使用的状态记。|此刻有空车可供取用 → available（可获得的）|illustration
wish|wish|把 wish 想成心里朝远处放出的一盏愿望灯。|人站厨房里抬头，头上的想象画面中是她想拥有的新样式厨房。用在脑里希望某个样子成真记。|盼厨房以后能变成这样 → wish（但愿、希望）|illustration
furniture|furn · iture|furn 想成“配备”，把居住空间所需的大件装进去。|客厅中有沙发、椅子、茶几和书柜，散布在不同位置供人坐、放东西。统称这些用具。|沙发、柜子和椅子都在这一类 → furniture（家具）|illustration
rose|rose|把 rose 的 o 想成花心，周围花瓣一圈圈叠起。|园丁戴厚手套拿着一枝粉红花，花瓣重叠成圆簇，下面叶子沿枝生长。用这朵层叠花瓣认玫瑰。|成团花瓣、可从花园采下的一枝 → rose（玫瑰）|illustration
button|button|把两个 t 想成按键下的弹簧支架。|洗衣机门后有衣服，手指正朝控制面板一只小圆件按去。看机器靠这个小件接受操作。|手指按下即可控制机器的圆件 → button（按钮）|illustration
easter|easter|把 Easter 放到复活节日历卡，配节日彩蛋定位名称。|一家人提着装彩蛋的篮子来到花开着的教堂门口，孩子也拿着小篮。用复活节彩蛋与春日聚会一起记。|提彩蛋篮到教堂过节 → Easter（复活节）|illustration
island|island|抓住 land“陆地”，想四周水把它隔开，s 写着但不发音。|小船驶向长着棕榈的陆地，四周全是海水，看不到通往岸的路。观察被水包住的这一块地。|四面被水围住的陆地 → island（岛）|illustration
cream|cream|把 cream 想成奶中较浓、能打出软峰的一部分。|浅色浓稠液体从小壶浇到草莓上，盖住果实之间一部分空隙。借和水果搭在一起的这层奶油记 cream。|浇到草莓上的浓稠奶制品 → cream（奶油）|illustration
worried|worri · ed|worry 的 y 变 i 接 -ed，担忧落在人身上。|门开着，人物坐在凳上盯向外面，手托着脸，脚前的小窝空着。借等不见熟悉的小动物时的担心记。|看着空窝和敞开的门发愁 → worried（担心的）|illustration
careful|care · ful|care 是“留心照顾”，-ful 是“充满”。|人物端着碗走路，脚边散着积木，小猫也蹲在后面。想象她要先看清哪里能落脚，才能端稳。|care（留意）+ -ful（有）→ careful（小心的）|illustration
false|false|把 false 想成说法与事实核对时出现的叉。|窗外正下雨，脑海中的小画面却有晴空和太阳。把「外面在出太阳」与眼前雨线一比较，就知道说错了。|说法与窗外看到的情况对不上 → false（错误的）|illustration
unusual|un · usual|un 是“不”，usual 是“平常”。|摊前普通胡萝卜摆满篮子，人手里那一根却长成了多条岔根。看一个跟身边同类不一样的特例。|un-（不）+ usual（通常的）→ unusual（不寻常的）|illustration
app|app|把 app 接到 application，想手机里一个可点开的功能入口。|人物在椅上用手机点屏幕，旁边图案画着太阳与云。借能查看天气的手机程序记 app。|用手机点开的天气应用 → app（应用程序）|illustration
lip|lip|把 lip 的 l、p 想成嘴唇两端，中间 i 像闭合线。|人物把白色小棒碰在嘴边，上望能分辨上下两边的唇线。指围在嘴巴开口周围的这一圈组织。|润唇用品接触的嘴缘 → lip（嘴唇）|illustration
tourism|tour · ism|tour 是“游览”，-ism 连到系统化的活动领域。|沿水街道有成群游客、露天桌椅和店铺，人们来这里看景、吃饭、休息。把围绕出游开展的各种活动记作 tourism。|tour（游览）+ -ism（活动）→ tourism（旅游业）|illustration
kangaroo|kanga · roo|把 kangaroo 的两个 o 想成母兽育儿袋里的两只小眼睛。|体形大的动物用长尾撑住身子，腹前育儿袋里露着一只幼兽。用长后腿和腹部育儿袋辨认。|幼兽躲在腹部育儿袋的大动物 → kangaroo（袋鼠）|illustration
journey|journey|把 journey 想成镜头跟随从出发到到达的整个过程。|乘客带着箱子坐在列车窗边，远处湖和高山依次经过。沿着车窗外不断变化的景色来想一段旅程。|乘车由出发地到目的地的一程 → journey（旅程）|illustration
cherry|cherry|把两个 r 想成两根细果柄，顶着相连的小红果。|手用细柄提起一颗红色小果，碗中同类果子也都带着细长果梗。用小个头和长柄认樱桃。|两指拎细柄的深红小果 → cherry（樱桃）|illustration
heavy|heavy|把 heavy 想成手臂被重量压得缓缓下沉。|人物弯腰双手握住塞满衣服的箱子，抬起它之前要先用身体发力。用一提就能感觉重量很大来记。|塞满的手提箱抬起来费劲 → heavy（沉重的）|illustration
postman|post · man|post 是“邮政”，man 是“男子”。|穿邮政制服的男子背着大挎包，在门口把纸件交给住户。用投递这一动作认出他的工作。|post（邮政）+ man（男子）→ postman（男邮递员）|illustration
chat|chat|把 chat 想成两人之间轻轻弹来弹去的小话泡。|两个人把手搭在院子的低篱笆上，一边说话一边笑。用这种亲切、放松的邻里闲谈记 chat。|两位邻居隔着矮篱笆闲谈 → chat（聊天）|illustration
hurt|hurt|把 hurt 想成碰撞后身体立刻发出的不适信号。|男孩坐在长椅边，一位大人蹲下来察看他的膝盖，旁边还有另一只鞋。借手指按到受伤部位的感觉记。|碰到受伤的膝盖会疼 → hurt（疼痛）|illustration
fortunately|fortunate · ly|fortunate 是“幸运的”，-ly 用来评价事情好在如此。|花盆打翻，泥撒到地上，旁边的人仍好好站着。可以说 Fortunately, nobody was hurt，幸运的是坏事没有带来更坏后果。|花盆翻了，幸好人没有受伤 → fortunately（幸运地）|illustration
roll|roll|把两个 l 想成供圆物前进的轨边。|橙子离开桌边往外，旁边人弯腰伸手追它。想象这颗圆果接触地面后绕着自身连续转动。|圆果转着从桌边移动出去 → roll（滚动）|illustration
quarter|quart · er|quart 想成“四”，把整体均分四份再取一份。|圆派上有相交的刀痕，一块扇形放到另一个盘子，锅中留着同样大小的缺口。把圆派分四份看其中一份。|圆派四等份，拿走一份 → quarter（四分之一）|illustration
task|task|把 task 想成派到你桌面、等待打勾的一张工作卡。|人物蹲在摊开的工具箱前，手里拿工件，周围工具准备好了。要完成的那一项维修活可以叫 task。|挑一项待完成的具体工作 → task（任务）|illustration
advice|advice|把 advice 想成有经验的人替你指出更合适的路线。|一人指着两辆自行车之间的部件告诉另一人怎么处理，听的人弯身跟着看。用别人把经验告诉你来记。|请人指点自行车该怎么处理 → advice（建议）|illustration
excellent|ex · cell · ent|ex 想成“向外超出”，cell 想成“高处”，把表现放到上方。|餐桌上的人举起拇指，厨师就在旁边，食物已端上。用尝后很满意地向厨师称赞来记 excellent。|尝过就特意竖拇指称赞 → excellent（极好的）|illustration
boil|boil|把 boil 的 o 想成从锅底连续冒出的气泡。|炉火上红锅里的水面全是气泡，蒸汽连着向上冒。用液体到处鼓泡的状态记 boil。|锅里不断冒出大气泡 → boil（沸腾）|illustration
sauce|sauce|把 sauce 想成围着食物流动的一层调味液。|人物从锅中舀出橙红浓汁，倒在白盘里已经盛好的意面上。用用于拌味、覆盖在主要食物上的浓汁记。|浇在意面上调味的汁 → sauce（酱汁）|illustration
moustache|mous · tache|把 moustache 放到上嘴唇正上方那一排毛上。|镜子里的人手指碰着鼻子和上唇之间的那撮深色毛，下巴处另有不同位置。专指嘴唇上方这一排。|鼻子下面、上嘴唇上面的胡须 → moustache（上唇胡须）|illustration
download|down · load|down 是“向下”，load 是“装载”。|图中箭头从云朵下面朝电脑屏幕指，云中和屏幕各有同一张照片。把网上的东西写到本地就是 download。|down（下来）+ load（载入）→ download（下载）|illustration
frightened|frighten · ed|frighten 是“使惊恐”，-ed 让恐惧落在人身上。|大人护着小孩坐在沙发上，窗外闪了一道亮雷，小孩紧靠大人。用突然被吓到的状态记。|fright（惊吓）→ frightened（被吓到的）|illustration
surname|sur · name|sur 想成“加在上面”，name 是“名字”。|几代人被排在同一个家族树下，树上有人物小像。借家庭成员常共用的那部分名字来记 surname。|可随家族传下来的名字的一部分 → surname（姓）|illustration
memory|memor · y|memor 想成“记住”，整词连到脑中的可回放柜。|孩子低头看彩珠图案，头顶小画面里又显出同一组排列。把看过的图留在脑中、还能想起来的能力记住。|看完还能在脑子里摆出同样的图 → memory（记忆力）|illustration
pillow|pillow|把两个 l 想成头两侧松软撑起的边。|床上的人侧躺，一侧脑袋下面托着蓬松的浅色长垫。指特意垫在头颈下的用品。|睡觉时把头垫起来的软垫 → pillow（枕头）|illustration
program|pro · gram|pro 想成“事先”，gram 想成“写下”。|笔记本电脑把桌上散开的照片排成多张缩略图，人物在输入设备旁操作。用负责分类、显示照片的计算机工具理解 program。|让电脑按指令整理和显示照片 → program（计算机程序）|illustration
sign|sign|把 sign 想成能让人由此知道另一件事的标记。|人物仰头看到天空聚成大片黑云，前面的景色还没下雨。乌云可以提示接下来有可能变天。|乌云是将下雨的征兆 → sign（迹象）|illustration
per|per|把 per 想成每个相同单位旁重复出现的分配栏。|服务者绕着桌，把点心往每个人面前的盘里放。one per person 表示每位各算一份。|桌边每个人分到一份 → per（每）|illustration
chemistry|chem · istry|chem 联系 chemical“化学物质”，把研究台上的变化连成学科。|实验台前的学生把蓝液从一个玻璃器皿倒进另一个，旁边还有多种液体和试管。用观察物质混合与变化的学科记。|用实验看不同物质发生变化 → chemistry（化学）|illustration
hang|hang|把 hang 的 h 想成挂架，物体由上方支点牵住。|门边人物举起外套，把它留在墙上的钩子，下摆垂着没有碰地。用从上端固定、其余往下垂来记。|外套挂钩上，衣摆垂下来 → hang（悬挂）|illustration
especially|especial · ly|especial 是“特别的”，-ly 表特别指出。|面前同时有柑橘、梨和蓝莓等好几类水果，孩子伸手选中正前方的草莓。借在许多选择里着重挑一个来记。|各种水果都摆着，尤其挑草莓 → especially（尤其）|illustration
countryside|country · side|country 在这里想成“乡野”，side 连到所在区域。|骑车人沿一条窄路穿过农田、远处的小村和起伏的绿地。用没有密集高楼的开阔地方记乡间。|country（乡间）+ side（地带）→ countryside（乡村）|illustration
health|health|把 health 想成身体各部协同运转的状态图。|诊床上的人坐直，让医生把听诊器放到胸前。检查的目的是知道身体目前的状况。|医生检查身体是否良好 → health（健康）|illustration
mobile|mob · ile|mob 想成“移动”，-ile 表能具有这种特点。|货柜装在车里，门敞开后成了临时的小店。因为整家小店跟着车走，它可以换地点。|把货架装上车，就能搬到别处 → mobile（可移动的）|illustration
leaves|leav · es|leaf 的 f 在复数中变 v，再加 -es。|孩子手中拿着一把橙叶，枝头有叶在掉，脚下也铺了很多片。一片是 leaf，多片就是 leaves。|leaf（一片树叶）→ leaves（许多树叶）|illustration
super|super|super 想成“在上、超过”，把评价推到普通之上。|孩子把风筝放到高处，另一个孩子张手欢呼。借顺利让风筝飞起来的兴奋感想一句 super。|风筝飞得真棒 → super（极好的）|illustration
decision|de · cis · ion|cis 想成“切”，把犹豫的支线切掉只留一条。|背包客到了岔路，一边朝树林过去，一边朝山谷延伸。选择走其中一条之前，就是作决定的时刻。|decide（决定做）→ decision（作出的决定）|illustration
heat|heat|把 heat 想成从热处传向冷处的温度推动。|大太阳照着街道，人边走边拿扇子朝脸扇，地面的亮光很强。抓住阳光带来的身体热感。|晒得需要不停扇风 → heat（热）|illustration
lunchtime|lunch · time|lunch 是“午餐”，time 是“时间”。|人们在窗外的餐桌边分饭，太阳仍高，白天继续。把常在一天中间吃这顿饭的时段记住。|lunch（午饭）+ time（时间）→ lunchtime（午餐时间）|illustration
winner|win · n · er|win 是“获胜”，双写 n 接 -er。|站在领奖台最高位置的运动员双手举起奖杯，旁边两位在较低的位置拍手。指拿第一并获得奖杯的人。|win（赢）双写 n 加 -er（人）→ winner（获胜者）|illustration
mathematics|mathemat · ics|把 mathematics 放到数与形共同接受推理的研究台上。|桌上画着用圆规作出的线和圆，还摆着直尺与一排排珠子。量、数、图形都是这门学科的内容。|用珠子数、用尺规研究形状 → mathematics（数学）|illustration
egyptian|egypt · ian|Egypt 是“埃及”，-ian 表相关。|展厅里站着带王冠的法老式石像，橱里还陈列古式棺椁。用法老与棺椁联想和古埃及有关。|Egypt（埃及）+ -ian（相关）→ Egyptian（埃及的）|illustration
fear|fear|把 fear 的 ear 想成听到危险动静后警觉的耳朵。|洞口的小孩半躲在大人身后，后面是深黑的洞，手抓紧大人腿。用面对看不清的地方心里发紧来记。|看到黑洞不敢先进去 → fear（恐惧）|illustration
cucumber|cucum · ber|把 cucumber 连到切开长绿蔬菜、露出浅色瓜肉的画面。|人物切一根外皮深绿的长条蔬果，砧板上已有浅色圆片，旁边是准备拌沙拉的碗。|深绿长皮、切出淡绿圆片 → cucumber（黄瓜）|illustration
wifi|wi · fi|把 wifi 的两段连到设备不用插网线也能联网的画面。|咖啡店内有一部电脑在用，墙上方画着无线信号弧线。用不用网线、设备也能连网的技术记。|电脑通过无线信号连接网络 → wifi（也写作 Wi-Fi，无线网络）|illustration
beauty|beauty|把 beauty 从 beautiful 的外观形容中抽出来，装成一种感受。|两人在湖边望着被粉色云光照着的雪山，湖水映出相同倒影。用同时让人想停下来欣赏的景色记。|雪山、天空和倒影的美 → beauty（美）|illustration
nearby|near · by|near 是“近”，by 想成“旁边”。|人物从自家门出来，糕点铺就在一条窄路对面。沿石路走几步就能买到面包。|near（近）+ by（在旁）→ nearby（附近的）|illustration
cost|cost|把 cost 放到获得东西所需付出的那一栏。|购物篮放在柜台边，人打开钱包查看要付的钱。把为了买到篮中物件需要给出的数额记为 cost。|买一篮食物要花的钱 → cost（费用）|illustration
tent|tent|把两个 t 想成支撑杆，中间 n 想成搭起的篷面。|湖边支着一座三角布棚，入口打开，里面可容人暂时休息。用支起来挡风、可以再收走的布屋记。|湖边能临时住人的三角布棚 → tent（帐篷）|illustration
whose|whose|把 whose 想成从物品往主人追问的一根关系线。|雪地里大人举起一只手套，几个戴帽的孩子都在旁边。要问这只手套是哪一个人的，用 Whose glove is this?。|手套有主人，要问是哪一个人 → whose（谁的）|illustration
bacon|bacon|把 bacon 想成早餐锅里煎出的腌熏猪肉薄片。|平底锅里煎着几条带肥瘦花纹的长肉片，旁边有一只煎蛋。用常和蛋搭配的条形腌肉记。|和煎蛋一起煎的肥瘦长肉条 → bacon（培根）|illustration
happily|happi · ly|happy 的 y 变 i 加 -ly，描述带快乐的方式。|两个孩子在水中拍出水花，对着彼此张嘴笑，胳膊抬得很高。用开心地做动作的方式记。|happy（快乐）+ -ly（方式）→ happily（快乐地）|illustration
brain|brain|把 brain 想成头里处理信号的指挥网络。|老师手托一个有许多沟纹的器官模型，旁边另一件模型显示它原来在头里。用图中位置和沟纹一起辨认。|藏在头骨内、表面有褶皱的器官 → brain（大脑）|illustration
crowded|crowd · ed|crowd 是“人群”，-ed 表空间被人挤满。|车厢里座位几乎坐满，过道也站着不少人，手要伸到头顶找吊环。空间中人多到彼此靠得很近。|crowd（人群）+ -ed（充满）→ crowded（拥挤的）|illustration
unhappy|un · happy|un 是“不”，happy 是“快乐”。|雨打窗玻璃，女孩坐在篮子旁托着脸看外面，没有出门时的笑容。用原本可能要出去却只能闷坐的情绪记。|un-（不）+ happy（快乐）→ unhappy（不快乐的）|illustration
matter|matter|把 matter 想成被放到讨论桌上需要关注的一件事。|围栏有一截已经歪斜，两位邻居隔着栅栏讨论，手还指向要处理的地方。matter 是两人现在要谈的那件事。|邻居一起讨论的围栏问题 → matter（事情）|illustration
sunshine|sun · shine|sun 是“太阳”，shine 是“照耀”。|人物在长椅上坐着，树叶间漏下大片亮光，地面花草都被照到。被太阳照到的光就是 sunshine。|sun（太阳）+ shine（发光）→ sunshine（阳光）|illustration
engineer|engin · eer|engin 联系 engine“机巧、设备”，-eer 指专业人员。|戴安全帽的人在模型和图纸前查看结构，背后吊车和桥梁工地在施工。结合图纸、模型和正在搭建的桥认识工程师。|从模型、图纸推到真实桥梁的人 → engineer（工程师）|illustration
midday|mid · day|mid 是“中间”，day 是“一天”。|野餐的人坐在树下，太阳仍高，附近没有夜色。借一天大致到中间的用餐时间记 midday。|mid（中间）+ day（一天）→ midday（中午）|illustration
attractive|attract · ive|attract 是“吸引”，-ive 表有这种作用。|人们在植物园里朝喷泉前进，路两边的花和曲线长池让人想停下看。用能吸引眼光来记。|attract（吸引）+ -ive（具有这种特点）→ attractive（好看的）|illustration
view|view|把 view 想成你从一个位置看事情所得到的样子。|同一块地的模型放在两人面前，一个人想到树荫公园，另一个想到操场。借两人对同一事项各自的看法记 view。|同一块地，想出的用途不同 → view（观点）|illustration
finally|final · ly|final 是“最后的”，-ly 把叙述带到终点。|背包客站到石峰顶部，朝天空举起双手，脚下是走过的低谷。用走了长路之后才终于到达来记。|爬过一路后终于登上山顶 → finally（终于）|illustration
doll|doll|把两个 l 想成玩偶的两条小腿。|孩子怀里抱着一个穿裙子的小人，有头发和脸，却是手能摆弄的玩具。把这个做成人模样的玩具叫 doll。|穿小裙子的人形玩具 → doll（玩偶）|illustration
excuse|ex · cuse|ex 想成“往外”，cuse 想成“指责”，把责任推离自己作联想。|饭桌旁已有人用餐，门边来人还穿着被雨打湿的外套。借他用路上下雨说明为何迟到了来记 excuse。|为了说明迟到而给出的解释 → excuse（借口）|illustration
thick|thick|把 thick 的 i 想成藏在许多层之间的细线。|人物掀起被子一角，能看见鼓起的夹层比下面的白床单厚很多。用两块布叠出的厚薄区别记。|和床单相比有更厚的夹层 → thick（厚的）|illustration
chess|chess|把两个 s 想成棋盘两边对峙的阵线。|两个人面对面坐在方格棋盘边，两色棋子排在各自的位置。用王、马等棋子在格子上移动的游戏记。|用不同棋子在方格里对弈 → chess（国际象棋）|illustration
kilo|kilo|kilo 想成“一千”，日常称重时接回 kilogram。|市场摊主把一袋谷物放在秤上，另一端有砝码。买菜时常用 kilo 简称重量单位 kilogram。|用秤称一千克谷物 → kilo（千克）|illustration
illness|ill · ness|ill 是“生病”，-ness 把状态记成名词。|有人靠枕躺在床上，被子裹到胸口，旁边家人端碗照料。用不得不休息、身体生病这种状态记。|ill（生病的）+ -ness（状态）→ illness（疾病）|illustration
dustbin|dust · bin|dust 是“尘土、废物”，bin 是“容器”。|绿色带盖的大桶停在屋外，有人开着盖子把一袋废弃物放进去。指收装这种废弃物的桶。|dust（灰尘、废屑）+ bin（桶）→ dustbin（垃圾桶）|illustration
appear|appear|把 appear 想成原本看不到的对象慢慢走进视野。|孩子蹲在草边向前看，一只兔子从叶子后抬头，轮廓一下能看见。看先藏着、后来进入视野的变化。|从叶子后露出来 → appear（出现）|illustration
nowhere|no · where|no 是“没有”，where 是“地方”。|车里过道上站着人，放眼可见的椅子都坐了乘客。说 nowhere to sit，表示看了一遍没有地方能坐。|过道里找遍，没发现一个空位 → nowhere（无处）|illustration
bee|bee|把两个 e 想成花间扇动的两翼。|花中央趴着一只带黄色和黑色条纹的小虫，能看见薄翅和腿接触花粉。用它停在花盘上认蜜蜂。|带黄黑条纹、在花上采花粉的虫 → bee（蜜蜂）|illustration
barbecue|barbe · cue|把 barbecue 绑到户外热架上翻动食材的场面。|户外有人用夹子翻圆炉上的肉和菜，身后桌边还有等着吃东西的人。把烧烤和户外聚餐连成同一个场景。|在院子里架炉烤食物，一起用餐 → barbecue（户外烧烤聚餐）|illustration
invitation|invit · ation|invite 去 e 接 -ation，记邀请行为或其凭证。|门边的人把一张有图案的卡片递给来访者，后方花园里已经为聚会摆好桌椅。卡片请对方来参加。|invite（邀请）→ invitation（邀请卡、邀请）|illustration
secretary|secret · ary|secret 想成“需要妥善处理的内部信息”，-ary 连到负责事务的人。|进门的人走到办公桌边递来文件，坐着的人在电话和文件堆旁接过材料。用帮忙收发资料、安排事务的人记。|在办公室处理材料与行政事务的人 → secretary（秘书）|illustration
onto|on · to|on 是“上面接触”，to 是“到”，连成移动终点。|猫从地面一跃，前脚朝沙发扶手的上表面伸。看从下面跃到一个物体表面的落点。|on（在上）+ to（往）→ onto（到……上面）|illustration
prize|prize|把 prize 放到比赛终点给胜者准备的台上。|一位参赛者从评审手里接过金色杯，两人都握着奖杯，周围花朵是比赛场景的一部分。|获奖后被交到手里的奖杯 → prize（奖品）|illustration
popcorn|pop · corn|pop 是“砰地爆开”，corn 是“玉米”。|锅里小粒玉米变成一团团白色，碗中已堆满，桌上还有少量没爆开的硬粒。用受热爆开的形状记。|pop（爆开）+ corn（玉米）→ popcorn（爆米花）|illustration
speed|speed|把 speed 放到距离与计时器之间。|骑行者前倾，围巾向后飘，轮子附近画着表示快速移动的模糊线。用单位时间内向前走多少来记。|车轮转得快，人在路上移得快 → speed（速度）|illustration
stove|stove|把 stove 想成给锅供热的固定装置。|锅底下面有炉火，厨师在上方用勺搅，旁边食材正等着加热。找到厨房供锅加热的台面。|把锅放在炉火上烧热 → stove（炉灶）|illustration
mango|man · go|man 是“人”，go 是“走”，用人带着橙黄果肉离开的画面记。|果盘里有红绿皮的整果、切成方格的亮黄果肉和一块扁果核。把果肉的颜色与大果核联起来认。|亮黄果肉切方格、中心有大核 → mango（芒果）|illustration
pill|pill|把两个 l 想成夹着一小粒药的手指。|人物一手托着一枚很小的白色药片，另一只握水杯，正准备服用。用能配水吞下的小颗粒记。|在掌心里配水吃的小药片 → pill（药丸）|illustration
local|loc · al|loc 是“地点”，-al 表有关。|村中面包店朝街道开门，带篮子的人步行来到柜台，店员就在当地招呼她。用就在居住处附近来记。|村里居民走几步就能到的店 → local（当地的）|illustration
hide|hide|把 hide 想成把对象放到视线被挡住的位置。|孩子弯腰在沙发边找，玩具只从后面露出很小一部分。看把东西放到一般视线看不到的位置。|躲到沙发背面让人看不清 → hide（隐藏）|illustration
awake|a · wake|wake 是“醒”，a 表处于该状态。|夜色里人物仍睁着眼，头已经在枕头上，身体也盖在被子里。虽然躺下了，意识仍没有进入睡眠。|已经躺在床上，但还睁眼醒着 → awake（醒着的）|illustration
noise|noise|把 noise 想成多道杂乱声音撞进耳朵。|工人用机器凿路，附近行人两手捂耳，地上有刚凿碎的石块。用让人想挡住耳朵的响声记 noise。|凿路声响到路人捂耳 → noise（噪音）|illustration
stick|stick|把 stick 的 i 想成一根细直木条。|狗叼着掉在草地里的细长树枝向人跑，枝条两端露在嘴外。把一根小树枝叫 stick。|狗用嘴横着叼回来的细木棍 → stick（棍）|illustration
irish|ir · ish|Ir 联系 Ireland，-ish 表相关。|几位穿绿色等演出服的人随着鼓和乐器快速用脚跳步，后面是石屋和绿地。用爱尔兰舞作地理文化线索来记。|Ireland（爱尔兰）→ Irish（爱尔兰的）|illustration
common|com · mon|com 想成“一起”，把多人都遇到的东西放同一圈。|小径两侧都是样子相近的白色小花，往远处走仍会不断看到。用这一带处处看得见来记 common。|一路随处都见的白花 → common（常见的）|illustration
kettle|kettle|把两个 t 想成壶盖旁的支撑，把词连到专门烧水的壶。|台面上的带柄水壶从壶嘴冒出蒸汽，旁边已有两只空杯。它先把水烧热，再往杯里倒。|从壶嘴冒蒸汽的烧水壶 → kettle（烧水壶）|illustration
judo|ju · do|ju 想成“柔”，do 想成“道”，用借力制衡记运动。|软垫上两名穿白道服的人正在做投摔动作，第三人在旁观看。用道服和垫上摔技认出这项运动。|在软垫上练习投摔的武术 → judo（柔道）|illustration
female|female|把 female 放到生物分类卡的女性或雌性一栏。|图里靠前的狮子照看幼崽，另一只带浓密鬃毛的狮子卧在更远处。借狮子图理解 female 可以指人或动物的雌性。|在幼崽身边的雌狮 → female（雌性的、女性的）|illustration
imagine|imag · ine|imag 联系 image“图像”，想在脑内生成尚未出现的画面。|人躺在沙发，脑海画面中自己却张开手臂飞过雪山。用在脑中看见没在眼前发生的事记。|躺在沙发上想象自己飞过山谷 → imagine（想象）|illustration
file|file|把 file 想成把相关内容收在同一条标签后。|文件夹摊开在桌前，有人把纸页放到同一个夹里，旁边还有准备整理的纸。把成组管理的材料记为 file。|把同类纸页归入同一个文件夹 → file（文件）|illustration
airline|air · line|air 是“空中”，line 是“线路”。|旅客在停机坪排队上同一架客机，机场还有其他同类飞机停靠。把提供这些航班的公司叫 airline。|air（航空）+ line（服务线路）→ airline（航空公司）|illustration
suggestion|suggest · ion|suggest 是“建议”，-ion 记成提出的内容。|野餐的人还没安顿好，一位同伴朝远处草地指过去，其他人听着。用对怎样选择地方提一个主意来记。|suggest（提议）→ suggestion（建议）|illustration
seaside|sea · side|sea 是“海”，side 是“旁边”。|一家人在岸边堆沙堡，脚下沙地就在海浪旁，后面还有小屋。用临海这一侧的地方记 seaside。|sea（海）+ side（边）→ seaside（海滨）|illustration
ourselves|our · selves|our 是“我们的”，selves 是“自己”的复数。|两人俯身看湖面，水平镜面把他俩都倒映出来。站在画里两个人的角度说 We see ourselves。|our（我们的）+ selves（自身）→ ourselves（我们自己）|illustration
fried|fri · ed|fry 的 y 变 i 接 -ed，表示经过煎炸。|锅里刚煎过食物，厨师把有焦边的东西移到盘上，旁边还放着蛋。用在锅内利用热油煎过后的状态记。|fry（煎、炸）→ fried（煎炸过的）|illustration
offer|offer|把两个 f 想成双手把可选的帮助递向别人。|列车里的人一手朝身旁座位伸出，来人正提着多件行李站着。没人要求自己先让座，就是主动提供。|先开口请提行李的人坐下 → offer（主动提供）|illustration
sort|sort|把 sort 想成把混杂物按共同特征分篮。|市场摊上的苹果、梨和橙子各自装在不同篮中，摊主从一篮里拿东西。按外形、品种分到各自的一类。|篮子不同，装的是不同种类 → sort（种类）|illustration
arrange|ar · range|range 想成“排列”，把散物排进有序位置。|一人把碟子绕桌摆开，另一人从门边把椅子搬进来。用拿好每件物品、按计划放到适合的位置记。|每把椅子和每只盘子各就其位 → arrange（安排）|illustration
popular|popul · ar|popul 想成“人群”，-ar 表与之相关。|画面左边的餐馆门前聚了好些客人，右侧临近的另一家桌边比较空。看多数人都愿去的那家。|顾客争相走向同一家店 → popular（受欢迎的）|illustration
fix|fix|把 fix 想成让偏离正常的零件重新稳住。|一个人跪在自行车边，手在前轮旁处理故障，工具放在地上。把出问题的地方修到能用。|用工具把自行车修好 → fix（修理）|illustration
bin|bin|把 bin 的 b 想成容器侧面，中央 i 是投进去的物品。|人物伸手掀开台边带金属外壳的立桶，另一只手正把废物送向桶口。指用于盛装废弃物的容器。|废物从上面投进去的桶 → bin（垃圾桶）|illustration
grilled|grill · ed|grill 是“在烤架上烤”，-ed 表处理后的状态。|人物拿长签把一串蔬菜和肉从烤架上移到盘里，炉中还有下一批。看直接放在烤网上受热的做法。|grill（用烤架烤）+ -ed（已做过）→ grilled（烤制的）|illustration
across|a · cross|cross 是“横穿”，a 连到动作路径。|画中人走在一道横跨小河的木桥上，桥的另一头连着对岸小路。把从一侧横到另一侧的方向记住。|从溪流这一岸跨过去 → across（穿过）|illustration
behave|behave|把 behave 想成一个人在具体场合实际怎么做。|门前一只狗坐着等，另一只在来客脚边跳起来。看同一场合中，两只狗各自的举止动作。|一只静坐，一只跳起，各有一套举止 → behave（表现）|illustration
malaysia|malay · sia|Malay 联系马来，后半段连到国家名，借地图定位。|画面有两座带空中连接桥的高塔，旁边还有蓝、黄、红、白配色的旗。以吉隆坡双子塔认出它所在的国家。|吉隆坡双子塔所在的国家 → Malaysia（马来西亚）|illustration
parking lot|parking lot|parking 是“停车”，lot 是“一块地”，保留空格。|店外地面划着成排的车位，几辆汽车分别停在两条白线之间，人从中间走过。把这一整块供停车的地面记住。|parking（停车）+ lot（地块）→ parking lot（露天停车场）|illustration
post|post|把 post 放到信件从收集到送达的路线旁。|穿制服的人带着挎包走到门边，把信件递给等候的住户。用按地址寄送到家的一叠物件记英式用法。|邮递员交到门口的信件 → post（邮件）|illustration
create|cre · ate|cre 想成“长出”，-ate 表动作。|孩子用手把原来一大团泥捏成有头、腿的动物模样，碎泥还散在桌边。用让原来没有的形状从原料中出现记。|用一团泥做出原来没有的东西 → create（创造）|illustration
organisation|organ · isation|organ 想成功能部分，-isation 记成协作整体。|工作台后几个人有的装箱、有的分菜，桌前纸箱排得很整齐。把这些人按共同目标组织起来形成的集体记住。|organise（组织起来）→ organisation（有分工的组织）|illustration
fit|fit|把 fit 想成两个轮廓恰好对上。|人物站在试衣镜旁，扣住外套，看看肩线和袖口的位置。衣服在身上的尺寸正合适可以说 fit。|外套肩线和袖长与身形合适 → fit（合身）|illustration
normal|norm · al|norm 是“标准、常态”，-al 表符合。|早餐桌边是吃饭的大人和孩子，门边还有人背好书包，狗趴在家中。借没有特别变化的普通早晨记。|和往常一样吃早饭、准备出门 → normal（正常的）|illustration
ancient|ancient|把 ancient 放到时间长卷非常靠前的位置。|游客在露天遗迹间行走，坍倒的石块附近还有几根很久以前搭起的立柱。用年代久远的建筑遗迹记。|从很早以前留到现在的石柱 → ancient（古代的）|illustration
amount|a · mount|mount 想成“堆起”，把内容堆到秤上看总量。|人物把液体从壶倒进同一只碗，液面正在改变。用碗里有多少来记 amount。|倒进碗里的液体有多少 → amount（数量）|illustration
selfie|self · ie|self 是“自己”，-ie 记作一张自己的照片。|人物将手机举过两人头顶，俩人都朝手机这一面看，照片由其中一人亲手拍。|self（自己）→ 自己对着自己拍 selfie（自拍照）|illustration
pass|pass|把两个 s 想成对象经过时留下的连续路线。|穿黄裙的人骑车沿路来到面包店门边，店员仍在门口。骑车人从店门前继续过去。|不停下，骑车经过面包店 → pass（经过）|illustration
honey|honey|把 honey 想成蜂巢里流出的金色黏液。|沾满亮黄色稠液的木棒伸在罐口上，旁边还有一段蜂巢。把来自蜂巢的黏甜液体记住。|从蜂巢取得、黏在搅棒上的甜液 → honey（蜂蜜）|illustration
southeast|south · east|south 是“南”，east 是“东”。|小岛地图旁画有方向标。按北朝上读，右下方同时偏东和偏南，是东南。|south（南）+ east（东）→ southeast（东南）|illustration
programme|programme|把 programme 想成事先排好的一套内容单。|练习室里一位老师示范，几位学员伸展，一旁摆着接下来可用的器材。把事先安排的一系列活动记作 programme。|先做伸展，再按安排练其他项目 → programme（计划）|illustration
shorts|short · s|short 是“短”，-s 与成对裤腿连记。|海边的人穿的裤子在膝上结束，露出两截小腿，和长裤相比裤管明显更短。|short（短）+ 复数形式 → shorts（短裤）|illustration
bracelet|brace · let|brace 想成“环抱”，-let 表小件。|人手平放在桌上，腕部围着一条有小挂件的链子。看戴的是手腕而不是手指。|套在手腕、带着装饰的链圈 → bracelet（手链）|illustration
board|board|把 board 想成从木料切出的一块平长材料。|木匠两手举着一块长条木片，台面散着木刨花，背后还有其他木料。注意长、平而硬的形状。|木工抬起的平直木板 → board（木板）|illustration
speaker|speak · er|speak 是“说”，-er 指人或执行功能的设备。|一人站在高讲台与话筒后，许多人背对着观众朝她听讲。她在对听众讲话而不是听众之一。|speak（讲话）+ -er（人）→ speaker（演讲者）|illustration
sunglasses|sun · glass · es|sun 是“太阳”，glasses 是“眼镜”。|人坐在明亮海滩上，眼前的镜片比普通透明镜片深很多。用挡刺眼阳光的眼镜来记。|sun（太阳）+ glasses（眼镜）→ sunglasses（太阳镜）|illustration
niece|niece|把 niece 放到家庭树旁支向下的女孩处。|家人把一个穿蓝裙的小女孩抱到另一位大人面前，她伸着胳膊。借亲属见面的画面记兄弟姐妹的女儿。|从姑姨、叔舅角度称呼女孩 → niece（侄女、外甥女）|illustration
make-up|make- · up|make 想成“做出”，up 想成把外观整理起来。|人物对镜把刷子放在脸颊旁，桌上敞开多个粉盒和小刷。用涂在脸上修饰外观的用品记。|镜前用刷子和粉盒修饰面容 → make-up（化妆品）|illustration
concert|con · cert|con 是“一起”，cert 想成“配合”，联想乐手协调演出。|舞台中间有钢琴，两边有拉弦乐器的人，观众在场下朝前。把集中在同一场给观众演奏的活动记下来。|几位乐手一起现场演奏 → concert（音乐会）|illustration
joining|join · ing|join 是“加入”，-ing 表过程，不双写 n。|园艺区已有几个人聚在一起，一位背包来者伸手打招呼，组内的人转向她。看她正在成为这一组的一员。|join（加入）+ -ing（正在做）→ joining（正在加入）|illustration
greeting|greet · ing|greet 是“问候”，-ing 记成招呼行为。|来访的人站在门阶上，主人开门后先看向他，两人还没进屋。把见面第一声问好记为 greeting。|greet（打招呼）+ -ing（行为）→ greeting（问候）|illustration
half-price|half- · price|half 是“一半”，price 是“价格”。|摊前有两位带篮子的顾客，摊主在桌后递货。用结账时只付原价一半的交易联想这项折扣。|half（一半）+ price（价格）→ half-price（半价的）|illustration
sadly|sad · ly|sad 是“难过”，-ly 描述带这种情绪的方式。|女孩在站台边朝车窗里的乘客挥手，车身往远处延伸，分别就要发生。借不情愿的告别想 sadly。|sad（悲伤的）+ -ly（方式）→ sadly（悲伤地）|illustration
crossing|cross · ing|cross 是“横穿”，-ing 记活动或供穿越的地方。|大人和孩子走在斑马纹上，两侧的车辆都让出中间这一段。用地上白条纹标出的过街地点记。|cross（穿过）+ -ing（通行处）→ crossing（人行横道）|illustration
cover|cover|把 cover 想成上面铺一层，让下面不再直接露出。|双手把布盖到面包篮上，面包外壳逐渐被挡住。用在物体上方加一层遮起来来记。|用布把篮子里的面包遮住 → cover（覆盖）|illustration
baseball|base · ball|base 是“垒”，ball 是“球”。|球员用长棒挥击球，身后另有屈身戴手套的接球者。画上球棒、手套和站位一起说明棒球。|base（垒）+ ball（球）→ baseball（棒球运动）|illustration
clever|clever|把 clever 想成绕开笨办法、很快找到巧妙解法。|孩子贴地朝沙发底下想办法，旁边大人俯身看，地上有细物等着取回。借找到比搬沙发更巧的解决办法理解 clever。|够不到也能想到巧办法 → clever（聪明的）|illustration
everywhere|every · where|every 是“每个”，where 指地点。|房里积木散在桌上、地毯、沙发和路过的地板上，几乎每个方向都能看见一块。|every（每一）+ where（地方）→ everywhere（到处）|illustration
passport|pass · port|pass 是“通过”，port 想成“出入关口”。|机场柜台人员接过一本打开的小册子，册内有一张人物照片，游客还带着行李。跨国旅行先交验身份文件。|过边检时交出带照片的旅行证件 → passport（护照）|illustration
cash|cash|把 cash 想成当场递到掌心的钞票硬币。|水果摊前双方把手伸向彼此，顾客交出可以直接拿到手的付款物。用摸得到的钞票和硬币理解现金。|拿实物货币来买水果 → cash（现金）|illustration
scarf|scarf|把 scarf 的 s 想成绕颈弯曲的长布。|雪地里的人用手拢住脖子位置，长织物的两条尾端甩在外面。它包住易冷的颈部。|绕着脖子、尾端下垂的布带 → scarf（围巾）|illustration
shoulder|shoulder|把 shoulder 想成手臂挂到躯干的高处支点。|大人怀抱孩子，孩子的脸靠在大人脖子和上臂之间上方的地方。对准衬衫最上方与袖子相接的部位。|孩子头靠着脖子外、上臂上的部位 → shoulder（肩）|illustration
refrigerator|re · frig · erator|frig 想成“冷”，后半段连成制造冷环境的设备。|冰箱门敞开，层板把饮料、蔬菜和其他食物分开，有人把东西放到低温箱里。用维持低温存食物的装置记。|能把饮料和蔬菜冷藏起来的柜子 → refrigerator（冰箱）|illustration
prince|prince|把 prince 放到王室家族的男性称号卡上。|王座上坐着戴冠的男子，旁边站着穿礼服的小男孩，手握象征身份的配饰。借王室中的儿子记 prince。|站在王位旁的王室儿子 → prince（王子）|illustration
sailing|sail · ing|sail 是“帆、驶帆”，-ing 表活动。|船上竖起两片大白帆，水波沿船身往后，两名乘员看着前方。看风吹起船帆、船向前的运动。|sail（帆、乘帆船）+ -ing → sailing（帆船运动）|illustration
ninth|nin · th|nine 去 e 加 -th，数量变序数。|从橙红滑梯最上面的孩子开始数，沿梯子一路数到穿黄衣的队尾，正好到第九位。|nine（九）→ ninth（第九）|illustration
nature|nature|把 nature 想成人工建筑暂时退出后仍自行运转的世界。|人物站在溪流边，蝴蝶在树和花之间飞，远处是起伏的山。把这些不靠人物建成的生物与地貌作为自然。|溪流、山、树与蝴蝶共同构成 → nature（大自然）|illustration
reply|re · ply|re 是“回来”，ply 想成“折回”，把对话折回给对方。|桌旁一人摊开手在说，另一人看向他说完之后准备接话。先听到问题，再给出对应的一句。|听到对方开口后给一个回应 → reply（回答）|illustration
oil|oil|把 oil 的 o 想成液滴表面的油亮圆光。|地面上的抽油设备连着向下的长杆，剖面画出深处的大团深色液体。把从地下抽出的油记为石油。|由地面设备从深处抽取的原油 → oil（石油）|illustration
bean|bean|把 bean 的 b 想成鼓起的豆荚，里面装着种子。|两手把长绿荚掰开，圆形小粒从里面露出来，桌上碗里已积了一些剥好的。指豆荚里的那粒。|从绿色豆荚剥出来的种子 → bean（豆）|illustration
fail|fail|把 fail 想成行动路线没能跨过目标线。|出炉的蛋糕表面凹下去一圈，厨师靠在桌边皱眉。用想烤好却没有达到原定结果来记。|蛋糕没能照预期烤好 → fail（失败）|illustration
unlucky|un · lucky|un 是“不”，lucky 是“幸运”。|雨天里大车刚驶过，路边行人来不及避开溅得高高的水浪。把不该赶上的一瞬恰好遇上记为 unlucky。|un-（不）+ lucky（幸运）→ unlucky（倒霉的）|illustration
impossible|im · possible|im 是“不”，possible 是“可能”。|两人合抬一张大沙发，门框比沙发可通过的宽度窄许多。借这道硬尺寸限制想「在现有条件下办不到」。|im-（不）+ possible（可能的）→ impossible（不可能的）|illustration
ahead|a · head|head 是“头、前端”，a 把视线放到前方。|两名徒步者沿同一条河岸路，一个在近处，另一个已走到木桥附近。看沿共同路线谁走在前面。|在同一行进方向上领先一点 → ahead（在前面）|illustration
luggage|lugg · age|lugg 联系 lug“费力搬”，-age 把随行物件集为一类。|候机窗旁的推车上摆着数件旅行袋和箱，人物站在一旁准备继续推。统称行程中随身带的这些箱包。|候机时随身带的箱和旅行包 → luggage（行李）|illustration
steak|steak|把 steak 想成肉切出厚片、平放到热锅。|刀刚从一整厚块肉切过去，肉外侧有焦纹，切口露出粉红内层。把以一厚块烹制的牛肉和薄肉片区别开。|从烤成的大块牛肉上切下一口 → steak（牛排）|illustration
tidy|tid · y|把 tidy 想成物品沿着分类线各归其位。|床单和被面铺平，枕头靠好，小物被收到两个低篮里，地板清出来。看各种东西各归其位。|床铺平、物件收进篮中 → tidy（整洁的）|illustration
wool|wool|把两个 o 想成羊身上两团卷毛。|羊的身上长着厚厚的浅色卷毛，篮中装着一团团纤维，旁边还有纺出的线球。顺着羊毛到毛线的过程记。|从羊身上剪下后可纺成线 → wool（羊毛）|illustration
purse|purse|把 purse 想成手掌旁能装零钱的小容器。|赶集人一手握一只绿色小包，一手往包里拿钱，肩上的大袋用来装菜。特指付款前打开的那只小钱包。|买菜时从里面取钱的小包 → purse（零钱包）|illustration
notice|notice|把 notice 想成目光从背景中抓出一个变化。|女孩原先坐在窗内，抬手指向窗外枝上停着的小鸟，视线也转过去。用从没留意到发现它在那儿记。|注意到窗旁树枝上刚站来一只鸟 → notice（注意到）|illustration
united kingdom|united kingdom|united 是“联合的”，kingdom 是“王国”，词间保留空格。|图上突出大不列颠岛及爱尔兰岛东北的一部分。把大不列颠与北爱尔兰合起来理解联合王国。|united（联合的）+ kingdom（王国）→ United Kingdom（英国）|illustration
probably|probab · ly|把 probably 想成可能性尺上更靠“会发生”的一端。|门口的人仰头看见一大片黑云。还没看到雨落下来，可说 It will probably rain，表示下雨的可能性很大。|从低黑云判断下雨多半要来 → probably（很可能）|illustration
cloth|cloth|把 cloth 想成经纬线织成、还没裁成衣的材料片。|人物正把一大幅绿色柔软材料在裁衣桌上展开，布面从桌边垂下，旁边还有针线用品。|可展开、裁成衣物的织物 → cloth（布）|illustration
drop|drop|把 drop 的 o 想成一颗离手下落的小球。|金属钥匙和小物刚从人物手边落到膝盖下的空中，她低头伸手。看从手的高度向地面落。|物件脱手，向石路落下 → drop（落下）|illustration
share|share|把 share 想成把原本自己的一份分开让别人参与。|桌边两个孩子都从中间同一只容器拿彩笔，每人面前有自己的纸。把一套东西分给双方一起用。|两个人用同一盒彩笔 → share（分享）|illustration
tram|tram|把 tram 想成城市路面上沿钢轨走的客车。|街旁车辆由铁轨固定方向，车顶还有电线，乘客从道路边上车。用街面有轨的电车记 tram。|沿街道铁轨走、车顶接电线的车 → tram（有轨电车）|illustration
envelope|en · velop · e|en 想成“包入”，velop 想成“围裹”。|一只手打开蓝色纸袋的三角封口，另一手把写好的白信纸送进去。用盛信纸再封口的小纸套记。|把信纸装入后可以封上的纸套 → envelope（信封）|illustration
parrot|parrot|把两个 r 想成鸟喙模仿语言时滚动的声音。|绿色鸟停在枝头，宽弯的喙和长尾清楚可见，身上还有亮色羽。用弯喙和鲜艳羽毛辨认鹦鹉。|树枝上有大弯喙的绿色鸟 → parrot（鹦鹉）|illustration
windsurfing|wind · surf · ing|wind 是“风”，surf 是“冲浪”，-ing 表活动。|人物脚踩一块板漂在水上，双手拉着一面斜立的大帆，风使板前进。帆和板绑在同一种运动里。|wind（风）+ surfing（板上冲浪）→ windsurfing（帆板运动）|illustration
cross|cross|把 cross 的路线画成从一侧越到对侧。|两旁的车停下来，人一只脚踏上斑马纹继续到街道另一侧。记横向穿过整条道路的动作。|从街道这一边走到另一边 → cross（穿过）|illustration
stage|stage|把 stage 想成长过程里有标记的一段台阶。|人物在观察不同高矮的番茄株，有的一点点开花，有的已结大果。把同一个生长过程依次经过的各步叫 stage。|发芽、开花、结果是不同阶段 → stage（阶段）|illustration
forward|for · ward|把 forward 的箭头画向身体面对的前方。|一列人朝带拱的门排队，队首刚跨进去，后面的人随之向门那边迈。用面对的方向继续走记。|队伍朝门推进一位 → forward（向前）|illustration
colleague|col · league|col 是“一起”，league 联想同一组织中的伙伴。|两人坐在同一个工作台前，屏幕和资料放在中间，正一起核对内容。用与自己共同工作的人认 colleague。|在同一处合作做事的一位同事 → colleague（同事）|illustration
mess|mess|把两个 s 想成物品乱成的两股弯线。|厨房台面上有面粉、蛋壳、擀面杖、搅拌碗，都挤在一团，有些东西没有放好。用做完菜没收拾的一片混乱来记。|器具和食材到处堆着 → mess（脏乱）|illustration
level|level|把 level 的左右对称想成同一水平的两端。|水面拍到石墙和出水口时有一道可辨的高低界线。沿那条水线看水到什么高度。|水面到石墙上的哪条高度 → level（水位、水平）|illustration
afterwards|after · wards|after 是“之后”，-wards 让时间方向继续向后。|桌椅刚用过，人物端着盘子往水槽走，后面小狗跟着。把吃完饭这件事先排在前，再看去收拾的动作。|饭吃过了，之后才把盘子端走 → afterwards（后来、随后）|illustration
empty|empty|把 empty 想成开盖后里面没有内容物的盒。|孩子一手举盖，一手把金属罐朝前斜，内壁和底都看得见，没有盛任何东西。|容器里一个东西也没有 → empty（空的）|illustration
earn|earn|把 earn 想成做出工作后报酬沿线来到自己。|户外工人站在草地维护工具旁，有人把一张钱样的纸递给他。把做完工作得到的报酬理解为 earn。|工作换来的报酬是挣到的 → earn（挣得）|illustration
adventure|ad · venture|ad 是“向”，venture 想成“风险中的尝试”。|两名背包者踩在横过急流的窄绳桥上，下方有白水，旁边是深林。用从没走过、多少带点风险的一段经历记。|背包横穿峡谷急流上的绳桥 → adventure（冒险）|illustration
twelfth|twelf · th|twelve 去 e，并把 v 变 f，接 -th。|从冷饮车窗口往回看，画中孩子排成了一长列。可先数到第十一位拿气球的孩子，再想象又一人接到队尾，就轮到第十二位。|twelve（十二）→ twelfth（第十二）|illustration
belt|belt|把 belt 的 l 想成长带被拉直，再围住腰部。|腰前的两只手拉住一条皮带，带头穿过金属扣，裤腰被围紧。|围在腰上、用扣子固定的长带 → belt（腰带）|illustration
fireman|fire · man|fire 是“火”，man 是“男子”。|红水带连着水枪，穿防护服的人把水喷向燃烧的屋子。用救火动作认人。|fire（火）+ man（男子）→ fireman（男消防员）|illustration
similar|simil · ar|simil 想成“像”，-ar 表具有这种关系。|两只杯子把手分在画面的两侧，但杯型、花瓣和叶片都很像。用共同特征来判断相似。|花纹和轮廓很接近 → similar（相似的）|illustration
whole|whole|把 whole 想成拼图所有部分接好、没有缺口的状态。|面包刀已经摆在砧板，圆面包还没有切走任何一片。完整保留的这一只叫 whole loaf。|没有切去一部分的整块面包 → whole（整个的）|illustration
thought|thought|把 thought 连到 think，镜头停在思考后形成的内容。|人在门前停下，头顶的小画面里出现大衣口袋和钥匙。那个在脑中闪现的念头叫 thought。|think（想）→ thought（想到的内容）|illustration
loudly|loud · ly|loud 是“响亮”，-ly 描述方式。|观众把手围在嘴边叫喊，邻座的人抬手捂耳。邻座的反应说明声音发得有多大。|loud（响亮）+ -ly（方式）→ loudly（大声地）|illustration
weight|weight|把 weight 联系 weigh“称重”，末尾 t 把测得的量固定下来。|人物为拎起装满的包把身子后倾、双手拉紧提带。用手感到包往下坠的力量记。|提包时感觉它压手 → weight（重量）|illustration
folder|fold · er|fold 是“折合”，-er 记成能折拢收文件的物件。|人物坐在桌边，把松散的一叠纸往折起的硬纸封里装。用它夹住同组文件。|fold（折叠）+ -er（用具）→ folder（文件夹）|illustration
steal|steal|把 steal 想成手绕开主人视线拿走东西。|桌边女子朝另一边看，一个人没有问她就从空椅上提起手袋。抓住未经允许就拿走。|趁主人没看，擅自拿走手袋 → steal（偷窃）|illustration
modern|modern|把 modern 放到时间轴靠近当下的技术与生活旁。|水边一座玻璃与平直框架组成的房子靠着几间石屋。把玻璃大窗和新式结构同旧石墙比较。|同村旧石屋旁的新式玻璃房 → modern（现代的）|illustration
opinion|opinion|把 opinion 想成每个人从自己位置举起的一块判断牌。|展厅的两个人面对同一件抽象雕塑，神态和手势不一致。对同一作品可以各给一种评价。|同一件作品，两个人各有看法 → opinion（意见）|illustration
patient|patient|把 patient 放到接受诊疗的人身上，与护理者区分。|一人坐在诊床边，另一人用听诊器靠近他的胸口。把正在接受检查的人辨认出来。|坐在医生面前接受诊查的人 → patient（病人）|illustration
robot|robot|把两个 o 想成机器的感应眼，整词接到自动执行动作的装置。|工作台旁，一条带夹爪的机械臂拿起一件零件，同一排的小件还在移动。用能反复执行动作的机器记。|按设定夹起、移动部件的机械臂 → robot（机器人）|illustration
father-in-law|father- · in- · law|father 是“父亲”，in-law 指婚姻形成的亲属线。|婚礼上刚成婚的人与一位年长男子握手，新娘站在长辈身旁。站在新人的角度，配偶的父亲是姻亲。|father（父亲）+ in-law（姻亲）→ father-in-law（岳父或公公）|illustration
leader|lead · er|lead 是“带领”，-er 指人。|徒步队停在坡道上，最前面的人手指向接下来走的方向，后面的人都朝他看。|lead（带领）+ -er（人）→ leader（带队者）|illustration
subway|sub · way|sub 是“下面”，way 是“道路”。|弧顶地下站里，乘客沿站台走向敞开的车门。把列车所在的位置和城市交通放在一起记。|sub-（在下）+ way（路线）→ subway（地铁）|illustration
pleased|pleas · ed|please 去 e 接 -ed，把满意落到人身上。|人物从枝上拿起成熟番茄，篮子已装满，她低头笑着端详。用结果让人满意的表情记。|收到好收成，感到高兴满意 → pleased（高兴的）|illustration
main|main|把 main 想成从许多支线里抽出的最粗一条。|楼房正中拱门比两旁的门更宽更高，人群也向中间集中。借最主要的入口记 main entrance。|两扇小门旁更重要的中间入口 → main（主要的）|illustration
drugstore|drug · store|drug 是“药”，store 是“店”。|顾客在柜台接过小瓶，架上既有药品样子的盒、瓶，也有日用品。用售药兼卖日常用品的商店认词。|drug（药）+ store（商店）→ drugstore（药店）|illustration
several|sever · al|把 several 想成比一两个多、又没到很多的一小组。|女人站在果篮边，手里挑着几个果子，篮中还放着很多。用手里有限的几颗记 several。|从满篮中拿起几个 → several（几个）|illustration
hairdresser|hair · dress · er|hair 是“头发”，dress 是“整理打扮”，-er 指人。|坐椅上的客人面对镜子，身后的人抬手处理头发，镜里还看得到剪理动作。|hair（头发）+ dresser（整理的人）→ hairdresser（理发师）|illustration
customer|custom · er|custom 联系光顾店铺的习惯，-er 指人。|柜台外一人伸手接店员递来的包，柜台内堆着待售的物品。看哪一方来买东西。|到柜台上买东西的一位 → customer（顾客）|illustration
frog|frog|把 frog 的 g 想成收拢后腿准备弹跳的轮廓。|绿色小动物伏在荷叶上，后腿屈起，眼睛鼓出，下面就是池水。用能从叶边跃进水里的姿势认。|荷叶上曲着长后腿的小动物 → frog（青蛙）|illustration
magic|mag · ic|把 magic 想成按现实经验似乎做不到的一幕。|舞台上的人举着白兔，下面黑礼帽正敞开，观众仰头看。用让兔子像凭空出现的戏法来记。|让兔子从帽里突然出现的戏法 → magic（魔法、魔术）|illustration
topic|topic|把 topic 想成谈话桌中央不断被指向的题卡。|孩子们围桌坐，桌中央是一座红色火山模型，其他资料也朝它摆放。用大家这场谈话聚焦的那个内容记。|大家所谈的都是火山 → topic（话题）|illustration
horrible|horr · ible|horr 想成“惊恐、厌恶”，-ible 让对象具有这种影响。|打开的食物盒飘出一缕气，人物捏住鼻子，另一只手抬起像要拒绝。借强烈不适的味道记。|气味难闻得想捂住鼻子 → horrible（糟糕的）|illustration
extra|extra|extra 想成“在外面”，用计划之外又加一份记。|桌椅已在一处摆好，门口还有一位来客，主人拉来另一把椅子。用原来已有座位后再加一把记。|为多来的客人再添一个座位 → extra（额外的）|illustration
against|against|把 against 想成两股箭头迎面顶住。|拔河的两队分站绳子两端，身体分别朝背离的方向用力。用一方的力抵着另一方来记 against。|各从一头把同一根绳往反方向拉 → against（与……对抗、反对）|illustration
smartphone|smart · phone|smart 是“聪明的”，phone 是“电话”。|人物手持一块小触屏，屏幕排着彩色应用图标。用既能打电话又能点开程序的手机记。|smart（智能的）+ phone（电话）→ smartphone（智能手机）|illustration
exact|exact|把 exact 想成轮廓完全重合、刻度一丝不差。|木工把做出的曲形木件贴在台面画好的轮廓上。两道边完全吻合才算尺寸精确。|木件边缘和图样纹丝不差地对齐 → exact（精确的）|illustration
photocopy|photo · copy|photo 是“光”，copy 是“复制”。|一张带风景的纸从复印机出来，台上放着另一张同样的风景。用新出来的第二份记。|photo（用光成像）+ copy（复制件）→ photocopy（复印件）|illustration
smoking|smok · ing|smoke 去 e 接 -ing，指吸烟活动。|人物坐在湖边把小卷抬到嘴旁，细烟向树枝方向飘。把吸烟这件事记为 smoking。|smoke（吸烟）+ -ing（活动）→ smoking（吸烟）|illustration
guy|guy|把 guy 放到日常口语里指一个男子的角色卡。|开门处站着一位拎购物袋、挥手招呼的男子。用日常比较随意的称呼来指这位男子。|门边挥手的这个人 → guy（男人、家伙）|illustration
compare|com · pare|com 是“一起”，pare 想成“配到同一标准”。|人物双手各提起一个背包，一橙一绿，还低头看看两边大小。看把两件东西放在一起找异同的动作。|两只背包并排，看哪只更合适 → compare（比较）|illustration
coloured|colour · ed|colour 是“颜色”，-ed 表染上或具有颜色。|窗面由红、蓝、绿玻璃排成，阳光照过后，各色格子落在地板上。用有不同颜色的窗来记。|colour（颜色）→ coloured（有颜色的）|illustration
suitcase|suit · case|suit 是“套装”，case 是“箱”。|长方箱在床上敞开，里面折着衣裤，一侧有可握的提手。|把衣服装在能提走的旅行箱里 → suitcase（手提箱）|illustration
poster|post · er|post 在这里是“张贴”，-er 连到供张贴的东西。|人物把一张大幅山景纸贴到墙上，四角摊平，站远些也能整幅看到。|一整张贴在墙上展示的印刷图 → poster（海报）|illustration
gift|gift|把 gift 与 give 相连，记成被送给别人的东西。|小孩和白发长辈一起握着一只扎好缎带的盒，桌边蛋糕还点着蜡烛。看在纪念日送给人的那件东西。|生日桌旁交到别人手里的礼盒 → gift（礼物）|illustration
blouse|blouse|把 blouse 放到女式上衣轮廓上，与 skirt 下装分开。|镜前有人举着浅色上衣对比身形，能看见领子、纽扣和袖口。用这件女式上衣记。|带扣子和衣领的女式衬衫 → blouse（女式衬衫）|illustration
detail|de · tail|把 tail“尾部”作联想，从大轮廓追到最小枝末。|人物拿放大镜凑近一件手中的小物，桌上有精细工具。用放大后才辨清的细小部位记。|透过放大镜看出的细小部分 → detail（细节）|illustration
perhaps|per · haps|haps 想成“碰巧发生的事”，把结论留给可能性。|天上一边暗云厚重，人已经撑开伞，另一只手伸出试雨。此时还不能确定下不下，可以说 Perhaps it will rain。|伸手试试看，雨也许会下 → perhaps（也许）|illustration
bakery|bak · ery|bake 去 e，-ery 想成经营制作的地方。|柜台和后墙摆着多种面包，店员把一个圆面包递给顾客。用一处生产、出售面包的店记。|bake（烘焙）→ bakery（烘制、出售面包的店）|illustration
serve|serve|把 serve 想成把别人需要的东西递到面前。|穿围裙的人用两只手把碗送到坐着的顾客面前。用把端来的东西交给来客享用记 serve。|把食物端给桌边的客人 → serve（端上、上菜）|illustration
neighbour|neighbour|把 neighbour 放到家旁边那一户的人身上。|果园的两个人分别站在白篱笆两边，其中一个递出水果。住得只隔着一道小篱笆的两户是邻居。|住在一篱之隔的那位 → neighbour（邻居）|illustration
click|click|把 click 想成鼠标按键一下发出的轻响。|桌前的人手搭着鼠标，屏幕正等着对选择作出反应。用手指按下鼠标键那个短动作记。|按一下鼠标选择画面上的内容 → click（点击）|illustration
jog|jog|把 jog 想成步幅较小、节奏平稳的跑动。|两个人在河边同向跑，手臂向上小幅摆动，步子放松而连贯。把悠缓跑步与短跑冲刺相区分。|沿湖岸保持轻松跑速 → jog（慢跑）|illustration
least|least|把 least 放到比较盘中最小的那堆。|桌面三只碗分别装着材料，右边碗里的量比其余两份都少。用放在一起看的最小用量记。|little（少）→ least（几份中最少）|illustration
microwave|micro · wave|micro 是“微小”，wave 是“波”。|人物用手抱碗，朝台面上敞开的矮方箱放进去，箱门侧有按键。用它在较短时间内热熟食物。|把晚饭放进按键式小箱里加热 → microwave（微波炉）|illustration
canadian|canadi · an|Canada 的结尾变形成 canadi，再接 -an。|湖畔有两人出游，旁边升起红枫叶旗，背景是雪山和林地。国旗提示画面和加拿大有关。|Canada（加拿大）→ Canadian（加拿大的）|illustration
congratulations|congratulat · ions|congratulate 去 e 接 -ions，记成说出的祝贺。|中间的人穿毕业礼服、手捧花束，四周同伴朝她拍掌。借同喜的人会说的第一句话来记。|拿到学业成果时旁人表示祝贺 → congratulations（祝贺）|illustration
reach|reach|把 reach 想成手臂伸到目标刚好触及的一刻。|背包客已经停在能够俯瞰山谷的高处，下面还有来时经过的坡。用走完路后到达目的位置记。|沿坡走，最后到达观景岩上 → reach（到达）|illustration
neck|neck|把 neck 放到头与躯干之间那段可转动的连接处。|一人的手按在另一人从头下方延伸到肩上的部位。看头和躯干之间能转动的那一段。|头和肩之间的身体部位 → neck（脖子）|illustration
car park|car park|car 是“车”，park 是“停放”，保留词间空格。|几辆车朝同一栋建筑停成一排，地面白线把每个位置分开。把整块划给汽车停留的地面记。|car（汽车）+ park（停车地）→ car park（停车场）|illustration
lamp|lamp|把 lamp 的 l 想成灯杆，a 想成外罩。|窗外是夜色，床边小桌上的带罩器具照亮一片，书页和床头在光圈里。看光是从哪个用具出来的。|床边有罩、能发光的灯具 → lamp（灯）|illustration
grape|grape|把 grape 想成串上一个个带皮多汁的小圆果。|手拎起一串深紫色果子，每个圆果都靠小果梗连着中央枝。用一串里可以摘下的一颗认 grape。|一串紧挨着的多颗小圆果之一 → grape（葡萄）|illustration
pan|pan|把 pan 的 p 想成锅柄，a 想成浅锅身。|人把饼从带长柄的浅锅抛起来，锅边低，底面宽平，下面是炉头。用这一形状认。|能翻煎薄饼的宽平浅锅 → pan（平底锅）|illustration
step|step|把 step 想成脚从一个支点移到下一个支点。|孩子把一只脚跨到下一块石头，上面能撑起身体，后脚留在较远一块。看从一处落脚点到下一处。|脚从这一块迈到下一块 → step（一步）|illustration
foggy|fog · g · y|fog 是“雾”，双写 g 加 -y。|骑车人往树木之间走，近处树清楚，远处树和道路被浅白气层盖住。借看出去越来越模糊来记。|fog（雾）+ -y（多此特征）→ foggy（有雾的）|illustration
double|double|把 double 想成原来一份在旁边完整复制一份。|两只盘子都装浅色点心，左边一个，右边两个。把右盘和左盘的数量作比。|同一份从一个变成两个 → double（两倍的）|illustration
carpet|carpet|把 carpet 想成展开在室内地面的厚软覆盖物。|孩子盘坐在柔软的浅色长绒面上，这一块与外围硬地板颜色材质不同。用直接铺在地上的织物记。|盖在硬地板上能坐的长绒织物 → carpet（地毯）|illustration
twin|twin|twin 联系 two“两”，记同次出生的两位之一。|一个人同时抱着两个大小相近的婴儿，襁褓花纹也一样。从其中一个宝宝来说是 one twin。|同一次出生的一对中的一个 → twin（双胞胎之一）|illustration
through|through|把 through 的路线画成进入一端、穿内部、出去另一端。|孩子从粗树干形成的通道走，从阴暗的一端已经看见前方透光的出口。注意从里面穿过去。|进通道，从里面走到另一端 → through（穿过）|illustration
equipment|equip · ment|equip 是“配备”，-ment 把配备物集合起来。|帐篷旁放着卷好的睡袋、背包和野外要用的小用具。用一项活动所需的各种器材合起来记。|equip（配备）→ equipment（成套装备）|illustration
trouble|trouble|把 trouble 想成原本顺路却卡住你的一团乱线。|自行车已经翻放到路边，人跪在轮旁，原来的骑行中断。借遇上自行车要修的麻烦记。|车出了故障，只好先停下来 → trouble（麻烦）|illustration
glue|glue|把 glue 想成从两片物之间挤出、再让它们粘住的层。|孩子把小瓶靠近模型板和纸片，桌上还有剪刀与要接在一起的部件。用于粘牢接口的是胶。|把纸片粘在模型上的黏合材料 → glue（胶）|illustration
argue|argue|把 argue 想成两边不断递出理由、试着推翻对方说法。|两人朝棋盘同一处指，眉头都皱着，对那个位置各执一词。用带不满的意见交锋记。|指着同一个棋子互相争起来 → argue（争吵）|illustration
safe|safe|把 safe 想成潜在伤害被挡在保护线外。|孩子戴头盔骑车，大人走在旁边，路边还有护栏和隔离带。用保护做得到位、较少受伤的环境来记。|头盔、护栏和陪同让骑车更安全 → safe（安全的）|illustration
tasty|tast · y|taste 去 e 加 -y，表味道让人喜欢。|人物闭眼微笑，从冒热气的碗舀了一勺到嘴边。把味道很好、尝了满意当成图片线索。|taste（味道）+ -y（有这种特点）→ tasty（美味的）|illustration
behaviour|behav · iour|behave 去 e 接 -iour，记英式名词拼写。|孩子替搬东西的白发来客拉开门，侧身让出通道。用面对别人时表现出来的行动记。|behave（行事）→ behaviour（行为）|illustration
stamp|stamp|把 stamp 想成信封角上被压印确认的小凭证。|手指把一小块有图案的方纸按向信封角，旁边是待寄的整封信。用贴在邮件上交邮资的票记。|贴到信封角的邮资小票 → stamp（邮票）|illustration
unfortunately|un · fortunate · ly|un 否定 fortunate“幸运”，-ly 评价事态。|铺好毯子和篮子的野餐地突然淋雨，人都站起来看已经湿了的东西。用不如愿的转折说 unfortunately。|本来要野餐，可惜下雨了 → unfortunately（不幸的是）|illustration
usual|us · ual|us 联系 use“使用”，想成平常总采用的办法。|窗边客人坐在同一张桌，服务员端来餐点；借「还是坐老位子、点惯常那份」来理解平常。|在常来的店吃惯常的一份 → usual（通常的）|illustration
method|method|把 method 想成通向目标的一串可照做的步骤。|桌边的人用勺把蛋液转在两只容器之间，旁边还准备了处理蛋的几个碗。用有步骤地做某事的办法记。|按同样的步骤处理鸡蛋 → method（方法）|illustration
square|square|把 square 想成四边一样长、转角都直的边框。|孩子手边有橙色纸片和白圆盘。对照圆盘，橙纸的四边是直的，四角方正。|有四条等长直边的形状 → square（正方形）|illustration
bottom|bottom|把两个 t 想成立在容器最低面的支架。|透明购物袋提起后，几枚水果沉在最低的一片袋面，上方只留下提带。看水果重量压着的位置。|装了果子后最下端承重的一层 → bottom（底部）|illustration
crocodile|croco · dile|把 crocodile 放进长嘴、硬甲与水边伏击的画面。|河岸趴着有粗鳞的长身动物，头很低，嘴又宽又长。用长嘴和硬皮辨认鳄鱼。|河边有细长身子与大嘴的爬行动物 → crocodile（鳄鱼）|illustration
clap|clap|把 clap 想成两只手掌合到一起发出啪声。|台上表演者弯腰谢幕，台下观众把手抬起合拍。双手掌心相碰发出声音。|手掌拍在另一只手掌上 → clap（鼓掌）|illustration
noon|noon|把 noon 的两个 o 想成钟面两侧对称，指针一起走到十二。|旅人坐在户外吃饭，上空太阳很高，树荫缩在近处。把一天居中的十二点附近记为 noon。|阳光很高、停下来吃午饭 → noon（中午）|illustration
discussion|discuss · ion|discuss 是“讨论”，-ion 把过程记成名词。|几人围着一座桥的模型，有人说，有人指给同伴看，桌上摊着图纸。用为了共同主题互相交换想法记。|discuss（讨论）→ discussion（一场讨论）|illustration
wedding|wed · d · ing|wed 是“结婚”，双写 d 加 -ing，记婚姻仪式。|鲜花拱门下两位穿礼服的人正在握手，亲友面对他们坐成两排。用见证两人结婚的一场典礼记。|wed（结婚）双写 d 加 -ing→ wedding（婚礼）|illustration
blood|blood|把两个 o 想成相连的小血细胞，随身体管道流动。|诊室里医护手里举着一支小采样管检查，受检者看过去。借被取样检验的体内液体记 blood。|在人体血管里流、可取样的液体 → blood（血）|illustration
wallet|wallet|把两个 l 想成可折合的两侧夹面。|一只手托着打开的小皮夹，有纸币和几张卡插在分层口。看拿来装钱和卡的小夹。|卡槽连着能放纸币的小皮夹 → wallet（钱包）|illustration
according|accord · ing|accord 想成“一致、符合”，-ing 连到所依据的来源。|屏幕上的天气预报画着雷雨，有人指屏幕，另一人从门边找伞。可说 according to the forecast，说明谁提供这个依据。|按电视预报判断天气 → according to（据……所说）|illustration
bowling|bowl · ing|bowl 在这里是“滚球”，-ing 表运动。|一个人把光滑球顺着长木道掷出去，终点成排竖着白瓶。以球击倒白瓶是本项运动的目标。|从长球道滚大球击瓶 → bowling（保龄球）|illustration
crowd|crowd|把 crowd 想成许多人在同一地点靠拢的一片。|广场乐手周围有很多人坐着或站着，后面的人还往前看。观察大家都聚到同一个地方。|被表演吸引而聚起来的人群 → crowd（人群）|illustration
oven|oven|把 oven 的 o 想成能关门的热腔开口。|人物戴厚手套，把一盘面包放到有前门与内架的箱式设备。用房间般的热空间烤东西的机器。|放入盘子关门烘烤 → oven（烤箱）|illustration
worst|worst|把 worst 放到质量比较台阶的最下端。|桌上几种蛋糕摆在一起，最中间的那只颜色很黑、旁边人扶脸皱眉。看所有选项中做得最差的一个。|bad（差）→ worse（更差）→ worst（最差）|illustration
quietly|quiet · ly|quiet 是“安静”，-ly 表方式。|宝宝躺在婴儿床里，门边大人把手指放到唇前，身体也轻轻向门内探。借尽量不弄出声音记。|quiet（安静）+ -ly（方式）→ quietly（轻声地）|illustration
cute|cute|把 cute 想成小巧动作让人心里一软的评价。|女孩贴近一只趴在小垫上的猫，小猫眼睛大，身子缩得很小。用看见后想亲近的感受记。|一只小猫让人觉得可爱 → cute（可爱的）|illustration
coach|coach|把 coach 放到场边观察、指导训练的人身上。|网球场上，大人拿球拍示范站姿和挥拍，旁边年轻球手停下来观察。把带别人练运动的这一位叫 coach。|示范挥拍、纠正动作的人 → coach（教练）|illustration
engine|engine|把 engine 想成能量转换后带动机器的核心。|汽车前盖掀开，修理者弯向里侧的许多管和金属装置。用给汽车提供动力的那组部件记。|车头盖下面驱动汽车的装置 → engine（发动机）|illustration
law|law|把 law 想成社会成员需要遵守的正式规则线。|法庭上法官居高坐在桌后，双方分别陈述。做裁决依据的是社会共同遵守的条文。|裁判根据来处理争议的规则 → law（法律）|illustration
bill|bill|把两个 l 想成账单两侧的列线。|用餐后，盘边站着服务员并递出一张纸，客人手摸向钱包。纸上列出该付的款项。|吃完饭等服务员送来的付款单 → bill（账单）|illustration
should|should|把 should 想成依据道理或建议指向的一条合适路。|孩子坐在自行车上，旁边大人蹲下一手递出头盔。用 You should wear this 来表达「为了安全，你应该戴上它」。|按安全道理说应该怎样做 → should（应该）|illustration
perfect|per · fect|per 想成“完全”，fect 想成“做”。|人物把蛋糕摆到案板中央，上面的白色奶油、红果和边缘纹样都完整整齐。借结果和预想一样、几乎挑不出瑕疵记。|蛋糕的外形和装饰都做得好 → perfect（完美的）|illustration
southwest|south · west|south 是“南”，west 是“西”。|地图上有方向标，行走者靠小图的左下，北朝上时这一象限偏南也偏西。|south（南）+ west（西）→ southwest（西南方）|illustration
weekly|week · ly|week 是“一周”，-ly 表按此周期。|购物车里装着菜、饮料和其他日用品。把这次集中采购想成每隔七天做一次的日常安排。|week（一周）+ -ly（每隔该时段）→ weekly（每周的）|illustration
kill|kill|把 kill 的两个 l 想成生命路线被截断的两道栏杆。|结霜的菜地上，有的叶还绿，有一株已经枯垂。借冻坏的一株理解低温可使植物死亡。|霜冻让一株作物无法继续生长 → kill（使死亡）|illustration
curtain|curtain|把 curtain 想成沿窗前轨道拉拢的布面。|卧室里人把一大块蓝布沿窗边拉动，分开时有光，拉上时遮暗。用挡在窗前可开合的布来记。|沿窗边滑动、挡光的悬布 → curtain（窗帘）|illustration
pull|pull|把两个 l 想成握住绳索后朝自己回收的两臂。|孩子往前走，手中绳连着身后的玩具车，车跟他同向动。看绳子受手的力量、把车牵来。|握住绳子把车向自己这边带 → pull（拉）|illustration
traffic|traffic|把两个 f 想成道路上来往的两股车流。|从街中看过去，两辆公共汽车、几辆小车和骑车的人挤在同一路段。用道路上车辆与行人的流动记。|街道上来来往往的一群车和人 → traffic（交通）|illustration
toward|to · ward|to 指“向”，ward 进一步标明方向。|草坪上小狗抬脚奔来，对面人张开双手。东西正靠近什么，就用 toward 指出运动方向。|小狗向张开手的人跑 → toward（朝向）|illustration
planet|planet|把 planet 想成沿恒星周围轨道运行的球体。|深色太空中有一个发光的太阳和几个边缘被照亮的球体。把像地球这样绕恒星转的天体归到 planet。|在太阳光下转动的球状天体 → planet（行星）|illustration
traditional|tradition · al|tradition 是“传统”，-al 表相关。|长辈和孩子坐在同一张草垫上，把同种草条编成篮。示范的手法能从年长一代传给年轻一代。|tradition（传统）→ traditional（沿用传统的）|illustration
software|soft · ware|soft 想成“不属硬件”，ware 想成可用的一类东西。|电脑屏幕上的小图按功能分布，边上有工具条，人物用设备编辑画面。把安排这些功能、运行在机器上的程序叫软件。|soft + ware → 电脑里供操作的程序 software（软件）|illustration
shall|shall|把 shall 放到一起商量行动的对话起点。|门开时，下雨的屋外和温暖的屋内同时在画中。可以借两人商量的场景造句 Shall we close the door?。|Shall we ...? → 要不要一起做某事|illustration
basket|basket|把 basket 想成交织细条围成的盛物空间。|圆圆的编织容器上伸着一根提梁，苹果堆在里面，手可以从上方提它。|有提梁的编织容器 → basket（篮子）|illustration
thief|thief|把 thief 放到未经许可拿走别人财物的那个人身上。|摊前顾客正看别处，一位男子的手伸向她挎着的包。把会未经允许偷拿东西的人叫 thief。|趁顾客留意别处伸手拿东西的人 → thief（小偷）|illustration
web|web|把 web 想成许多内容用链接织成一张网。|地球周围围着多台屏幕，人物用本地屏幕打开页面，可从一处接到另一处。借跨地方连起来的页面想万维网。|从各处设备浏览相连网页 → web（万维网）|illustration
employee|employ · ee|employ 是“雇用”，-ee 指接受该动作的人。|面包店里穿围裙的人在柜台接待，身后另有同事整理面包。以店主角度看，在店里受雇工作的是 employee。|employ（雇用）+ -ee（接受动作的人）→ employee（雇员）|illustration
railway|rail · way|rail 是“钢轨”，way 是“道路”。|列车车轮在两道平行钢轨上前进，横排枕木固定轨距。看列车必经的线路。|rail（轨）+ way（路）→ railway（铁路）|illustration
pot|pot|把 pot 的 o 想成较深的锅口。|锅里炖着蔬菜，左右有可握的提耳，下供炉火，上方能蒸出白气。用能盛一锅汤一起加热的器物记。|炉上煮汤的深容器 → pot（锅）|illustration
kilometre|kilo · metre|kilo 是“一千”，metre 是“米”。|乡间小路从骑车人脚下延到山丘后，前进的路程适合用千米来报。|kilo（千）+ metre（米）→ kilometre（千米）|illustration
milkman|milk · man|milk 是“牛奶”，man 是“男子”。|穿整洁衣服的送奶人提着一架瓶子来到屋门，把一瓶移到门阶上。用固定给住户送奶的男子认词。|milk（牛奶）+ man（人）→ milkman（送奶工）|illustration
flight|flight|把 flight 接到 fly 的空中移动路线，镜头圈住一次。|画中从飞机内部看，乘客坐成两列，空乘人员检查上方的行李格。用这架客机承担的这一次飞行记。|fly（飞）→ flight（一次飞行、班次）|illustration
cause|cause|把 cause 放到结果箭头的起点。|人伸手指向接缝下方，水滴从那处落到下方已经积水的地面。漏的地方解释积水为什么发生。|管子接缝漏水，造成地面积水 → cause（原因）|illustration
knowledge|know · ledge|know 是“知道”，ledge 借作储存的架子。|大人指向树上的鸟给小孩看，小孩从跟随观察中认出动物。用通过观察和学习知道的内容记。|know（知道）→ knowledge（知识）|illustration
order|order|把 order 想成混乱卡片排回有规律的一列。|人物把碗逐一放上架，颜色和大小相近的器皿一件件排开。用各东西前后按一定方式排放来记。|让碗按顺序排到架上 → order（顺序）|illustration
ground|ground|把 ground 想成脚下承托站立、行走的表面。|孩子蹲在毯子旁，两手压到最下方的泥土上。看身体和其他东西都由哪一块地面撑住。|铺毯子前能摸到的泥土地面 → ground（地面）|illustration
lorry|lorry|把 lorry 与 truck 接到同一辆载货车，记英式叫法。|蔬菜市场门外停着一辆大车，后舱开着，能看见一摞摞货箱等着卸。用专门运货的车来记。|能从后厢卸出木箱的大货车 → lorry（卡车）|illustration
ireland|ire · land|land 是“土地”，把前半段连到爱尔兰地图。|两位骑行者停在白屋旁，背后是绿色草坡、陡峭海岸和浪。可把这类爱尔兰大西洋沿岸风景和国家名连在一起。|绿地延伸到大西洋悬崖 → Ireland（爱尔兰）|illustration
hurry|hurry|把两个 r 想成急促重复的脚步。|人朝已开车门的公交跑，外套飘在身后，两腿迈开。用晚一步可能赶不上，就赶紧动身记。|赶在车门关前快跑几步 → hurry（赶紧）|illustration
nail|nail|把 nail 放到手指最前端坚硬小片的位置。|一只手平放，另一手拿小刀具朝其指尖硬片按过去。专指能剪短的指尖外层。|指甲刀正在修剪的硬片 → nail（指甲）|illustration
stomach|stomach|把 stomach 放到消化路线中食物暂存、搅拌的袋状部位。|孩子拿人体模型，橙红色消化器官在食管下、肠道上。看食物从食管进到的袋状位置。|食管下面接收食物的器官 → stomach（胃）|illustration
pie|pie|把 pie 想成把馅封进面皮、再切开分享的食物。|桌中央是有烤酥外皮的圆馅饼，取掉一角后看到中间橙色的填料。用上下外皮里有馅来辨认。|烤壳包住一整圈馅料 → pie（馅饼）|illustration
hairstyle|hair · style|hair 是“头发”，style 是“样式”。|镜前的人和镜中的短发样子都清楚，另一人站在后方帮她整理。看头发最后留成怎样的外形。|hair（头发）+ style（样式）→ hairstyle（发型）|illustration
workbook|work · book|work 想成“做练习”，book 是“本”。|孩子面前摊开一册带形状图案和空格的书，手握笔在其中作答。用专供动手练习的书来记。|work（要做的练习）+ book（书）→ workbook（练习册）|illustration
type|type|把 type 想成按共同特征放置物品的分类格。|糕点铺的几个篮子分开摆着圆包、长条包和扁圆饼。都属面食，还能按形状与做法分成不同类型。|圆包和长条包是不同类别 → type（类型）|illustration
adjective|ad · ject · ive|ad 想成“加到旁边”，ject 想成“放”，联想放到名词旁描述性质。|大人把几个外形、表面不同的石头拿给孩子摸。可以用 smooth 或 rough 表示石头怎么样；这样的词是 adjective。|说明石头光滑或粗糙的词 → adjective（形容词）|illustration
skin|skin|把 s 想成弯曲轮廓，把 skin 整体想成紧贴身体的外衣。|人物站在镜前，把乳霜抹在裸露的前臂，手指沿手臂表面移动。看乳霜直接接触的一层。|涂乳霜时摸到的身体外表 → skin（皮肤）|illustration
decide|de · cide|de 联想“分开”，cide 联想“切”，把犹豫的分支切掉。|两人站在林间岔口，看着各自伸出去的小路，其中一人把手指向其中一条。用从两个选项确定一个去处来记。|在岔路口选定要走的那条 → decide（决定）|illustration
painful|pain · ful|pain 是疼痛，-ful 想成“充满”。|人坐在阶梯，脱鞋后两手托脚踝，皱眉低头。用触到脚踝就会痛的状态记。|pain（疼痛）+ -ful（有这种感受）→ painful（疼痛的）|illustration
theirs|their · s|their 是“他们的”，末尾 s 想成把后面的物品一起打包。|几个人分别抓着风筝线，空中有两只不同的风筝。若指两位孩子共同的风筝，可以说 That one is theirs。|不用重复名词，直接说那是他们的 → theirs（他们的）|illustration
playground|play · ground|play 是玩耍，ground 是场地。|孩子们在学校旁的沙地区摆荡秋千、爬滑梯。用专门给儿童摆设施游玩的空地来记。|play（玩）+ ground（场地）→ playground（儿童游乐场）|illustration
loud|loud|把 ou 想成张圆的嘴，声音一下冲得很远。|大鼓被敲时旁边画着短放射线，另一人转身用手捂住耳朵。用让人在远近都听得明显的声音记。|鼓声响到旁人需要捂耳 → loud（响亮的）|illustration
shout|sh · out|out 是向外，联想把声音猛地往外送。|两位徒步者隔了一段河岸，近处人物把手围在嘴边，朝远处发声。为让远处的人听见而大声叫。|隔着一段路，对远处大声喊 → shout（喊叫）|illustration
beside|be · side|side 是侧边，把自己放在侧边。|蓝门正面留下走人的空间，一双雨靴摆在门边左侧。用紧靠着侧边的位置来记 beside the door。|靴子在门的一侧旁边 → beside（在……旁边）|illustration
knee|knee|把弯折的 k 想成腿的关节，抓住整词形状。|人物坐在岩石上，双手扶住弯折的腿前面，那里连接大腿和小腿。用腿弯起时凸出的关节认。|大腿与小腿之间能弯折的关节 → knee（膝盖）|illustration
tie|tie|把 t 想成两根带子交叉，i、e 顺势绕出一个结。|人把绳绕过木柴堆，用两手拉住两端，准备收出结。看把分散的柴捆在一起的动作。|用绳绕木柴再打结 → tie（系、捆）|illustration
including|in · clud · ing|in 是里面，clud 联想“关拢”，-ing 把动作展开。|篮内已经有苹果、香蕉和其他水果，一只手又往篮里放橙子。说 including oranges 时，把橙子算在一篮之内。|include（把一项算入）→ including（包括）|illustration
spelling|spell · ing|spell 是逐个拼字母，-ing 表示这项活动。|孩子跟大人看一张苹果图，图旁的小方块按顺序摆开。借可把这些方块当字母、按 a-p-p-l-e 排出来来记。|spell（拼写）+ -ing → spelling（拼写）|illustration
korean|korea · n|Korea 是韩国，-n 把地名接到人和事物上。|几人穿着传统样式的衣服，围着低桌在木屋檐下吃饭。借韩服和传统庭院相配的场景记。|Korea（韩国）+ -n（相关）→ Korean（韩国的）|illustration
indian|india · n|India 是印度，-n 把国家名变成描述标签。|人物把食物舀入桌上的几只盘，远处能认出泰姬陵的白色圆顶。借印度地标提示料理的地域联系。|India（印度）+ -n（有关）→ Indian（印度的）|illustration
mind|mind|把 mind 想成脑中的小房间，念头在里面走来走去。|孩子托着脸比较画纸上的拼片，头上画了不同色块与轮廓。借头脑里比较每种可能的形状来记。|在脑子里推想该放哪一片 → mind（头脑）|illustration
tiny|tiny|把 tiny 想成只能放在指尖看清的小点。|鲜绿的小动物刚好停在人的指尖，下方手指远比它宽。利用手指的尺寸作为比较。|小到一根手指就托得住 → tiny（极小的）|illustration
backpack|back · pack|back 是背部，pack 是包。|林间步道上的人背着黄色储物包，两根肩带把重量交给肩，而不是提在手里。|back（背部）+ pack（包）→ backpack（双肩背包）|illustration
quiz|quiz|把问号般的 q 想成老师突然抛来的小问题。|老师举着行星图，桌前人都举手准备迅速回答。用课上问几道短题检查记得多少来记。|看图回答老师的简短测试 → quiz（小测验）|illustration
cartoon|car · toon|car 是车，toon 联想“动”，想象画里的车突然动了。|电视里有画出来的企鹅和海面，孩子们坐在前面看。认出角色是用绘画让它们动起来。|屏幕上会动的图画故事 → cartoon（动画片）|illustration
naughty|naught · y|naught 联想“闹”，-y 表示带这种样子。|小孩躲在椅边动坐垫，身后大人还没转身发现。借瞒着大人做小恶作剧想 naughty。|趁大人转身动了坐垫 → naughty（淘气的）|illustration
elevator|elevat · or|elevat 联想 elevate“升高”，-or 是执行装置。|两扇金属滑门打开，有人和行李站在亮起的轿厢里面。用不用迈楼梯、整个小房间上下移动的装置认。|箱式轿厢载人和物上下楼 → elevator（电梯）|illustration
final|fin · al|fin 联想“终点”，-al 把它变成描述。|靠门一边已经叠好几只搬家箱，人物还在给前面这一只贴胶带。可把收完它的一刻看作最后一步。|封完眼前这一箱就收工 → final（最后的）|illustration
melon|melon|把 melon 的两个圆润音节联想成一颗圆滚滚的甜瓜。|木板上有厚皮整圆果切去一半，橙色果肉围着中间的籽，还切出一瓣。|厚皮、橙肉、中间成团的籽 → melon（甜瓜）|illustration
well-known|well- · known|well 是充分地，known 是被人知道的。|人物一走出建筑，许多人把本子和相机伸向她，说明不少人认得她。用走到公共场合总有人知道是谁记。|well（充分）+ known（被认识的）→ well-known（著名的）|illustration
chef|chef|把 chef 联想“掌勺”，用高帽大厨锁定整词。|穿白衣高帽的人在厨房操作台前摆菜，后面还有锅具和其他工作人员。用专业厨房里负责做菜的人记。|在职业厨房指挥和料理食物的人 → chef（专业厨师）|illustration
actually|actual · ly|actual 是实际的，-ly 表示从实际情况来说。|有人举起一块像巨石的物体，身边的人惊讶。可以借这幅夸张图区分看起来很重和实际可能很轻，用 actually 引出真实一面。|看似石头，实际上也许很轻 → actually（实际上）|illustration
towel|towel|把 towel 想成洗澡后裹在身上的吸水布。|泳池旁的人拿一条白布按在湿头发上，布吸掉刚上岸残留的水。用来擦干身体的布。|拿来吸干头发上水分的布 → towel（毛巾）|illustration
toe|toe|把 t 想成脚伸出的端点，o、e 像挤在前端的小趾头。|孩子赤脚靠沙地坐，沙黏在脚前端分成几小段的部位。脚尖其中一根是 a toe。|脚前端一根能拨动细沙的脚趾 → toe（脚趾）|illustration
human|hu · man|man 提示人，把整个词锁定为“人类这一类”。|桌面两只手并排，一只长着皮肤和指甲，另一只由金属关节组成。用第一只指人的身体特征。|有皮肤的人的手与机器手对照 → human（人的）|illustration
peace|peace|联想 piece“一块”，把碎裂的关系重新拼成完整一块。|原来站在栅栏两侧的人隔着栏杆握手，身后的人群也安静站着。用双方以握手结束对立来记。|双方愿意握住手、不再对立 → peace（和平）|illustration
wave|wave|把 w 想成上下起伏的水面，字形就是小海浪。|一排水向沙滩推进，前端卷高并崩出白色泡沫。抓住水面隆起后滚过来的形状。|滚向海岸、顶上翻白花的一阵水 → wave（海浪）|illustration
hit|hit|把 i 想成钉子，t 想成横落下来的锤头。|球拍还握在球员手里，球刚飞向铁网，附近带有表示冲击的线。用球拍与球接触、使球改变方向的动作记。|挥拍把球击出去 → hit（击打）|illustration
lift|lift|把 l 想成直立的杠杆，将低处的东西往高处抬。|一人双手托着大纸箱从较低位置举向高架，另一人手已抬起准备扶。观察箱子上升的过程。|用双手把箱子往高搁板抬 → lift（举起）|illustration
appointment|ap · point · ment|point 是一个点，-ment 表示安排；联想在日程上点定时间。|人物走进诊室，穿工作衣的人已在门边迎接，里面有一张等着使用的椅。借约好在某个时间来看诊记。|提前约定时间到诊室 → appointment（预约）|illustration
penny|penny|把 penny 想成掌心里最不起眼的一枚英国小硬币。|孩子用指尖捏一小枚硬币，手下是猪罐的投币缝，桌上还散着同类硬币。借这枚日常零钱记 penny。|一枚能投进储蓄罐的小硬币 → penny（便士）|illustration
jam|jam|把 a 想成张口，m 像黏稠果泥，联想抹面包的甜酱。|吐司在盘子里，上面抹着一层浓红物，罐旁放着几颗草莓。看水果熬成之后能抹在面包上的形态。|把草莓做成可涂的甜酱 → jam（果酱）|illustration
normally|normal · ly|normal 是正常的，-ly 表示按这样的方式。|一个人提包沿平常的湖边路去办公楼。把每天通常按同一路线、同一时间出门记作 normally。|normal（平常的）+ -ly（方式）→ normally（通常）|illustration
pound|pound|把 pound 和英镑符号 £ 放在同一个钱包格里。|摊主把一袋称过的水果交给顾客，台面还能看到价钱交易。用市场付钱的例子记货币 pound。|在英国为一袋水果付若干英镑 → pound（英镑）|illustration
goal|goal|把 goal 想成球门，努力就是把球送进门里。|泳道最远处放着一个奖杯，泳者从近端看向那里。用知道自己要达到的那个点来记 goal。|朝远端奖杯所在的目标前进 → goal（目标）|illustration
push|push|把 p 想成手掌抵住物体，sh 像使劲呼气。|顾客用双手顶在购物车把手上，购物车滚向前。看手从身后施力，让车远离自己身体。|从后面把购物车推前 → push（推）|illustration
theatre|theatre|把 theatre 想成帷幕拉开的一整座观演大厅。|许多人坐成整齐的行列，前面红幕掀开，演员在台上表演。整个供演出与观赏的建筑可以叫 theatre。|有舞台和成排观众座的场所 → theatre（剧院）|illustration
denmark|den · mark|mark 是标记，den 联想“丹”，在地图上给丹麦做标记。|港边停着成排彩色房屋，车旁旗上有红底白十字。用哥本哈根港滨与丹麦国旗一起认出国家。|红底白十字旗提示 → Denmark（丹麦）|illustration
eighth|eigh · th|eigh 提示 eight 八的开头，-th 是序数尾巴。|从已经要滑下去的孩子往后数，沿梯子数到地上。排在地面队伍中撑橙伞的孩子是第八位。|eight（八）→ eighth（第八）|illustration
luckily|luck · i · ly|luck 是好运，变成副词时联想“带着好运”。|墙根的花盆刚跌碎，行人已经走过落点、回头看。借花盆摔下却没砸到人记「幸好」。|花盆落下来，幸好人已走过 → luckily（幸好）|illustration
lovely|love · ly|love 是喜爱，-ly 在这里形成形容词，联想让人心生喜爱。|人俯身靠近窗台边一束黄花，太阳照亮花瓣，脸上带笑。用既美丽又让人喜欢的花记。|花的样子让人愿意停下来欣赏 → lovely（美丽动人的）|illustration
exit|ex · it|ex 提示向外，把 it 想成小门，顺着标牌往外走。|室内观众朝敞开的明亮门口流动，几个人已到外面。看用来离开建筑的这个开口。|从里面走出去的门 → exit（出口）|illustration
race|race|把 race 想成起跑线上的一排人同时冲出。|跑道上好几个人一起向终点冲，领先者已经撞上红带。所有选手比的是谁先到。|先冲过终点的人胜出 → race（速度比赛）|illustration
although|al · though|抓住 though“虽然”，把 al 想成加重语气的开场。|天上有浓重雨云，地上水光明显，人物却撑伞继续沿路走。把「虽然下雨」和还往前走的动作放在同一句。|虽然雨很大，他仍继续走 → although（虽然）|illustration
avoid|a · void|void 是空处，联想给危险留一块空地，不去碰它。|孩子看见地毯上散落的玩具，抬脚从旁边跨过去，脚没踩在玩具上。用故意绕开风险来记。|抬脚绕开地上的小物 → avoid（避免）|illustration
entrance|entr · ance|entr 联想 enter 进入，-ance 联想供进入的通道。|几个人顺台阶朝建筑大拱门去，门开向内部走廊。看从外开始进入的地方。|enter（进入）→ entrance（入口）|illustration
shy|shy|把 sh 想成小声说“嘘”，害羞的人不敢大声开口。|小孩躲在大人腿后，只探出一边脸看靠近的人，其他小孩已蹲下准备招呼。用不好意思上前的样子记。|见人先躲到熟悉的大人身后 → shy（害羞的）|illustration
lemon|lemon|把 lemon 想成切开后让嘴巴缩成一团的黄果子。|砧板上一整只黄色长椭圆果、一半切面呈放射分瓣，旁边还掉了小籽。用鲜黄外皮与切片记。|切成半边后有黄色放射果瓣 → lemon（柠檬）|illustration
laptop|lap · top|lap 是坐着时的大腿上方，top 是顶部。|人物坐在沙发，把有键盘和折起屏幕的电脑直接放膝上使用。看它不像台式电脑必须架在桌上。|lap（膝上）+ top（上面）→ laptop（笔记本电脑）|illustration
forever|for · ever|for 联想持续，ever 是始终，时间一直往后延伸。|树下两个人并肩站着，身后有一条没有起止头的横八字。用无终点的环形线表现永远。|没有可数完的终点 → forever（永远）|illustration
dentist|dent · ist|dent 提示牙，-ist 是专门做这件事的人。|口腔患者靠在可倾斜的椅子上，医护持小镜和工具，在灯下查牙。用专门诊查牙齿的人记 dentist。|dent（牙）+ -ist（专业人员）→ dentist（牙医）|illustration
lock|lock|把 o 想成锁眼，拧钥匙后门被扣住。|门前的人把手放到把手下面的锁芯，另一臂垂着购物包。借转动钥匙后，门先固定住不能推开来记。|转钥匙，扣住门使其打不开 → lock（锁上）|illustration
curly|curl · y|curl 是卷曲，-y 表示有这种样子。|人坐在镜前，头发从根部到发梢形成许多小弯圈，镜中也能一眼看到。|curl（卷曲）+ -y（有此特征）→ curly（卷曲的）|illustration
nervous|nerv · ous|nerv 提示 nerve 神经，-ous 表示处于这种状态。|背着包的孩子站在敞开的教室门边，双手握带、脚还没迈进去。借临进新教室之前心里紧张来记。|手紧抓肩带，进门前心里不安 → nervous（紧张的）|illustration
practice|practice|把 practice 想成把同一个动作一次次做熟。|孩子抱吉他坐着，老师俯身看他如何按弦，另一只手仍停在琴面边。靠反复操作让动作熟练。|在老师指导下重复按弦和弹奏 → practice（练习）|illustration
roof|roof|把两个 o 想成屋里的人，最上面的一层遮住风雨。|红瓦斜面接住打下来的雨，屋内窗边的人还是干的。看正顶在墙与室内上方、把雨带走的部分。|瓦面遮雨，位于房间最上方 → roof（屋顶）|illustration
narrow|n · arrow|arrow 是箭，前面挤来一个 n，联想通道只容一支箭穿过。|两人从石墙之间的通道擦身而过，双方都把身体朝侧旁缩。看两边墙之间的距离不多。|小巷窄到会车要侧身 → narrow（狭窄的）|illustration
anymore|any · more|any 是任何，more 是更多；和否定搭配，连多一次也没有。|地上摆着两种玩具，一边是没有人在用的小车，一边是孩子正在拼的图。可以说 He doesn’t play with the car anymore，表示旧活动现在不再做。|以前会玩，现在不再玩 → anymore（再也不）|illustration
ill|ill|把两个 l 想成床边吊瓶支架，i 像躺着的人旁的药瓶。|床上的孩子盖着被子，嘴边含着体温计，床边放了一杯热饮。|把 ill 和 feel 一起记成 feel ill。图中孩子躺着量体温，就是身体不舒服的样子。ill 加 -ness 就是表示患病状态的 illness。|illustration
stone|stone|把 stone 想成握在手里沉沉硬硬的一块。|湖边满是圆石，一只手从岸边捡起一枚灰色的。|看手里那枚硬而光滑的东西，记住 a smooth stone 是一块光滑的石头。把岸边很多块一起指给别人看，就用复数 stones。|illustration
bristol|bristol|把 Bristol 当城市名整体记，配一张悬索桥明信片。|吊桥横跨陡峭的峡谷，桥下沿水道能看到一片建筑。|用峡谷上的悬索桥做地标，记住英国城市 Bristol。提到那一带的克利夫顿悬索桥，可把 Clifton 和 Bristol 一起记。|illustration
birth|birth|把 birth 联想成新生命第一次来到世界的那一刻。|病床上的母亲把襁褓抱在怀里，一位医护人员俯身看着。|图里的宝宝是刚来到世上的人。be born 表示出生，birth 是名词，用 the birth of a baby 就能把这个事件说出来。|illustration
tenth|ten · th|ten 是十，-th 把数量变成排序位置。|一长列跑者沿湖边小路奔跑，右侧有彩带。|借这列跑者练顺序，从最前面的跑者一路往后数，排到第十位就叫 tenth。把 ten 接上表示序数的 -th，即可记住。|illustration
calendar|calendar|把 calendar 想成把一天一个格连续排开的时间表。|女子把物品放进背包，墙上挂着按格排列日期的月历。|收拾行李前先看墙上的 calendar，圈出的日期能提醒你哪天出发。看见一格格日子，就想到日历这个用途。|illustration
comb|comb|把 m 的竖笔画想成一排梳齿，末尾 b 不发音。|女孩在镜子前把一把有密齿的梳子插进头发。|看那些齿穿过头发，把 comb 和梳理的动作连起来。a comb 指手上的工具，comb your hair 就是用它梳头，词尾 b 不发音。|illustration
golf|golf|把 o 想成小球，l 想成球杆，把球送进地上的洞。|男子俯身握着细长球杆，小白球停在草地的洞口附近。|把 golf 和这个目标连起来记，球杆把小白球送进草地上的洞。play golf 指打高尔夫球，a golf club 在这里指球杆。|illustration
noisy|nois · y|nois 提示 noise 噪音，去掉 e 接 -y 表示充满这种声音。|洗衣机周围画着抖动线，站在旁边的女子捂住耳朵。|noise 是听到的噪声，去掉末尾 e 再加 -y 就成 noisy。图里洗衣机吵到人捂耳朵，正好记 a noisy washing machine。|illustration
bench|bench|把 bench 想成几个人并排坐的一条长木板。|湖边两人分别坐在同一条长凳的两端，中间还空着。|看这条能让几个人并排坐的长凳，记 a bench by the lake。两人坐得很远，仍然是在同一条 bench 上。|illustration
secret|secret|把 secret 想成锁进小盒子、只给少数人看的消息。|女孩把一束小花藏在背后，门口的人只能看到她的正面。|从门口那位的视角想，小花被女孩的身体遮住，还没被看到。秘密可以说 a secret，想把这个惊喜藏住就说 keep it secret。|illustration
rise|rise|把 rise 想成早晨太阳从地平线慢慢往上爬。|热气球已经离开草地，地上的人抬头看着它。|目光跟着气球从草地移到天空，把 rise 和「往高处去」连起来。The balloon rises 就是气球自己升起来。|illustration
sir|sir|把 sir 放进学生举手、礼貌称呼男老师的画面。|前台的一位工作人员正与拎着旅行包的男士对话。|想象前台礼貌地问男士 Can I help you, sir? 把 sir 记成可直接对男士使用的礼貌称呼。|illustration
wind|wind|把 w 想成被吹得起伏的绳子，空气流过却看不见。|秋叶斜飞，一顶帽子吹离了头，孩子伸手想抓。|wind 虽然看不见，帽子和树叶却一起飞了起来。The wind blew my hat away 一句就能把看不见的风和图中看得见的后果连起来。|illustration
thai|thai|把 Thai 和 Thailand 泰国的前半部分放在一起记。|女子面前摆着饭菜，河边远景有尖顶庙宇。|沿着画里的餐桌来记 Thai food 是泰国菜。Thai 写时首字母大写，见到 Thailand 也能想起两者都指向泰国。|illustration
suppose|sup · pose|pose 是摆放，联想先把一种可能摆到脑中。|穿外套的人站在窗边，手里拿着伞，窗外压着乌云。|根据窗外的乌云作一个还需证实的判断，I suppose it will rain。把 suppose 记成「我推测、我想」，就能顺着这个动作说出句子。|illustration
wood|wood|把两个 o 想成木头截面上的一圈圈年轮。|木匠正在刨一条板材，旁边能看到原木的年轮和一桌刨花。|从圆木到板材再到刨花，形状变了，材料还是 wood。wooden 是形容词，木板做成的桌子可以叫 a wooden table。|illustration
private|priv · ate|priv 提示“个人的”，联想一扇只由主人掌握钥匙的门。|高篱笆和关着的院门围出一个院子，有人在里面躺着休息。|把视线停在院门上，门里是住户自己使用的地方，所以叫 a private garden。privacy 则是想保有这份私人空间的「隐私」。|illustration
million|million|用 one million 等于一百万，把六个零装进一个大箱。|从高处往下看，广场和通向远方的大街上挤满了人。|用广场的人群感受大数，再把 a million 准确记成 1,000,000。图帮你想象数量级，真正写数时要数清 1 后面的六个零。|illustration
silly|silly|把 silly 联想成做完傻事后不好意思地笑。|人物拎着浇水壶，水从壶嘴漏到脚边，鞋旁地板上已经积了一摊。|想想忘了看壶嘴就拎着水壶走，把地板洒湿，可说 That was a silly mistake。silly 常用来形容这种有点糊涂的做法。|illustration
repair|re · pair|re 想成重新，pair 是配成一对，坏掉的两端重新配好。|男孩把玩具车翻过来，拿工具对着车底，旁边放着一只拆下来的轮子。|看小车本来不能正常跑，再看孩子动手把它恢复能用，这个动作就是 repair。记住 repair a toy car，下次也能换成 repair a bike。|illustration
shut|shut|把 sh 想成收声，把门一合，外面的声音也被挡住。|窗外是雨，女子伸出两只手，把两边的窗扇往中间合。|把两扇窗在眼前合拢，记 shut the window。过去也可以说 She shut the window，shut 的原形和过去式写法相同。|illustration
myself|my · self|my 是我的，self 是自身，两块都指回说话的人。|女子对着镜子擦脸，镜里是与她做同样动作的自己。|如果是图中人开口，她可用 I can do it myself，强调自己来做。my 和 self 连起来，就把动作指回说话的「我」。|illustration
already|al · ready|ready 是准备好，联想事情早就做好，问时已经就绪。|女子拿着一叠衣物，门边的置物架上已经排好了几只包。|想象有人问包收好了没，她能指着架子回答 The bags are already packed。already 把「收拾好」放在问话之前。|illustration
medicine|medicine|把 medicine 想成药箱里能帮助身体恢复的小药片。|药柜前，穿白大褂的人拿着药瓶，正给来访的人递东西。|看手中的小瓶，记 take medicine 是服药。medicine 和 medical 是词族，前者在图中指药，后者可用来形容诊疗相关的物品或服务。|illustration
closed|close · d|close 是关上，-d 表示关好后的状态。|孩子的手按在两片玻璃门交接处，门扇合在一起。|把 close the door 的动作做完，得到 The door is closed。图中两片门合拢的样子，帮你记住 closed 描写关着的状态。|illustration
learning|learn · ing|learn 是学会，-ing 把逐渐学会的过程展开。|大人和孩子坐在一桌彩纸前，大人做折纸，孩子看着也动手。|把 learn 看成从不会到会，learning 则把这一过程拉长。图中孩子一边看一边折，正好记 learning to fold paper。|illustration
fishing|fish · ing|fish 是鱼，-ing 在这里联想获取鱼的活动。|有人坐在湖边握着钓竿，竿弯成弧形，一条鱼跃出水面。|fish 是鱼，也能作动词指捕鱼。把竿尖到水面的线连起来想，go fishing 就是去钓鱼。|illustration
kick|kick|把 k 两条斜笔画想成抬起又踢出的腿。|草地上男孩抬脚向前，小球已经离开脚，另一人迎面等球。|盯住脚与球短暂接触的动作，再看球离开脚的方向，记 kick the ball 就是用脚把球踢出去。|illustration
certain|certain|把 certain 想成答案上盖下一个不犹豫的对勾。|女孩伸手指向柜子，柜门半开，能看见里面露出的一只玩偶。|如果在找那只玩偶，看见它露出来就能说 I’m certain it’s in the cupboard。certain 表示心里很确定。|illustration
department|de · part · ment|part 是部分，de 联想分开，-ment 把分出的部分变成单位。|玻璃隔间里一组人围着桌子工作，隔间外还有别的办公空间。|把 part 的「一部分」联想到公司里的分工。图中一组人占一块办公区，负责同一类事务的单位就是一个 department。|illustration
necklace|neck · lace|neck 是脖子，lace 是带子，联想围在颈上的装饰带。|女子双手伸向脖子两侧，胸前垂着细链和小吊坠。|neck 是脖子，lace 可帮你想起细带。把绕颈的链和胸口的吊坠一起看，就记住 necklace 是戴在脖子上的项链。|illustration
corner|corner|把 corner 想成两条边相遇，走到这里就要拐。|靠墙的椅子和小灯摆在两面墙交接的位置。|顺着两面墙走，走到它们相遇的点就是 corner。a chair in the corner 就是图中那张摆在角落的椅子。|illustration
soft|soft|把 soft 想成手掌一压就陷下去的枕头。|一只手按进绿色坐垫，手掌下面压出明显的凹痕。|把自己手掌放到图里的坐垫上想，一压就陷下去的触感就是 soft。soften 里的 -en 表变化，可以用来表示变软或让东西变软。|illustration
ordinary|ordin · ary|ordin 联想按顺序排好，-ary 表示这种样子；没有特别跳出来。|桌面上是普通纸盒、杯子和一碗水果，盒上没有醒目的花纹。|拿图里这个常见的纸盒来记 an ordinary cardboard box。ordinary 描写平常、处处可见的东西。|illustration
gun|gun|把 g 想成握把，整词锁定带握把和枪管的武器。|参观者站在展柜前，柜里横放着长枪，能看到枪托和枪管。|沿着图里的枪托看到细长的枪管，记 a gun on display 是展出的一支枪。gun 是这里所示这类物品的通称。|illustration
care|care|把 care 想成一双轻轻捧住易碎东西的手。|老人盖着毯子坐在椅上，旁边的人把杯子送到他手边。|把递杯子和盖毯子连成照料某人的动作，记 take care of someone。care 就是图中这些照顾人的举动。|illustration
finger|finger|把 finger 想成手掌边伸出的五根灵活小工具。|一只手伸出一根手指，指尖正要碰到枝头的桃子。|跟着伸出去的那一根看，finger 指一根手指，fingertip 则把范围缩到马上要碰到桃子的指尖。|illustration
worry|worry|把 worry 想成脑里绕来绕去、怎么也停不下的线。|窗里的人托着脸看向围墙，墙顶有一只猫在走。|顺着窗里人的视线看到猫脚下窄窄的墙顶，想一句 I worry it might fall。worry 就是想到可能出问题而担心。|illustration
fashion|fashion|把 fashion 想成橱窗不断换装，人群也跟着换。|镜前的人穿着红色外套，旁边陈列着搭配好的衣物。|看镜前试穿时整套衣服怎么搭，记 fashion 是流行的穿衣风格。fashion 加 -able 得到 fashionable，可以形容正流行的搭配。|illustration
ship|ship|把 i 想成桅杆，整词放在能载大货箱的海上船体上。|大货船驶过港湾，甲板堆满集装箱，旁边有几艘小船。|用集装箱和两旁小船作对比，最能载货的那艘是 a cargo ship。ship 延伸作动词，还可表示把货物发运出去。|illustration
slipper|slipp · er|slipp 联想 slip 滑入，-er 是物件，脚一滑就进鞋里。|女子坐在沙发边，一只脚套在拖鞋里，另一只拖鞋放在脚旁。|记 slip 有滑动的感觉，想象不系带就把脚滑进去，得到 slipper。图中一双拖鞋可以说 a pair of slippers。|illustration
badly|bad · ly|bad 是糟糕，-ly 表示做事的方式或状况。|蛋糕从模具里碎落，桌上散着蛋糕屑，做蛋糕的人双手捂脸。|同图练 bad 到 badly 的转换，bad 形容结果糟，badly 修饰动作进行得糟。The baking went badly 就能把人的表情和散落的碎屑一起记住。|illustration
count|count|把 count 想成手指挨个点东西，一个也不跳过。|孩子坐在一排苹果前，举着手指，面前的苹果一个个摆开。|用眼睛沿着苹果一颗颗点过去，配合孩子的手指记 count the apples。count 是逐个数出有几个。|illustration
situation|situ · ation|situ 提示位置，-ation 联想状态；人落在什么位置，面对什么条件。|下雨的路边，一人撑伞，另一人俯身检查掀开引擎盖的车。|把下雨、车停在路边和掀开的引擎盖放在一起，就得到一个人当下遇到的 situation。问 How did you handle the situation? 就是在问怎样应对这一整件事。|illustration
pilot|pilot|把 pilot 想成坐在飞机最前端、双手控制方向的人。|戴制服帽的人坐在驾驶舱操纵台前，正前方能看到跑道。|从仪表盘沿着窗户看向跑道，记坐在这一边控制飞机的人就是 pilot。pilot 也能作动词，pilot a plane 就是驾驶飞机。|illustration
continue|con · tinue|con 联想接在一起，tinue 联想“停？没有”，动作接着做。|两名徒步者坐在树边歇着，一个背包客沿小路向远处走。|看坐下歇脚的地方，再沿小路接着往远处看，记 continue walking。continue 就是原来的事接着做下去。|illustration
watermelon|water · melon|water 是水，melon 是瓜，联想咬开满口水的瓜。|格子桌布上摆着一整颗条纹瓜和一片红瓤黑籽的瓜。|把 water 和 melon 连在一起，看到切面就想起这种瓜红瓤多汁。watermelon 的前半部分提醒你它的汁水。|illustration
heart|heart|把 heart 想成胸口不停敲鼓的小泵。|医生手里拿着红蓝相间的心脏模型，旁边的人坐着听。|顺着医生手里的模型看到连出的血管，记 heart 是推动血液流动的器官。heartbeat 则可以拆成 heart 和 beat，指一下一下的心跳。|illustration
dry|dry|把 dry 想成水滴一颗颗消失，只剩干爽表面。|屋外的晾衣绳上挂着布，人物拿着一块白布，太阳照在院子里。|看布在太阳下晾，等水分散掉，布摸起来就是 dry。The towel is dry 指晾好的状态，dry the towel 指让它变干。|illustration
van|van|把 van 想成像小房间一样方方正正的运货车。|白色车的后门打开，搬运工正把纸箱往里面装。|记 a delivery van，用图中车尾打开后能摆下一摞箱子的空间，来记这种有封闭货厢的厢式车辆。|illustration
handwriting|hand · writ · ing|hand 是手，writ 提示 write 写，-ing 表示写出来的结果。|手里握着笔，笔尖正往纸上画出连贯的墨线。|hand 加 writing 指由手留下的书写痕迹。看图里的墨线，就能记 handwriting 也可以指一个人有辨识度的笔迹。|illustration
round|round|把 round 里的 o 当成图形示范，边缘绕一圈没有角。|女孩用手碰木桌的边缘，桌沿从她手边沿弧线绕开。|让手指顺着桌沿一直走，最后会回到起点，记 a round table。这里 round 的意思是圆形的。|illustration
festival|fest · ival|fest 联想欢宴，整词想成大家一起吃喝庆贺的日子。|广场挂着一串串彩灯，许多人围成一圈，中间有人起舞。|把彩灯、人群和跳舞串成一场庆祝活动，记 a festival。festive 是同族词，用 a festive atmosphere 可以描述图里的节庆气氛。|illustration
receive|re · ceive|ceive 联想“接”，re 联想朝自己回来，伸手接到东西。|送货员站在门外递纸箱，门里的女子伸手接住。|镜头跟着纸箱从送货员移到收件人，后者就是在 receive a parcel。这组词里的 receiver 指接收的一方。|illustration
hiking|hik · ing|hik 提示 hike 徒步，-ing 展开行走活动。|两个人背着背包，走在俯瞰山谷和湖水的山间小道上。|hike 指走一段有一定距离的路，hiking 是这种徒步活动。go hiking 对应图里背上包沿山路走的场面。|illustration
blond|blond|把 blond 想成阳光照在浅金头发上的颜色。|理发师给坐在椅子上的孩子理发，孩子露在围布外的头发是浅金色。|把注意力放到理发椅上那头浅金发，记 blond hair。blond 描写的是头发的颜色。|illustration
mark|mark|把 mark 想成笔尖在空白处落下、留下可辨认的一笔。|玻璃杯刚被提离桌面，原处留着一个圆圆的水印。|把杯子移开以后还能看见的那道圆圈叫 a mark。The glass left a mark 能把物件和它留下的痕迹串起来。|illustration
huge|huge|把 huge 想成大得一张照片都装不下。|地毯上趴着一只大狗，小猫蜷在它胸口旁边。|用小猫和大狗放在一起的比例记 huge。指着这只狗说 a huge dog，表达的是大得特别显眼。|illustration
flu|flu|短词 flu 联想人被流感击中，声音都说不长。|孩子躺在被子下，床边有纸巾，身旁的人伸手照看。|用卧床、用纸巾和需要照顾的画面联想 have the flu。flu 是 influenza 的缩略形式，中文叫流感。|illustration
advertisement|advertise · ment|advertise 是做宣传，-ment 把宣传变成看得见的内容。|有人停在一块亮着灯的大海报前，画面中心是一辆自行车。|advertise 是向公众宣传，-ment 把结果变成名词。图里摆出来吸引人看车的那张海报，就是 an advertisement for a bike。|illustration
hockey|hockey|把 hockey 想成球杆弯弯的钩头，沿地面或冰面争球。|草地上几个人弯腰跑动，手里握着弯头球杆，球贴着地面。|跟着弯头杆和草地上的小球一起记 field hockey。hockey 在这里对应画里的草地曲棍球比赛。|illustration
accident|accident|把 accident 想成平稳日程中突然撞出的一道折痕。|两辆自行车倒在小路上，旁边站着两位骑车人。|看到本该向前骑的自行车意外倒在路上，就能想起 a cycling accident。accidental 是同族形容词，形容意外发生的事。|illustration
speech|speech|联想 speak 说话，把说话内容整理后送到众人面前。|台上的人站在麦克风前，一只手向外作手势，听众面朝着她。|把 speak 这个说话动作和台上这一段话连起来，记 give a speech。speech 在这幅图里是一场对着听众讲的演讲。|illustration
lake|lake|把 lake 想成陆地环抱的一片安静水面。|山林之间有一大片平静水面，小船划过树和山的倒影。|顺着水面往四周看，岸、树和山把这片水围在中间。a boat on the lake 就是图中湖面上的那条船。|illustration
paragraph|para · graph|graph 提示书写，para 联想并排，文字分成各自成组的一块。|由一节节车厢连成的火车正在过桥，车厢颜色各异。|用车厢作比方，每节车厢好比一个 paragraph，装的是围绕同一个重点的几句，接在一起才构成整篇文章。|illustration
chance|chance|把 chance 想成门突然打开的一道缝，抓紧才能进去。|网球教练递出球拍，小女孩伸手接，身旁有一篮球。|球拍递到手上，女孩就有了试打的机会。a chance to play tennis 把这个机会和接下来能做的事连了起来。|illustration
sightseeing|sight · see · ing|sight 是景观，see 是看，-ing 把看景变成活动。|游客坐在敞篷车里，脸和手都朝向前方的高塔与穹顶。|拆成 sight 和 seeing，先看见值得一看的建筑，再想坐车到各处去看。go sightseeing 就是出门观光。|illustration
touch|touch|把 touch 想成指尖轻轻抵到表面的那一下。|女孩蹲在兔子旁，把手轻轻放到兔背上。|注意手从悬在空中到贴上兔背的那一刻，记 touch the rabbit。touch 在这里是接触时的那个动作。|illustration
drawing|draw · ing|draw 是画，-ing 可以表示画出来的东西。|纸上画着用线条和明暗表现的猫，旁边摆着铅笔和橡皮。|draw 是动手画，drawing 在这里指画出来的作品。看着图上的铅笔和纸，记 a pencil drawing of a cat。|illustration
dessert|dessert|用两个 s 联想“sweet sweet”，甜得想再吃一份。|餐桌上摆着餐具，服务员端来一小份甜品。|把甜点放在正餐后面的顺序里记，finish the meal with dessert。dessert 的双 s 也可以借「想再来一份甜点」加深字形记忆。|illustration
canteen|can · teen|can 联想罐装食物，teen 联想青少年，学生排队领饭的地方。|餐盘从取餐区被端到一排排共享餐桌，同学们正在用餐。|从取餐台看到端盘找座的人，记 have lunch in the school canteen。canteen 是学校或单位里集体用餐的地方。|illustration
builder|build · er|build 是建造，-er 是做这件事的人。|戴安全帽的人正把砖摆在一面砌到一半的砖墙上。|build 是建造，-er 指做这件事的人。看砖一块块合成墙，就能记 a builder 是负责建造的人。|illustration
spoon|spoon|把两个 o 想成圆圆的勺肚，后面连着细长手柄。|女孩从汤碗里舀了一勺，正把勺子送到嘴边。|看勺面是凹的，才能把汤从碗里带出来。a spoon 是手里的勺子，a spoonful 则是一勺盛起来的量。|illustration
disagree|dis · agree|agree 是同意，dis- 把意思转向相反。|一对顾客站在红沙发两旁，一人伸手比画，另一人侧身听着。|想象两人商量买不买这张沙发，意见不同就用 disagree。agree 是同意，dis- 在这里把它转为「有不同意见」。|illustration
zip code|zip code|code 是代码，ZIP 想成邮递分区标签。|工作人员把带有不同街景的邮件格逐一扫视，桌前摆着好几摞。|借图想象邮局把信件按不同投递区分开。ZIP code 是美国邮政编码，信上这组数字能帮助邮件找对区域。|illustration
author|author|把 author 想成书封面上对文字负责的那个名字。|女子伏在桌上写本子，身旁放着几本书。|把目光从正在落笔的人移到旁边的书，记 a book’s author 就是写成这本书的人。名字可以写在封面上。|illustration
soap|soap|把 o 想成泡泡，a、p 像泡泡滑着往外冒。|双手在水龙头前搓出许多白泡，盆里也有泡沫。|看水和双手之间的泡沫，记 wash your hands with soap。肥皂是 soap，皂水或泡泡多的可说 soapy。|illustration
pea|pea|小小的 pea 对应一粒小小圆豆，短词配小颗粒。|桌上有一条掰开的豆荚，旁边散着几粒圆豌豆，还有一碗。|把眼睛从整条豆荚移到一颗滚出来的小圆粒，记 a pea 指一粒豌豆，图中这一碗有很多 peas。|illustration
colourful|colour · ful|colour 是颜色，-ful 表示充满。|花摊上挤着橙红、紫、黄等不同颜色的花，女子正拿着一束。|colour 是颜色，-ful 是充满。沿着花摊数出几种鲜亮的颜色，就能记 colourful flowers 是色彩鲜艳的花。|illustration
according to|according to|把整组短语想成说话前先指出依据在哪里。|电视上有天气主播和雨云图，屋里的人正弯腰去拿伞。|让这个人说 According to the weather forecast, it will rain。according to 后面接他判断天气所根据的信息来源。|illustration
throw|throw|把 throw 想成手臂带着东西划弧线，再松开手。|两个孩子面对面站在草坡上，一边刚伸出手，彩球还在空中。|顺着伸出的手到空中的球，记 throw the ball 是把球扔出去。另一边等球的人接球可用 catch，动作正好相接。|illustration
nasty|nast · y|nast 联想“难受”，-y 表示让人有这种感觉。|垃圾桶打开，桶口上方有几道气味线，旁边的人捂住鼻子。|图里人物闻了就往后退，记 a nasty smell 是一股令人难受的味道。nasty 可以把这种不愉快的感受说出来。|illustration
possibly|possib · ly|possib 提示 possible 可能，-ly 表示带着这种可能性。|近处是乌云和雨幕，上方的小画框却画着放晴的景色。|possible 是有可能的，possibly 则用来修饰某事可能发生。一起看雨幕和放晴的想象，记 It could possibly clear up。|illustration
silver|silver|把 silver 想成月光般冷白发亮的金属。|桌上摆着泛白光的勺子，女子用布擦一件同样闪亮的器物。|看勺面擦亮后清冷的反光，记 silver spoons 是银勺。silver 可指银这种金属，也可形容类似的银白色。|illustration
copy|copy|把 copy 想成原稿旁边排出一个一模一样的双胞胎。|打印机吐出一张照片，女子手里还并排拿着两张一样的风景照。|盯住两张照片里重复出现的小船和湖景，记 a copy 是照着原件做出来的一份。make a copy 就是再印出同样一张。|illustration
travelling|travell · ing|travell 提示 travel 旅行，接 -ing 时双写 l。|带着背包的乘客坐在车窗边，窗外连着草地、河流和雪山。|travel 是从一地去另一地，travelling 把它变成正在体验的旅程。看窗框里一路变换的风景，记 travelling by train。|illustration
differently|different · ly|different 是不同的，-ly 指采用的方式。|两个孩子用同一张桌上的陶泥，一个捏杯形，一个捏小动物。|different 是不同的，-ly 把它变成修饰做法的 differently。同是做陶艺，眼前两个人用不同方式处理了泥。|illustration
officer|office · r|office 是办公机构或职务，-r 联想在岗位上任职的人。|穿警服的人站在公园里，身边一个小孩向蹲下的大人走去。|帽子和制服帮你认出 a police officer。officer 在其他语境也可指担任特定职务的人，图里由 police 指明是警察。|illustration
panda|panda|把 panda 想成黑眼圈、圆肚皮和一根竹子的组合。|黑白相间的动物坐在竹丛里，正把一枝竹叶送向嘴边。|把黑眼圈、黑耳朵和嘴边的竹叶一起记，a giant panda 就是图中的大熊猫。|illustration
experience|experience|把 experience 想成亲自走过一条路，留下脑中的脚印。|修车的人熟练地扶住自行车轮，旁边的人蹲着看，墙上挂着工具。|看修车人怎样上手检查轮子，想象多次做过才积累出 experience。have experience repairing bikes 就是有实际修车经验。|illustration
increase|in · crease|crease 想成折痕，联想在已有一叠里再塞进折好的纸。|做饭的人把食材继续加到秤上的碗里，碗里的量变多。|眼睛跟着新增的食材，再看秤指针，记 increase the amount。碗里越加越多，就是「增加」最直观的样子。|illustration
belong|be · long|long 是长，联想物品和主人之间系着一条长线。|女孩牢牢抱着一只泰迪熊，来找她的男孩蹲在旁边。|借女孩怀中的玩具问 Who does this teddy bear belong to? 若是她的就说 It belongs to her。belong to 指物件归谁所有。|illustration
almost|al · most|most 是大部分，联想绝大部分已经完成，只差一点。|跑者伸着手冲向终点，手和红色终点带之间还有一点距离。|让画面在碰到终点带之前停住，记 She’s almost at the finish line。almost 就是离结果只差一点。|illustration
tape-recorder|tape- · record · er|tape 是磁带，record 是记录，-er 是设备。|女子对着话筒说话，桌上机器的透明窗里能看到磁带。|tape 是磁带，recorder 是记录声音的机器。看话筒连到插着磁带的盒子，记 tape-recorder 指用磁带录音的机器。|illustration
exactly|exact · ly|exact 是准确的，-ly 表示准确到位的方式。|女子在天平两端摆放东西，仔细看两边的托盘。|exact 是精确，-ly 让 exactly 去修饰描述。想象要调到两端完全平衡，就说 They weigh exactly the same。|illustration
either|either|把 either 想成面前只有两只碗，随便选一只都行。|两人拿着两把颜色不同的伞，一把橙色，一把蓝色。|把两把伞当作两个可选项，You can take either umbrella 就是两把中任拿一把。either 让选择落在这两个选项中的一个。|illustration
camp|camp|把 camp 想成一顶帐篷落在野外，大家围着小火坐下。|湖畔林间支着几顶帐篷，有人围在木桌旁，远处是山。|把单独一顶帐篷和许多顶共同驻扎的地方区分开，后者就是 a camp。camping 指搭帐篷在户外过夜这类活动。|illustration
suddenly|sudden · ly|sudden 是突然的，-ly 把动作变成突发的样子。|厨房几乎全暗，只剩炉灶和锅边的橙光，做饭的人张开双手。|想象原本在做饭，屋里的灯一下子灭了，The lights suddenly went out。sudden 表示突然的，-ly 把它变成描述事件发生方式的 suddenly。|illustration
gas|gas|把 gas 想成撑开气球、能占空间却没有固定形状的东西。|孩子牵着绳，半透明的大气球悬在头顶，看不见里面的东西。|从吹胀的薄膜反推里面有填满空间的东西，记 gas 是这里看不见的气体。能让气球浮起的一种 gas 是氦气。|illustration
scissors|scissors|把词中的两个 s 想成两片交叉刀刃，两个小圈像指环。|手握双环把手，张开的两片刀刃正沿布料边移动。|一合把手，两片刃就在布上留下一道切口。英语用 a pair of scissors 表示这一把剪刀。|illustration
goldfish|gold · fish|gold 是金色，fish 是鱼。|水草之间游着一条橙金色的鱼，鱼尾像展开的薄扇。|gold 给出金色，fish 给出鱼，颜色和鱼形合在一起就是 goldfish。图里最醒目的正是发亮的鱼身和尾鳍。|illustration
tail|tail|把 tail 想成动物身后拖着、会摆动的一小段。|狗站在开着的门边，身后那条蓬松的尾巴朝外翘。|从狗的背沿到最后面，看到它能摇的那一段，记 tail。The dog wags its tail 就是狗摇尾巴。|illustration
own|own|把 own 想成物品上只写着自己的姓名。|孩子倚在打开的门边，张手朝有床、玩偶和书架的房间比画。|想象孩子介绍 This is my own room，own 放在 my 后强调这是他自己的房间。若说 I own it，则是用动词说拥有它。|illustration
celebrate|celebr · ate|celebr 联想“庆贺聚会”，-ate 把它变成行动。|大人和孩子围着插了蜡烛的蛋糕，几个人正在拍手。|蜡烛和掌声是生日值得特别过一下的信号，记 celebrate a birthday。celebration 则把这样的庆祝活动说成名词。|illustration
wooden|wood · en|wood 是木头，-en 在这里提示“由这种材料做成”。|木匠扶着一把浅色椅子加工，脚边堆着卷起的刨花。|wood 是木材，wooden 表示由它做成。图里椅子和脚旁的刨花来自同种材料，所以能叫 a wooden chair。|illustration
necessary|necessary|把 necessary 想成出发清单里圈着、缺了就走不了的一项。|骑车的人在路边扶正头盔，自行车停在身前。|用头盔保护头部这一具体用途理解必要性。说 A helmet is necessary for safety，necessary 表示为了达到安全这个目的而需要。|illustration
suggest|sug · gest|gest 联想 gesture 手势，想象用手势轻推一个方案到大家面前。|野餐的人里有一位朝远处伸手，坐在毯子上的同伴顺着她的手看。|想象她提议去湖边走走，I suggest walking down to the lake。suggest 是把一个想法拿出来供大家考虑，suggestion 是这个提议。|illustration
air-conditioning|air- · condition · ing|air 是空气，condition 是状态，-ing 表示调节过程。|墙上机器向沙发方向吹出几道蓝线，窗外阳光很强。|把 air 和 conditioning 连起来理解，机器改善室内空气的温度。图里蓝线表示冷风，记 turn on the air-conditioning。|illustration
messy|mess · y|mess 是杂乱，-y 表示到处是这种样子。|被子没铺好，衣服、鞋和物品散在卧室地板上。|mess 是一团乱，-y 表示有这种样子。眼睛扫过地上几堆衣服，就能记 a messy room。|illustration
recently|recent · ly|recent 是最近的，-ly 把动作放在不久前。|房间里堆着纸箱，女子蹲在地上把东西从箱子里取出来。|屋子还有搬入时的箱子，想象她说 I moved in recently。recent 是近期的，recently 表示动作发生在离现在不太久的时候。|illustration
mostly|most · ly|most 是大部分，-ly 表示从比例上看。|水果碗里大多是红苹果，也混有梨，一只手正拿起红苹果。|把整个碗当作一组，看哪类占得多，Most of the fruit is apples 可以换成 The bowl contains mostly apples。mostly 就是「大部分是」。|illustration
musical|music · al|music 是音乐，-al 表示与它有关的。|女孩拉小提琴，旁边的孩子敲鼓，背后是一架钢琴。|music 是音乐，-al 表示与……有关。按图从弦乐器看到打击乐器，就能用 musical instruments 把它们合称为乐器。|illustration
shake|shake|把 shake 想成手握东西，左右来回快速摆动。|女子握住装有橙色液体的瓶子，瓶边几道弧线表示来回摆动。|跟着弧线在心里快速来回移动瓶子，记 shake the bottle。shake 抓的是反复来回的动作。|illustration
litre|litre|把 litre 直接贴在大饮料瓶的 1 L 刻度旁。|女子把水壶里的液体倒进透明量杯，杯身印着刻度。|看液面升到量杯的刻度来记 a litre of water。litre 衡量容量，一升等于 1,000 毫升。|illustration
haircut|hair · cut|hair 是头发，cut 是剪，合起来就是剪头发。|理发师用梳子托起头发，剪刀落在发梢旁，围布上有碎发。|hair 是头发，cut 是剪，把两段连起来就是 haircut。去做一次图里的事可说 get a haircut。|illustration
expect|ex · pect|pect 联想 spect 看，ex 联想向外，朝着事情来的方向看。|一个人在山坡上打开红伞，头顶一大团深色乌云。|就着乌云和提前撑开的伞记 She expects rain。expect 表示认为某事很可能发生，所以能在雨前先做准备。|illustration
pineapple|pine · apple|pine 是松树，apple 是苹果，外皮像松果的大果子。|案板上摆着一整个菠萝，旁边有切开的黄色果肉。|看粗糙的小格外皮会联想到松果，pineapple 里的 pine 提供这个外形线索。看切面的黄果肉又能认出它是图中的热带水果。|illustration
bone|bone|把 bone 想成支撑身体、藏在肉里的硬支架。|女子拿着一块骨头，身旁立着整具骨骼模型。|从手里一块 bone 看向许多骨头拼出的身体支架，区分一块骨头和整副 skeleton。图把这两个大小范围摆在了一起。|illustration
mirror|mirror|把两个 r 想成面对面的你和倒影，动作完全同步。|女子对着洗手台上方的镜面扎头发，镜中出现同样的姿势。|看镜面里同步出现的动作，记 look in the mirror。mirror 就是能映出人物样子的这块镜子。|illustration
hut|hut|把 hut 想成只搭几根木柱、顶一片草盖的小住所。|雨中的山间有一间低矮木屋，屋里亮着灯，门边有人。|盯住这间只有小门、矮屋顶的简单住所，记 a wooden hut。hut 指这样的简易小屋。|illustration
sour|sour|把 sour 联想“酸哦”，入口就让嘴角往里缩。|女孩把一瓣柠檬凑到嘴边，眼睛眯起，嘴巴皱起来。|用尝到柠檬时的表情记 The lemon tastes sour。sour 说的是图中让人皱脸的酸味。|illustration
currency|curr · ency|curr 提示流动，-ency 联想状态；钱在人与人之间流转。|带着行李的人在机场柜台递出纸钞，窗外能看见飞机。|机场换钱时，想想纸钞能在哪个地方使用。local currency 就是当地通用的货币，currency 指这种流通的钱。|illustration
qualification|qualif · ic · ation|qualif 联想 qualify 达到要求，-ation 表示达到要求的结果。|戴学位帽的人拿着一张有印章的证书，背后摆着工作用具。|qualify 指达到某种资格要求，-ation 在这里引出名词 qualification。图中的证书可用来证明她已达到相应的学历或资格要求。|illustration
issue|issue|把 issue 想成会议桌中央冒出来、需要大家处理的一张问题单。|几个人围在一座社区模型旁，盯着并互相指点着模型的不同地方。|想象有人提出该把道路设在哪，这就是讨论中的一个 issue。图里可用同一个模型把大家争论的具体议题指给彼此看。|illustration
indoors|in · door · s|in 是里面，door 是门，联想人在门的里面。|两名孩子在窗前地毯上下棋，玻璃外面有雨。|in 让视线从门窗以外移到里面，用 play indoors 记在室内玩。沿窗看向另一边就对应 outdoors，在室外。|illustration
amaze|a · maze|maze 是迷宫，联想眼前突然展开一座不可思议的迷宫。|魔术师举起一束花，手边还有一顶礼帽，孩子们抬头看。|跟着孩子们看花束，想象它刚从空礼帽里冒出来。The trick can amaze the children 说的是把他们惊到，amazed 是孩子们的感受。|illustration
maker|mak · er|mak 提示 make 制作，去掉 e 接 -er，指制作的人或厂商。|工匠俯身加工一把椅子，工作台周围堆着工具和木屑。|make 是制作，-er 指做事的人。看一把椅子怎样在他手下成形，记 a furniture maker 是家具制造者。|illustration
therefore|there · fore|there 是那里，fore 联想往前；从已有事实往前推出结论。|湖边下起大雨，一家人和狗正从露天区域走向屋檐底下。|把两件事按原因和结果排好，It started pouring. Therefore, they went under the roof。therefore 连的是由前一句推出的结果。|illustration
routine|rout · ine|rout 联想 route 路线，整词想成每天走同一条固定路线。|女子穿着浴袍站在洗手台前刷牙，旁边放着毛巾和杯子。|把刷牙放回每天早上习惯做的几件事里，记 morning routine。routine 强调按熟悉的顺序经常做。|illustration
claim|claim|把 claim 想成站出来举牌，公开说“这是真的”或“这是我的”。|湖边一人两臂张得很开，另一人蹲在石头上抬头听。|看他用双手比的长度，想象他说自己抓过这么大的鱼。He claims he caught a huge fish 里的 claim 是当事人的声称，听者还可以要求证据。|illustration
confidence|con · fid · ence|con 联想充分，fid 提示信任，-ence 表示状态。|讲话的人站在听众前，身体直立，双手打开，几排人望着她。|看她敢于面对听众而且姿态放松，记 speak with confidence。confident 是有自信的，confidence 是这份对自己能力的信任。|illustration
volunteer|volunt · eer|volunt 提示自愿，-eer 联想参与的人。|柜台前的女子把一碗食物递给老人，身后还有人在一起分发食物。|借递碗的动作想自愿到这里帮忙的人，记 volunteer at a soup kitchen。volunteer 可指志愿者，也可指主动报名做这件事。|illustration
switch|switch|把 switch 想成轨道岔口的小扳手，一拨就换方向。|一根手指正按墙上的按钮，附近餐桌上方挂着灯。|按一下就能切换灯的开关状态，墙上的东西是 a light switch。switch on 或 switch off 则说的是切换结果。|illustration
block|block|把 block 想成结实方正的一块积木，既能堆也能挡。|工匠站在一截高高的方木旁，脚边有木屑。|看有棱有角又厚实的这一整块，记 a block of wood。block 在这里表示一大块实心材料。|illustration
mild|mild|把 mild 联想“没力度”，作用很轻，不怎么刺激。|窗边女子一手端着杯子，一手扶额，仍坐在餐桌前。|借扶额的动作练 a mild headache，指轻微的头痛。mild 用来表示程度较轻，图给的是可套用这个短语的情境。|illustration
hostel|host · el|host 是接待的人，联想接待旅行者的简便住处。|同一间房放着几张上下铺，两个旅客各在自己的床边收拾背包。|把几位住客共用一间屋的样子和价钱相对便宜联系起来，记 stay in a hostel。图中的上下铺帮你记住旅舍常见的房型。|illustration
inch|inch|把 inch 想成尺子上相邻两条英寸刻线间的小距离。|工匠把手指移到竖尺的刻度旁，正在量台面上的材料。|看尺上两条刻度之间的一格来记 inch。1 inch 等于 2.54 厘米，常用在标尺、屏幕尺寸或材料长度上。|illustration
sister-in-law|sister- · in- · law|sister 是姐妹，in law 是在婚姻法律关系里，不靠血缘而靠婚姻连起来。|婚礼图中，新娘穿白裙站在新郎一边，另一边站着一位女子。|假设红裙女子是新郎的姐妹，从新娘的角度就能叫她 sister-in-law。sister 是姐妹，in-law 表示这层亲属关系经由婚姻形成。|illustration
rope|rope|把 o 想成绳圈，长长的线打一个圈又能拉直。|一根粗绳从小船拉到岸边，绕在木桩上打了结。|沿小船到木桩看，那根拉住船的是 a rope。绳结和两端的拉力能帮你记住这个具体物件的用途。|illustration
pour|pour|把 pour 想成壶嘴向下、液体连续流出的动作。|女子倾斜一只玻璃壶，一股白色液体流进蓝杯。|眼睛跟着液体离开壶嘴流入杯中，记 pour milk into a cup。pour 抓住的是持续流下的动作。|illustration
awesome|awe · some|awe 是惊叹，-some 表示引起这种感觉。|孩子给一座有尖塔的城堡蛋糕竖起拇指，张嘴笑得很开心。|awe 有惊叹的意思，用蛋糕的高塔和孩子的拇指记 This cake is awesome。日常用 awesome 可以夸东西棒极了。|illustration
comic|com · ic|com 联想 comedy 喜剧，-ic 表示这种特点。|舞台上的表演者歪着身子，几只彩垫在空中叠起，台下的人望着他。|把差点失衡的姿态和观众可能被逗笑的反应连起来，记 a comic performance 是滑稽的表演。comic 在这里用于形容逗人笑。|illustration
content|con · tent|tent 是帐篷，con 联想聚在一起，想象帐篷里面装着的东西。|屏幕正在播放做菜画面，桌上几张图片展示不同的菜。|把边框和设备先放一边，屏幕里给人看的做菜过程就是 video content。content 指一段视频里实际承载的内容。|illustration
dozen|dozen|把 dozen 想成一个鸡蛋盒，两排各六个。|人物双手托着打开的蛋盒，鸡蛋分两排放进一格格凹槽。|拿常见的十二格蛋盒当记忆尺，想象每排六枚，两排合成 a dozen eggs。a dozen 固定表示十二个。|illustration
development|de · velop · ment|velop 联想包裹，de 联想打开，-ment 表示过程；能力像卷起的纸逐渐展开。|画中有低矮的新树苗，旁边并排是一棵树冠茂盛的大树。|从图里的小苗一路想象到树冠展开，记 develop 表示逐渐成长，development 是这个发展的过程。|illustration
currently|current · ly|current 是当前的，-ly 把时间锁定在此刻。|镜头正对着做饭的人，旁边的屏幕同步显示她和橙色锅。|把镜头与同步画面当作两个时间线索，They are currently filming 表示他们此时正在拍摄。current 是当前的，currently 放到动作里表示目前。|illustration
freezing|freez · ing|freez 提示 freeze 结冰，-ing 联想正在冻起来。|湖边覆盖着雪，水面结冰，路旁的人围紧围巾。|freeze 意思是结冰。借湖面和裹紧的围巾记 It’s freezing outside，freezing 用于形容冷得厉害。|illustration
fitness|fit · ness|fit 是身体合适、健康有力，-ness 把它变成状态。|一人正在台阶上跑步，台阶下还有人在弓步锻炼。|把 fit 的健康、有体力和 -ness 表示的状态合起来，fitness 就是体能或身体健康。图里跑台阶能锻炼这样的体能。|illustration
summary|sum · mary|sum 是总和，联想把散开的要点收拢成一小张。|漏斗上方挤着许多不同物件，下面只留下几件小东西。|把漏斗想成处理文章的工具，上面倒入所有细节，下面留下几项重点，这份精简的概括就是 summary。summarize 是把内容概括出来的动作。|illustration
statue|stat · ue|stat 联想站立，想象永远站住不动的人形。|花园石座上立着一只石头兔，周围有各色真花。|花可以随风摇，石兔固定在底座上，记 a statue of a rabbit。statue 指这种雕成并立在某处的像。|illustration
political|politic · al|politic 提示 politics 政治，-al 表示与它有关。|议事厅里，人们分排坐在长桌后，许多人朝主席台举手。|把举手表决和公共决策联系起来，politics 是政治，political 是与政治有关的。图里的议题若关乎公共政策，就可叫 a political issue。|illustration
cabbage|cabbage|把 cabbage 想成菜叶一层包一层，包成圆球。|案板上有一整颗紧包的绿叶球和剖开的一半，截面是一层层叶片。|从外侧看圆球，再看切面蜷叠的叶，记 cabbage 是这种叶片紧抱成球的卷心菜。|illustration
inexpensive|in · expensive|expensive 是昂贵，in- 表示否定，直接把高价划掉。|菜摊主递出一篮蔬菜，顾客在摊前伸手接。|可以借买菜想象同一篮花钱不多，叫 inexpensive vegetables。expensive 是贵的，in- 在词首把意思转为价格不高。|illustration
rug|rug|短短的 rug 联想一小块铺在脚边的软垫。|茶几底下铺了一块有彩色方块的织物，边缘以外露出木地板。|顺着彩色织物的边缘看见露出的地板，记 a rug 是铺在局部的一块小地毯。图中它只框出了茶几周边。|illustration
agent|ag · ent|ag 联想 act 行动，-ent 是人，替别人跑腿办事。|穿职业装的人拿着文件，正向一对站在房子外的来访者介绍。|图可用来记 a real estate agent。agent 是受托替人办事的代理人，这种代理人负责介绍和促成房产交易。|illustration
port|port|把 port 想成海边开给船的进出大门。|货轮靠近岸边，高吊机把货箱悬在船和码头之间。|沿着吊机和货箱来回看，船能靠岸装卸的这个地方是 a port。a port city 则是围绕港口形成的城市。|illustration
employment|employ · ment|employ 是雇用，-ment 表示这种关系或状态。|几个人穿围裙在面包坊工作，台面上排了许多面团。|employ 是雇用，-ment 可形成表示状态的名词。用面包坊的岗位来记 employment，指工作或受雇的状态。|illustration
equator|equ · ator|equ 提示 equal 相等，联想把地球上下均分的腰带。|地球外有一圈金色带子绕正中一周，分出上、下两半。|看这圈线把地球分到南北两侧，记 equator 就是赤道。可用 equal 提醒自己，赤道到南北两极的角距离相等。|illustration
suncream|sun · cream|sun 是太阳，cream 是膏霜，联想抵挡阳光的霜。|背包客坐在阳光下，正把白色膏体抹在露出的肩上，手里有一管。|sun 是太阳，cream 是膏霜。图里的白色霜用来保护暴露在太阳下的皮肤，所以叫 suncream。|illustration
signed|sign · ed|sign 是签字，-ed 表示签过后的状态。|办公桌两侧的人正交接一份文件，桌上还放着纸和书写用品。|想象先用笔在文件末尾写上名字，再把文件递给对方。sign 是签字，signed 描写图中这类文件签好之后的状态。|illustration
disabled|dis · able · d|able 是能够，dis- 提示某方面能力受限，-d 表示状态。|坐轮椅的人靠近泳池边，池旁还设有带椅子的辅助设备。|able 表示能够，disabled 指有残障。看泳池边专门帮助进出水的设备，可以记 accessible facilities for disabled swimmers，体会可达环境如何让人参加活动。|illustration
supply|supply|把 supply 想成仓库和需求点之间不断输送物资的管道。|货车旁，送货人把一筐蔬菜递给戴围裙的店员，车里还有货。|沿着货物从车到店的路线来看，给商店持续送去需要的东西就是 supply。A farm can supply vegetables to the shop 就能把过去处和供应方串起来。|illustration
full-time|full- · time|full 是全部，time 是时间，工作占满规定工作时段。|画面一边窗外明亮，另一边转暗，人物一直在办公桌的位置。|光线变化可以提醒你想到完整工作时段。full 是完整的，time 是时间，full-time employment 就是按全职工时工作的就业形式。|illustration
multiply|multi · ply|multi 是多，ply 联想层层折叠，同样数量重复好多份。|一侧孩子把圆片排成整齐的行列，另一侧圆片堆在一起。|借左侧阵列按「每行几个、共有几行」来算。比如每行 3 个有 4 行，multiply 3 by 4 就能直接得到 12。|illustration
request|re · quest|quest 是寻求，re 联想朝对方递过去，把所求交给别人。|饭桌旁的客人伸手朝空杯比画，服务员拿着水壶站在一侧。|想象客人问 Could I have some water, please? 这句礼貌提出的需求就是 a request for water。request 也可以作动词。|illustration
conference|con · fer · ence|con 是一起，fer 联想带来，-ence 表示活动；大家带来观点共同讨论。|许多人围着长桌面向屏幕，发言人在屏幕旁展示图表。|把众人聚到一起分享资料、交流专业问题的场面记作 a conference。台上的展示和台下专注听的人是图里的两个提示。|illustration
roast|roast|把 roast 想成食物被热气包围，表皮慢慢变褐。|戴隔热手套的人把一大盘食物往烤箱里送，烤盘上摆着蔬菜和肉。|看烤盘进入封闭的热烤箱，用热空气把食物烤熟，记 roast vegetables。roast 可以说这种烹调做法。|illustration
hero|hero|把 hero 联想“挺身而出”，危险时站到人群前面。|消防员怀里抱着一只猫，从有烟的房屋方向走向等候的人。|救出猫的行动为 hero 提供了具体记忆点。hero 是做出勇敢之举的人，heroic 可以形容这样的救援。|illustration
chop|chop|把 chop 当成菜刀落在案板上的短促声音。|女子握着刀对着案板上的胡萝卜，旁边散着切好的小块。|想象刀刃反复落下，一整根胡萝卜变成许多小块，这个动作是 chop。chop up carrots 就是把胡萝卜切碎。|illustration
olive|olive|把 o 想成橄榄圆润的果实，旁边摆一小瓶榨出的油。|一只手伸向枝上的椭圆果实，同一根枝上有青色和深色的小果子。|把细长叶和枝头的小果串在一起记 olive。果实可以加工，olive oil 就是由橄榄取得的油。|illustration
sadness|sad · ness|sad 是难过，-ness 把情绪变成一种状态。|男孩低头坐在台阶上抱着玩偶，一只猫坐在他身旁。|sad 描写人感到难过，-ness 把这种感受变成名词 sadness。男孩低着头、缩着身体的姿态能带出这种情绪。|illustration
cab|cab|把 cab 想成路边一招手就停下的小出租车。|黑色小汽车停在路边，后门打开，有人正准备上车。|看乘客从路边上车，记 take a cab 就是打出租车。cab 和 taxi 都可指图中这类载客车辆。|illustration
chapter|chapter|把 chapter 想成一本书被隔页分出的几个大台阶。|女子拨开厚书的一页，书口垂着多条不同颜色的书签。|把书签想成停在每一大段开头，书中的这些大段就叫 chapters。read the next chapter 就是接着读下一章。|illustration
update|up · date|up 联想提上来，date 是日期，把资料提到最新日期。|电脑机箱外壳已经拆开，人物拿着零件靠向机箱，桌上放着工具。|借更换零件让设备焕新的画面理解 update 把某物带到较新的状态。说 update the software，意思则是把软件换到较新版本。|illustration
concentrate|con · centr · ate|con 是一起，centr 提示中心，-ate 表示动作，把分散的东西收向中心。|孩子戴着耳机，低头盯着桌面的风景拼图，身后还有别人活动。|用 centre 想「中心」，把目光和心思都收回眼前的一块图，就是 concentrate on the puzzle。注意力聚到一个地方，动作就好记了。|illustration
gorgeous|gorge · ous|gorge 联想壮丽峡谷，-ous 联想带着这种惊艳感。|白鸟站在花丛旁，水里映着两岸，前景有鲜艳的花。|让目光从近处的花一路走到水里的倒影，想一句 What a gorgeous view。gorgeous 就是漂亮到让人强烈想夸。|illustration
glance|glance|把 glance 想成目光轻轻划过去，没停多久。|女子站在门边，转头看小道上正骑车离开的人。|用骑车人很快就要离开视野来记 a glance，一眼瞥过去，看得很短。glance at the cyclist 也可以直接表示瞥一眼骑车人。|illustration
embarrass|em · barr · ass|barr 联想 barrier 障碍，想象人被卡在难堪的场面里。|餐桌旁的人低着头，用手挡着脸，脚边可见掉下的餐具。|想象餐具落地发出声响，旁边的人都听到了。That can embarrass her 表示这件事让她尴尬，embarrassed 则描述她当时的感受。|illustration
tube|tube|把 tube 里的 u 想成弯管，两头相通、中间空着。|细管从高处的水桶弯到低处的鱼缸，管口有水流出。|追着水从桶到缸走一遍，记 tube 是中间这条内部有通道的管子。内壁围出通道，所以水能沿它到另一端。|illustration
vehicle|vehicle|把 vehicle 想成能把人或货从一处带到另一处的移动载体。|道路那边有汽车和一辆公交车，近处有行人经过。|拿行人的双脚和路上的车作参照，vehicle 能把轿车、公交车这类运载人或货的车辆统称起来。|illustration
environmental|environment · al|environment 是环境，-al 表示与它有关。|湖岸多处有人弯腰捡拾，近处的人手里拿着垃圾袋。|environment 是大家周围的环境，-al 表示与它相关。图里清理湖岸可叫 environmental work，是为了保护自然环境做的事。|illustration
starfish|star · fish|star 是星星，fish 提示水中动物，合成海里的星形动物。|浅水中的岩石上趴着一只橙色海星，五条腕从中心向外伸。|star 提醒你看星形轮廓，fish 帮你联想到水里，合起来是 starfish。看到五条腕时先认形，海星在生物分类上属于棘皮动物。|illustration
incredible|in · cred · ible|in- 是否定，cred 是相信，-ible 是能够；难以让人相信。|菜地里的南瓜比人旁的手推车还大，人物举手望向它。|credible 是可信的，in- 在这里表示否定。用手推车一比，就能明白为什么有人惊叹 That pumpkin is incredible。|illustration
ladder|ladder|把两个 d 想成两侧支柱间固定的横档，沿着一级级往上爬。|采果人站在靠向树枝的长梯上，树下挂着篮子。|从地面沿一节节横档往上看，到了原本够不着的果子旁，记 climb a ladder 就是爬梯子。|illustration
responsibility|respons · ibility|respons 提示 respond 回应，-ibility 是能力或状态，联想出事时必须站出来回应。|孩子蹲着往食盆倒狗粮，狗低头等在面前。|看狗等着吃饭，就想到谁负责每天添粮。Feeding the dog is my responsibility 说明这是我该做的事，responsible 是承担起这件事的人具备的状态。|illustration
electrician|electric · ian|electric 是电的，-ian 是专业人员。|戴帽子的工人举手拆装顶灯，旁边有梯子和工具。|electric 指与电有关，-ian 在这里指从事这类专业的人。图里检修灯及其电路的工人就是 an electrician。|illustration
destination|destin · ation|destin 联想“定下”，-ation 表示定下来的地方。|山路拐向一间木屋，到门附近可以看见背包客。|沿着山路一直看，眼睛最后停在小屋门边。若徒步者计划到这间屋子，它就是这段旅程的 destination。|illustration
shiny|shin · y|shin 提示 shine 发光，去掉 e 接 -y，表示表面发亮。|桌上两把勺并排，一把映出蓝白色亮光，另一把表面发暗。|shine 表示发亮，shiny 描写有反光的样子。两把勺摆在一起时，能照出光影的那把就是 the shiny spoon。|illustration
giant|giant|把 giant 想成故事中一步跨过房顶的巨人。|一个人站在南瓜旁，南瓜的高度远超旁边的手推车。|giant 本来可指个头惊人的巨人，放到名词前也可表示巨大。拿旁边的人作比例尺，记 a giant pumpkin。|illustration
unit|uni · t|uni 提示一，联想能单独拿出来算的一份。|桌上摆着一串彩色方块，女子正把另一块放到它们旁边。|从一块数到下一块，每块就是一个 unit。先定下用什么算一份，才可以用同样的单位比较总量。|illustration
scream|scream|把 scream 想成吓到时拉得尖尖长长的一声。|过山车前排的人攥着扶手、嘴巴大张，头发向后飞起来。|顺着轨道想象列车突然俯冲，图里张大的嘴便能带出 scream，吓得或激动得尖声叫出来。|illustration
powerful|power · ful|power 是力量，-ful 是充满。|大树被吹得向一边弯，叶子飞散，草地上的椅子也倒了。|power 是力量，-ful 表示具有。看一阵风能同时弯树、掀椅，这股劲就配得上 powerful。|illustration
poetry|poet · ry|poet 是诗人，-ry 联想这一类作品的集合。|有人拿着书给席地而坐的人读，头顶画出花朵和云。|把花和云想成几行文字唤起的画面。poetry 是诗歌这种写作，a poem 则是一首，可以是她手里正在读的那首。|illustration
foolish|fool · ish|fool 是傻子，-ish 是像某种样子。|雨里的人淋在门外，玻璃里面却立着一把伞。|fool 的意思是傻瓜，-ish 表示带有某种特点。出门时忘了带就在门边的伞，可说 a foolish mistake。|illustration
measure|measure|把 measure 想成把未知的长短放到尺子旁对齐。|两个人在长桌两端拉开卷尺，尺沿贴着桌边。|先把尺的一头对准桌角，再读另一头的刻度，记 measure the table。这两个动作合起来就是测量。|illustration
hanger|hang · er|hang 是挂，-er 是承担这个作用的工具。|绿夹克挂在横杆上，领口上方露出三角形衣架和弯钩。|hang 是悬挂，-er 在这里指工具。看夹克为什么能挂在杆上，就能想起 hanger 是托住衣服的架子。|illustration
jewel|jewel|把 jewel 想成打开小盒子时闪出亮点的珍贵石头。|女子夹起一颗闪亮的红色小石，桌上打开了红色首饰盒。|把视线缩到夹具尖端的红石，记 a jewel 是一颗宝石。jewellery 指做成并佩戴的首饰，可镶有这样的宝石。|illustration
image|image|联想 imagine 想象，脑中或屏幕中都能呈现一幅像。|女子的相机后屏上有一只鸟，树枝上也站着她正在拍的鸟。|在树枝和屏幕之间来回看，屏幕重现的鸟是 an image of the bird。image 可以指相机留下的这一幅图像。|illustration
monster|monster|把 monster 想成外形超出熟悉动物组合的奇怪大生物。|小房子后伸出一只长角的紫色大怪物，前爪比门还宽。|先用房门看出大小，再看紫色皮毛和角，记怪物 a monster。用画里明显超出日常动物的外形记这个词。|illustration
target|target|把 target 想成箭头全都指向的靶心。|骑车人正朝横在山路上的橙红色带子骑过去。|把前方带子当作努力到达的位置，可说 His target is to reach the finish。target 原指瞄准的靶，也可指图中这样努力达到的目标。|illustration
fluent|flu · ent|flu 提示流动，-ent 表示这种状态，话像水一样顺畅流出。|一人张开手正在讲，围坐的朋友都看着她。|借这段对话想象句子顺畅接下去，fluent 和 flow 的流动意象相通。be fluent in English 指能流利地使用英语。|illustration
rub|rub|把 rub 想成掌心贴着表面反复来回走。|炉边的人把两只手靠在一起，手旁画着来回移动的线。|想象手掌贴着手掌来回摩擦生热，记 rub your hands together。rub 用在皮肤或物件上都可指摩擦。|illustration
lighthouse|light · house|light 是光，house 是房屋，海边发光的高屋。|海岬上站着一座白塔，光束横扫浪涛和远处的帆船。|light 是光，house 是容纳光源的建筑。看塔的光从岩岸打到船的方向，就能记 lighthouse 是给船只指路的灯塔。|illustration
response|re · sponse|re 联想回来，sponse 联想答话，别人发来信息后回一声。|孩子面对一只坐着的狗，伸出手，狗朝她抬头看。|把伸手当成先给出的信号，把狗抬头当成 response。respond 是作出回应，response 是这个回应本身。|illustration
solar|sol · ar|sol 提示太阳，-ar 表示与它相关。|圆图里太阳在中间，地球和其他行星分布在周围的轨道上。|solar 来自表示太阳的词根，-ar 用来构成形容词。用图里当中心的太阳联想到 the solar system。|illustration
access|ac · cess|cess 联想行进，ac 联想朝向，有一条路能通进去。|轮椅使用者沿坡道走向开着的门，门内能看到书架。|看坡道怎样把人送到原来可能难以进入的地方，记 access to the library。access 在这里是进入和使用图书馆的机会。|illustration
unlike|un · like|like 是像，un- 把相似否定掉。|餐桌上男孩笑着捧杯，身边的女孩张着嘴打哈欠。|借两人的不同状态造句，Unlike her brother, she looks sleepy。un- 加 like，意思是和拿来对照的人或物不同。|illustration
argument|argu · ment|argu 提示 argue 争论，去掉 e 接 -ment，把争论变成一场事情或一套论点。|三个人围着敞开的垃圾桶说话，有人伸手指向别人，地上散着垃圾。|从激烈的手势想象他们争论谁去收拾这些东西，记 have an argument。argue 是争论，argument 是这一场争论。|illustration
ashamed|a · shame · d|shame 是羞愧，-d 联想处于这种情绪中。|男孩低着脸把手背到身后，脚前是打碎的花盆和散落的泥。|shame 是羞愧，ashamed 常和 feel 相连。想象看到自己弄坏的花盆而抬不起头，就是 feel ashamed。|illustration
outdoors|out · door · s|out 是外面，door 是门，跨过门站到外面去。|一家人在大树下铺野餐布，旁边是开阔的草地和湖。|out 对应屋门之外，用 have lunch outdoors 记在户外吃饭。画里的树荫和湖岸给 outdoors 提供了位置线索。|illustration
favour|favour|把 favour 想成别人伸来的一只援手。|有人抱着装满东西的纸袋上楼，楼梯上方的人也抱着物品。|借搬东西这件事想象有人问 Could you do me a favour? favour 在这里指别人替自己做的一件好事或帮忙。|illustration
nightmare|night · mare|night 是夜晚，mare 联想梦中追你的马。|孩子在被窝里睁大眼，头顶的梦里有黑影在追人。|用 night 记夜间，再用梦泡里的追逐记恐惧。wake up from a nightmare 就是从这个噩梦里惊醒。|illustration
underwear|under · wear|under 是下面，wear 是穿，穿在外衣下面的衣物。|打开的抽屉里整齐放着白色、蓝色的贴身衣物。|under 是在下面，wear 是穿。抽屉里这一层衣服穿在外衣下面，合起来叫 underwear。|illustration
queue|queue|把 q 后一串字母想成排在队头后面、安静等候的人。|人们在条纹棚下的摊位前沿一个方向站好，最前面的人正在买东西。|用视线从队尾沿人群移到窗口，记 join the queue 和 wait in the queue。queue 就是等着按顺序轮到自己的这列人。|illustration
berry|berry|把 berry 想成灌木间一颗颗小而多汁的果子。|枝上结着一簇深蓝色圆果，手指正从中摘下一粒。|把目光放到捏住的一颗小浆果上，记 a berry。图里深蓝色的这一种是 a blueberry，把 blue 和 berry 直接拼在一起。|illustration
lighter|light · er|light 在这里是点燃，-er 是工具。|女子握着带长嘴的点火器，管口的小火苗靠近蜡烛芯。|light 可以作动词表示点燃，-er 在这里指用来做这事的器具。给蜡芯送来火的是 lighter。|illustration
branch|branch|把 branch 想成主干分出一条岔路伸向旁边。|蓝橙色的小鸟从粗树干旁的一根分枝上望出去。|先找到粗树干，再顺着小鸟脚下那根向外伸出的部分看，记 a branch。银行的分行也可借这个分出去的形状用 branch。|illustration
nest|nest|把 nest 想成用细枝草叶围成的安全小碗。|成鸟停在两根树枝之间，几只幼鸟在圆窝里张嘴。|把视线从成鸟移到幼鸟被围住的小窝，记 a bird’s nest。枝条围住雏鸟的样子说明 nest 为什么是鸟的住处。|illustration
decrease|de · crease|de 联想向下，crease 联想一叠折纸，逐张拿走，纸堆降低。|女子从头顶果枝上摘红果并放进篮中，胳膊上还抱着几颗。|盯住树上的数量，摘掉一颗就少一颗。de- 带出往下的方向，The number of fruits on the tree decreases 说的是树上的果子数量减少。|illustration
comment|comment|把 comment 想成作品旁贴着的一张看后感小纸条。|来访者指着画架上的一幅湖景，围着画裙的画家朝她看。|借指点作品的手势想象她说颜色很漂亮，记 make a comment about the painting。comment 是她说出的这一条意见。|illustration
soil|soil|把 soil 想成根能钻入、能捧起一把的地表泥土。|园丁双手捧着一团土，旁边的小树根须伸进深褐色土堆。|沿着根须找到包住它的那层泥土，记 plant a tree in the soil。soil 在图中是植物生长用的土壤。|illustration
risk|risk|把 risk 想成脚下还没踩却可能断掉的一块木板。|花瓶放在桌沿，一只胳膊肘就在瓶边。|想象手臂再往后一点就可能碰倒瓶子，记 the risk of knocking it over。risk 是这种现在还没发生、却有可能发生的坏结果。|illustration
handsome|hand · some|hand 是手，some 联想“有些”，想象英俊的人收获许多招手。|男子穿着深蓝西装坐在窗边，衣领敞开，头发整齐。|从五官和整洁仪表记 a handsome man。handsome 用在人的外貌上时，就是好看、英俊。|illustration
schedule|schedule|把 schedule 想成把任务逐一塞进对应时间格。|女子把活动小卡贴上墙上的三列图表，旁边挂着钟。|看钟知道时间，看卡知道那个时段要做什么，把两部分合起来就是 schedule。check the schedule 是查看日程。|illustration
error|error|把 error 想成正确路线中冒出的红色叉号。|做饭的人正向碗里倒东西，却皱眉扶额，面前有食材和搅拌碗。|借她发现不对劲的表情，想象刚才加错了材料，记 make an error。error 指做法或判断中的错误。|illustration
tyre|tyre|把 y 想成支架，外面套一圈能落地滚动的橡胶环。|骑车人在路上蹲下，伸手检查自行车前轮的黑色外圈。|从车轴沿轮辐一直看向外圈，碰到地面的黑橡胶部分叫 tyre。a flat tyre 指瘪了或没气的轮胎。|illustration
skyscraper|sky · scrap · er|sky 是天空，scrap 联想 scrape 刮擦，-er 是东西，高楼仿佛刮到天空。|行人从街面往上看，最细高的玻璃楼伸到云附近。|sky 是天空，scraper 可想成刮过什么的东西。顺着楼一路抬头，好像楼尖要刮到天，这就是 skyscraper 的画面。|illustration
tiredness|tired · ness|tired 是疲倦，-ness 表示这种状态。|有人把登山包放在长椅边，靠在湖边长椅上喝水歇息。|tired 写人的疲惫感，-ness 把它变成状态名词。想到背包放下、伸腿歇一会儿，就记起 tiredness。|illustration
terribly|terrib · ly|terrib 提示 terrible 可怕，-ly 联想程度大到吓人。|人物裹着很厚的毯子，守着炉子，窗外能看到结霜的景色。|在图中可说 She’s terribly cold，-ly 让 terribly 修饰 cold，强调冷的程度非常高。|illustration
follower|follow · er|follow 是跟随，-er 是人。|球场边穿队服色围巾的观众举起双臂，队员集聚在场内。|follow 原指跟随，-er 指这样做的人。画里有人追随一支球队，为它摇旗呐喊，可用 a follower of the team。|illustration
prayer|pray · er|pray 是祈祷，-er 在这里把所祈求的话变成名词。|女子跪在床边，低头把双手合在一起。|pray 是祈祷的动作，prayer 是所做的祷告。用图里的姿势记 say a prayer。|illustration
mend|mend|抓住 end 末端，联想把裂开的两个末端重新缝合。|女子将一件绿衣放在膝上，一手捏住布料，一手用针线缝。|想象开线的边被针脚拉回在一起，记 mend a jacket。mend 强调把坏了的地方修好。|illustration
antarctica|ant · arctic · a|arctic 提示北极，ant 联想相对的一端，把地球翻到另一头。|冰岸上有大企鹅和小企鹅，海面后方立着高高的冰壁。|用图里的企鹅和海冰记 Antarctica 是南极洲。名字里的 ant- 可想到「对面」，它与 Arctic 指向地球两头。|illustration
bull|bull|把两个 l 想成一对角，整词锁定强壮的成年公牛。|棕红色有角的牛站在围栏前，身体宽厚，肩部隆起。|记 a bull 指公牛。图中用粗壮身体和一对角给它留个视觉印象，词义里最重要的是雄性的牛。|illustration
bury|bury|把 bury 想成物品慢慢被土盖住，最后完全看不见。|狗把头凑向新刨出的土坑，坑口旁有一根骨头。|让画面接着走一步，狗把土拨回去，骨头从地面上消失。bury a bone 就是把骨头埋起来。|illustration
register|register|把 register 想成在名单空白行里正式落下姓名。|柜台后的人拿出卡片，站在另一边的人面向她等候。|借柜台办理手续的情境，记 register at the desk 是到柜台登记。想象工作人员把姓名等信息加入记录，就能把动作记稳。|illustration
attach|at · tach|tach 联想“贴”，at 联想朝目标靠，把附加物贴到主体上。|有人一手按着小铃，一手在自行车把附近把它固定住。|看车铃原本是单独的小件，加到车把上并卡牢就是 attach。attach the bell to the handlebar 把两件物品的连接位置说清楚。|illustration
base|base|把 base 想成积木塔最下面那块稳稳托住全塔的板。|细杆立在圆形金属底盘上，一只手从侧面扶住灯杆。|把目光从灯罩顺着杆拉到底，承托整盏灯的那块圆盘叫 the base of the lamp。base 就是让它立得住的底部。|illustration
depart|de · part|part 是部分，也能联想分开，de 加强分离，把自己从原地分出去。|站台上的人向列车车窗挥手，车窗边也有人挥手。|把画面停在列车驶离站台的开始，记 The train is about to depart。departure 是这次离开的动作或出发时间。|illustration
subtraction|sub · tract · ion|sub 联想从下面拿走，tract 是拉，-ion 表示运算。|小孩在桌边把方块从一堆移开，桌上还留着几块。|tract 可联系拉、拖，subtraction 可以记成从原来的一组里拿走若干。剩下的方块少了，就是减法的结果。|illustration
understanding|under · stand · ing|under 是下面，stand 是站，联想走到表面之下站稳，看清原因。|大人指着自行车模型上的部件，孩子撑着下巴沿他的手看。|understand 是弄明白，-ing 在这里可把它变成名词 understanding。孩子看出各部件怎样配合，就有了对其工作方式的理解。|illustration
receipt|receip · t|receip 联想 receive 收到，末尾 t 像盖章，证明钱已收到。|柜台工作人员递出一张小纸条，顾客身边放着装好的购物袋。|眼睛跟着纸条离开收银台，记 Keep the receipt。receipt 是可证明已经付款的收据，词里的 p 不发音。|illustration
option|opt · ion|opt 是选择，-ion 把可供选择的东西列成一项。|背包客在分岔处停下，一边沿河，一边走进林子。|看向两个都能走的方向，每个可以选的路线就是 an option。optional 则形容可以自行决定要不要做的事。|illustration
pavement|pave · ment|pave 是铺路，-ment 是铺成的东西，联想路边铺好的步行带。|路边的铺装带上有人走路，旁边的马路上行驶着汽车。|pave 是铺路，-ment 表示做出来的东西。在英式英语里，图中与车道分开、给人走的铺装带是 pavement。|illustration
dial|dial|把 dial 想成圆盘旁一圈刻度，指针或旋钮在其中转动。|一只手捏着烤箱圆钮，圆钮四周分布着刻度。|顺着圆周看旋钮的指示线对准哪一格，记 turn the dial。dial 指带刻度、可以读数或调节的盘。|illustration
marvelous|marvel · ous|marvel 是奇观，-ous 表示像奇观一样令人惊叹。|两名背包客站在高处，向倒映雪山的蓝色湖面望去。|marvel 有惊叹的意味，-ous 组成形容词。用雪山倒影这一眼就令人惊叹的景色记 marvelous view。|illustration
requirement|require · ment|require 是要求，-ment 把要求具体列成条件。|滑板场门口一人拿着头盔，正向拎滑板的青年示意。|想象进场前必须戴头盔，Wearing a helmet is a requirement。require 是要求，-ment 把要满足的这项条件说成名词。|illustration
continent|continent|把 continent 想成地球上海水分隔开的巨大片陆地。|女子扶着地球仪，手指点在一整片橙色的非洲陆地上。|看手指圈出的范围，远大于单独国家。a continent 是洲，Africa is a continent 可以和图上的轮廓一起记。|illustration
afford|af · ford|ford 是浅滩，联想钱包里有足够“垫脚石”，才能跨过价格这条河。|女子站在家具店的橙色沙发旁，手上拿着东西，正在打量沙发。|假设她看完价钱再问自己 Can I afford this sofa? afford 说的是付得起这笔钱。|illustration
object|ob · ject|ject 联想投放，ob 联想在面前，一件摆到眼前的东西。|孩子端详手里一枚圆形物，桌上还摆着贝壳和方块。|想用一个词把手里的圆物和桌上的贝壳、方块都叫到，就说 objects。an object 在这里表示能作为独立一件认出来的物体。|illustration
dizzy|dizz · y|dizz 联想打转，-y 表示身处这种状态。|人伸手扶椅子又按着额头，房间上方画着绕圈的线。|沿头顶的圈想象四周像在转、自己站不稳，记 feel dizzy。dizziness 则是这种头晕的感觉。|illustration
cheating|cheat · ing|cheat 是欺骗，-ing 指这种行为。|两人在考桌前写字，一人举纸挡脸，眼睛却朝邻座看。|用目光越过课桌的方向记 cheating。cheat 是作弊，copying someone’s answers during an exam 是图里可联想到的一种作弊。|illustration
stress|stress|把 stress 想成一块块任务压在肩上，背带越绷越紧。|办公桌堆满纸张，桌边的人两手按着脑袋，还有电话和时钟。|把纸堆想成还没完成的一连串任务，脑袋被它们压得紧绷，记 feel under stress 就是感到精神压力。|illustration
absent|ab · sent|ab 联想离开，sent 联想身影，人影离开该在的位置。|教室里多数学生低头写字，中间却有一张空桌椅。|从此处空位想象一位应到却没到的学生，记 be absent from class。absent 描述本应出现却缺席的状态。|illustration
poet|poet|把 poet 想成把普通感受写成凝练诗句的人。|有人在花树下把本子摊在腿上，望着湖上明月，手里拿着笔。|假如把月色写成一首 poem，写下这些诗句的人就是 a poet。图中笔和本子提醒你指的是创作者。|illustration
essential|essent · ial|essent 提示 essence 核心，-ial 表示具有这种重要性。|背包客站在烈日下的沙地里，仰头举着水壶喝水。|把太阳、荒地和水壶连成一个问题，少了什么就很难继续？Water is essential in the desert，essential 表示不可少。|illustration
whale|whale|把 whale 想成海面上先出现巨大背部，接着喷出水雾的动物。|小船边有深色动物的巨背露出水面，上方喷起两道水雾。|先用小船对比巨背，再看头部气孔喷起的水雾，记 a whale 是图中这样浮出水面换气的鲸。|illustration
economics|econom · ics|econom 提示 economy 经济，-ics 表示学科。|一群人围着小镇模型，模型里有农田、房屋和工厂。|借这张桌面想这些地块、人力和物资该怎样用，生产的东西怎样分配。研究这种选择的是 economics，经济学。|illustration
pond|pond|把 pond 想成花园里一眼能望到边的小片水。|近处水面被石头和芦苇围住，睡莲叶间能看到橙色小鱼。|用岸边石头把视线框成一小片水，记 a garden pond。pond 是这种范围较小的池塘。|illustration
delighted|de · light · ed|light 是光，联想好消息点亮内心，-ed 是被点亮后的状态。|女子掀起沙发坐垫，举起一个小东西，脸上笑得很开心。|用找到东西后一下子笑开的表情记 delighted。delight 是很大的喜悦，be delighted to find it 表示找到它特别开心。|illustration
microphone|micro · phone|micro 是微小，phone 是声音，小小声音也能收进去。|台上的人一边向听众说话，一边把麦克风握在嘴边。|micro- 是小，-phone 和声音有关。话筒接收嘴边原来的声音，帮助让后排也听见，记 speak into a microphone。|illustration
drum|drum|把 drum 当作鼓槌落下时浑厚的一声“咚”。|孩子手握鼓槌，面前是用绳绷紧鼓面的圆鼓。|让眼睛跟着鼓槌落到圆面上，在心里听见那一下，记 beat a drum。drum 是承受敲击发声的鼓。|illustration
magician|magic · ian|magic 是魔术，-ian 是专业表演的人。|穿礼服的人在幕布前拉出红布，台下的观众仰头看。|magic 是魔术，-ian 后缀提示人。把舞台上的道具、手势和帘子拼在一起，a magician 就是变魔术的人。|illustration
professional|profession · al|profession 是职业，-al 表示以此为专门职业的。|摄影师操作架在三脚架上的相机，两侧布置了摄影灯。|profession 是职业，-al 描写与这种职业有关。看他专门布灯、调整机位来拍一组像，可以把图中的人称为 a professional photographer。|illustration
stir|stir|把 stir 想成勺子在杯中绕圈，带动里面的东西混合。|女子握住木勺在锅里拨动蔬菜，食材绕勺子分布。|想象勺子沿锅边转一圈，把底下和上面的食材混开，记 stir the soup。stir 的动作线就是勺在锅里的路线。|illustration
major|major|把 major 想成大小清单上用粗笔圈出来的大项。|房前人仰头看破掉一大片的屋顶，地上散着木条和碎片。|借整片屋顶都需要修的规模记 a major repair。major 指程度大或地位重要，图中屋顶是眼下最主要的问题。|illustration
arithmetic|arith · metic|arith 联想数字，metic 联想一套计算办法。|孩子把小圆片分开排在桌上，并用手移动其中几枚。|用小圆片做加减乘除就是在练 arithmetic。挪来增加，挪走减少，把算术的运算直接做给眼睛看。|illustration
shoot|shoot|把两个 o 想成瞄准镜的圆圈，t 像对准目标的准星。|弓手拉开弓，飞出的箭正在朝圆靶移动。|沿着弓弦释放到箭飞向靶的方向记 shoot an arrow。图中 shoot 抓的是发射的瞬间。|illustration
pigeon|pigeon|把 pigeon 想成广场上点着脑袋找食、忽然成群飞起的鸟。|长凳前的灰鸟低头啄地，颈部带一点绿，翅膀上有深条。|把公园里的啄食动作和灰羽黑条放在一起认，记 a pigeon 是图中的鸽子。|illustration
industry|industry|把 industry 想成一排厂房把原料持续变成产品。|工厂里几个人沿着设备和传送线工作，前景摆着成排金属件。|看同样的件怎样由一排工位接力做出来，联想制造业 manufacturing industry。industry 也可用于其他分工形成的行业。|illustration
opportunity|op · port · unity|port 是港口，联想船遇到合适风向，终于有机会驶进港。|攀岩墙边，教练拿着装备对着准备尝试的女子。|从教练递来装备联想到现在可以试一试，记 an opportunity to climb。它强调外部条件给了人做某事的机会。|illustration
cutlery|cut · lery|cut 是切，先抓住刀，再把同桌的叉勺也一起装进餐具抽屉。|盘子右边并排放着餐叉、刀和勺，左侧还有一只杯。|记 cut 能提示其中一件餐刀的用途，cutlery 则能把图上的刀、叉、勺这些餐具统称起来。|illustration
nor|nor|把 n 想成 no 不，接到 or 或者前面，第二项也被否定。|女子向左右两边分别抬起手，一侧递来茶杯，另一侧递来咖啡杯。|用图中的两只杯练 She wants neither tea nor coffee。nor 把第二件也放进否定范围，两样饮料都不选。|illustration
contact|con · tact|con 是一起，tact 是接触，两端碰到一起。|年长女子拿着平板视频聊天，屏幕里的人正笑着面对她。|把隔着距离的人通过画面和声音重新连在一起，记 keep in contact。contact 在图中指人与人之间的联系。|illustration
woollen|wool · len|wool 是羊毛，-len 联想用它织成。|有人用粗线织白围巾，篮里放着不同颜色的线团。|wool 是羊毛，-len 可帮助你记住这个材料形容词，woollen 表示羊毛制的。把图里的线若换成羊毛线，织出的就是 a woollen scarf。|illustration
mad|mad|把 mad 想成怒气冲上来，脸涨红、眉毛竖起。|大人叉着腰看向孩子和地上的碎片，孩子低头站着。|用叉腰的姿势记 He’s mad about the broken dish。mad 在这个句子里表达生气，可用 at 来指生气的对象。|illustration
jail|jail|把 i 想成里面的人，j 和 l 像两边围住他的铁栏。|一个人坐在窄床上，门前有一排粗铁栏杆和锁。|沿着床到门看，栏杆和锁让里面的人无法离开，记 be in jail。jail 就是这样关押人的地方。|illustration
disadvantage|dis · advantage|advantage 是优势，dis- 把有利转成不利。|两个跑者面对平整跑道和泥泞路面，左边人的手按在泥地上。|advantage 是有利条件，dis- 在这里把它反过来。和跑在平地的人比，在泥里起跑属于 a disadvantage。|illustration
familiar|famil · iar|famil 联想 family 家人，像家人那样常见而认得。|拥挤的站里，一名女子举手朝人群外挥，前景有人转身相望。|借她在人群中认出对方的动作，记 a familiar face 是一张认得的脸。familiar 强调以前见过或接触过。|illustration
marvellous|marvell · ous|marvell 提示 marvel 奇观，-ous 表示令人惊叹，英式拼写保留双 l。|一家人在临湖树荫下野餐，面前有花，湖上远处有白帆。|想象当事人望过花地和湖水说 We had a marvellous afternoon。marvel 的惊叹感能帮你记 marvellous 是令人赞叹的。|illustration
cough|cough|把 cough 的声音联想到喉咙被刺激时“咳”的一下。|女子转头用手肘挡住嘴，桌上有一杯水。|看她把嘴藏进臂弯的动作，记 cough into your elbow。cough 可以作动词表示咳嗽，也可以是一次咳嗽或咳嗽症状。|illustration
racket|racket|把 racket 想成一张小网绷在框里，下面接着手柄。|网球选手双手抓着球拍，黄色球已靠近拍面。|从手里的柄看到有网线的圆面，记 a tennis racket。它是击球的工具，图里的拍面快要迎上球。|illustration
similarly|similar · ly|similar 是相似，-ly 表示用相近方式。|两名孩子各坐一张小桌折纸，桌上都放着白色纸船。|similar 表示相似，-ly 让 similarly 去修饰做法。图中两人做相同种类的纸船，可说 They fold the paper similarly。|illustration
jug|jug|把 j 想成弯弯的把手，u 想成开口盛水的壶身。|桌上有一只透明容器，带把手和尖口，里面盛水，旁边摆着玻璃杯。|用把手举起容器，让水从尖口流进小杯，记 a jug of water。jug 指带把手、适合倒液体的壶。|illustration
fashionable|fashion · able|fashion 是潮流，-able 联想带着当下潮流的样子。|女子面向落地镜试穿，背后挂着几排不同颜色的服装。|fashion 是流行风格，-able 组合后表示合乎流行。借试装的画面说 a fashionable outfit，指一身时髦的搭配。|illustration
cracker|crack · er|crack 是裂开时的脆响，-er 联想一咬就响的食物。|手把一片奶酪放在方形薄饼干上，旁边还叠着几片。|用 crack 的断裂声联想咬脆饼时的一声轻响，记 a cracker。图中平薄的方片常和奶酪一起吃。|illustration
trick|trick|把 trick 想成藏在袖子里、让人意想不到的小机关。|椅面上有一只像蜘蛛的小东西，一个孩子吃惊往后退，门后有人探头。|想象门后的人故意把假蜘蛛摆到椅子上，做这件事就是 play a trick on someone。trick 在图中可记成让人受骗或吃惊的把戏。|illustration
advise|ad · vise|vise 联想看法，ad 联想朝对方递，把自己的看法递给他。|两名背包客停在山坡，一人坐着，另一人拿着装备与他说话。|借上山前商量准备的情景，记 I advise you to check your gear。advise 是给出建议的动词，advice 是这份建议。|illustration
identity|ident · ity|ident 联想 identify 认出，-ity 表示特征整体；靠这些确认你是谁。|柜台前，工作人员手拿一张带头像的卡片，抬眼看向来访者。|看她把卡上头像和面前的人相对照，就能记 identity 是一个人可被确认的身份。an identity card 是用来证明这件事的卡。|illustration
reality|real · ity|real 是真实，-ity 把它变成存在的状态。|园丁面前只有几株刚长出的幼苗，头顶的想象画面却是满园鲜花。|从想象泡回到手边的泥和小苗，记 In reality, the plants are still tiny。real 是真实的，reality 是实际的情况。|illustration
lecturer|lecture · r|lecture 是讲课，-r 是讲课的人。|讲台上的人指向人体投影，学生坐在阶梯座位上望着他。|lecture 是讲课或讲座，-er 是做这件事的人。站在图前讲解人体的那位 a lecturer，就是大学课堂里授课的人。|illustration
rate|rate|把 rate 想成用一个量对照另一个量得到的刻度。|两只水龙头一边流成连续水柱，另一边一滴滴落下。|想象让两边同时开一分钟，再比较各接了多少水。放在同一段时间里比较的流量就是 flow rate。|illustration
overcoat|over · coat|over 是在外面，coat 是外套，联想套在其他衣服外面的厚大衣。|雪地里的人穿着一件过膝的棕色外套，领口内还能看到里面的衣服。|over 是在上面，coat 是外套。把它套在别的衣服最外面挡冷，记 put on an overcoat。|illustration
lifestyle|life · style|life 是生活，style 是方式。|有人在湖边准备蔬果，身旁停着自行车，还放着卷起来的垫子。|life 加 style 是生活的方式。用选什么吃、怎样出行、做什么运动来记 lifestyle，这几项习惯常常合在一起说。|illustration
weigh|weigh|把 weigh 想成放到秤盘上，让指针告诉你有多重。|女子把红色水果放到天平一端，另一端摆着砝码。|想象调砝码直到两边相平，就能知道果子有多重。weigh the fruit 是称重，weight 是称出来的重量。|illustration
limited|limit · ed|limit 是边界或限度，-ed 表示被边界框住。|水壶倾得很斜，只落下零星几滴，桌上却排了好几只杯。|limit 是界限，limited 描写有上限的状态。杯子还没装满，壶里的水却要用完了，正适合记 a limited supply of water。|illustration
footbridge|foot · bridge|foot 是脚，bridge 是桥，让人用脚走过去的桥。|一位背包客走过架在溪流上的窄桥，桥两边有木扶栏。|foot 提醒靠脚走，bridge 是桥。用单独一人走过溪水的画面记 cross the footbridge。|illustration
temple|temple|把 temple 想成安静庭院里供奉神像、有人礼拜的建筑。|长阶梯通向有尖顶的建筑，入口里面能看见金色塑像。|沿石阶看到供人礼拜的建筑空间，记 visit a temple。图中的塑像和台阶能帮你想起这是寺庙。|illustration
swan|swan|把 s 想成优雅弯曲的长脖子，后面跟着宽大的水面身影。|芦苇旁有只白鸟游过，长颈弯向水面，身下还有倒影。|用弯颈、白羽和水中的倒影一起记 a swan。图中的颈部像弯起的线，是从普通水鸟中认出它的线索。|illustration
trophy|trophy|把 trophy 想成胜利后举过头顶的发亮奖杯。|穿球衣的人被队友围着，双手把有把手的大杯举过头顶。|看比赛之后团队举起的那只杯，就能记 win a trophy。这里的 trophy 是用来纪念胜利的奖杯。|illustration
treat|treat|把 treat 想成你如何把一个人接到面前、如何照顾安排他。|有人蹲在狗旁给它裹上布，身边还放着一碗水。|用这两个动作练 treat the dog kindly。treat 作动词可以表示如何对待谁，图中这个人的方式是对狗很温柔。|illustration
silk|silk|把 silk 想成细滑得会从指间轻轻溜下的布。|一条有亮光的花布从桌沿垂下，桌上放着白茧和一卷线。|顺着茧、线、垂下的布记 silk。蚕茧可取出蚕丝，再织成图中这样有柔和光泽的丝绸。|illustration
deserve|de · serve|serve 是服务、付出，联想付出之后应当得到相称回报。|花圃中间的人正接过金色奖杯，周围的人看着她拍手。|把她身边种好的花和递来的奖杯连起来，记 She deserves the prize。deserve 表示因为自己的表现而值得得到。|illustration
mental|ment · al|ment 提示 mind 心智，-al 表示与之有关。|坐着的人头顶先有一团乱线，旁边又画出平静发亮的圆球。|把乱线看作烦乱思绪，把圆球看作心情平静。mental 与心智或心理有关，mental state 就是两种心理状态都能用的说法。|illustration
screwdriver|screw · driv · er|screw 是螺丝，driv 提示 drive 驱动，-er 是工具。|一只手把红柄工具的尖端对准柜门铰链上的螺钉。|screw 是螺钉，driver 在这里是带动它转的东西。把工具的尖与螺钉的槽合上再转，记 screwdriver。|illustration
recommend|re · commend|commend 是称赞，re 联想反复，把称赞说给需要的人。|书架前，店员把一本封面有山景的书举给顾客看。|想象店员觉得这本适合她，便说 I recommend this book。recommend 既可以在选书时用，也可用于推荐自己觉得合适的东西。|illustration
drown|drown|把 drown 联想 down 向下，多出的 r 像人挣扎的手臂。|海里的人只露出头和手，岸边的人向水里送出救生圈。|用救生圈正在赶到来记危险，The swimmer could drown。drown 表示人在水中无法呼吸而溺亡，图中呈现的是救援尚在进行。|illustration
section|sect · ion|sect 是切，-ion 是切分出来的部分。|超市里一边是成排面包，前方另有陈列蔬果的区域。|用 section 认出按用途切开的一部分。图里的面包全放在一处，问面包在哪，可以找 the bread section。|illustration
booking|book · ing|book 在这里是预订，-ing 表示预订的安排。|带行李箱的客人站在前台，工作人员从柜台后递出东西。|如果客人先订好再到店，他可说 I have a booking。book 是预订的动作，booking 在这里是已经办好的预订。|illustration
medium|medium|把 medium 想成大小两端之间正好居中的一档。|架上有大小不同的两件衣服，女子拿着一件居中的款式。|把眼睛从小号移到大号，中间那个尺寸叫 medium。试衣时可用 a medium size 来询问中号。|illustration
fisherman|fish · er · man|fish 是鱼，-er 联想捕鱼者，man 是人。|男子站在小船里，把密密装着鱼的网从水里拉起。|fish 提示所捕的东西，man 提示做这事的人。图里拉网的人就是 fisherman，fishing 则是他做的捕捞活动。|illustration
unforgettable|un · forgett · able|forget 是忘记，接 -able 时双写 t；un- 否定“能够忘记”。|坐在海边的人闭眼微笑，想象泡里回放的是船边跃起的鲸。|forget 是忘记，-able 是可以，un- 翻成难以做到。多年后还会浮现那头跃出水面的鲸，就是 an unforgettable sight。|illustration
advertise|ad · vert · ise|vert 联想转向，ad 联想朝某处，-ise 表示动作，让目光转向商品。|面包店门头上方挂着巨大面包图案，路过的人能从街上看见。|把烤好的面包放大到整条街都看得清，就是用招牌 advertise the shop。advertise 是通过宣传让别人知道商品或店铺。|illustration
bandage|band · age|band 是带子，联想用一条条布带包住伤口。|医护人员蹲在椅子旁，把白色长条布绕在患者脚踝上。|眼睛跟着布绕完一圈再一圈，记 a bandage 是包扎用的绷带。bandage 也能作动词表示这样缠扎。|illustration
coconut|coco · nut|nut 是坚果，coco 联想“可口”，外面硬壳、里面可口的水和果肉。|棕榈树下有劈开的褐壳果实，露出厚白果肉。|把粗糙棕壳和切开的白肉一起记 a coconut。coconut milk 中的 coconut 指给这类食物提供味道的椰子。|illustration
fence|fence|把 fence 想成一排竖条连成线，围住一块地。|狗把头伸到两块竖木板之间，外侧是行人小路。|顺着一排木板看出它把狗待的院子和小路隔开了，记 a wooden fence。图里栅栏有空隙，仍然能划清边界。|illustration
court|court|把 court 想成正中有裁判席、双方依规则陈述的场所。|中央高台上坐着法官，两侧有人站在各自的桌边。|看法官居中、双方分立的布置，记 take a case to court。court 在这个场面里指听审和处理案件的法院。|illustration
impressive|im · press · ive|press 是压，im 联想向里，-ive 表示能产生作用，像把印记压进心里。|展厅中央是一尊远高于游客的木雕，人物都显得很小。|用人的尺度和雕像的高度对照，想象走进去会留下怎样的印象。impress 是留下深刻印象，an impressive sculpture 就是令人赞叹的雕像。|illustration
plenty|plenty|把 plenty 想成篮子已经装满，旁边还剩下一大堆。|一家人分坐餐桌，中央是一大锅食物，旁边还有面包和多个碗。|看每人舀一碗以后锅里仍像有余量，就能记 There’s plenty of food。plenty of 表示数量充足。|illustration
variety|vari · ety|vari 是变化，-ety 表示状态，东西不是一个模样。|并排的市场摊上有不同颜色和形状的蔬果，分别装在篮中。|vary 表示变化，有了不同种类就有 variety。用目光数出香蕉、苹果和不同蔬菜，记 a variety of fruit and vegetables。|illustration
chew|chew|把 chew 想成嘴巴合上又张开，牙齿反复压碎食物。|孩子手里拿着三明治，嘴闭着，眼睛望向一边。|借嘴里的一口想象牙齿反复合上，把面包和馅料嚼碎。chew your food 表示咀嚼食物。|illustration
hopefully|hope · ful · ly|hope 是希望，-ful 是充满，-ly 表示带着这样的心情。|穿雨衣的人站在山坡上，乌云间刚露出一块亮色天空。|hope 是希望，-fully 带着这个愿望说接下来的话。看见云间透亮时可以说 Hopefully, the weather will clear。|illustration
christian|christ · ian|Christ 指基督，-ian 表示相关或信奉的人。|彩色窗户的光投在教堂过道上，长椅面向墙上的十字架。|十字架是图中辨认建筑的重要线索。Christian 来自 Christ，用在 a Christian church 中描述基督教的教堂。|illustration
purpose|pur · pose|pose 是摆放，pur 联想“谱”，先把行动要达到的结果摆到计划谱上。|园丁将水倒向蔫下垂的植物，剖面画出了地下的根。|看水从壶里来到根部，问她「为什么浇」，the purpose is to give the plant water。purpose 是她做动作想达到的目的。|illustration
pollution|pollut · ion|pollut 提示 pollute 污染，-ion 表示造成的状态。|工厂烟囱冒出黑烟，岸边大管向河里排水，水面颜色污浊。|pollute 是把原本较干净的东西弄脏，-ion 在这里指造成的污染。图里黑烟和排水可分别连到 air pollution 和 water pollution。|illustration
central|centr · al|centr 是中心，-al 表示处在或属于这里。|街道和建筑围着广场，圆形喷泉位于整幅画的中间。|centre 是中心，-al 构成形容词。让视线沿几条路都回到喷泉，记 the central fountain 指位于中央的喷泉。|illustration
wheelchair|wheel · chair|wheel 是轮子，chair 是椅子，椅子装上轮子就能移动。|湖边小路上的人物坐在椅座上，两侧是可推动的大轮。|wheel 加 chair 就是有轮子的椅子。看椅座接着两侧的大轮如何向前走，记 a wheelchair。|illustration
junction|junct · ion|junct 是连接，-ion 表示连接成的地点。|小车前方有一条支路接入宽路，两条路在房屋旁汇合。|沿两条路走到它们合在一起的点就是 a junction。join 的「接合」也能帮你记住道路在此会合。|illustration
campaign|camp · aign|camp 是营地，联想从一个大本营出发，组织许多人持续行动。|摊位前有几个人一起发东西、收东西，身边有大篮和遮棚。|把摊位、志愿者和共同的任务连起来，想象 a recycling campaign。campaign 是许多人围绕同一目标有组织地开展的一系列行动。|illustration
bitter|bitter|用 bit 联想咬一口，咬到苦味，整张脸都皱起来。|女子端着一只小杯，尝过后眉头和嘴角都皱起来。|用第一口没加糖的咖啡造成的皱眉来记 bitter，像 The coffee tastes bitter。bitter 形容这种苦味。|illustration
overnight|over · night|over 联想跨过，night 是夜晚，跨过整整一夜。|旅客睡在床上，床边放着行李，窗外高挂月亮。|over 和 night 放在一起，想成时间跨过一晚。stay overnight 就是像图里这样在一个地方过夜。|illustration
universe|uni · verse|uni 是一，verse 联想转动，把无数星系想成一个转动的大整体。|地球周围是远近不同的星系、发光的星点和星云。|沿着地球一路把视野拉到星空和星系，所有这些合在一起就是 the universe。图用不同尺度帮你扩开这个范围。|illustration
background|back · ground|back 是后面，ground 是地面，联想主体后面承托它的整片环境。|穿围裙的女子望着手里的旧照片，照片里的人也在厨房工作。|把旧照当成她过去环境的一扇窗，family background 就是能帮助解释她从哪里来、怎样长大的家庭背景。|illustration
direct|di · rect|rect 提示直，联想拿尺画一条不拐弯的线。|列车顺着一条高架轨道驶向玻璃建筑的入口，远处还能看见飞机。|用一条轨道一程到达的画面记 a direct route，强调不需要中途换乘或绕行，direct 是直接的。|illustration
shore|shore|把 shore 想成脚下陆地与面前大水面相遇的边缘。|波浪涌到石滩边，方格布和一双鞋放在离水不远的地方。|从水面往布的方向看，水和陆地相遇的一带就是 shore。walk along the shore 是沿着岸边走。|illustration
rescue|res · cue|cue 联想求救信号，res 联想回应；看到信号就把人带离危险。|消防员站在梯上，抱住屋顶的猫，旁边放着动物箱。|把猫从高处带到安全的地方就是 rescue。记 rescue a cat，图里的梯子说明救援者怎样够到它。|illustration
smooth|smooth|把两个 o 想成圆润滚珠，放在平面上一路滑过没有阻挡。|手掌沿木板上发亮的面滑动，旁边露着一处多刺的木边。|试想手掌从抛平的面摸到旁边毛边的感觉变化。第一处摸起来不硌手，记 a smooth surface。|illustration
cheque/check|cheque/check|cheque 和 check 是这里同一付款凭据的两种拼写，联想银行核验后付款。|一位顾客递出纸条，柜台职员伸手接过，顾客的另一只手拎着包。|借银行柜台的交接来记 write a cheque/check。两种拼法分别见于英式和美式英语，指可用来支付的一种书面凭证。|illustration
ban|ban|把 ban 想成门口一根突然落下的栏杆，明确不让通过。|泳池入口有工作人员举手挡住正要进入的人，旁边是栏杆。|举起的手让他不能再往前走，可以用来想象 a ban on entry。ban 可作动词表示禁止，也能指这道禁令。|illustration
portrait|portrait|把 portrait 想成画框里把一个人的面貌认真留下来。|女子坐着当模特，画家面对画架，画上有她的脸和上身。|从真人看向画架上被画下的脸，记 a portrait of the woman。portrait 是突出人物样貌的画像。|illustration
tap|tap|短词 tap 配一个短动作：手柄一拨，水就流出。|有人转动水槽上的把手，水从弯管流进杯子。|看手一转就能控制水流，记 turn on the tap。tap 在这里指水龙头，和流到杯里的水相连。|illustration
pony|pony|把 pony 想成小朋友站旁边也不会显得特别矮的小马。|戴马术帽的孩子站在一匹棕白相间的矮马上身旁，能摸到它的头。|用孩子和马身的高度记 a pony 是矮种马。骑乘时说 ride a pony，就能把图里的马术帽一并记住。|illustration
infinitive|in · finit · ive|finit 提示限定，in- 是否定，联想动词没被人称和时态套牢的形式。|一个基础人偶在中央，帽子、外套等配件分别摆在它周围。|把尚未加穿戴的人偶类比动词的基本样子。从例子 play 或 to play 看出未按人称和时态变形的形式，记 infinitive。|illustration
suburb|sub · urb|sub 联想下面或外围，urb 是城市，城市核心外围的居住区。|近处街道两侧都是住宅和花园，远处才出现成片高楼。|sub- 可帮你想起城市边缘，urb 与城市有关。从远处楼群移到附近较疏的住宅区，就能记 a suburb。|illustration
property|proper · ty|proper 联想“专属的”，-ty 表示整体，把标着主人姓名的东西收一起。|泳池旁的人伸手把物品放进储物柜，左下还有放在凳上的毛巾。|若柜里是她带来的衣服和包，就可以说 Keep your personal property in the locker。property 指属于某人的财物。|illustration
ribbon|ribbon|把两个 b 的圆肚想成丝带扎出的两个蝴蝶结圈。|双手正在礼盒上把一条宽蓝带系成蝴蝶结。|跟着带子的两端从礼盒底部绕到顶部，再看它被打成结，记 tie a ribbon around the box。|illustration
pity|pity|把 pity 想成看见别人受苦时，心里轻轻往下一沉。|下雨的人行道上，有人蹲下给湿透的小狗围上一块布。|看到小狗被雨淋，心里觉得它可怜，这种心情可用 feel pity for the dog。pity 在图中指同情。|illustration
eastern|east · ern|east 是东，-ern 表示这个方向的。|岛的右侧海面升起太阳，靠那一侧的岸线被金光照亮。|借太阳升起的位置认 east，接上 -ern 成 eastern。the eastern coast 指朝东的海岸，图中正是先被照亮的那一侧。|illustration
scooter|scoot · er|scoot 联想迅速滑走，-er 是工具，脚一蹬就滑出去。|孩子一脚踩在小车踏板，一脚向后蹬，双手握着直立车把。|顺着蹬地、滑行、再蹬一次来记 ride a scooter。图中这种 scooter 是带车把的小滑板车。|illustration
bunch|bunch|把 bunch 想成零散东西被扎紧后鼓成的一团。|一只手提着果梗，下面连着许多紧挨的紫葡萄。|用一根果梗带起许多颗的画面记 a bunch of grapes。bunch 表示一串或一束合在一起的东西。|illustration
sensible|sens · ible|sens 提示感觉与判断，-ible 联想能用得上，遇事用上判断力。|门外下着雨，门里的人穿好了雨衣，手正伸向装伞的包。|用把伞带上解决淋湿的问题记 a sensible decision。sense 可指判断力，sensible 强调凭判断做得合情合理。|illustration
confuse|con · fuse|con 是一起，fuse 是融合，原来分得清的东西混在一起。|椅子的木架、螺丝和板子散在地上，组装的人抓着头。|从一地零件找不出哪件该先装，说明材料把人弄糊涂了。The instructions confuse him 就是说明把他弄糊涂。|illustration
furry|fur · ry|fur 是毛皮，接形容词尾巴时双写 r，联想毛一层层蓬起来。|女孩把一只长着厚毛的兔子抱在腿上，手放在兔背。|fur 是动物身上的毛，-y 表示带有这种特点，双写 r 得 furry。图中摸起来蓬软的兔子就是 a furry rabbit。|illustration
athlete|athlete|把 athlete 想成把训练和比赛排进日常的人。|跑者蹲在跑道起跑位，两手撑地，准备向前发力。|把起跑动作和跑道连起来，记 the athlete is ready to race。athlete 泛指经过训练参加运动的人，图中是一名跑步运动员。|illustration
minibus|mini · bus|mini 是迷你的，bus 是公交车。|站边几个人等着上车，车上窗排短，可以看到里面的几排座位。|mini 是小，bus 是公共汽车。用比大公交短一截的车身和少一些的座位记 minibus。|illustration
outdoor|out · door|out 是外面，door 是门，用作形容词描述门外进行的事。|一家人坐在树下的长桌边吃饭，桌子四周没有墙或屋顶。|用 out 和 door 想出门去，再把 outdoor 放在活动前面，an outdoor meal 就是图中在外面进行的一顿饭。|illustration
curious|curi · ous|curi 联想“刨根问底”，-ous 表示总带这种劲头。|孩子蹲在池边，用放大镜仔细看近处的水生植物。|放大镜让人看见原本忽略的细节，记 be curious about what is in the pond。curious 写想弄明白的心情。|illustration
sweetheart|sweet · heart|sweet 是甜，heart 是心，把心都变甜的那个人。|一位拿着花束的男子与奔来的人在站台张开双臂。|sweet 可以形容甜蜜、可爱，heart 带出感情。图里的相迎可以想象成两位爱人见面，其中一人可称对方为 sweetheart。|illustration
term|term|把 term 想成专业词卡上一个词配一条特定解释。|教师在显微镜旁向孩子指示，头顶的小图突出同样的仪器。|想象老师先教大家用 microscope 称这件器具。a scientific term 是在科学里有专门含义的用语，term 在这里就指术语。|illustration
cosy|cosy|把 cosy 想成寒夜缩进小沙发，暖光和软毯把你包住。|窗外飘雪，屋内的人裹着毯子坐在壁炉旁。|把热炉、软椅、毯子和外面的大雪一起比较体感，记 a cosy room。cosy 是温暖而舒服，常用来形容这样的小空间。|illustration
wage|wage|把 wage 想成干完活后按约定拿到手的工钱。|工坊里，穿外套的人把钞票递给穿工作服的人，旁边是工作台。|从工作台移到手里的钞票，记 earn a wage 是工作换来工资。图用钱从一人到另一人的动作提示报酬。|illustration
scare|scare|把 scare 想成安静里突然蹿出一个影子，心一下提起来。|红气球炸成碎片，孩子四肢张开往后跳。|把爆裂和后跳连成前因后果，A sudden bang can scare a child。scare 表示使人受惊，图中的跳起是反应。|illustration
disappoint|dis · appoint|appoint 联想约好期待，dis- 把期待打散。|女孩打开盒子，看见里面空着，托着下巴皱眉。|想象她本来期待盒里有饼干，空盒让期待落空。An empty tin can disappoint her，disappoint 就是使人失望。|illustration
annoyed|annoy · ed|annoy 是惹烦，-ed 表示已经被惹烦的状态。|有人叉着胳膊皱着眉，打印机旁散着几团弄皱的纸。|设想打印一直出问题，令她心烦。annoy 是惹恼别人，annoyed 是当事人已经感到恼火，图中叉手的姿势很好认。|illustration
developing|develop · ing|develop 是发展，-ing 表示过程还在向前。|街边路面挖开，一队工人在沟里安装新的蓝色管道。|develop 是发展，developing 强调过程正在发生。用街区基础设施还在铺设的画面记 a developing area。|illustration
advertising|advertis · ing|advertis 提示 advertise 宣传，去掉 e 接 -ing，变成持续进行的行业活动。|站台来往的乘客面前，灯箱把橙子和一杯果汁放得很大。|advertise 是宣传，advertising 是做这类事的活动。把画面放到乘客都会经过的地方，借此记 advertising 怎样把商品介绍给很多人。|illustration
research|re · search|search 是寻找，re- 联想反复，围绕问题反复查找验证。|实验桌上摆着按类整理的叶片，观察者低头从显微镜看样本。|把收集样本、分类、放大观察串成一组有目的的调查，记 do research on plants。research 指这样为了找答案而做的研究。|illustration
turning|turn · ing|turn 是转向，-ing 在这里联想发生转向的地方。|主路贴着水岸向左弯，建筑旁另有一条小路接出去。|用 turn 记改变方向，turning 可以是让司机转入另一条路的位置。Take the next turning 就是从下一个转弯口转出去。|illustration
dormitory|dorm · itory|dorm 提示睡觉，-itory 联想专门提供这种用途的地方。|房间两边排着上下铺，几个人在床边各自收拾书包。|dorm- 和睡觉有关，dormitory 可以想成多人同睡的房间。图中成排的床让你记得它是集体寝室。|illustration
chain|chain|把 chain 想成一个圆环扣住另一个圆环，拉住就牵动整串。|自行车和栏杆之间绕着一条粗金属锁链，末端扣了锁。|沿着一个铁环接到下一个看，扣成整条的是 chain。图里的链条把车拴在栏杆上。|illustration
tiring|tir · ing|tir 提示 tire 使疲倦，-ing 描述让人累的事。|人物双手各提一袋购物品，站在长楼梯前，身体有些前弯。|想象提着这些袋子一级一级上去，手臂和腿会累。tiring 形容这件事让人累，tired 形容做完后的人的感受。|illustration
desert|desert|把 desert 的单 s 想成孤零零一株植物，区别双 s 的甜点。|人物牵着骆驼穿过高低相间的橙色沙丘，周围几乎不见植物。|让视线越过几道沙丘仍找不到水源，记 cross the desert。desert 作名词时指像图中这样干旱的地区。|illustration
relation|relat · ion|relat 提示 relate 联系，-ion 把联系变成名词。|两张人像并排挂着，人物分别朝画框之间的方向看。|把两幅画中间空着的地方当作需要补上的联系，问 What is the relation between them? relation 指两人或两件事之间的关系。|illustration
league|league|把 league 想成许多球队把队旗挂到同一张赛程表上。|多种颜色球衣的队员站在同一座球场，中央摆着奖杯。|图中不同队伍朝同一项奖杯努力，可联想到 a football league。league 把多支队伍组织到同一系列的比赛中。|illustration
dryer|dry · er|dry 是使干燥，-er 是工具，专门把水分弄走。|女子把一堆洗好的布从滚筒门口送进去，下方放着衣篓。|dry 是使变干，-er 在这里表示机器。潮衣服从篮子进入图中的滚筒后会变干，记 put the laundry in the dryer。|illustration
seller|sell · er|sell 是卖，-er 是做这件事的人。|集市摊主围着围裙，把碗从柜台内递给来买东西的顾客。|sell 是卖，-er 指做这件事的人。沿着碗从摊内到摊外的方向看，seller 就是把货交给顾客的一方。|illustration
calm|calm|把 calm 想成一杯静水，外面再吵，杯面也没有波纹。|火车站里有人匆忙经过，长凳上的女子坐着，双手放在腿上。|把画面里的急着赶路和安稳坐着作比较，记 stay calm in a busy station。calm 描写保持镇静的状态。|illustration
depressed|de · press · ed|de 是向下，press 是压，-ed 是被压住的状态。|沙发上的一人低着头，另一人坐得很近，把手搭在她肩上。|用 depress 有「往下压」的意象，联想情绪一直提不起来。图中被安慰的姿态可作记忆线索，feel depressed 表示感到很沮丧。|illustration
brilliant|brilli · ant|brilli 联想光亮，-ant 表示发出这种光，表现好得像在发光。|舞者在聚光下腾在半空，台下的人举手鼓掌。|brilliant 原有耀眼的意思。从舞台的亮光想到舞技让人眼前一亮，记 a brilliant performance 是极精彩的演出。|illustration
instrument|instru · ment|instru 联想精密工具，-ment 是东西，在音乐里是制造声音的工具。|三人在岸边演奏，有人拉琴，有人吹奏，还有人敲鼓。|从琴弓看到鼓槌，它们各自让不同器具发出音乐。a musical instrument 可以指图中任何一件这样的乐器。|illustration
fiance|fiance|把 fiance 放在婚礼之前：已有婚约，还没成为丈夫。|女子穿白裙拿着花，牵着身边男子的手走过花摊。|把图想成婚礼前的两人，可用 my fiancé 称呼已经订婚的男方。fiance 是不加重音符号的写法。未婚妻通常写作 fiancée，多一个 e。|illustration
jet|jet|把 jet 想成尾部猛喷气流，把飞机向前推。|飞机带着两个圆形发动机离开跑道，轮子还露在外面。|jet 可以指高速喷流。用图里机翼下的发动机想象向后喷出气流、机身向前起飞，记 a jet 是喷气式飞机。|illustration
crash|crash|把 crash 的声音想成东西猛烈撞碎时“哗啦轰”的一声。|两辆车的车头撞到一起，两个人弯腰察看碰撞的位置。|把眼睛从两条行车路线聚到撞在一起的车头，记 a car crash 是一次撞车事故。也可说 The cars crashed，表示它们撞了。|illustration
fancy|fancy|把 fancy 想成某样东西在脑里晃一下，勾得你想要。|女子隔着面包店玻璃指向一只酥点，店员低头顺着她的手看。|用看见点心便想来一只的念头记 I fancy a pastry。fancy 在这个句型里可表示想要，英式口语常用。|illustration
protest|pro · test|test 联想作证，pro 联想站到前面，站出来表明反对。|一群人面朝建筑正门，在台阶下举起手臂，有人拿着牌子。|把各人的反对聚成一场公开行动，就可叫 a protest。protest 还能作动词，如 protest against a decision，表示公开反对某个决定。|illustration
prisoner|prison · er|prison 是监狱，-er 指处在其中的人。|穿橙衣的人坐在窄床上，门口有铁栏，外面站着看守。|prison 是监狱，-er 提示人。顺着图中的栏杆看谁被关在里面，记 a prisoner 指受关押的人。|illustration
due|due|把 due 想成账单上被圈红的日期，一到就该交。|门口两人面对面，一个人递出纸张，另一个人手里拿着钱包。|借递账单的场景记 The payment is due today。due 在这里表示款已经到了该支付的时间。|illustration
astronaut|astro · naut|astro 是星空，naut 是航行者，在星空中航行的人。|穿太空服的人漂在飞船外，身后能看到地球的弧线。|astro- 与星有关，-naut 带着航行者的意思。看他离开飞船在地球上方活动，就能记住 astronaut 是宇航员。|illustration
surround|sur · round|round 是一圈，sur 联想从各处压上来，四周形成整圈。|林中的小屋前后都是高树，房子只在树丛中露出一块。|round 帮你想到「绕一圈」。把小屋放中间，树木分布在各个方向，The trees surround the house 就是树从四周围住它。|illustration
rely|rely|把 rely 想成身体后仰时，放心把重量交给一根结实支柱。|崎岖岸路上，一名徒步者靠近同伴，手扶着对方借力。|用难走的路和同伴给的支撑记 rely on someone。rely 常跟 on，指需要别人或某物提供帮助。|illustration
salty|salt · y|salt 是盐，-y 表示带这种味道。|女子尝了一口汤后皱脸，碗旁倒着盐瓶，桌上洒了白粒。|salt 是盐，-y 表示带有这种特点。把撒出来的盐和尝汤的表情串起来，The soup tastes salty 就是汤尝起来咸。|illustration
apologize|apolog · ize|apolog 联想 apology 道歉，-ize 把歉意变成说出来的行动。|孩子拿着碎掉的杯子的一部分坐到另一个孩子面前，地毯中间有碎瓷片。|想象碰碎杯子的人看向对方说 I’m sorry，记 apologize for breaking the cup。apologize 是向人表达歉意。|illustration
foreigner|foreign · er|foreign 是外国的，-er 是人。|旅客带着拉杆箱在机场柜台递出证件，窗外停着飞机。|foreign 是外国的，-er 指人。把过境的旅客想成在别国访问的人，a foreigner 是从当地人角度对外国人的称呼。|illustration
engaged|en · gage · d|gage 联想承诺，en 联想进入，-d 表示状态，进入婚姻承诺。|男子单膝跪着举起小盒，女子伸出手看向他。|若求婚得到同意，两人便可以说 We’re engaged。engaged 在图的情境里表示已订婚，engagement 是建立这层约定。|illustration
throughout|through · out|through 是穿过，out 是到尽头，从里面穿到所有角落。|小屋像被切开，能看到从阁楼到几间楼下房间。|through 想成从这头穿过去，out 帮你把范围延展到整座屋。说 There are plants throughout the house，就是楼上楼下多处都有植物。|illustration
fool|fool|把两个 o 想成瞪圆却没看清骗局的眼睛。|男子坐在树枝上锯靠近树干的一段，身边的猫头鹰望着他。|沿锯口想一想，枝条断时他会随自己坐的那段一起掉下。做这种没想后果的事可说 act like a fool，fool 是傻瓜。|illustration
suit|suit|把 suit 想成东西和人像两块拼图刚好合上。|女子试坐黄色椅子，和另一把椅子上的人交谈，后面陈列着家具。|想象她衡量颜色、大小和舒适度，说 This chair suits me。suit 作动词是适合某人的需要。|illustration
time off|time off|time 是时间，off 是脱离工作状态，把时间从工作轨道拿下来。|人物躺在树下的吊床里，地上一个公文包暂时放在一旁。|time 是时间，off 联想到暂时离开工作。公文包留在地上，人去吊床休息，就能记 take time off。|illustration
romantic|roman · tic|roman 联想 romance 爱情故事，-tic 表示故事里的情调。|两人在湖边一张小桌前相对坐着，桌上有花和蜡烛，太阳正在落下。|romance 让人想到爱情，romantic 形容能唤起这种感情的场面。把花和落日合起来，记 a romantic dinner。|illustration
dot|dot|短短的 dot 联想笔尖轻轻落下、立即抬起的一点。|手里的画笔正在白壶上添一点蓝色，周围已经有几枚彩色圆斑。|用笔尖一落就添了一个小圆记 a dot。图中的水壶可以用 a jug with coloured dots 来描述。|illustration
growth|grow · th|grow 是生长，-th 把长大的过程和结果变成名词。|近处有人搭建新房骨架，远处可看到已盖成的许多房子。|grow 是长大或增加，growth 是这个过程。用新屋加到已有街区的画面记 the growth of a town。|illustration
tale|tale|把 tale 想成长辈围炉时一段接一段讲出的故事。|长辈给身边的孩子讲东西，头上像故事场景一般画着飞跃的狐狸和森林。|跟着听众的视线从讲故事的人找到画出的狐狸，记 tell a tale 是讲一个故事。folk tale 可指这样的民间故事。|illustration
previously|previous · ly|previous 是先前的，-ly 把动作放到以前的时间。|陶艺人手捧有花纹的罐，桌边照片里的罐还没上色。|把照片当成过去，把手里的成品当成现在。previously 表示「以前」，The pot was previously unpainted 对应照片那一步。|illustration
stain|stain|把 stain 想成一滴颜色钻进纤维，擦掉表面仍留下印。|洒倒的杯子旁，原本白色的衣料上已经留下大片褐色印迹。|别只看桌上的液体，再看渗到衣料上的褐印，记 a coffee stain。stain 可指这块难清掉的污迹。|illustration
previous|pre · vious|pre- 是在前，联想时间线上排在当前一格之前。|孩子举着一只穿旧了的鞋，地毯上放着一双较新的棕鞋。|借一旧一新想象先前穿的是手里的旧鞋。the previous pair 就是换新之前的那一双，previous 修饰时间或顺序上在前的东西。|illustration
rat|rat|把 rat 想成体型更大的鼠，拖着细长尾巴穿过仓库。|一只有长尾巴的灰色啮齿动物蹲在倒下的空罐边。|图里细长的尾巴、小圆耳和比常见小鼠较粗的身体能做线索，记 a rat 是这里的大鼠。|illustration
vegetarian|veget · arian|veget 提示 vegetable 蔬菜，-arian 是选择某种方式的人。|女子把叉子伸向一盘蔬菜，桌上另一盘是整条鱼。|veget- 提醒植物类食物。借她把手中的叉子转向蔬菜来记 a vegetarian 通常不吃肉、禽或鱼。|illustration
tan|tan|把 tan 想成阳光给皮肤涂了一层浅棕色。|有人解开手腕上的表带，能看见被表带遮住的一条皮肤更浅。|把长期露在阳光下的深色皮肤和表带底下的浅色放在一起，记 get a tan 是把皮肤晒成棕褐色。|illustration
diving|div · ing|div 提示 dive 下潜，去掉 e 接 -ing，动作潜入水下。|潜水者背着气瓶、踩着脚蹼在水下，身旁有鱼群和珊瑚。|dive 有潜入水中的意思，diving 指这种活动。图里的气瓶提示可以联想到 scuba diving，水肺潜水。|illustration
greet|greet|把 greet 想成门一开，笑容和一句问候一起迎上去。|屋里的人打开门，面向提箱来访的客人伸手欢迎。|跟着动作从开门到说欢迎，记 greet a guest。greeting 可以指说出的问候，也可以指表示欢迎的动作。|illustration
brochure|brochure|把 brochure 想成折几折就能塞进口袋的小资料册。|柜台前的客人摊开一份折页，纸上是海岸照片，职员面向他讲解。|把合起来容易带走、打开可并排看图和信息的纸页记作 a travel brochure。brochure 常用来介绍景点、项目或商品。|illustration
ladybird|lady · bird|lady 是女士，bird 是鸟，联想穿红底黑点裙的小飞虫女士。|手指正点向叶片上一只红背黑斑的小甲虫。|按手指的方向找到红黑小甲虫，记 ladybird 是英式英语里对这类瓢虫的称呼，美式英语常用 ladybug。|illustration
sleeve|sleeve|把两个 e 想成手臂穿过的长布筒，顺着胳膊包到手腕。|准备洗东西的人伸着一只手，把那条手臂上的衣料向上卷。|认准从衣服肩部顺着臂膀包下来的部分，这一筒布叫 sleeve。roll up your sleeves 就是把袖子卷起来。|illustration
examination|examin · ation|examin 提示 examine 检查，-ation 是系统进行的检查过程。|学生分开坐在桌前写答卷，另一个人在中间过道巡视。|examine 是检查，-ation 形成名词。用独立做答、有人巡视的画面记 an examination 是检验掌握程度的考试。|illustration
cardboard|card · board|card 是卡片纸，board 是板，像板一样厚硬的纸。|孩子用剪刀剪褐色厚板，桌上摆着用同样材料做的小房子。|看纸板能够挺住、又可以剪出门窗，记 cardboard 是这种硬纸板。the cardboard house 就是用它做的模型。|illustration
responsible|respons · ible|respons 提示回应，-ible 联想能承担；事情出了问题愿意站出来。|孩子跪着给狗碗倒粮，狗坐在他对面等。|把喂狗想成分给孩子的一件事，He is responsible for feeding the dog。responsible for 指这件事由谁负责。|illustration
electronic|electron · ic|electron 是电子，-ic 表示依靠电子技术的。|女子打开收音机外壳，露出线路板和零件，桌上摊着工具。|看电路里的元件怎样组合处理信号，想起 electronic devices 是电子设备。electronic 和 electron 属于同一词族。|illustration
fahrenheit|fahrenheit|把 Fahrenheit 和温度计上 °F 标记成一对。|两只温度计一支插在冰水里，一支插在冒热气的容器里。|借冷热两端想起 Fahrenheit 的读数。华氏温标下，标准大气压下水的冰点是 32°F，沸点是 212°F。|illustration
approximately|approximate · ly|approximate 是接近但不完全精确，-ly 表示按近似来讲。|两只几乎一样的罐子装着颗粒，近看顶部高度略有差异。|用近看才能分出高低的量来记 approximately the same amount。-ly 让 approximately 表示「大约」，可用于报接近的数。|illustration
corridor|corridor|把 corridor 想成许多房门共同开向的一条室内长路。|长过道两边连续开着几扇门，一个人往远处有光的尽头走。|把自己放到过道中间，沿一条通道就能到左右几个房间。walk down the corridor 就是沿这条走廊走。|illustration
tick|tick|把 tick 想成钟的一声滴答，或核对后笔尖的一勾。|有人把耳朵凑到露出金色齿轮的钟旁边。|想象听见齿轮每秒响一声，tick, tick。The clock ticks 就是这座钟在滴答作响，词形可借这个声音来记。|illustration
hurricane|hurricane|把 hurricane 想成气象图上巨大旋转云团，把风雨整个卷起。|海边街道下着大雨，棕榈树被风压弯，天空有旋卷的云。|把狂风、树弯和海边的雨合成热带强风暴的画面，记 a hurricane。hurricane 指这种强烈的热带气旋。|illustration
bible|bible|把 Bible 和书脊上的十字架、基督教经典放在一起记。|有十字记号的书打开放在教堂木制讲台上，一束光照下来。|用教堂的讲台和书上的十字记得 the Bible。在英语里专指《圣经》时首字母写大写。|illustration
warning|warn · ing|warn 是警告，-ing 把提醒危险的内容变成信号。|崖边一人向前迈步，另一人伸直手掌示意停下。|先在脑里看到边缘的落差，再理解拦住对方的人在给 warning。warn 是提醒有危险，warning 就是这个警告。|illustration
retell|re · tell|re- 是再次，tell 是讲，把听过的内容重新讲一遍。|孩子张开胳膊给伙伴讲故事，头上浮现龙和山地。|tell 是讲述，re- 是再一次。假如他把听过的龙故事换成自己的话讲一遍，就是 retell the story。|illustration
loudspeaker|loud · speak · er|loud 是大声，speak 是说，-er 是装置，让声音变大传远。|站台上方挂着喇叭，线条从喇叭口传向等车的人。|loud 是响亮的，speaker 可指发声装置。看声音从高处散开，就能记 an announcement over the loudspeaker。|illustration
net|net|把 net 想成细线交叉留小孔，能让水过却拦住鱼。|渔人站在水中，从网眼织成的兜里提起一条鱼。|水从网眼漏出去，鱼却留在里面。把这两件事放在一起，记 a fishing net 是捕鱼的网具。|illustration
delivery|deliver · y|deliver 是送达，-y 把送货这件事变成名词。|门外的人把纸箱递给门里的人，两人手同时托住盒底。|deliver 是把物品送到收件者，-y 形成名词 delivery。箱子从车程来到她手上，就是一次送货。|illustration
campus|camp · us|camp 是营地，us 是我们，联想我们学习生活的一大片营地。|背包学生穿过草地旁的小道，两侧是不同的学校建筑。|不要只指一间教室，把草地、路和教学楼当作学校的整片区域，记 walk across the campus 是走过校园。|illustration
similarity|similar · ity|similar 是相似，-ity 把“相似”变成可比较的特点。|两个人举起各自的蓝白碗，碗沿和深蓝花样看起来很接近。|similar 描写两样东西相似，-ity 表示这个特点。对着碗找共同的配色和外形，看到的每个相似点都是 a similarity。|illustration
weapon|weapon|把 weapon 想成能用于进攻或防御的一件装备。|展柜里竖着一柄长剑，旁边放着圆盾，参观者从一侧观看。|把视线落在展柜中用于攻击的剑上，记 a weapon。古代的剑可以是 weapon，旁边那面盾在这个场景中用于防护。|illustration
personally|personal · ly|personal 是个人的，-ly 把说话范围拉回自己。|甜点桌边，各人伸手挑不同的食物，桌上有几种蛋糕和水果。|想象其中一人说 Personally, I’d choose the fruit。从 person 到 personally，句首这个词把结论限定为「就我个人而言」。|illustration
throat|throat|把 throat 想成嘴往身体深处通的一段窄通道。|有人站在屋里，一手拿杯，另一手碰着脖子前面。|手摸到的位置向里是咽喉，记 a sore throat。想喝水缓解时，能顺手把手里的杯子也一起记进来。|illustration
dare|dare|把 dare 想成脚在边缘犹豫后，终于向前迈出。|一位独唱者独自走到亮着的舞台中央，台下坐满观众。|借上台前要不要迈出那一步记 dare to sing in front of an audience。dare 指有勇气去做有压力或怕做的事。|illustration
confident|con · fid · ent|con 联想充分，fid 是信任，-ent 表示状态，充分相信自己的能力。|台上的人直视听众，两手打开，台下的人都朝着她。|把这个放松、敢面对大家的样子记成 a confident speaker。confident 描写有信心的人，confidence 是那份信心。|illustration
arrow|arrow|把 arrow 想成一根细杆头上装了尖角，尖端指明方向。|走廊中一支发光的箭头指向右边开着的门，人物也往那边走。|从箭尾一路看到尖端，尖端指出该走的方向，记 follow the arrow 是顺着箭头走。|illustration
grade|grade|把 grade 想成一级一级台阶，成绩把表现放到相应台阶上。|老师将写过的纸递给孩子，孩子低头看纸上的标记。|用交卷后拿到纸的时刻记 get a grade。grade 在图中表示老师评给作业或考试的成绩。|illustration
episode|epi · sode|把 episode 想成连续故事中切出来的一段，每次只播放一块。|一家人望着电视，旁边有一条竖着的胶片，每格画面不同。|把连续故事分为几段，每次看完能暂停，下一次接着看，就可以说 watch another episode。episode 是剧集中的一集。|illustration
frame|frame|把 frame 想成先搭出四周支架，再把画或部件放进去。|女子把相片放进木质边框，桌上还摆着工具。|看边框从相片的四周托住并保护它，记 a photo frame。frame 就是围在外面承托内容的框。|illustration
scenery|scene · ry|scene 是景象，-ry 联想许多景象汇成整体。|两位徒步者从树旁眺望湖面，雪山和倒影铺满前方。|scene 能提示你眼前的一幕，scenery 把这片山水景色作为整体。enjoy the scenery 对应停下来看风景的两个人。|illustration
lover|love · r|love 是爱，-r 指爱着的人。|湖边长凳上两人挨着坐，一人把花递向身边的人。|love 是爱，-er 指人。借两人在长凳上亲密相对的画面，记 lover 可指一个人的情人或恋爱对象。|illustration
elbow|el · bow|bow 是弓，联想手臂弯起后形成的弓形关节。|女子举起弯着的手臂，另一只手指着这条胳膊的折角。|顺着上臂转向前臂时，中间凸出来的关节就是 elbow。bend your elbow 是把胳膊在这里弯起来。|illustration
stationery|station · ery|station 联想固定的位置，-ery 联想物品集合，把书桌上的用品集中记。|抽屉分格放着铅笔、纸、信封、尺和其他书写用品。|在图里拿一张纸再挑一支笔，这类写字用的东西可合称 stationery。把 e 和抽屉里的 envelope 一起记，帮助记住这个拼法。|illustration
though|though|把 though 想成句子里一块“承认如此，但还要继续”的转折踏板。|大雨中有人撑伞走向仍然亮着灯的面包店。|把雨很大和她仍然出门两件事接起来，Though it was raining, she went to the bakery。though 引出让后面动作显得出乎意料的条件。|illustration
pressure|press · ure|press 是压，-ure 是作用或状态，任务像手掌向下压。|坐在书桌前的人捂着脑袋，几个人从不同方向把书递过来。|press 有挤压感。想象书和任务从四面往一人这边压，记 feel under pressure 是觉得精神上有压力。|illustration
flour|flour|用同音 flower 花作线索：面粉扬起来像白色花雾。|女子将粉倒到桌面，旁边放着擀面杖，桌上松松铺着白粉。|从撒粉到擀面想象接下来的做法，记 a little flour 是少量面粉。flour 和 flower 一样发音，可用图里的擀面杖锁定面粉的意思。|illustration
keep-fit|keep- · fit|keep 是保持，fit 是身体健康，把健康状态持续保住。|几个人在明亮的房间里做相同的侧弯伸展，双脚分开站稳。|keep 是保持，fit 是体能状态好。图中跟着做的伸展可记作 a keep-fit class，目的是通过活动保持体能。|illustration
sunburn|sun · burn|sun 是太阳，burn 是灼伤，被太阳晒得像烫过。|艳阳下，人物肩背发红，肩带经过的部分颜色较浅。|sun 加 burn，把受光的红皮和被带子遮住的浅印并在一起，就能记 sunburn 是日晒造成的灼伤。|illustration
performer|perform · er|perform 是表演，-er 是做这件事的人。|有人在围观者中间把几只橙色球抛向空中，观众望着他拍手。|perform 是表演，-er 指人。跟着球从手到空中，看是谁在给人表演，中心那位就是 performer。|illustration
chimney|chimney|把 chimney 想成屋顶往天空伸的一根排烟管。|砖柱从屋顶伸起，白烟沿它向上升到空中。|从屋顶跟着烟往上，再倒回来想象烟由屋内沿通道排出。屋顶突出的一段叫 chimney。|illustration
length|leng · th|leng 提示 long 长，-th 把长短变成可测量的量。|两个人在桌子两端拉着量尺，尺沿桌子较长的一边伸展。|long 是长的，length 是长度。跟着尺从长边的这一头看到另一头，记 measure the length of the table。|illustration
recognize|re · cogn · ize|re 是再次，cogn 是知道，-ize 表示动作，再次看到就知道是谁。|站台里有人从人群中快步走来，举起手朝前景的人打招呼。|re- 可以帮你想起又一次看见，-cogn- 和知道、认识有关。看到熟悉的人并知道是谁，记 recognize a friend。|illustration
shock|shock|把 shock 想成平静心湖突然砸进一块巨石。|巨大的断树横压在自行车上，背包客停在树旁低头看。|先看本来可骑的车，再看突然横过来的树干，想到眼前变故带来 a shock。shock 在这里就是突然的震惊。|illustration
baby-sit|baby- · sit|baby 是小孩，sit 是坐，联想大人不在时留下坐守照看。|大人坐在两个搭积木的孩子身旁，门外另有两人走远。|baby 提示照看的对象，sit 让你想到留下陪伴。图中的大人暂时在场看着孩子，可用 baby-sit 表示这种代看。|illustration
sticky|stick · y|stick 是粘住，-y 表示带这种性质。|孩子从罐旁把手抬起，指尖还拖着几根拉长的金色黏丝。|stick 有黏住的意思，-y 表示有这种性质。用手抬开后蜜还连在指尖上记 sticky。|illustration
symptom|symptom|把 symptom 想成身体仪表盘亮起的一盏提示灯。|医生按着患者颈前的位置，旁边的图标出喉部。|假如患者说吞咽时喉咙疼，那是 a symptom。symptom 指身体用不舒服的变化提醒人可能患病。|illustration
honeymoon|honey · moon|honey 是蜂蜜，moon 是月亮，把新婚时光想成泡在蜜里的月亮。|一对穿浅色衣服的人坐在沙滩上，身边有花和行李。|honey 带出甜蜜，moon 可帮助你记起一段时间。把沙滩的两人想成新婚后一起旅行，记 go on a honeymoon。|illustration
translate|trans · late|trans 是跨越，late 联想把内容搬过去，跨过语言边界。|博物馆里，一名带胸牌的人夹在两名参观者之间，用手势讲解。|借三人站位想象她把一方的话转成另一方能听懂的语言。translate 是翻译，translation 是译出的话或译文。|illustration
cabin|cabin|把 cabin 想成森林里用木头搭起的小住处。|林边湖岸有一栋木屋，旁边一条短木码头伸到水上。|用一座供人停留的小木屋来记 a cabin by the lake。cabin 在这个场景中是与周围林地相接的简朴小屋。|illustration
effort|ef · fort|fort 是堡垒，联想为了攻下一座难关而投入的力气。|两个人一前一后抬着大沙发上楼，身体分别向着不同方向使劲。|看楼梯让两人不得不一起抬高沙发，记 It takes effort to move it upstairs。effort 指为做到这件事付出的力气或努力。|illustration
boxer|box · er|box 在这里是拳击，-er 是从事它的人。|戴手套的人举起双拳，面前立着供练习出拳的靶。|box 作动词可以表示打拳，-er 指做这项运动的人。a boxer 就是图里戴拳套练出拳的人。|illustration
battery|battery|把 battery 想成可随身携带的小电仓。|一只手把圆柱电池装进没亮的手电，旁边另一支手电射出光。|把电池装入和手电亮起来连成因果，记 put a battery in the torch。battery 指为器具供电的电池。|illustration
goods|good · s|good 是好的，-s 联想一件件可供买卖的好东西。|摊主和顾客之间摆满了篮子及其他编织物品。|把一整桌摆出来等待出售的物品看成 goods。图里的篮子是商品之一，goods 通常用复数形式。|illustration
aged|age · d|age 是年龄，-d 表示处于这个年龄状态。|生日蛋糕上插着一排蜡烛，孩子俯身靠近蛋糕，身旁坐着大人。|用蜡烛提醒自己问孩子几岁。aged 放在数字前表示「……岁的」，如 a child aged six，图中不必按蜡烛判定真实年龄。|illustration
current|current|把 current 想成时间河流中此刻正经过脚边的水。|人物坐在现有的客厅里，头顶的图画着一个空房间。|把人现在坐着的屋子当作 her current living room。current 在这里把时间对准此刻，表示现在的。|illustration
shocked|shock · ed|shock 是冲击，-ed 表示人已经受到冲击。|厨房里的机器涌出水，地板淹湿，门口的人张嘴、手臂摊开。|shock 是突来的震惊，shocked 是看到这一幕的人已经很吃惊。She was shocked to find water on the floor 把人的反应和图里的原因连起来。|illustration
exhausted|ex · haust · ed|ex 是向外，haust 联想抽取，-ed 是被抽完后的状态。|徒步者把背包卸在长凳上，双肘垂向膝盖，低头坐着。|exhaust 可以指耗尽，-ed 描写人像把体力用完。用放下背包后只想低头歇着的姿势记 exhausted。|illustration
enjoyment|enjoy · ment|enjoy 是享受，-ment 把体验中的愉快变成名词。|老人在树下微笑，手心伸向飞来的小鸟。|enjoy 是享受，-ment 形成名词。看他一边伸手一边笑，记 get enjoyment from feeding birds，体会乐趣来自什么。|illustration
belief|belie · f|belie 提示 believe 相信，把“我相信”装进心里的一个确定盒子。|孩子正骑自行车往前，大人在后面边跑边伸手，孩子还看着前方。|想象大人相信孩子能自己骑，就可说 have belief in the child’s ability。believe 是相信，belief 是这份信念。|illustration
community|commun · ity|commun 是共同，-ity 是群体，把共用生活空间的人聚起来。|邻居围着花圃一起种植，有人递工具，也有人蹲在花边。|用 common 的共同感想象生活在附近的人一起照料花园，记 a local community。community 可指彼此有联系的这群居民。|illustration
intention|in · tent · ion|tent 联想拉紧，in 指向心里，注意力先在心里拉向一个目标。|园丁蹲在泥坑前，头顶的想象中有一棵枝叶茂盛的大树。|从眼前准备的坑看到心中打算实现的结果，记 Her intention is to plant a tree。intend 表示打算，intention 是心里的这个打算。|illustration
strict|strict|把 strict 想成拉得很紧的线，规则不允许随便松动。|泳池边的人举起手制止一个孩子，其他几个孩子在后面排队。|观察举手制止和排队的秩序，记 be strict about pool rules。strict 表示对规则或要求执行得很严。|illustration
frightening|frighten · ing|frighten 是使害怕，-ing 形容事物具有让人害怕的作用。|孩子把被角抓在身前，窗外黑云中打出一道闪电。|frighten 表示使人害怕，frightening 写让人害怕的东西。用窗外闪电和抓被子的动作对上 a frightening storm。|illustration
track|track|把 track 想成行动之后在地上留下的一条可循路径。|两人背着包，沿树林间一条露出泥土的窄道往山下走。|沿脚能落下的那条土路一直看到远处，记 follow a forest track。track 在这里是人踩出来或能通行的小路。|illustration
northern|north · ern|north 是北，-ern 表示该方向的。|地球仪顶端覆着一片白雪，冰上一带有几座小房子。|north 指北方，加 -ern 得到形容词。顺着地球仪指向北极的一端看，那里位于 the northern part of the globe。|illustration
unless|un · less|把 unless 想成条件闸门：不满足例外条件，就按原规则走。|一家人和狗站在露台边，远处有黑云和雨帘，桌椅还留在外面。|借露台和雨云来练 We’ll eat outside unless it rains。unless 引出唯一会让原计划改变的条件。|illustration
precious|preci · ous|preci 联想 price 价格，-ous 联想价值高；也可贵在不可替代。|戴手套的手从盒中小心托出一条挂有宝石的项链。|贵重物品被单独装盒，拿的时候还很小心。把这些细节串起来记 precious jewels，precious 表示因为珍贵而值得爱护。|illustration
economic|econom · ic|econom 提示 economy 经济，-ic 表示相关。|市场摊位前有人买卖，远处工厂烟囱伸过镇上的屋顶。|economy 包括生产、买卖和用钱，-ic 形成形容词。把工厂生产和市场销售连起来，就是图中的 economic activity。|illustration
fuel|fuel|把 fuel 想成机器“吃”的粮食，吃下后才有动力。|人把加油枪插在车尾的加油口，软管连回加油泵。|跟着加油枪把液体送进车里，想象车有了开动所需的能源。fuel 是能供车发动的燃料，也可用在其他动力来源上。|illustration
paste|paste|把 paste 想成粉加水调到能抹、能粘的稠糊。|木勺从碗里舀起很浓的糊，垂下的一段粗而慢。|用勺上黏稠、还能缓慢流动的样子记 paste。它指调成的糊状物，如 garlic paste 就是蒜泥。|illustration
financial|financ · ial|financ 提示 finance 财务，-ial 表示相关。|三个人坐在桌边，面前排着几个装钱的罐子，旁边有计算器。|finance 是管理钱，-al 描写与这事有关。钱分罐、拿计算器清点的情境可以记成 financial planning。|illustration
chin|chin|把 chin 想成说话时在嘴巴下面一上一下的尖端。|孩子坐在桌边，用手托着下嘴唇下面突出的部位。|用手找一找自己的下巴，再看图中手掌托住的位置，记 rest your chin on your hand。|illustration
partly|part · ly|part 是一部分，-ly 表示只按这一部分来说。|小路的一侧盖满金黄色树叶，另一侧仍能看见空地。|part 是一部分，-ly 使 partly 修饰遮盖的程度。The path is partly covered in leaves 说明树叶只盖住了可见路面的部分。|illustration
basically|basic · al · ly|basic 是基础，后面的尾巴把话拉回最基本层面。|两辆车并排停在路旁，篮子和装饰略不同，结构都是两轮加车架。|basic 是基本的，-ly 让 basically 表示「基本上」。忽略篮筐和细节时，可以说 The two bikes are basically the same。|illustration
poisonous|poison · ous|poison 是毒，-ous 表示含有或具有这种性质。|孩子伸手够鲜红的小果，身边大人抬手拦在果枝下方。|poison 是毒物，-ous 构成形容词。借伸手被挡的画面记 Some wild berries are poisonous，词义指含有会伤害人的毒性。|illustration
old-fashioned|old- · fashion · ed|old 是旧，fashion 是风尚，-ed 表示带着这种风尚。|带摆锤的木钟和转盘电话放在一张铺蕾丝布的桌子上。|old 是旧，fashion 在这里用来想风格。把需要转动拨号的电话和摆钟一起记，可说 an old-fashioned telephone。|illustration
vanilla|vanilla|把 vanilla 和冰淇淋店最常见的淡色香草口味绑在一起。|女子往碗里滴深色液体，台面放着几支细长的黑荚。|看台上细长香草荚，再看从小瓶滴进拌料里的香味来源，记 vanilla extract 是香草精，vanilla 指香草这种香料。|illustration
recycled|re · cycl · ed|re- 是再次，cycl 是循环，-ed 表示已完成；材料绕一圈回来重新用。|桌边堆有旧纸，女子从盛着纸浆的浅槽中举起一张薄片。|re- 表示再，cycle 表示循环。用旧纸变纸浆、纸浆又做成纸的过程记 recycled paper。|illustration
clue|clue|把 clue 想成黑暗房间里露出的一小段线头，抓住就能往下追。|房间地毯上有一串泥脚印，一个人蹲着沿印记看向小狗。|跟着一枚枚脚印往前追，它们能告诉你谁刚走过。a clue 就是这样能把人带向答案的线索。|illustration
dime|dime|把 dime 想成一枚币顶得上十枚一分硬币。|手心放着几枚不同颜色的硬币，其中一枚很小且呈银色。|借一把零钱来记 a dime 在美国或加拿大等常指面值十美分的硬币，ten dimes 等于一元当地货币。|illustration
truth|tru · th|tru 提示 true 真实，-th 把真实变成所追寻的事实。|孩子把一件碎掉的东西藏在背后，面前的大人蹲下与他对视。|想象大人问真实发生了什么，说出来就是 tell the truth。true 是真实的，truth 是那件事的实情。|illustration
fountain|fountain|把 fountain 想成地面水柱一股股向上冒，再落回池中。|广场中央的大水盆向上喷水，水柱落下又回到池中。|让目光跟着喷上去再落回的水柱走一遍，记 a fountain 是持续喷水的喷泉。|illustration
pirate|pirate|把 pirate 和海面、黑旗、抢船这组画面一起记。|男子抱着箱子走在两艘船之间的窄板上，穿着海盗装束。|把船、箱子和跨船的动作串在一起，想象 a pirate 抢走船上的财物。pirate 指海上的劫掠者。|illustration
bald|bald|把 bald 想成头顶原来的发丛消失，露出一大片皮肤。|男子举起帽子，头顶露出光亮的皮肤。|画里先戴帽、再露出光头，差别一下就看出来。bald 描写头上没有头发或显著秃着。|illustration
simply|simp · ly|simp 提示 simple 简单，-ly 表示没有额外复杂东西，可引申“仅仅”。|桌上摆了许多甜品，女子把手伸向一块朴素的点心。|借许多选择里只挑简单的一块，练 She simply wants a biscuit。simply 在这种说法里表示「仅仅」。|illustration
definite|de · finit · e|finit 提示边界，联想给模糊答案画出清楚边界。|顾客在有许多蛋糕的柜前，手指明确朝着某一个。|从犹豫看一排到指准一个，就可以说 make a definite choice。definite 表示边界清楚、确定下来。|illustration
gentle|gentle|把 gentle 想成托住肥皂泡的手，动作轻到不把它碰破。|孩子手掌贴在蜷着的小猫背上，大人坐在旁边微笑。|想象手只轻轻滑过毛层，用 Be gentle with the cat 记 gentle。它形容动作轻柔、待人或动物温和。|illustration
comedian|comed · ian|comed 提示 comedy 喜剧，-ian 是专门做这件事的人。|一个表演者弯腰靠近台上的话筒，前排有人仰头看。|comedy 是喜剧，-ian 指从事它的人。图里若是通过说笑话让观众发笑，他就是 a comedian。|illustration
performance|perform · ance|perform 是执行或表现，-ance 是做出来的情况或结果。|体操运动员在垫上伸起两臂，旁边的人拍着手。|perform 是完成表演或展示，-ance 将其变成名词。图中 a good performance 可以指她刚展示出的好表现。|illustration
dorm|dorm|dorm 是 dormitory 的简短说法，把长宿舍名缩成门牌上的短标签。|房间里放着并排的多张床，学生在两侧分别收拾东西。|dorm 是 dormitory 的简称。用多人共享一个睡觉和放行李的房间记 a student dorm。|illustration
trend|trend|把 trend 想成许多零散小箭头逐渐朝同一方向。|路上前景的几个人穿着样式相近的鞋，后面有人坐着整理鞋带。|一双鞋先被一个人采用，再慢慢出现于许多人脚上，就能记 a fashion trend。trend 指逐渐成为共同选择的发展走向。|illustration
valley|valley|把 v 当成两座山之间向下凹的地形，水沿最低处流。|两排高山向中间下倾，一条河绕过下方草地。|沿山坡从高处滑到河道，夹在山之间的低洼地带就是 valley。图里河的走向能带你穿过山谷。|illustration
convince|con · vinc · e|vinc 联想征服，con 加强，靠理由征服对方的疑虑。|园丁举起一株连根的植物，正对另一人展示根上沾的土。|假设她原来不信植物已长根，看到实物后才接受这个判断，这就是 convince someone。图里的根可以充当使人信服的证据。|illustration
hallway|hall · way|hall 是大厅，way 是通道，联想连着大厅和各房间的路。|孩子在屋内狭长过道上朝敞开的门走，两边各有房门。|hall 可以是过道，way 是走的路线。跟着孩子从一间屋通向其他门，记 walk down the hallway。|illustration
sew|sew|把 sew 想成针线在布料两侧来回穿，把散开的边连起来。|手指捏着纽扣，对着绿色衣料拉动一根蓝线。|跟着针线穿过纽扣孔再拉紧，记 sew on a button 是缝上一颗纽扣。sew 在这里是用针线把两件东西固在一起。|illustration
journal|journ · al|journ 联想按日记录，后来把持续记录和研究汇成定期出版物。|研究者在显微镜旁翻看一册印有叶片和放大图样的书刊。|借那些专门的图和说明来记 a scientific journal，一种持续出版并刊载研究文章的期刊。|illustration
persuading|per · suad · ing|suad 联想劝说，per 联想深入，-ing 表示正进行，用话把人逐步引向决定。|姐姐把一勺食物送近男孩，男孩用手推拒，仍看着勺子。|想象她边递勺子边劝弟弟尝一口，She is persuading him to try it。persuading 让「劝人去做」成为正在发生的动作。|illustration
lively|live · ly|live 是活，-ly 在这里形成形容词，像满屋都活跃起来。|几个人在院子里张开手跑跳，小狗也抬起前爪。|live 提醒你感觉有生命活力，把每个人挥手跳起来的姿势一起记，a lively group 就是很有活力的一群人。|illustration
sculpture|sculpt · ure|sculpt 是雕刻塑造，-ure 是形成的作品。|展厅中间有一匹立在方座上的铜色马，人能绕着底座看。|sculpt 是雕塑，-ure 带出做成的作品。能从不同角度欣赏的这匹艺术品可叫 a sculpture of a horse。|illustration
demand|de · mand|mand 联想命令，de 加强，像需要在敲桌子：我要这个。|店窗前好几个人挨着排队，店员一次只和最前面的人交接商品。|想象队里的人都来买同一种商品，就能记 strong demand for it。demand 是人们想买到或需要得到的量。|illustration
classical|classic · al|classic 是经典，-al 表示与之相关，联想流传已久的经典乐曲。|指挥站在整支乐队中间，弦乐手分别拿着小提琴和大提琴。|classical 有属于经典传统的意思。用指挥和成组弦乐器一起记 classical music，古典音乐。|illustration
coal|coal|把 coal 想成地下挖出的一块块黑色燃料石。|铲子上是黑色的块，旁边炉门里有橙红色火光。|让黑块从铁铲进到燃烧的炉内，记 burn coal 是烧煤。黑块和红火是图里的前后变化。|illustration
contents|con · tent · s|tent 是帐篷，con 联想聚拢，-s 把里面各件东西逐件列出。|打开的背包里外散着水壶、围巾、盒子和折伞。|contain 是装，contents 指里面装的东西。把这些物品一个个收回原处，就是把 the contents of the bag 装回包里。|illustration
neat|neat|把 neat 想成把参差不齐的边缘轻轻拍齐。|衣柜里挂的衣服排成一列，叠的衣物一摞摞，鞋排列在下面。|看每类东西各就各位，记 keep the wardrobe neat。neat 在这里是整齐有条理。|illustration
communicate|commun · ic · ate|commun 是共同，-ate 表示行动，把自己的信息送到共同空间。|两人坐在长凳上对视，一人抬手，另一人也用手势回应。|找出从一人发出、另一人领会的东西。communicate 可通过话语或手势，图里手的动作提示信息怎样在两人间传递。|illustration
announce|an · nounce|nounce 联想声音，an 联想向人群，消息从一个点传到大家耳中。|女子在讲台上发言，下面许多人面朝她坐着。|如果她借话筒让全场第一次知道某项决定，就可以说 announce the decision。announce 指把消息公开说给大家。|illustration
society|soci · ety|soci 联想同伴，-ety 是群体；无数人与关系织成一张大网。|街巷里有人干活，有人推轮椅，有人在树下和孩子相处。|把画中这些不同角色和他们在同一地方的相互联系看作整体，记 society 指有共同生活和往来的社会。|illustration
ad|ad|ad 是 advertisement 的短写，联想把长广告名缩成角落里的小标签。|夜里橱窗把一瓶香水放在聚光下，一个行人停在窗外看。|ad 是 advertisement 的简写。用香水和聚光灯吸引行人停下来，这整面展示可以帮助记 an ad for perfume。|illustration
open-air|open- · air|open 是敞开，air 是空气，场地直接敞向天空。|一排摊位设在街上，虽然有遮棚，上方仍能看到一大片蓝天。|open 是开放的，air 提示外面的空气。an open-air market 是在露天地方经营的市场。|illustration
muscle|muscle|把 muscle 想成皮肤下面一束束会收缩的拉绳。|女子弯臂提起哑铃，上臂鼓出一块明显的曲线。|把自己上臂弯起来也能摸到用力收紧的一部分。图中那块 muscle 就是帮助抬起哑铃的肌肉。|illustration
feature|feature|把 feature 想成众多相似东西里让你一眼认出的醒目标记。|女子拎着一只红背包，仔细看它的拉链和肩带，周围还有几款包。|想象用一项设计来介绍红包，比如外袋便于取物。a feature of this backpack 就是这款背包值得拿出来讲的一项特点。|illustration
specially|special · ly|special 是特别的，-ly 表示为了特定对象专门去做。|修理者蹲在椅子边处理坐面的布，边上放着裁好的材料和工具。|想象这些布专门按这把椅子的形状裁好，The fabric is specially cut for this chair。specially 强调专门为了一个用途。|illustration
dolphin|dol · phin|phin 借近音 fin 鳍，联想灵巧海豚露鳍跃出水面。|一只灰色动物跃出海面，弯背下方带起许多水花。|沿着尖吻看到背鳍和弯起的身形，记 a dolphin jumping out of the water。跳出水面的轮廓就是海豚的线索。|illustration
maid|maid|把 maid 想成酒店走廊里推着清洁车整理客房的人。|穿围裙的女子俯身整理酒店房间的白床单，身边有清洁推车。|用推车、床单和铺床动作联想到 hotel maid，指从事客房清洁和整理的女服务人员。|illustration
apologise|apolog · ise|apolog 提示 apology 歉意，-ise 是动作尾巴，与 apologize 是拼写变体。|孩子蹲在倒下的杯旁，拿布擦洒出的液体，狗坐着看他。|借杯子打翻后的情景想一句 I apologise for spilling the drink。apologise 是英式常见拼法，狗在旁边让人容易记住说歉意的场景。|illustration
sickness|sick · ness|sick 是生病的，-ness 把它变成身体的状态。|一个孩子躺在被中，身旁的人弯腰递水，脚边还有趴着的猫。|sick 描写病着的人，-ness 把情况写成名词。用卧床需要照料的画面记 sickness 表示疾病或患病的状态。|illustration
firework|fire · work|fire 是火，work 是作品，想象用火在夜空做一幅作品。|湖边的人抬头看夜空中的亮点炸成大片彩光，水面映出火花。|fire 是火，work 在这里可借发出的效果来记。把空中一次亮光的盛放记成 a firework。|illustration
politics|polit · ics|polit 联想公共治理，-ics 联想一整套活动或领域。|圆形议事厅里有人站在主席台发表讲话，听众围坐。|用不同席位的人共同商议公共事务的画面记 politics。politics 包括围绕公共决定和权力产生的活动。|illustration
warn|warn|把 warn 想成看到危险后先举起手，拦住还没靠近的人。|孩子踮起脚去够冒热气的锅，大人伸手挡住并指向锅。|用手在孩子碰到之前拦一下，想象她说小心烫。warn someone about the hot pan 就是事先提醒有危险。|illustration
wipe|wipe|把 wipe 想成一块布贴着表面带走污物的一次扫过。|有人用布贴着桌面往前擦，旁边的杯子倒了，水还在桌上。|眼睛跟着布经过有水的地方，想象经过以后只剩干净桌面。wipe the table 指用布擦桌子。|illustration
accountant|account · ant|account 是账目，-ant 是负责的人。|桌前的人一手拿账单，手边有计算器和几本文件夹，电脑显示图表。|account 可指账目，-ant 指做这项工作的人。图中把账单、数额和记录一一对照的人就是 accountant。|illustration
comparison|compar · ison|compar 提示 compare 比较，-ison 是比较的过程或结果。|女子把两件款式相近但颜色不同的夹克举在一起，左右打量。|compare 是比较，comparison 是进行的比较。看两件的颜色和口袋时，就在 make a comparison between the jackets。|illustration
chemical|chem · ic · al|chem 提示 chemistry 化学，后面的尾巴把它连到化学物质。|戴护目镜的人用滴管向锥形瓶加液体，台上还立着试管。|借护目镜保护眼睛、滴管准确取液的细节，记 a chemical 是用于实验或生产的化学物质。|illustration
range|range|把 range 想成尺子两端之间的一整段，不只一个点。|水果摊上从大西瓜到小浆果分层摆放，顾客站在几排水果前。|让视线扫过从大到小、不同颜色的水果，就记 a wide range of fruit。range 在这里指可选品种伸展到多大范围。|illustration
mystery|myst · ery|myst 联想 mist 迷雾，-ery 联想一整团，真相被雾包住。|有人蹲在一串湿泥印前托腮，小狗和脚印都在不远处。|先只看到脚印，暂时还不知道是谁走过，就是 a mystery。查到脚印和来者能对上，才算 solve the mystery。|illustration
typist|typ · ist|typ 提示 type 打字，去掉 e 接 -ist，专门从事这项工作的人。|女子坐在屏幕前打字，键盘边有一厚叠待整理的纸。|type 是打字，-ist 指做事的人。图中可把纸上的内容想成她正录入电脑的东西，a typist 就是负责打字的人。|illustration
guidebook|guide · book|guide 是引导，book 是书，把向导装进一本书。|背包客拿着摊开的书，书面有图，抬头能望见湖对岸的城堡。|guide 是指导，book 是书。用书先认出远处的建筑，再决定往哪里游览，记 a guidebook。|illustration
spinach|spin · ach|spin 是旋转，联想菠菜长叶在锅里一转，立刻变软。|女子从碗上方拎起一把绿叶，叶柄都朝同一方向，等着处理。|用这把叶片柔软、带细叶柄的蔬菜记 spinach。要说这把菠菜，可用 a bunch of spinach。|illustration
comfort|com · fort|fort 是堡垒，com 联想一起，把自己安放在温暖安全的小堡垒里。|人物盖着厚毯坐进扶手椅里，杯子在身边，脚边的猫蜷着。|把软椅、毯子和可伸手拿到的热饮带来的舒服合起来，记 sit in comfort。comfort 在图里指身体上的舒适。|illustration
allergic|allerg · ic|allerg 提示 allergy 过敏，-ic 表示有这种反应。|女子裹着毯子擦鼻子，旁边窗边摆了植物。|借这个画面设想如果接触花粉才这样，可说 She is allergic to pollen。allergic to 用来指出引起过敏反应的东西。|illustration
link|link|把 link 想成链上连接两端的那一只环。|石桥跨过水面，把河两边的小路接起来。|从一岸沿拱桥走到另一岸，桥就是 a link between the two sides。link 还可以比喻事物之间的联系。|illustration
flavour|flavour|把 flavour 想成舌头和鼻子共同收到的一封食物来信。|做饭的人把勺凑到嘴边，锅冒热气，面前有柠檬和香草。|想象柠檬的酸香和香草的味一起被尝出来，可以说 the flavour of the soup。flavour 包括这道食物尝起来的风味。|illustration
goose|goose|把两个 o 想成圆身体，前端伸出长脖子，走路还爱伸头叫。|白鸟迈着橙色蹼脚在岸边走，长颈直立，嘴也是橙色。|用橙嘴、橙脚和迈步的长脖白鸟来记 a goose。一只 goose，几只则写 geese。|illustration
informal|in · formal|formal 是正式的，in- 否定正式，衣领和规矩一起松下来。|几人在客厅沙发边聊天，有人松散坐着，桌上摆着饮料。|formal 是正式的，in- 让它变成轻松随意的。用客厅闲谈的画面记 an informal conversation。|illustration
salmon|salmon|把 salmon 与橙粉色鱼肉切片绑在一起记。|银色斑点鱼从急流里跃起，身体弯过了瀑布边。|用鱼逆着水流跃过落差的动作记 a salmon。salmon 是鲑鱼，词里的 l 不发音。|illustration
turkey|turkey|把 turkey 想成尾羽像扇子展开、身体圆大的家禽。|鸟把褐色尾羽张成很大的扇面，头和颈上有红色肉垂。|用扇形尾羽和红颈记 a turkey 是火鸡。这里小写 turkey 指鸟。|illustration
tape-recording|tape- · record · ing|tape 是磁带，record 是记录，-ing 指录制出的声音或录音活动。|一家人围着照片册，柜上有一台录音设备，正面对他们。|借家人一起听回放的场景，把 tape 磁带和 recording 录下的声音加起来，记 a tape-recording 是一段磁带录音。|illustration
unknown|un · known|known 是被知道的，un- 表示否定，名字还藏在问号后。|几个人围着一件半露出的旧器物，有人摊开手，有人托腮观察。|known 是已知道的，un- 表示否定。假如谁也说不出它来自哪里，可以说 Its origin is unknown。|illustration
accent|accent|把 accent 想成每个人说话时带着的一枚家乡声音印章。|两个徒步者坐着交谈，头顶气泡内的音符形状和排列不一样。|同一句话听上去节奏或声音不同，借两组音符记 accent。accent 在这个场景中指说话时能听出来的口音。|illustration
windmill|wind · mill|wind 是风，mill 是磨坊，让风来推磨。|石塔上有四片大叶，田边的人朝这座建筑看。|wind 是风，mill 原指磨坊。风推叶片转动，转动的力带动机器，这样的风车磨坊就是 windmill。|illustration
percentage|per · cent · age|per 是每，cent 是百，-age 表示数量，把整体分成一百份来看。|圆盘被分成多份，其中几份装满蓝莓，其余留白。|先数圆盘全部份数，再数有蓝莓的份数，就能求有蓝莓部分的 percentage。per cent 的意思是每百，百分比把这个占比换成每 100 份来表示。|illustration
guilty|guilt · y|guilt 是过错或罪责，-y 表示带着这种责任。|孩子拿着罐子看向旁边，身后的大人叉腰望着他。|假设他刚偷偷拿了罐里的东西，想躲开大人目光，可用 feel guilty。guilty 也可表示确实犯了过错。|illustration
aquarium|aqu · arium|aqu 是水，-arium 是容纳某物的地方，专门装水养鱼。|孩子跪着看透明鱼缸，缸里有水草和几条橙色小鱼。|aqua 带出水，-arium 可提示一个容器或场所。图里水下小环境被玻璃装在一起，就是 an aquarium。|illustration
competitor|compet · itor|compet 提示 compete 竞争，-itor 是参与的人。|一位顾客站在两个水果摊之间，两边摊主都朝她展示商品。|compete 是竞争，-itor 指参加竞争的人。两边摊主都希望顾客买自己的水果，因此 each seller has a competitor。|illustration
breathe|breath · e|breath 是一口气，加 e 变动作，把这一口气吸进又呼出。|围着围巾的人扬起脸，口边有一团白雾，周围是雪地。|在冷空气里看见那团白雾，想象吸进再呼出来，就是 breathe。breath 是一口气，breathe 是呼吸的动作。|illustration
mechanic|mechan · ic|mechan 提示 machine 机械，把它和钻进机器查故障的人放一起。|工人弯腰探向汽车打开的引擎盖，一侧放了工具箱。|顺着扳手看到他在检查发动机，记 an auto mechanic 是汽车修理工。mechanic 强调会检查和修理机器。|illustration
entertain|enter · tain|enter 是进入，tain 联想停留，让快乐进入并留住大家。|表演者操纵两只提线木偶，孩子围坐在地毯上笑着看。|让孩子们盯着木偶的动作并感到好玩，就叫 entertain the children。entertainment 可以指他们看到的这个娱乐活动。|illustration
alcohol|alcohol|把 alcohol 想成酒类标签上标出的那种成分。|服务员把瓶中的红色饮料倒进玻璃杯，旁边另有一杯金黄色饮料。|借倒红酒的情景记 wine contains alcohol。alcohol 可以指饮品中所含的酒精，也常泛指酒类饮品。|illustration
basement|base · ment|base 是底部，-ment 联想空间，房子底层再往下的房间。|房屋剖面下方有一层地下空间，楼梯通往置物架和自行车旁。|base 提醒你看建筑底部，-ment 形成名词。顺着楼梯向下走到地面以下的这一层，就是 basement。|illustration
sneeze|sneeze|把 sneeze 的声音想成憋不住的一声“啊嚏”。|女子用纸巾盖住口鼻，脸和肩部向前缩。|想象鼻子突然发痒，借纸巾遮住飞出的气流，记 sneeze 表示打喷嚏。|illustration
treatment|treat · ment|treat 是处理或治疗，-ment 表示所采用的过程与方法。|医护人员在椅边给男子受伤的脚缠包扎布。|treat 可以是治疗，-ment 形成名词。图里的清理和包扎可作为一次 treatment，即为了伤病采取的治疗。|illustration
self-service|self- · service|self 是自己，service 是服务，把原来别人做的服务交给自己。|女子拿着盘子沿餐台选菜，夹菜的工具就放在每个格盘旁。|self 是自己，service 是服务。顾客自己取食物的餐台就是 self-service buffet。|illustration
honest|honest|把 honest 想成心里和嘴上放着同一张真实记录，h 不发音。|女子把地上捡起似的钱包交向一名男子，男子伸手接。|假设这是男子刚丢的钱包，愿意交还而不据为己有，就能说 She is honest。honest 可以形容对别人诚实守信。|illustration
tractor|tract · or|tract 是拉，-or 是机器，能拉重物和农具的机器。|橙色车辆沿农田行进，车后拖着翻土的器件，土面出现平行沟。|tract 让人想到拉，-or 提示做这事的工具。图中靠大轮拖着农具走的车就是 tractor。|illustration
yell|yell|把 yell 想成距离太远时，用力从胸口送出的一声大喊。|看台上的人把两手拢到嘴边，朝远处球场上的球员发声。|想到声音要越过看台传到草地就得喊得很响，记 yell at the players。yell 表示大声喊叫。|illustration
victim|victim|把 victim 想成事故现场那个需要帮助、承担了伤害的人。|洪水漫到屋门，一名救援者半蹲在水里，面前有人裹着毯子。|看谁的家被水淹、谁需要帮助，便能明白 a flood victim 指因洪灾受害的人。|illustration
damage|damage|把 damage 想成完好物品被碰撞后留下裂口，功能也受影响。|一棵倒树压上小屋，屋顶裂开，地上散着碎片。|跟着树干看到本来完整的屋顶破成什么样，记 damage to the roof。damage 指造成的损坏。|illustration
sponge|sponge|把 sponge 想成布满小孔、喝水很快的小软块。|手把黄色多孔块按在台面的积水上。|想象水钻进一排小孔，拿起时台面上的水就少了。这个能吸水的工具叫 a sponge。|illustration
arrest|ar · rest|rest 是停下，联想警方让逃跑的人停住，不能继续自由行动。|警察站在警车前，把男子的双手控制在背后。|手被制住，接下来不能自由离开，记 arrest a suspect 就是逮捕嫌疑人。|illustration
living|liv · ing|liv 提示 live 活着，去掉 e 接 -ing，生命还在进行。|孩子趴在池边看蛙，水面溅起了水花。|跟着蛙从石边跳入水里，借动作记 living 表示活着的。living things 是有生命的东西。|illustration
amusing|amus · ing|amus 提示 amuse 逗乐，去掉 e 接 -ing，形容能把人逗笑的。|小狗叼着一只比嘴还宽的拖鞋，孩子在旁边笑。|amuse 是逗人发笑，amusing 描写让人笑的事。图里那只大拖鞋让狗的举动显得特别好笑。|illustration
carton|cart · on|cart 是小车，on 是在上面，联想搬运车上叠着的纸箱。|手拿一盒牛奶往杯子倒，纸盒上端折出倾倒口。|看硬纸折成带口的盒，再顺着牛奶流进杯子，记 a carton of milk。|illustration
grateful|grate · ful|grate 联想“感激”，-ful 是充满，把别人的帮助满满记在心里。|门边堆着纸箱，两人站在箱旁握手。|借搬箱的情境想一句 I’m grateful for your help。grateful 表示对对方所做的事心存感谢。|illustration
waist|waist|把 waist 想成裤腰带圈住的那一圈身体。|女子把软尺绕过肋骨和髋部之间一圈。|让视线跟着软尺绕一圈，量的这个地方叫 waist。measure your waist 是量腰围。|illustration
cyclist|cycl · ist|cycl 提示 cycle 自行车，去掉 e 接 -ist，骑车的人。|有人戴头盔骑车经过湖边小路，手握车把。|cycle 可以指骑车，-ist 指这样做的人。图里沿路蹬踏板的人就是 a cyclist。|illustration
subtitle|sub · title|sub 是下面，title 是文字标题，联想放在影像下方的话语文字。|人坐在电视前，屏幕下方用一排小图标示意角色对话。|把示意图标换成屏幕下方和对白同步出现的文字，就知道 a subtitle 放在哪、做什么。sub- 提示在下方。|illustration
recover|re · cover|re 是重新，cover 是覆盖，联想伤口重新盖好，身体回到原来状态。|女子靠在床头，盖着被子，端着一碗食物露出笑容。|想象她从需要卧床慢慢恢复到平常的生活，记 recover from an illness。recover 是恢复过来。|illustration
nod|nod|把 o 想成头，前后两边支着脖子，头轻轻上下动。|咖啡桌旁女子低着头看杯子，服务员在一旁倒饮料。|借这个姿势想象服务员一问，她把头往下点一下表示同意。nod 就是这个点头动作。|illustration
trumpet|trumpet|把 trumpet 想成前端喇叭口、声音明亮的小铜管。|男子对着吹嘴吹气，手指按在三个阀键上，喇叭口朝外。|从吹嘴沿盘绕的金管看到外张的喇叭口，记 play the trumpet 是吹小号。|illustration
sandy|sand · y|sand 是沙，-y 表示铺着或有很多。|海水边的浅色岸上留着一串清楚的脚印。|sand 是沙，-y 描写多沙的样子。能在地面踩出这样的印子，可以联想到 a sandy beach。|illustration
tradition|trad · ition|trad 联想传递，-ition 表示传下来的做法，一代把习惯交给下一代。|几代人围着桌子一起给面皮加馅，旁边摆了许多成品。|想象孩子每年都向长辈学桌上这一套做法，记 a family tradition。tradition 是这样传给下一代的习惯。|illustration
atlantic|atlantic|把 Atlantic 写在欧洲非洲与美洲之间的大片海面上。|地球仪上美洲和欧洲、非洲分在左右，中间的水域上有小船。|让小船从画左的美洲航向画右的欧洲，跨过的这片水就是 the Atlantic。|illustration
whistle|whistle|把 whistle 想成气流穿过小口时发出的尖细长音。|女子洗东西时把嘴唇收圆，窗旁画着音符。|试着做出图里的嘴形，吹出尖细的音，记 whistle a tune 是用口哨吹曲子。|illustration
strength|streng · th|streng 提示 strong 强壮，-th 把强壮变成可发挥的力量。|男子弯膝举起一个箱子，正把它送向高处的柜格。|strong 是有力量，strength 是那股力量。看箱子从肩边升到架上，记 It takes strength to lift the box。|illustration
tear|tear|把 tear 想成两只手向相反方向拉，整张纸从中裂开。|两只手分别向外用力，白纸中间张开了锯齿状裂口。|沿裂口向两边拉，记 tear the paper 是把纸撕破。这个动词的读音和表示眼泪的 tear 不同。|illustration
navy|nav · y|nav 提示航海，把军队放到航海舰船上。|穿制服的人站在大舰的甲板上，身后可见舰载装置。|把制服人员和他们在海上服役的舰船放在一起，记 serve in the navy 就是在海军服役。|illustration
brief|brief|把 brief 想成厚文件被压缩成一张只留重点的小纸。|背包客停在湖边长凳处喝水，登山包还背着。|借背包都没卸就接着要走的样子记 a brief stop，指只停一小会儿。|illustration
pole|pole|把 l 想成一根高高直立的长杆，最上面还能挂旗。|帐篷布从顶端垂向四边，人用手扶着中央的直杆。|沿杆从地面看到帐篷顶，记 a tent pole。杆把顶端撑起来，图里能直接看出它的作用。|illustration
unique|uni · que|uni 是一，联想只有这一件、找不到第二件相同的。|一排白碗旁，陶艺人手里拿起一只带蓝色纹样的碗。|从整架白碗中一眼看到唯一不同的花纹，记 a unique design。unique 抓的是只有这样一个。|illustration
package|pack · age|pack 是打包，-age 联想打包完成的一整件。|快递员在门边将封好的纸箱递给屋里的人。|把这一箱物件看成已包好、准备递送的一件，记 a package arrives 就是包裹到了。|illustration
loan|loan|把 loan 想成钱先离开主人去帮忙，约好以后还回来。|柜台两边的人看着资料，柜台上正在交接钱或凭据。|想象先从银行拿到一笔钱，以后再照约定还。take out a loan 就是申请借这样一笔贷款。|illustration
brunch|br · unch|br 来自 breakfast 早餐的开头，unch 来自 lunch 午餐的后部，两顿拼成一顿。|几人坐在湖边小桌，有饮料、面包和好几种餐点。|brunch 把 breakfast 的开头和 lunch 的末尾接起来。借一桌丰盛餐点想周末晚一点吃的一餐。|illustration
forbidden|forbid · den|forbid 是禁止，-den 联想已经被明确禁止后的状态。|展品的旁边，一位看守举起手掌，拦住正伸手的参观者。|沿伸出去的手看见拦阻的手掌，记 Touching the vase is forbidden。forbid 是禁止，forbidden 是规则不允许的。|illustration
eventually|eventual · ly|eventual 联想最终出现的，-ly 把时间拉到整段过程的结尾。|背包客站到岩石高处，面对广阔山谷举起两条胳膊。|把一路攀登放在前面，把山顶举手放在最后，记 She eventually reached the top。eventually 强调经过一段过程后的结果。|illustration
fault|fault|把 fault 想成机器齿轮中那一处坏齿，整机问题从这里开始。|修理工在洗衣机旁拆开一侧，低头查看里面的部件。|想象衣服洗到一半机器停下，他来找哪里出了问题。a fault in the machine 指造成故障的缺陷。|illustration
parcel|parcel|把 parcel 想成物品被纸包住、绳子捆好的邮寄件。|送货人和门里的人同时托住有棕色外包装的纸盒。|把两双手之间封好能寄的那件东西记成 a parcel。send a parcel 就是把包裹寄出去。|illustration
mud|mud|把 mud 想成土喝足了水，变成踩下会粘鞋的稠浆。|绿色靴子陷进褐色湿地，边上有小水坑和溅起的泥点。|把雨水混进泥土，靴子踩下去时黏住靴底的就是 mud。a muddy path 是变得泥泞的小路。|illustration
phrase|phrase|把 phrase 想成几个词先拉起手，组成句子里的一个小队。|孩子把彩色积木一块块扣合，面前还剩几块独立积木。|把每块当成一个词，扣起几块能表达一小段意思，就是 a phrase。on the table 就是这样一个短语。|illustration
upset|up · set|up 联想翻上来，set 是原来的摆放，心里的整齐安排被打翻。|孩子低头搂膝坐在地毯上，前方是一地散开的玩具部件。|想象心爱的玩具散开后很难过，记 He looks upset。upset 可以描述当下难受、烦乱的感受。|illustration
individual|in · divid · ual|divid 是分开，in- 否定，联想不能再分的单独一份。|孩子们围坐一桌，每人面前有自己的一块活动板。|先看大家共用一张桌，再看每个人各有的任务，记 an individual task。individual 在这里把范围缩到个人。|illustration
involved|in · volv · ed|in 是里面，volv 联想卷动，-ed 是状态，人被卷进事情里。|几个园丁和孩子分在花圃的不同位置，有人挖土，有人在种。|把自己安排进图中的分工，哪怕只种一小片，也可说 I got involved in the project。involved 表明在参与。|illustration
totally|total · ly|total 是全部，-ly 表示不留剩余地。|两个同样的碗并排，一只装满莓果，另一只一点东西都没有。|把眼睛放在完全没有果子的一只，记 It is totally empty。totally 和 total 同族，用在这里把空的程度推到完全。|illustration
display|dis · play|dis 联想分散，play 联想摆出，把收藏展开摆给人看。|陶器店里女子把碗摆到墙架上，来客往架上看。|从手里的碗移到人人看得见的位置，记 display the bowls。display 就是把东西放出来供人看。|illustration
minus|minus|把 minus 想成账本里横着的一条减号，从总数拿走一部分。|老师面前的桌上摆着一些苹果，她又拿起了几个。|假设桌上有六个，拿走两个，留下四个，six minus two is four。minus 表示减去后面那个数。|illustration
airmail|air · mail|air 是空中，mail 是邮件，走空中航线的邮件。|机场的人弯腰把白色信袋送向打开的飞机货舱。|air 是航空，mail 是邮件。跟着图里的信袋上飞机，记 send a letter by airmail。|illustration
stolen|stol · en|stol 提示 steal 偷的变化，-en 联想东西已经被偷走。|停车架上没有自行车，空架旁只剩一把锁，有人愣在一旁。|若车被人拿走了，可以说 My bike was stolen。steal 是偷，stolen 是被偷后在句子里用的形式。|illustration
pleasure|pleas · ure|pleas 提示 please 使开心，-ure 是感受到的满足。|人物躺在岸边吊床上，面朝湖与山，胳膊松开搭在身侧。|想象在吊床上享受湖风带来的愉快，记 take pleasure in the view。pleasure 指能感到的乐趣。|illustration
sidewalk|side · walk|side 是旁边，walk 是步行，车道旁专供走路的一带。|大人和孩子走在车道一侧较高的铺装路面，汽车从身边经过。|side 是侧边，walk 提醒步行。图中与汽车道贴着、供人走的一条带就是 sidewalk。|illustration
shortly|short · ly|short 是短，-ly 把等待时间缩短，只需过一小会儿。|提包的人在站牌边等候，公共汽车已经从弯道驶来。|从看见车到车停靠的时间很短，所以可说 The bus will arrive shortly。shortly 意为不久之后。|illustration
secondhand|second · hand|second 是第二，hand 是手，东西从第一位主人手中转到第二双手。|一人握着旧式自行车，另一人在车旁伸手，似乎正商量交接。|把车从第一个车主转到第二个人手里，记 a secondhand bicycle 就是别人用过的二手车。|illustration
poverty|pover · ty|pover 联想 poor 贫穷，-ty 把缺钱缺资源变成生活状态。|大人望向只有少量物品的橱柜，孩子坐在近处空桌旁。|借橱柜里东西很少想象生活资源长期紧缺，记 live in poverty。poor 描写贫困的，poverty 是这种处境。|illustration
official|offici · al|offici 提示 office 机构职务，-al 表示由有权机构出面的。|有人戴着仪式用链章，在书桌前写文件，身后几人看着。|用仪式和签字想象一份经职权批准的文件，记 an official document。official 形容由有正式职权的一方发出的东西。|illustration
registration|registr · ation|registr 提示 register 登记，-ation 表示办理的过程。|柜台前来访者交出卡片，工作人员面对电脑接待。|register 表示登记，-ation 让动作成为过程名词。用交资料后姓名被登记进系统的画面记 registration。|illustration
guided|guid · ed|guid 提示 guide 引导，-ed 表示有引导者带着。|几只小动物聚在溪边，一只猫头鹰朝踩石过水的方向伸翅。|把猫头鹰想作领路者，其他动物一路听它指点，就是 a guided walk。guided 强调有人带领。|illustration
disgusting|disgust · ing|disgust 是厌恶，-ing 描述会激起这种反应的东西。|垃圾桶敞开，气味线向上飘，女子捂住鼻子后仰。|disgust 是强烈的厌恶，disgusting 描写引起这反应的东西。用她捂鼻后退的姿势记 a disgusting smell。|illustration
march|march|把 march 想成一排脚同拍落地，步伐有力而整齐。|穿制服的一队人排成几行，同步把腿伸向前。|只看脚也能看出在同一节拍落地，这种整齐前进叫 march。The band marched down the street 配合图里的行进方向。|illustration
whenever|when · ever|when 是何时，ever 把范围放到任意一次，哪次发生都算。|有人在灶前煮饭，小猫坐在地上仰头看。|假设每次开火小猫都跑来，可说 Whenever she cooks, the cat comes over。whenever 表示每当这件事发生。|illustration
reserve|re · serve|serve 是服务或供给，re 联想往回收，先收住一份专为某人留着。|餐馆服务员一手接电话，前面摆着尚未坐客人的餐桌。|把一张桌留到客人约好的时间，记 reserve a table。reserve 强调先留出来给后来使用。|illustration
affect|af · fect|fect 联想作用，af 联想朝目标施加，让另一方随之变化。|风扇对着桌面吹，几张纸离开原位飞向空中。|先找原因风扇，再找被改变位置的纸。The fan affects where the papers land 中 affect 表示给结果带来影响。|illustration
cathedral|cathedr · al|cathedr 联想主教座椅，-al 表示相关，把特别座位放进教堂。|石柱和尖拱围出高大的室内，彩色大窗旁是祭坛。|用彩窗、巨大的中殿和成排石柱记 a cathedral。cathedral 指主教座堂，规模大的教堂有时正是主教主持教务的地方。|illustration
advantage|ad · vantage|vantage 是有利观察位置，ad 联想站过去，先占一个好位置。|两个人向树上伸手，其中一人踩上小凳子够得更高。|看小凳子改变了两人能摸到的高度，记 The stool gives him an advantage。advantage 是让事情更有利的条件。|illustration
unpleasant|un · pleasant|pleasant 是令人愉快，un- 把好感翻转。|桶盖打开，女子伸手挡在前方并把头转开。|pleasant 是使人愉快的，un- 反转含义。用闻到垃圾后想避开的反应记 an unpleasant smell。|illustration
category|category|把 category 想成整理物品时贴在抽屉上的分类名。|孩子面前有几篮玩具，车和积木各自分放。|按共有特点把一篮车放到一起，就得到一类 a category。分类的时候可以先问哪几件最像。|illustration
warmly|warm · ly|warm 是暖，-ly 表示带着这种感觉，热情像温度传给人。|带行李的人来到门口，里面的人笑着张开两手迎上去。|用 warm 的暖意联想到让来客感觉受欢迎，记 greet someone warmly。warmly 在这里写招呼时的热情。|illustration
cycle|cycle|把 cycle 想成一个圆，走到终点又回到起点。|图里卵、幼虫、蛹和蝶之间画着弧形箭头。|沿箭头走一圈，看到下一代又从卵开始，记 the life cycle of a butterfly。cycle 是能周而复始的一串阶段。|illustration
capital|capit · al|capit 提示头，-al 表示相关，把国家中负责统领的城市想成头部。|城市俯视图中央是大型建筑群和广场，道路由中心延展。|把中央建筑群联想到国家政府办公处所在的城市，记 a capital city。capital 在这里指首都。|illustration
instructor|instruct · or|instruct 是指导，-or 是人。|泳池边的人跪在岸上伸手示范，水里的人一边看一边划水。|instruct 是教导，-or 指做的人。带着学习者分解划水动作的是 a swimming instructor。|illustration
motel|mo · tel|mo 来自 motor 汽车的开头，tel 来自 hotel 旅馆的结尾。|汽车停在一排可直接从室外进入的房间门口，后备箱打开。|motel 由 motor 和 hotel 缩合。把车直接停到房门旁，再就近搬箱子，正是汽车旅馆的典型使用方式。|illustration
sportsman|sports · man|sports 是体育活动，man 是男性，把人和他的运动联系起来。|男子站在网球场上，双脚拉开，伸出球拍去接球。|sports 提示运动，man 提示男性。看球手训练好的接球姿势，记 sportsman 可指从事体育运动的男子。|illustration
load|load|把 load 想成车背上真正压着的那一堆重量。|驴子沿碎石路往上走，两侧驮着用绳固定的袋子。|把注意放在背上压着的那些东西，记 carry a heavy load。load 指被运送或承载的一批货物。|illustration
messenger|messeng · er|messeng 提示 message 消息，-er 是带消息的人。|骑车的人来到柜台前，把一张信封递给职员。|message 是消息，messenger 是把消息送过来的人。看信封从骑车人交到柜台另一边就能记住。|illustration
publish|publ · ish|publ 提示 public 公众，-ish 在这里联想让作品走向公众。|机器滚轮送出一摞摞印好的书，工人正在整齐装箱。|接在印刷之后想这些书被送出供公众阅读，记 publish a book。publish 核心是公开发行。|illustration
humour|humour|把 humour 想成给严肃生活拧开一个笑的出口。|几个人围桌吃饭，一人举手讲话，旁边听众一起笑起来。|想象他说的那句话引得整桌人笑，记 a sense of humour 是能看出或创造这种好笑之处的幽默感。|illustration
tag|tag|把 tag 想成一小片挂在物品旁边、说明身份的牌。|有人捏住挂在衣服上的小卡片，旁边一排衣服也挂在衣架上。|把视线从整件外套移到别在它身上的小纸片，记 a price tag 是标明价格的标签。|illustration
dive|dive|把 dive 想成身体越过水面那条线，朝水下钻。|游泳者从池边离地，双臂伸向水面，头朝下。|沿手臂方向想象身体头先入水的一刻，记 dive into the pool。dive 就是这样跃入水中。|illustration
charge|charge|把 charge 想成服务完成后，账单上新增的一笔应付款。|自行车旁两人正在谈，有人拿着打开的钱包，另一人伸手。|想象修车人说 I charge ten pounds for the repair。charge 在这里是提供服务后收取一笔费用。|illustration
cliff|cliff|把两个 f 想成陡直落下的岩壁，顶端突然没有路。|海边的岩壁几乎直着落入水中，浪拍在岩壁底部。|从顶上的草地一下看到下面浪花，中间近乎直立的岩壁就是 cliff。|illustration
stuff|stuff|把 stuff 想成收拾房间时，暂时没逐件点名的一大堆东西。|女子把桌上的几样日常物品往身上的袋里收，袋里还露着东西。|不知道或不必逐个报出物品名字时，可以概括成 stuff。Put your stuff in the bag 就对应图中的收拾动作。|illustration
litter|litter|把 litter 想成小纸片沿路零零落落散着，而不是放进垃圾桶。|公园长椅没人坐，前方草地和小路却散落纸片和瓶罐。|看原本该放进垃圾桶的东西散了一地，记 pick up litter。litter 指丢在公共场所的垃圾。|illustration
pollute|pollut · e|pollut 提示污染，把干净环境当作一张被污墨滴坏的白纸。|粗管把深褐色的水排入河，近处水下也能看到浑浊扩散。|沿排水管追到颜色变浊的水域，记 The waste pollutes the river。pollute 是让原来干净的环境受到污染。|illustration
pumpkin|pump · kin|pump 是泵，联想像被打气泵充鼓了的橙色大瓜。|台面有整颗橙色瓜，还有切开露出种子的瓜瓣。|用深槽、硬梗和切面一起认出 a pumpkin。想起秋天看到这种瓜的样子，就能记是南瓜。|illustration
cell|cell|把 cell 想成生命大楼里一个个微小房间。|观察者俯向显微镜，旁边圆形示意图画出细胞及内部组成。|从显微镜下的微小单位看到里面还有小结构，记 a cell。cell 是构成生物体的基本单位。|illustration
gently|gent · ly|gent 提示 gentle 温柔，去掉词尾 le 接 -ly，动作轻下来。|女子双手捧着熟睡的小猫，用指尖轻碰它的头。|gentle 形容轻柔，-ly 变成修饰动作的 gently。为了不惊醒猫，图中她会 gently stroke the kitten。|illustration
leaflet|leaf · let|leaf 是叶片或纸页，-let 是小，一小片能传消息的纸叶。|户外桌上叠着许多彩页，有人拿起一张递给来客。|leaf 也可指纸页，-let 有小的意思。拿一张就能带走的宣传小页叫 a leaflet。|illustration
cultural|cultur · al|cultur 提示 culture 文化，去掉 e 接 -al，指向群体生活里的文化部分。|广场摊位间有人演奏、跳舞，也有人坐着分享食物。|culture 可以由舞蹈、音乐和饮食体现，-al 让 cultural 描写和文化有关。把图里这些活动办到一起可称 a cultural festival。|illustration
medium-sized|medium- · size · d|medium 是中等，size 是大小，-d 表示具有这种尺寸。|三只行李箱由小到大排开，人物伸手碰中间那只。|medium 是中间大小，sized 表示有该尺寸。沿三只行李箱看过去，中间一只就是 a medium-sized suitcase。|illustration
southern|south · ern|south 是南，-ern 表示属于这个方向。|有人蹲下来指着地球仪偏下的一片陆地。|south 是南方，-ern 把它变成方位形容词。图里靠地球仪南端的区域可称 the southern part of the globe。|illustration
gain|gain|把 gain 想成原本空着的口袋，一次次添进新收获。|大人跟在自行车后方，孩子张着嘴笑，已经踩着车向前。|想象原来需要扶着，现在敢自己往前骑，记 gain confidence。gain 表示原先没有或不多、现在得到或增多。|illustration
blanket|blanket|把 blanket 想成铺开就能把整个人盖住的大块软布。|女子陷在沙发里，一大片带流苏的布盖住腿和肩。|感受布从肩垂到脚前、把身体包暖，记 wrap yourself in a blanket。blanket 在图中指毯子。|illustration
technical|techn · ic · al|techn 提示技术，后面的尾巴把话题拉到具体操作和工艺。|工人打开机器，对着露出的齿轮等部件操作，旁边孩子在看。|问这些零件各自怎么装、怎么工作，就是问 technical details。technical 形容要靠专门技术理解或完成的事。|illustration
communication|commun · ic · ation|commun 是共同，-ation 表示过程，让信息从一个人进入双方共有的理解。|两人隔桌面对面坐，一人在比画，另一人侧身听。|把一方表达、另一方接收并回应串起来，得到 communication。communicate 是交流的动作。|illustration
darkness|dark · ness|dark 是黑暗，-ness 把光线不足变成一种状态。|关灯的房间里只从门口透进窄光，人物摸着墙往前走。|dark 形容没有光，-ness 形成状态名词。看只有一条亮缝、四周看不清时，记 in the darkness。|illustration
deal|deal|把 deal 想成两只手最后握到一起，双方条件谈妥。|一位带钱的人同穿围裙的人握手，面对面站在室内。|把商量条件之后的握手看作双方确认，记 make a deal。deal 是谈成的一项交易或协议。|illustration
odd|odd|把 odd 想成整齐队列里偏偏多出来的那个异样成员。|街上多为深色的雨伞，中央有一顶红底白点、像蘑菇的伞。|让眼睛先认出普通雨伞，再准确定到像蘑菇的那一顶，记 an odd-looking umbrella。odd 可以形容不同寻常的东西。|illustration
ashtray|ash · tray|ash 是灰，tray 是托盘，专门接住烟灰的小盘。|玻璃浅碟有烟支槽，里面散着烧剩的灰。|ash 是灰，tray 是盘。看灰被集中留下的这个小碟，合起来就是 ashtray。|illustration
apology|apolog · y|apolog 联想道歉，把说出口的“对不起”和补救诚意装成一份。|小孩捧着盆栽走向蹲下的大人，地上另有碎花盆和洒出的土。|想象他打碎花盆后认真说对不起，记 offer an apology。apologize 是道歉，apology 是这份歉意的表达。|illustration
harbour|harbour|把 harbour 想成两只陆地手臂合抱住一片安稳水面。|弧形石墙挡在浪前，墙内水较平，几艘小船停靠。|对比墙外的浪和里面的平水，记 a harbour 是船可以靠泊避风的海港。|illustration
written|writt · en|writt 提示 write 写的变化，-en 表示已写成，话语落到了纸面。|西装男子把一纸文件递向另外两人，纸面能看到文字线条。|write 指写，written 是已经写下来的。把商定的事留在这份纸上，可叫 a written agreement。|illustration
blank|blank|把 blank 想成纸张上一个字也没有的大片留白。|桌上摊着一张干净白纸，笔放在旁边，纸上还没写东西。|等笔的第一笔落下来前，纸面就是 blank。a blank sheet of paper 说的是图中这张空白页。|illustration
leisure|leisure|把 leisure 想成日程表里不被工作占用的一片空地。|人物在树荫下躺进吊床，手上拿着书，身旁没有办公物品。|用能自由安排的一段时间来读书或歇息，就是 leisure time。湖边的吊床提示这是闲暇。|illustration
prepared|pre · par · ed|pre 是事先，par 联想安排，-ed 是已完成，提前把所需排到位。|背包客站在远行小路上，包上扎着装备，脚穿厚登山鞋。|prepare 是事前准备，prepared 是所需东西已经备好。用背包、鞋和出发方向记 be prepared for a hike。|illustration
entry|entr · y|entr 提示 enter 进入，-y 联想进入这件事及获准进入。|访客走进打开的花园门，门的另一侧有人伸手迎接。|看脚从门外跨到门里，记 entry 表示进入。enter 是跨进去的动作，entry 把它说成名词。|illustration
highway|high · way|high 联想级别高，way 是道路，承担主要通行任务的大道。|汽车和货车沿着穿过田野的多车道道路行驶。|让眼睛顺着车道越过田地、连到远处镇子，记 drive on the highway。highway 指连接地方的主要公路。|illustration
survey|sur · vey|sur 联想全面，vey 联想查看，把各处情况系统看一遍。|市集上有人拿着夹板向路人提问，身后还有几个人。|想象给几位受访者问同一组问题，再把回答放在一起看，记 conduct a survey。|illustration
require|re · quire|quire 联想寻求，re 加强，这不是随便想要，而是完成事情必须找来。|女子跪在花盆旁浇水，枝叶已经垂了下来。|看枝叶垂下来，问这株植物需要什么才能活，Plants require water。require 表示确实需要。|illustration
attitude|att · itude|把 attitude 想成心里面对事情时摆出的姿势。|一人把铲子高举，另一人在同一块地边叉着胳膊。|面对同一份园艺工作，两人的姿势给出不同反应。attitude 指对一件事抱着的想法和看法。|illustration
tend|tend|把 tend 想成指南针总爱往某个方向偏。|餐馆里一人坐在吃完的盘子前，把一只手抬向嘴边。|借空盘想象饭后常想再点甜品，He tends to order dessert after dinner。tend to 表示通常有这种倾向。|illustration
seafood|sea · food|sea 是海，food 是食物，把海里可吃的东西装进同一盘。|港边摊的冰上分排摆着鱼、虾和贝类。|sea 是海，food 是食物。把图里这些水产合起来记 seafood，也可说 a seafood market。|illustration
brand|brand|把 brand 想成烙在产品上的身份印记，顾客据此认出生产者。|顾客拿着商品，架两边各有不同图案的成排包装。|看包装标志怎样把一边的货和另一边区分开，记 choose a brand。brand 是用来识别某一商家商品的品牌。|illustration
tire|tire|把 tire 想成身体的电量条一路降到红色。|背包客在山路边坐下，同行的人弯腰把水递过去。|把山路走得人要坐下来歇脚想成 The hike can tire you out。tire 在这里是使身体疲惫。|illustration
celery|celery|把 celery 想成一束又长又脆、带着明显筋纹的绿菜梗。|案板上有一把浅绿长茎和深绿叶，碗里是切好的短段。|从整根有棱的茎看到横切的小段，记 chopped celery 就是切好的芹菜。|illustration
location|loc · ation|loc 是地方，-ation 联想定下的位置，把点钉在地图上。|水边房子紧邻一座拱桥，旁边有一棵垂柳。|要让人找到房子，就用它在桥旁、河边这些线索说明 its location。location 指物体所在的位置。|illustration
questionnaire|question · naire|question 是问题，-naire 联想集合，把许多问题装进一张表。|女子在诊室的夹板纸上逐项勾选，旁边坐着医生。|question 是问题。把一组问题排在同一张表上供人填写，就叫 questionnaire。|illustration
tongue|tongue|把 tongue 想成嘴里灵活移动、能尝味也能帮着说话的小软片。|孩子靠近镜子张开嘴，镜里能看到她伸舌头。|在嘴张开时找到能伸出来的那一片，记 stick out your tongue，也就是把舌头伸出来。|illustration
label|label|把 label 想成瓶身贴着的说明小纸片，一看就知道里面是什么。|女子拿起毛衣领口的一小块布签仔细看。|看写着尺码或洗法的信息怎样随衣服走，记 read the label。label 在图里就是这片标示。|illustration
trolley|troll · ey|troll 联想拖着走，整词想成装上小轮、手推就走的架子。|购物者双手推动带轮的篮车，篮里已经堆入货物。|沿车底找到小轮，想象东西多了也可以推走。a shopping trolley 是超市里的购物手推车。|illustration
rush|rush|把 rush 的声音想成一阵“唰”地冲过，来不及慢慢做。|人物提包冲下楼，正门外已经能看见一辆公交车。|用怕错过车的时间压力记 rush out of the house。rush 表示赶紧动作。|illustration
accommodation|ac · commod · ation|commod 联想方便容纳，-ation 表示安排，把旅人妥帖放到能住的地方。|屋里摆着床，有人把手提箱放到床旁。|从行李和可以睡一夜的床联想 need accommodation。accommodation 指旅行或住外面时需要的住处。|illustration
treasure|treas · ure|把 treasure 想成箱盖一开，金银和珍贵物品闪着光。|岩洞里开着一个箱子，金币和亮色宝石散到箱外。|跟着金币从箱底看到地面，记 buried treasure 可以指被藏起来的贵重财宝。图里找到的是这种 treasure。|illustration
regret|re · gret|re 联想回头，gret 联想“割得疼”，回想做过的事，心里刺痛。|人物淋在窗外，屋内门边还能看见一把没被带走的伞。|让她回想出门时没拿就在门边的伞，I regret leaving my umbrella inside。regret 是希望当初做法不同的后悔。|illustration
knit|knit|把 knit 想成两根针不断把线圈套进新线圈里。|双手用两根针挑着橙线，针下已经织出一截围巾。|看线圈怎样扣住上一排线圈，围巾一行一行长出来，记 knit a scarf。|illustration
clown|clown|把 clown 想成把表情涂大、把动作做夸张的逗笑角色。|穿大鞋子和格裤的人抛起圆球，周围孩子仰头看。|用红鼻子、大鞋子和逗人发笑的表演一起记 a clown，指舞台小丑。|illustration
blueberry|blue · berry|blue 是蓝，berry 是浆果，把小果子涂成蓝紫色。|手指从枝上摘深蓝色小果，篮里也盛着这种果子。|blue 是蓝，berry 是浆果。用手刚摘下的圆果记 a blueberry 是一颗蓝莓。|illustration
kindness|kind · ness|kind 是善良，-ness 把温柔待人的品质变成名词。|下雪时有人把围巾围到站台长椅上的狗身上。|kind 是待人友好体贴，-ness 形成名词。用把围巾分享给冷着的狗这件事记 an act of kindness。|illustration
spicy|spic · y|spic 提示 spice 香料，去掉 e 接 -y，联想香料把嘴巴点热。|女子端起一口面后张嘴扇风，桌上放着一碟红辣椒。|spice 指香料，-y 给出带有这种味道。图中的辣椒和扇风说明 This dish is spicy 可以说这道菜辣。|illustration
visa|visa|把 visa 想成护照里一张允许你来访的通行批条。|机场式柜台有人把打开的护照递给来访者看。|从护照上的许可联想 apply for a visa。visa 就是某些旅行者入境前需办的签证。|illustration
rugby|rugby|把 rugby 想成抱着椭圆球向前冲、队员相互配合推进的比赛。|一名球员把椭圆球夹在臂下冲跑，另一人伸手拦截。|用夹球跑和拦人的动作记 play rugby。rugby 的椭圆球也能把它与常见的足球区别开。|illustration
plug|plug|把 plug 想成填进插座孔、让线路接上的小部件。|一只手拿着连线的黑色插头，正对墙上插孔。|电线末端有插脚，插到墙里才连上电路，手里这个就是 a plug。|illustration
float|float|把 float 想成叶子轻轻落在水面，却没有沉下去。|帆船留在水面，另一样小东西已经落到水面以下。|用两样物体的位置作对照，The boat floats on the water 说明船留在水面。float 是浮着。|illustration
bug|bug|短小的 bug 配一只从叶背冒出来的小虫，抓住小而会爬的形象。|孩子把放大镜对准袖子上的一只小虫。|想象不放大几乎找不到它，很小一只可以说 a little bug。bug 在口语中常用来指小虫。|illustration
sex|sex|把 sex 想成生物信息表里记录生理性别的那一栏。|一只鸟有长而华丽的尾羽，旁边一只鸟较朴素，观察者站在后面。|借同类鸟的雌雄差异练 determine the sex of a bird。sex 在这里指生理性别。|illustration
virus|virus|把 virus 想成潜入细胞、借用里面设备复制自己的微小入侵者。|放大的示意图画出带刺的小颗粒和一个大细胞。|用小颗粒和大细胞的尺度对照记 virus。病毒需要利用宿主细胞来复制，图里把两者放在同一视野。|illustration
plain|plain|把 plain 想成一件衣服把花纹、亮片和装饰都卸掉。|女子举起没有明显花纹的白衬衫，衣架上其他衣服有彩色图案。|用白衬衫和印花衬衫一比，记 a plain shirt。plain 描写朴素或没有图案装饰。|illustration
effect|ef · fect|fect 联想做成，ef 联想向外，事情做过后显露出的结果。|前排骨牌开始倾倒，后面的牌沿一条线排下去。|推第一块是原因，后面的骨牌随之倒下是 effect。图里的连锁变化就是 an effect of the first push。|illustration
despite|de · spite|spite 是恶意，de 联想把它丢开；哪怕有人使坏也照样向前。|路上斜飘着雨，伞被风吹偏，人仍沿山路往前走。|把坏天气和她继续走连起来说 Despite the rain, she kept walking。despite 后接本来会妨碍行动的条件。|illustration
spaceship|space · ship|space 是太空，ship 是船，把船从海里搬到太空。|带尾焰的飞行器在地球上方飞，周围是黑色星空。|space 是太空，ship 在这里是运载工具。用地球的弧线判断已经飞到地球上空，记 a spaceship。|illustration
poem|poem|把 poem 想成诗集里一首有起有落、可单独读完的作品。|月光下有人坐在树边拿书念，听众面向她和湖。|借树影与月光念出几行有节奏的文字，记 read a poem aloud。a poem 指一首诗。|illustration
solid|solid|把 solid 想成一个不流走、不松散、能保持形状的硬块。|手指捏着方形冰块，下方的碗里是液态水。|对照碗里的水会随容器变形，手里的冰仍保持形状。Ice is solid 对应手指捏住的一块。|illustration
apply|ap · ply|ply 联想折叠，ap 联想送过去，把填好的申请表折好递过去。|来访者背着包站在办公桌前，把材料递给接待的人。|假设材料是为了争取一个职位而交的，记 apply for a job。apply 指正式提出申请。|illustration
bite|bite|把 bite 想成上下牙一合，在东西上留下两排齿印。|孩子把红苹果送到张开的嘴边，牙齿碰到果皮。|把动作停在牙咬住果肉的那一刻，记 bite into an apple。bite 就是用牙咬。|illustration
instant|in · stant|stant 联想站定，in 联想就在这个点，事情不用等下一步就发生。|手靠近墙壁开关，旁边灯已亮起来，照出一片暖光。|想象按下按钮就亮，无需等待，记 an instant response。instant 在这里形容立即发生。|illustration
conclusion|con · clus · ion|con 联想到一起，clus 是关合，-ion 表示结果，把证据收拢后合上推理。|园丁蹲在已经积水的花圃边，抬眼观察沿墙出来的水。|把湿土和出水的位置当作线索，想象他判断水从哪里来。draw a conclusion 是根据线索得出结论。|illustration
quantity|quant · ity|quant 提示多少，-ity 表示这个量，先问有几个而不问好不好。|摊主站在一堆很高的白色颗粒后，旁边放有容器。|想象用同一个碗度量这堆货能装多少，记 a large quantity of rice。quantity 关注数量或用量。|illustration
injure|in · jure|jure 联想权利或完整，in 联想侵入，外力侵入破坏身体完整。|一名徒步者坐在石路上扶着脚踝，同行者蹲下查看。|想象在乱石上踩错一步后扭伤脚，injure an ankle 就是弄伤脚踝。injury 是受到的伤。|illustration
complain|com · plain|plain 联想明白说，com 联想集中，把不满清楚集中说出来。|带行李的人在前台指向有水渍的天花板，工作人员看向他。|看到漏水后向前台说明不满，记 complain about a leak。complain 是抱怨或投诉。|illustration
profession|profess · ion|profess 联想公开宣称专长，-ion 表示所从事的领域。|有人在绘图桌上仔细画线，身后可以看到建筑模型。|把设计图、绘图工具和模型连在一起，想到建筑设计这种受训练才能承担的工作。profession 指这样的一门职业。|illustration
yoga|yoga|把 yoga 想成垫子上把呼吸和身体姿势慢慢连在一起。|人站在垫子上，一只脚抬起来贴着另一条腿，双手合起。|用图中维持平衡的站姿记 do yoga，也就是练瑜伽。垫子和缓慢保持的动作是画面线索。|illustration
roundabout|round · about|round 是圆，about 是围绕，车先围着中间的圆转再出去。|多条车道接到有绿岛的圆形道路，车辆绕着中央行进。|round 提示绕一圈，about 也能带出在周围。沿中央岛外开到需要的出口，就是开过 a roundabout。|illustration
bay|bay|把 bay 想成海水往陆地怀里伸进的一片弯弯水面。|岸线向里弯成半圆，几艘船浮在弯出的广阔水面。|让目光沿沙滩绕一个弧，找到陆地向内包着的海水，记 a sheltered bay。|illustration
react|re · act|re 是回来，act 是行动，外界给一个刺激，自己回一个动作。|盒里突然弹出弹簧玩偶，孩子手脚张开向后跳。|玩偶弹出是先发生的事，孩子后跳是他的反应。react to the surprise 就是对这个惊吓作出反应。|illustration
hook|hook|把 h 想成直杆再弯下来的头，弯头能挂住东西。|一件黄雨衣挂在门边，衣领上方可见弯起来的金属件。|看弯钩挡住衣服往下滑，记 hang the coat on a hook。hook 在图里就是挂东西的钩。|illustration
rough|rough|把 rough 想成没打磨的木板，手一滑过就磕磕绊绊。|手伸向两块木料中的一块，有很多木刺，旁边的一块抛得很平。|想象手掌从平木板摸到带刺的板，立刻感到硌手。a rough surface 说的是后一块粗糙的表面。|illustration
incorrect|in · correct|correct 是正确，in- 是否定，把正确旁边的对勾换成叉。|孩子试着把有角的积木往圆孔按，旁边还有圆形积木。|圆孔要求另一种形状，所以这个选择 incorrect。correct 是正确，in- 在这里把含义反过来。|illustration
physically|physical · ly|physical 是身体的，-ly 表示从身体这个方面来讲。|搬运工坐在叠放的纸箱旁，扶着额头歇息。|把抬箱子需要的体力和歇下来的姿势合起来，记 physically tired。physically 指身体层面的感受。|illustration
meanwhile|mean · while|while 是一段时间，mean 联想在这中间，把两件事排进同一时间格。|灶上的锅冒热气，女子同时在一旁台面切菜。|The pot was heating. Meanwhile, she chopped the vegetables。meanwhile 把锅加热和切菜放到同一段时间。|illustration
altogether|al · together|together 是一起，al 联想 all 全部，把每一部分合起来不留剩余。|女子抬起地毯一角吸尘，吸头伸进原来盖着的位置。|想象连地毯下也清完后，灰尘完全没有了，The dust is altogether gone。这里的 altogether 表示完全。|illustration
aim|aim|把 aim 想成箭未射出时，目光和箭尖对着同一处。|跑者背对我们，沿跑道冲向远处的红终点线。|让前面的红线代表努力要到达的结果，Her aim is to reach the finish line。aim 在这里是目标。|illustration
terrific|terr · ific|terr 联想惊人，-ific 联想产生效果，好得有惊人效果。|店员托着装饰好的蛋糕，顾客笑着把拇指竖起来。|把竖起拇指当成评价，That cake looks terrific。terrific 是非常好、让人想夸。|illustration
mainly|main · ly|main 是主要，-ly 表示从主要部分来说。|篮里大部分位置被苹果占去，也有几样其他水果。|找哪种占了主要部分，The basket contains mainly apples。main 表示主要的，mainly 表示主要地。|illustration
realise|real · ise|real 是真实，-ise 联想让真实在脑中显现，终于看明白。|人从门外望见室内桌上的东西，抬起手碰头。|设想突然看见钥匙其实留在桌上，I realise I left it inside。realise 表示先前没想到、此刻意识到。|illustration
staff|staff|把 staff 想成撑起一家机构的整束支柱，每个人是一根。|旅馆前台附近有拿打扫工具的人、接待人员和搬行李的员工。|把几个不同职责的人合起来，就能用 hotel staff 指酒店全体工作人员。|illustration
saucer|sauc · er|sauc 联想 sauce 酱汁，-er 联想小盘，先记能接住杯底滴液的浅盘。|茶杯坐在浅圆碟上，旁边斜放一只小勺。|看它比茶杯底宽一点，托着杯也能接滴下来的茶。a cup and saucer 就是一套茶杯和杯碟。|illustration
buffet|buffet|把 buffet 想成长餐台把菜全部摊开，让你端盘自由选。|客人拿盘走过一长排菜，站在面前自己选。|用自己沿一排菜取餐的动作记 have a buffet lunch。buffet 指这样自取食物的自助餐。|illustration
balcony|balcony|把 balcony 想成房间朝外伸出一块带栏杆的小平台。|楼上的人站在突出外墙的小平台上，平台外缘有铁栏杆。|从室内向街上迈一步，来到这个有栏杆的平台，就是 step out onto the balcony。|illustration
documentary|document · ary|document 是记录材料，-ary 表示以此为基础，用真实记录讲事情。|一家人看电视，屏幕上有企鹅和在冰岸活动的人。|如果节目拍摄真实的南极动物和观察工作，它就是 a documentary about penguins。documentary 用画面记录真实的人事物。|illustration
suffer|suf · fer|fer 联想承受，suf 联想压在下面，人被困难压着承受疼痛。|人物坐在沙发上两手扶头，桌上有没动完的食物和一杯水。|借扶头的状态想象 She suffers from headaches。suffer from 表示受某种痛苦或困扰折磨。|illustration
wire|wire|把 wire 想成一根能弯曲的细金属线，包上外皮还能通电。|电池的两端经细线和灯座相连，灯泡亮了。|跟着从电池到灯泡又返回的细线走一圈，记 a wire carries electric current。wire 是用来连接的金属线。|illustration
strongly|strong · ly|strong 是强，-ly 让语气、情感或行动带上很大力度。|乌云下，徒步者手臂伸直指着前方，同行者停下看他。|想象他语气很坚决地劝人别上山，I strongly advise you to turn back。strongly 加重劝说的力度。|illustration
relaxing|relax · ing|relax 是放松，-ing 描述能让别人松下来的活动。|人物躺进树间吊床，面前是平静的湖水。|relax 是把紧绷的状态放下来，relaxing 形容能带来这种感受的事。图里荡吊床可叫 a relaxing break。|illustration
uncertain|un · certain|certain 是确定，un- 是否定，心里的答案还没站稳。|女子一手提一件橙外套、一手提一件绿外套，左右打量。|certain 是心里已确定，un- 把这种状态反过来。想象她拿着两件还不知道选谁，She’s uncertain which one to choose。|illustration
sink|sink|把 sink 想成石子越过水面线，持续向水底落。|小船斜在水面以下，有几颗气泡从附近往上冒。|眼睛跟着气泡向上，同时小船却往更深处去。The boat sinks 说的是船在下沉。|illustration
trade|trade|把 trade 想成两边各有东西，交换后各拿到需要的那一份。|市场里摊主把菜篮送到顾客面前，顾客伸手接。|把菜与钱或者别的货物相互交换，记 trade。图中的买卖是贸易最直观的一次交接。|illustration
native|nat · ive|nat 提示出生，-ive 表示相关，最初出生和成长的那片地方。|旅客把行李放在门边，张开双手和屋里的人相拥。|把这里想成他出生长大的地方，就可称 his native village。native 有出生于当地或原产于当地的意思。|illustration
prison|prison|把 prison 想成把自由行动围住的一组厚墙和锁门。|过道边连续排着带粗栏杆的门，旁边站着制服人员。|把几间关押用的房间、警卫和门禁合成一个场所，就是 prison。被关在里面的人叫 prisoner。|illustration
boarding|board · ing|board 是木板，联想沿着搭好的踏板走上船或交通工具。|旅客排成一列，顺着移动楼梯走到飞机的舱门。|board 是登上交通工具，boarding 是这个过程。用手提包跟着旅客进入舱门，记 boarding starts soon。|illustration
opera|opera|把 opera 想成戏剧人物把台词唱出来，乐队始终陪着讲故事。|幕布后的演员穿戏服张开手臂，台前能看见乐池和乐手。|想象演员把情节唱出来，乐池配乐，记 go to the opera。opera 是以歌唱展开故事的舞台作品。|illustration
complex|com · plex|com 是一起，plex 联想编织，许多线交错织在一起。|工人弯腰望着一台管道相绕、齿轮相接的机器。|眼睛从一个齿轮追出去还要经过几根管和别的部件，这就是 a complex machine。complex 可以指许多部分相互关联而显得复杂。|illustration
chase|chase|把 chase 想成前面的身影刚拐弯，后面的脚步立刻追上去。|小狗奔跑，头和前爪朝着前方正在飞的叶子。|把叶子先被吹走、狗随后跑去追的方向连起来。chase a leaf 就是追赶那片叶。|illustration
storey|storey|把 storey 想成大楼里叠起来的一层生活空间。|房屋像被剖开，上面能看见卧室，下面能看见餐桌和起居空间。|沿屋外从下一层看到上一层，每一个完整的楼层就是 a storey。图中剖面能直接看出层与层的差别。|illustration
width|wid · th|wid 提示 wide 宽，-th 把宽变成可测的量。|男子双手分别按住桌面左右两侧，胳膊横向拉开。|wide 形容宽，width 是宽的距离。用双手从这一边量到另一边，记 the width of the table。|illustration
employer|employ · er|employ 是雇用，-er 是发起雇用的人或单位。|店主站到面包架前，和穿围裙的店员面对面说话。|employ 是雇用，-er 指做这件事的一方。若店主付工资请店员工作，店主就是 employer。|illustration
incredibly|in · credib · ly|in- 否定，credib 提示可信，-ly 联想程度高到难信。|碗里冒出粗粗的热气，女子把手从碗上方收开。|credible 是可信的，incredibly 在此强调程度。看蒸气升得很高，可用 This soup is incredibly hot 表达烫得厉害。|illustration
perfume|per · fume|fume 是烟气，per 联想穿过，香气穿过空气来到鼻尖。|女子把小玻璃瓶朝手腕按了一下。|用手腕上的喷洒动作和随后闻到的香味记 put on perfume。perfume 指喷在身上的香水。|illustration
swing|s · wing|wing 是翅膀，联想像翅膀一样来回摆。|孩子沿岸边迈步，水桶吊在手上，随她的步子前后移动。|想象手把固定，而桶沿弧线前后来回。The bucket swings as she walks 展示 swing 的摆动感。|illustration
invest|in · vest|in 是放入，vest 是背心，联想把钱放进会长大的背心口袋。|一人在柜台旁拿着钱，桌上摆着这家店的建筑模型。|借模型想象把钱投到店里扩建，期待以后有收入，记 invest in a business。invest 指投入资源以求未来收益。|illustration
engineering|engine · er · ing|engine 是机器，-er 联想设计建造的人，-ing 把工作变成技术领域。|三名戴安全帽的人围着桥梁模型，远处有建到一半的桥。|从桌上算尺寸、定结构到实地点位施工，串成一个解决建桥问题的过程。engineering 指这样的工程设计与应用。|illustration
unhealthy|un · healthy|healthy 是健康的，un- 将它否定。|人物靠在沙发上吃东西，桌上和旁边还有好几包零食。|healthy 形容有利健康，un- 把意义反过来。想象长期只吃零食、少运动，能用 unhealthy habits 来记。|illustration
scientific|scient · ific|scient 提示 science 科学，-ific 表示符合这一套方法。|戴护目镜的人用工具处理玻璃容器里的样本，旁边有显微镜。|science 是科学，-ific 组成形容词。用样本和显微镜进行可观察的实验，可称 a scientific experiment。|illustration
preparation|prepar · ation|prepar 提示 prepare 准备，-ation 是安排过程，先把上场所需逐件摆好。|下锅之前，女子在案板上切蔬菜，食材已分放在碗里。|prepare 是事先准备，preparation 是这些准备工作。图里将食材切好分放的顺序正好在烹饪前。|illustration
penguin|penguin|把 penguin 想成穿黑白礼服、在冰边摇摆走路的鸟。|黑背白腹的鸟伸着鳍形翅站在岩岸，另一只正扎进水里。|用站在岸上的黑白身形和入水的伙伴来记 penguin。这种鸟不会飞，却非常会游泳。|illustration
alarm|a · larm|larm 联想“拉响”，一响就把注意力拉到危险或时间上。|床上的人伸手向床头那只打铃的圆钟，旁边的猫仍蜷着。|铃声把睡着的人叫醒，这个 alarm 给出该起床的提醒。an alarm clock 就是发出这类提示声的闹钟。|illustration
certificate|cert · ific · ate|cert 是确定，联想把通过核验的事实确定在一张纸上。|典礼上穿学位服的学生伸手接过一份盖着标记的文书。|看拿到的材料能证明课程完成，记 receive a certificate。certificate 是用来证明资格或成果的文件。|illustration
dull|dull|把 dull 想成失去亮度和变化的一块灰板。|学生对着打开的书打哈欠，一只手托着脸。|从想合眼、读不下去的反应，借图记 a dull lesson。这里的 dull 是枯燥、提不起兴趣。|illustration
electrical|electr · ic · al|electr 提示电，后面的尾巴把事物归入用电与供电领域。|工人戴手套打开墙上配电箱，测量线连到检测仪。|electricity 是电，electrical 形容与供用电有关。图中的配电箱属于 electrical equipment。|illustration
in advance|in advance|advance 是向前推进，把事情做在正式时间点前面。|窗外是月夜，女子已经把次日要带的衣物放进行李箱。|把收拾行李安排在出门之前，记 pack in advance。in advance 就是提前把事办好。|illustration
monthly|month · ly|month 是月，-ly 让日程按月重复。|女子把小物件逐一放进分格圆盘，圆盘各格绕一圈。|用分格给一年排时间，想象每月做一回同样的事。a monthly activity 指以一个月为周期的活动。|illustration
disappointed|dis · appoint · ed|appoint 联想约好的期待，dis- 打散，-ed 是期待落空后的心情。|孩子穿出门的鞋站在窗边，拎着小篮子，屋外下着大雨。|想象本来计划把篮子带去野餐，却被雨打乱。She is disappointed that it’s raining，disappointed 形容愿望落空后的失望。|illustration
helmet|helmet|把 helmet 想成给头套上的硬壳，磕碰先碰壳而不是头。|骑车人站在自行车旁，手在下巴两边扣安全带。|跟着扣带向上看到盖住头顶的硬外壳，记 put on a helmet。helmet 是护住头部的头盔。|illustration
turtle|turtle|把 turtle 想成背着硬壳、能把身体藏进去的龟类。|一只海龟把鳍肢伸向两侧，从珊瑚礁上方游过。|先认背上的壳，再认划水的鳍肢，记 a sea turtle。相比在陆上走的龟，图里的龟正在海中游。|illustration
beyond|be · yond|yond 联想 yonder 那边，视线越过眼前界线，落到更远处。|背包客在高处指向海湾另一侧，近处是陡坡和一片沙滩。|从手指经过沙滩再看到后面的海水，记 beyond the beach 是在沙滩更远处。|illustration
compete|com · pete|com 是一起，pete 联想追求，多人一起追同一个目标。|两边的摊主在同一条过道上向来客展示各自的水果。|假如两家都想让同一位顾客买自己的货，就会 compete for customers。compete 抓的是对同一目标的争夺。|illustration
newsletter|news · letter|news 是消息，letter 是信，把最近消息定期装进一封信。|花园里有人把图文纸页发给围坐的人，大家手里拿着同款。|news 是消息，letter 是发给人的信。想象社团定期给所有成员发这一页近况，就叫 newsletter。|illustration
reasonable|reason · able|reason 是理由，-able 联想经得起理由检验。|大人把蛋糕分给两边等着的孩子，两个空盘摆在旁边。|借两个盘想一人一份为何公平。reason 是理由，reasonable 表示一个做法站得住脚。|illustration
occupation|occup · ation|occup 提示 occupy 占据，-ation 是长期状态；什么工作占据日常时间。|工坊里有人检查自行车轮，墙上有成排修车工具。|借工作台、工具和正在修的车回答 What’s your occupation? occupation 指平常从事的职业。|illustration
remain|re · main|main 是主要部分，re 联想留下，变化之后主要状态还留在原处。|车上有成人蹲下或坐低与孩子说话，旁边的乘客仍坐在座位上。|把持续使用同一座位的状态说成 remain seated。remain 表示保持原来的状态。|illustration
flyer|fly · er|fly 是飞，-er 联想会四处飞的小纸，传消息到各处。|泳池边的人把有彩色小图的一张纸递给穿泳装的来客。|看这一页可以当场递给来人，再带走看。a flyer 指用来宣传活动的一张传单。|illustration
vest|vest|把 vest 想成把衣袖拿掉后留下的上身衣物。|男子手里举着衣物，床上能看到一件白色无袖内衣。|沿着白衣从领口看向露出的肩部和袖孔。在英式英语里，图中这种贴身无袖内衣可叫 vest。|illustration
pray|pray|把 pray 想成双手合起，把心愿郑重说给所信奉的神灵。|女子在成排长椅之间跪下，朝向有十字架的一端。|借跪下合手的姿势记 pray。若参观者为他人的平安祈祷，可说 pray for their safety。|illustration
dialogue|dia · logue|dia 联想双方之间，logue 是说话，话在两人之间来回走。|花园长凳上两人面对面，一人伸手说话，另一人看着他。|把一问一答看成话语在两人之间来回，记 a dialogue between two people。|illustration
bush|bush|把 bush 想成很多细枝从近地面挤在一起，长成低矮一团。|许多细枝从靠近地面的位置散开，枝叶里藏着一只鸟。|看枝条从地面就分岔而没有一根高大主干，记 a bush。这种灌木的叶丛能让鸟躲在里面。|illustration
sudden|sudden|把 sudden 想成时间线上没有缓冲、一下跳出的惊叹号。|大风里人物猛伸手，帽子已经离开头顶，枝叶向同一方向飞。|从帽子还戴着到一下就够不着，记 a sudden gust of wind。sudden 表示没有预兆地冒出来。|illustration
zipper|zip · per|zip 联想拉链滑动的“滋”声，-per 联想完成连接的部件。|近处手指捏着金属拉头，两排小齿从它后面扣成一排。|沿小齿合拢的方向看，记 close the zipper。zipper 就是靠拉头让两侧扣合的拉链。|illustration
charming|charm · ing|charm 是魅力，-ing 形容持续吸引人的样子。|河岸咖啡馆挂着花篮，有人坐在橙棚下，远处拱桥横过河。|charm 有吸引人的魅力。花、露台和拱桥让人愿意停留，可用 a charming café 描述这个地方。|illustration
focus|focus|把 focus 想成相机把模糊画面收紧到一个清楚的点。|孩子俯身做桌面拼图，台灯照着拼块，地上还有别的玩具。|把周围东西放在视线边缘，让光和目光都集中到拼块上，记 focus on the puzzle。|illustration
makeup|make · up|make 是做，up 联想完成，把脸上的妆容一步步做出来。|女子照镜子用刷具碰脸颊，打开的小包里放着粉盒和刷子。|从脸上正在刷的一层追到包里的用品，记 put on makeup。makeup 在这个场景里就是化妆品。|illustration
arrival|arriv · al|arriv 提示 arrive 到达，去掉 e 接 -al，变成到达这件事。|提箱的人从列车门下来，站台上的人张开双臂迎接。|arrive 是到达，-al 形成名词。接人的动作提示这段路已经走到站，记 someone’s arrival。|illustration
face-to-face|face- · to- · face|两个 face 脸，中间 to 相对，一张脸直接对着另一张脸。|两人在室外小桌对坐，身体朝向彼此，一人抬手谈话。|把两个 face 沿同一条线对准，就有 face-to-face。a face-to-face conversation 是当面交谈。|illustration
various|vari · ous|vari 是变化，-ous 表示带这种特点，东西一个接一个变着样。|摊棚下面，箱里分装好几种颜色和形状不同的蔬果。|vary 有变化的意思。沿箱子认出不同蔬果，就能记 various kinds of fruit。|illustration
campsite|camp · site|camp 是露营，site 是地点，专门搭营的地方。|几顶帐篷扎在湖畔树林，旁边有野餐桌和收拾物品的人。|camp 提示露营，site 提示地点。把放帐篷、桌子和活动的这块地方圈出来，就是 a campsite。|illustration
arts|art · s|art 是艺术，-s 把绘画、戏剧、音乐等多种形式一起收进来。|房间里有人在画架前坐着，有人跳舞，也有人演奏。|把三个人在练的不同创作并在一起记 the arts，可包括绘画、舞蹈和音乐等艺术活动。|illustration
frequent|frequ · ent|frequ 联想频率，-ent 形容频率很高，同一件事不断来敲门。|前一辆有轨车正在停靠，下一辆也已经出现在后面。|想象每隔很短时间便来一班，记 frequent services。frequent 强调同一件事发生次数多。|illustration
resource|re · source|source 是源头，re 联想可反复回去取用，行动需要的材料从这里来。|人从水池取水，远处有田地，岸边还放着盛水的罐。|把水想成能为人提供饮用或灌溉的东西，记 a water resource。resource 指可以拿来满足需要的资源。|illustration
take-off|take- · off|take 联想带走，off 是离开，飞机把自己从地面带离。|机头已经向上抬，机轮与跑道之间刚拉开距离。|take off 是起飞的动作，连字符写作 take-off 可作名词。把轮离开地面的那一下定格来记。|illustration
directly|direct · ly|direct 是直接，-ly 表示采用不绕路的方式。|门内外各伸出两只手，纸箱一次交到另一人手里。|沿箱子两边的手看，它从交付者手里就到了收件人手里。hand it directly to her 强调直接交给她。|illustration
rainforest|rain · forest|rain 是雨，forest 是森林，常被雨水浇灌的浓密森林。|密林中有宽大的湿叶，长藤从树上垂下，地面有溪水流过。|rain 和 forest 连起来，再用湿叶与厚密植被记 rainforest，指多雨地带的森林。|illustration
insurance|insur · ance|insur 提示 insure 保障，-ance 联想制度，提前交一份钱换约定保障。|冰雹落满四周，房屋和汽车被一个透明罩围在里面。|把罩看成损失发生时的财务保障，记 house insurance。冰雹真砸坏东西时，这种保险可能帮助赔付。|illustration
gradually|grad · ual · ly|grad 是台阶，后面尾巴把动作变成一阶一阶上去。|窗边有一块逐渐失去棱角的冰，四周滩着融水。|想象冰沿窗边一点一点变小，The ice gradually melts。gradually 抓的是变化慢慢发生。|illustration
blind|blind|把 blind 想成眼前拉下一道不透光的帘子，无法靠视觉辨路。|一位行人在斑马线前用长白杖探路，杖尖碰到身前路面。|用杖尖探到的地方寻找路缘，借这幅图记 a blind pedestrian，指失明的行人。|illustration
fireplace|fire · place|fire 是火，place 是地方，屋里专门安置炉火的位置。|砖拱内柴火正燃烧，家人坐在地毯上，脸朝向火光。|fire 是火，place 是地方。房间里专为烤火筑起来的这处结构就是 fireplace。|illustration
casual|casu · al|casu 联想偶然随意，-al 表示这种风格，不必郑重排场。|几人穿日常衣服随意坐在院中桌旁一起吃饭。|用放松坐姿和简单衣着记 a casual meal。casual 可描写没有正式场合那么讲究的状态。|illustration
cattle|cattle|把 cattle 想成牧场上不是一只、而是一整群的牛。|农人站在围栏旁，一群牛在同一片草地上站着。|从一头牛放大到农场里的整群，可以用 cattle。图里的一群是 a herd of cattle。|illustration
fixed|fix · ed|fix 是固定，-ed 表示已经固定后的状态。|男子用力拉门边的金属横件，横件两头的底座仍锁在门上。|看人使劲而螺装的底座仍在原位，记 fixed in place。fix 可指固定，fixed 说的是已经固牢。|illustration
spice|spice|把 spice 想成厨房里一小撮就能改变整锅味道的香料。|女子往冒气的大锅撒调料，桌上各碗分着香料，还有长条肉桂。|看少量材料撒进锅便能改变味道，记 add a spice。spice 指这种用量不大却味道突出的调料。|illustration
divorce|di · vorce|di 联想分成两边，vorce 联想原来绑定的关系，如今正式拆开。|两人分坐办公桌的两边，中央另一人面前摆着法律文件。|把文件想成一段婚姻办理结束时要处理的手续，记 get a divorce。divorce 指离婚。|illustration
pretend|pre · tend|pre 是放前面，tend 联想伸展，先把假象伸到人前。|男孩把弯弯的香蕉贴到耳边，笑着像在打电话。|假装香蕉能接电话，记 pretend it is a phone。pretend 就是把眼前的东西当作别的来演。|illustration
dirt|dirt|把 dirt 想成白衣服上多出的一块不该在那里的脏东西。|徒步者抬起靴子，用布擦外侧黏着的土，脚下也有泥。|把靴面上擦下来的东西记为 dirt。图中 dirt 是鞋上弄脏的泥土和灰。|illustration
corn|corn|把 corn 想成绿色外衣里，一颗颗黄粒排成整齐长棒。|农人剥开绿色叶包，手里露出成排黄色粒。|顺着叶包看到每一粒排在同一根棒上，记 an ear of corn 是一穗玉米。|illustration
organization|organiz · ation|organiz 提示 organize 组织，-ation 是组织起来的整体。|同一间场地里，几个人分别整理工具、清扫和收拾物品。|organize 是把人员与事情安排起来。想象这些人长期为一个目标共同活动，可以把这个团队称作 an organization。|illustration
hammer|hamm · er|把 hammer 想成一头重、一头细，握住细柄把重头落下的工具。|工人一手持有钉锤，另一手靠着木板上露出的钉。|顺着锤头落向钉帽的方向，记 hit the nail with a hammer。hammer 是图中用来敲钉的工具。|illustration
insist|in · sist|sist 联想站立，in 联想站在自己的主张里，不轻易退出来。|餐桌旁的老人抬手面对另一位拿着东西的人，表情很坚定。|借餐后抢着结账的场景想 I insist on paying。insist 是坚持一个主张，不轻易改变。|illustration
dust|dust|把 dust 想成在光束里飘、落久了会薄薄积一层的细粒。|手指划过木架顶面后，留下颜色更深的一道线。|从原来蒙着一层到露出木色，想那层容易擦开的细粉就是 dust。|illustration
afterward|after · ward|after 是之后，-ward 指向某个方向，时间朝后续那一段走。|一家人还围坐餐桌，盘子和杯子都在各人面前。|把一家人吃饭当作先发生的事，We ate dinner and talked afterward 写的是晚饭后接着聊天。|illustration
rob|rob|把 rob 想成有人强行把财物从主人手里夺走。|一个人拿着女士的包飞跑，女子追着向包伸手。|看带走的是包，受害的是人，记 rob someone of a bag。rob 强调抢劫某个人或地方。|illustration
researcher|re · search · er|re 是反复，search 是寻找，-er 是人，反复找证据的人。|白大褂观察者俯看显微镜，台面分开放着几种植物标本。|research 是研究，-er 指做这件事的人。用不同标本逐一观察并记录，这是 researcher 的做法。|illustration
represent|re · present|present 是呈现，re 联想替别人再呈现，让不在场的人也能表达。|前方一位女子朝听众说话，几位同行站在她身后。|把站在前面的角色想成替后面一组人发言，记 represent the group。represent 表示作为他人代表表达观点。|illustration
exist|ex · ist|把 exist 想成从问号里伸出来的一件实物：它不只是想象，确实在那里。|人在山路旁蹲着用放大镜看岩石，手扶着斜放的石头。|如果原以为这里没有苔藓，放大镜下找到迹象就可说 Moss does exist here。exist 就是存在。|illustration
rather|rather|把 rather 想成把程度旋钮往较高处又拧了一点。|女子把一勺正冒热气的汤送到嘴边，前方还有一杯水。|借热气来试 This soup is rather hot。rather 放在 hot 前表示程度比预期高一些。|illustration
mention|ment · ion|ment 联想到脑中念头，-ion 联想把一点念头带到话里，不必展开。|一人伸手指向窗户外的景色，另一人拿着杯子听她说话。|想象她除了正聊的话题还顺口提到天气，记 mention the weather。mention 表示把某件事简短带到话里。|illustration
practical|pract · ic · al|pract 提示 practice 实践，后面的尾巴让知识落到实际动手上。|有人按老师傅的指示蹲在车轮旁亲手操作，墙上挂着工具。|把诀窍从讲给你听变成自己动手调车轮，记 practical training。practical 对应实际操作能用上的东西。|illustration
wheat|w · heat|heat 是热，联想太阳热量把麦穗晒成金黄。|人手里攥着扎成束的金黄穗子，身后同样的植株长满田。|从手里一束认到成片细长的麦穗，记 a field of wheat。wheat 就是常磨成面粉的小麦。|illustration
shade|shade|把 shade 想成阳光被树冠挡住，地上留下凉凉一片。|人靠在大树根边，身下的地面较暗，树冠外的田面有阳光。|从亮处移到树枝遮住阳光的地方，记 sit in the shade。shade 在图里指阴凉处。|illustration
recycling|re · cycl · ing|re 是再次，cycl 是循环，-ing 表示正在做，把废料送回使用圈。|传送带把旧塑料瓶送进设备，另一端流出颗粒。|re- 有再一次的意思，cycle 是循环。用收瓶、打成颗粒、再做材料的次序记 recycling。|illustration
semester|semester|把 semester 想成学年日历切成两大块，其中一块就是一次学习周期。|背包学生站在摊开的日程册前，纸上分出带不同季节图样的两页。|用日程本标出一段上课时间，记 one semester。semester 通常指把学年分成两段时的其中一学期。|illustration
crying|cry · ing|cry 是哭，-ing 把掉泪发声的动作展开。|孩子坐地搂膝低头，成人在一旁抱着他，地上散着玩具。|cry 是哭，crying 可把这个动作当成一件事来讲。用成人俯身安抚的样子记 the sound of crying。|illustration
tortoise|tortoise|把 tortoise 想成在干地背着硬壳缓慢迈步的陆龟。|有高圆硬壳的龟用粗腿走过干地，头伸向前。|看它用腿爬在陆地上，把高圆壳和缓慢的脚步一起记 a tortoise，也就是陆龟。|illustration
laboratory|labor · atory|labor 是工作，-atory 是做某事的地方，科研工作在此动手验证。|戴手套、护目镜的人在试管和显微镜旁把液体滴进玻璃器皿。|labor- 有工作的意思，用这一组工具想象工作的具体地方。laboratory 是做实验与分析的房间。|illustration
otherwise|other · wise|other 是另一种，wise 联想方式；不按前面条件做，就走另一条结果路。|门口女子举伞，门外另一人站在雨里，外衣已被雨淋过。|给站雨里的人一句 Take the umbrella. Otherwise, you’ll get wet。otherwise 指如果不照前句话做，会怎样。|illustration
unbelievable|un · believ · able|believ 提示 believe 相信，-able 是能够，un- 把能够相信否定掉。|渔船旁跃出一条远大于船的巨鱼，船里的人抬起手。|believe 是相信，-able 表示能做到，un- 是否定。鱼几乎比船还大，难以相信就是 unbelievable。|illustration
slim|slim|把 slim 想成剪影线条收得细长，没有宽厚外扩的部分。|椅旁的落地灯由一根很细长的灯杆托起灯罩。|用细灯杆和宽椅背的比例记 a slim lamp stand。slim 表示细长或苗条。|illustration
millimetre|milli · metre|milli 是千分之一，metre 是米，把一米均分成一千小格。|铅笔的尖端靠在竖直边缘前，近处特写放大了很小的距离。|milli- 是千分之一，metre 是米。用笔尖的细小尺度记 a millimetre 是千分之一米。|illustration
planned|plan · ned|plan 是计划，接 -ed 时双写 n，事情提前有了安排。|园丁在已挖好的排列整齐的洞前种植，旁边摆着等栽的苗。|先安排位置、再把苗按序栽下，正在做的是 a planned garden project。planned 强调事先已有安排。|illustration
consist|con · sist|con 是一起，sist 联想站立，许多部分一起站成一个整体。|一只托盘装着三明治、水果和一杯果汁。|把托盘食物视为整体，再依次指出它的组成，可说 The lunch consists of a sandwich, fruit and juice。|illustration
annual|annu · al|annu 是年，-al 表示按这个周期，日历翻一整年再来一次。|同一棵树四周画出开花、叶浓、落叶、下雪的变化。|四季走过一轮是同一年。annual 描写每个完整年度发生一次或属于一年的事，比如 an annual festival。|illustration
symbol|sym · bol|sym 联想放在一起，bol 联想标志，让图形和某个意思绑定。|人们抬头望向一只白鸽，鸽子嘴里衔着叶枝。|不用写出「和平」也能让人想到它，白鸽可作 a symbol of peace。symbol 用一个看得见的东西代表一种意思。|illustration
painkiller|pain · kill · er|pain 是疼，kill 是消除，-er 是起作用的东西。|药房柜台前，男子扶住肩部，药师递给他一盒药。|pain 是疼痛，killer 提醒把疼痛压下去。图里借扶肩和递药记 take a painkiller。|illustration
neighboring|neighbor · ing|neighbor 是邻居，-ing 描述像邻居那样紧挨着。|两座有花园的房子只隔一道篱笆，两户人隔着边界交谈。|neighbor 是邻居，neighboring 描写位置相邻。沿篱笆从一户走到紧挨的另一户，记 neighboring houses。|illustration
combine|com · bine|com 是一起，bine 联想绑，把原先分开的东西绑成一组。|女子把另一只容器里的材料倒入大碗，一手用勺搅拌。|跟着材料从分开的容器到同一个碗，再看勺把它们拌在一起。combine the ingredients 就是合并材料。|illustration
ideal|idea · l|idea 是想法，联想脑中最满意的那个设想。|有人靠在晒到阳光的窗边座位上读书，窗外有湖景。|假如她想找安静、有光又能看湖的地方，这里正合心意。an ideal reading spot 里的 ideal 指条件很理想。|illustration
alphabetical|alphabet · ic · al|alphabet 是字母表，后面的尾巴让顺序照着字母表走。|桌上卡片依次画着苹果、香蕉、猫、狗。|把图中的物件说成 apple、banana、cat、dog，首字母从 A 到 D。这个按字母排的次序就是 alphabetical order。|illustration
gap|gap|把 gap 想成两块本应挨着的木板之间露出的一道空处。|猫从两块竖木板之间探身，左右是实心木板，中间有窄空。|把视线停在能让猫穿过的空档上，记 a gap in the fence。gap 指两个部分之间缺着的一段。|illustration
rowing|row · ing|row 是划船，-ing 展开反复划桨的动作。|细船上几个人朝同一方向坐着，船桨同时伸入水。|row 是用桨划，rowing 是这项活动。用重复的桨入水、船前进来记。|illustration
thanksgiving|thanks · giving|thanks 是感谢，giving 是给予，把感谢郑重地表达出去。|几个人围着放满佳肴的餐桌，低头把手合在一起。|thanks 是感谢，giving 是给予。用开饭前表达感激记 thanksgiving，节名 Thanksgiving 也沿用这个词形。|illustration
nightgown|night · gown|night 是夜晚，gown 是长袍，夜里睡觉穿的宽松长衣。|夜里有人穿着一件宽松及脚踝的浅色衣服，正在铺床。|night 是晚上，gown 是长袍式衣服。把它和睡前拉被子的动作连起来，记 put on a nightgown。|illustration
powder|powder|把 powder 想成整块东西被磨碎成无数细粒，倒下像一阵小雪。|勺子往碗里洒褐色细粒，细粒在空中像一团灰一样散开。|看它细得能像轻尘一样撒下，记 cocoa powder 一类粉末。powder 是许多很细的固体颗粒。|illustration
politician|politic · ian|politic 提示政治，-ian 是从事这一领域的人。|有人在议事厅讲台发言，前面一排排座位朝向她。|politics 是政治，-ician 提示参与这类工作的人员。讲台上的人可用来记 a politician。|illustration
bucket|bucket|把 bucket 想成上面敞口、有提梁、能一次拎起很多水的容器。|有人提着带横梁提手的蓝桶走过小路，桶口朝上。|看桶上方的拱形提手怎样方便拎走，记 carry a bucket。bucket 在图中就是有提手的桶。|illustration
medal|medal|把 medal 想成脖子前挂着一块证明成绩的金属圆片。|运动员站在台上低头，颁奖人把挂绳朝她颈上套。|顺着挂绳往下看，垂在胸前的圆牌叫 medal。win a medal 指赢得这枚奖牌。|illustration
source|source|把 source 想成顺着水流逆向找，最后找到冒水的地方。|水从岩石高处流下，徒步者蹲在下方溪水前伸手。|要找水从哪里来，就沿水反方向看向上面的岩石。the source of the stream 指溪流的源头。|illustration
stressful|stress · ful|stress 是压力，-ful 是充满。|女子一边接电话，一边面对一堆文件，还伸手去够另一物件。|stress 是压力，-ful 表示带有这种特点。图中几件事同时等她处理，是 a stressful situation。|illustration
prove|prove|把 prove 想成拿出一块块证据，把空口说法撑成站得住的结论。|孩子和大人蹲在刚挖动的泥边，地上可以看到脚印等痕迹。|想象拿脚印与鞋底对上来验证是谁走过，记 prove who was there。prove 要用证据让判断站得住脚。|illustration
bubble|bubble|把两个 b 的圆肚想成水里接连冒出的两个气泡。|孩子吹过小环，前面出现一个带彩色反光的大圆泡。|用薄膜包住里面的空气，就能吹出 a bubble。图里反光勾出气泡薄薄的边界。|illustration
decorate|decor · ate|decor 联想装饰，-ate 表示行动，把空白空间打扮起来。|两人把彩色挂饰拉过窗户上方，把原来空的地方点缀起来。|看窗沿加上挂饰以后变得好看，记 decorate the room。decorate 表示加东西来装饰。|illustration
stew|stew|把 stew 想成锅盖盖好，肉和菜在汤里慢慢咕嘟。|碗里盛着带汁的肉菜块，放在桌上还冒热气。|想象把这些块和汤汁放在一锅里慢慢煮，最后得到 a stew。stew 在图里指这份炖菜。|illustration
inventor|invent · or|invent 是发明，-or 是人，把没有的工具第一次做出来。|工匠站在带轮和机械臂的小机器旁，臂端正在夹水果。|invent 是发明，-or 是做事的人。想象他把自己的设计做成能摘果的机器，记 inventor。|illustration
manila|manila|把 Manila 当成菲律宾地图上的首都标签，靠马尼拉湾来定位。|街面上有色彩鲜明的吉普尼车，后面一座有塔楼的教堂。|用彩绘吉普尼和市区教堂做视觉线索，记 Manila 是菲律宾首都马尼拉，地名首字母大写。|illustration
illegal|il · legal|legal 是合法，il- 是否定，给法律许可打一个叉。|有人把卡车上的垃圾倒向水边，制服人员举手阻止。|legal 是合法，il- 把含义反过来。未经允许把废物倒进河中可说 illegal dumping。|illustration
championship|champion · ship|champion 是冠军，-ship 联想争夺冠军的赛事或冠军地位。|两队球员分列在球场两边，中间是裁判和一座奖杯。|champion 是冠军，championship 在图中指决定哪一队能当冠军的比赛。两队和中间的奖杯把目标摆出来。|illustration
occasion|occasion|把 occasion 想成日历里被单独圈出的某一次特别时刻。|一对人在带鲜花的聚会上跳舞，身边有人看着。|把这次聚会看成日常时间里有特殊意义的一次，记 a special occasion，如生日或婚礼。|illustration
friendship|friend · ship|friend 是朋友，-ship 把两人之间的关系变成名词。|两个人并肩坐在湖边长凳上，一人把手搭在另一人肩上。|friend 是朋友，-ship 表示这种关系。图中的并肩和搭肩可以用来记 friendship。|illustration
efficient|ef · fic · ient|fic 联想做成，ef 联想产出，投入少却能做成很多。|工人折盒，材料整齐分放，旁边已排着做完的纸盒。|借先摆工具再连续折盒来想，少费时间也能完成同样的数量，就是 an efficient way to pack boxes。|illustration
appearance|appear · ance|appear 是出现，-ance 指显露出来的样子。|女子站在全身镜前，从镜中打量自己的衣着和外形。|appear 有呈现的意思，appearance 指给眼睛看到的样子。图里用镜子检查的就是自己的外表。|illustration
nut|nut|把 nut 想成小小硬壳里藏着一口可吃的仁。|手把坚壳物夹在工具中，剥开的碎块落进碗里。|沿工具夹碎外壳、里头果仁掉下的路线记 crack a nut。nut 在这里指坚果。|illustration
perfectly|perfect · ly|perfect 是完美，-ly 让动作做到一丝不差。|女子揭开一只烤模，环形蛋糕完整地立在盘上。|perfect 表示无缺陷，-ly 用来写事情如何发生。The cake came out perfectly 对应蛋糕不碎也不塌地脱模。|illustration
captain|capt · ain|capt 提示头领，联想站在团队前面负责指挥的人。|球员们蹲成一圈，站在中间的一人伸手指向场地。|看谁给身边队友指方向，记 the team captain。captain 在球场上指负责带领队员的队长。|illustration
canoe|canoe|把 canoe 想成细长轻巧的小船，人坐其中用单叶桨推进。|两人坐在敞口窄船上，一个船头一个船尾，用单叶桨推进。|认住尖头的敞口船和伸到水里的单叶桨，记 paddle a canoe 是划独木舟。|illustration
proper|proper|把 proper 想成工具和位置都摆正：对的东西用在对的场合。|徒步者坐在石上系厚底靴的带子，前面是碎石山径。|想象在碎石道上要穿抓地合适的鞋，记 proper hiking boots。proper 在这里是适当、合用。|illustration
dialog|dia · log|dia 联想双方之间，log 联想话语记录，是 dialogue 的另一拼写。|舞台上两名穿戏服的人面对面，一人伸手，另一人抬头听。|若他们按剧本交替讲台词，图中这段对话便是 dialog。dialog 也是 dialogue 的拼写变体。|illustration
typewriter|type · writ · er|type 是打字，writ 提示写，-er 是机器，用敲键替代手写。|女子把手放到带一排按键的旧机器前，桌上有纸张。|type 是打字，writer 在这里提示写出文字。按键把字印到纸上的设备就是 a typewriter。|illustration
softly|soft · ly|soft 是轻柔，-ly 表示用轻柔方式。|有人把手拢到对方耳边说话，面前襁褓里的孩子闭着眼。|为了不吵醒婴儿，把声音压低，记 speak softly。softly 描写用轻柔的声音说话。|illustration
permanent|per · man · ent|man 联想 remain 留着，per 联想一直，-ent 表示始终保留的状态。|大人用布擦木桌，靠近布的地方还留着一圈深色印。|假如反复擦仍去不掉，这一圈就是 a permanent mark。permanent 强调一直会留下。|illustration
contest|con · test|con 是一起，test 是测试，大家放到一起比一比谁更好。|几只做好的蛋糕分摆在台上，中间的做蛋糕者正接一只奖杯。|几位参赛者摆出各自的成品，由评审选出优胜者，就是 a baking contest。|illustration
host|host|把 host 想成打开门、掌握活动流程并接待大家的人。|屋里的人打开门请拿花的客人进来，手朝餐桌方向伸出。|谁开门并请大家进来吃饭，谁就担任 the host。host 在这里是招待别人到自己地方的人。|illustration
agreed|agree · d|agree 是同意，-d 表示已经达成的状态。|两人在铺着模型的桌边握手，双方都朝模型靠前。|把握手当作双方在讨论后接受同一方案的时刻，记 the agreed plan，就是商定的方案。|illustration
spare|spare|把 spare 想成主要那份以外，还留在旁边的一份。|人蹲在倒置的自行车旁，手扶一只从车身分开的轮子。|想象把备用轮装到坏轮的位置，记 a spare wheel。spare 指多留的一件，可在需要时替换。|illustration
diagram|dia · gram|gram 是图形，dia 联想看穿，用图把内部关系展示清楚。|女子拿指示棒指向放大的花，叶、花和地下的根都显示出来。|为了讲清各部分的位置，把看不到的根一起画出，得到 a diagram of a plant。diagram 是解释用的示意图。|illustration
sunblock|sun · block|sun 是太阳，block 是阻挡，像给阳光立一层屏障。|海边的人拿着小瓶，把膏体抹到朝太阳露着的肩上。|sun 是太阳，block 是挡。图里涂上去的东西用来帮助阻挡紫外线，记 apply sunblock。|illustration
kayak|kayak|把两边 k 想成两侧划动的桨叶，中间坐着划手。|一个人坐在低而窄的船里，用两头都有桨叶的桨划过湖水。|用贴近水面的座位和两头桨叶一起认 a kayak。这个组合也能与图册里的单叶桨独木舟对照。|illustration
outfit|out · fit|out 是外面，fit 是合适，把外出穿的各件衣服搭配合适。|人物面对全身镜，橙色上装和裤子成套，还搭着围巾与包。|把衣服与配件一起看成一次穿搭，记 a coordinated outfit。outfit 指搭成的一整套。|illustration
closet|close · t|close 是关，联想门一关就把衣物收住的小空间。|门打开后能见到挂起的外套，地板上还排了几双鞋。|沿门看到里面有挂杆和置物空间，记 hang the coat in the closet。closet 在这里是放衣物的壁橱。|illustration
heading|head · ing|head 是头，-ing 联想放在一段内容头部的文字。|书打开后的右页上方是一块宽色块，下面分为几栏。|把宽色块的位置想成告诉读者这一页讲什么的文字，记 a page heading。head 提醒在页顶。|illustration
basis|bas · is|bas 提示 base 基础，联想推理站住脚的底座。|人物在屋脚旁处理下面一层砖石，上方木窗和墙由它托住。|先看能撑住屋子的下部，再比喻支持办法或推断的依据。basis 就是整个事情在其上成立的基础。|illustration
biologist|bio · log · ist|bio 是生命，log 联想研究，-ist 是专家。|观察者背着器材，在池边用放大镜查看贴水的植物。|bio- 和生命有关，-logist 指研究相关领域的人。留意池边活的植物和生物，就是图中 biologist 的工作线索。|illustration
employ|employ|把 employ 想成把一个人的技能接进工作安排，并按约付酬。|面包店里，穿围裙的男子把一件围裙递给刚走到柜台前的人。|假设递出围裙意味着请对方来店里工作并支付工资，可以说 employ a new worker。|illustration
cage|cage|把 cage 想成许多细杆围成的盒子，能看见里面却不能直接走出。|小鸟停在细栏杆围成的金色空间里，身边有小食杯。|看栏杆把鸟和食杯一起围在里面，记 a bird in a cage。cage 是关动物用的笼。|illustration
mood|mood|把两个 o 想成眼睛，整张脸随着内心天气变晴或变阴。|孩子在花丛旁沿小道跳起来，头发飞动，脸上带笑。|看她蹦跳和微笑，记 be in a good mood。mood 指一段时间里的心情。|illustration
sight|sight|把 sight 想成眼睛打开后，把周围景物收进来的能力。|手拿眼镜对准花和水果，镜片内的轮廓比外面清楚。|用透过镜片看清的差别联想到 sight。good sight 指能清楚看见东西的视力。|illustration
install|in · stall|in 是放里面，stall 联想固定位置，把设备安到位。|工人站梯子上把风扇组件接到天花板，下面有工具。|从手中的组件到固定好就能使用，记 install a ceiling fan。install 是把东西装到能工作的状态。|illustration
historian|histor · ian|histor 提示 history 历史，-ian 是专门从事的人。|戴手套的人端详小件，桌上还有拓片，旁边摆满旧器物。|用这些旧物作了解过去的证据，记 a historian。history 是历史，historian 是研究历史的人。|illustration
annoy|annoy|把 annoy 想成一只不伤人却总在耳边嗡嗡的蚊子。|男子捧书阅读，身边的人发出声响，他皱眉看过去。|想象那声音一再打断他读书，The noise annoys him。annoy 就是使对方感到烦。|illustration
further|fur · ther|fur 提示 far 远的变化，联想从当前点再往外走一段。|几名徒步者在近处停住，另一人沿小路继续走得更远。|先看到歇脚处，再顺小路往前走一段，记 go further。further 在图里是向更远处或更进一步。|illustration
check-up|check- · up|check 是检查，up 联想从头到脚查一遍。|医护人员把听诊器贴到坐着的人的背上。|check 是检查。借例行听一听胸背声音、看看身体情况的动作，记 have a check-up 就是做体检。|illustration
stressed|stress · ed|stress 是压力，-ed 表示人已经承受着它。|书和纸摊满桌面，女子用双手按住头，旁边电脑仍开着。|用做不完的事压在同一人身上的感觉记 feel stressed。stressed 描写有压力后已经焦虑的状态。|illustration
enjoyable|enjoy · able|enjoy 是享受，-able 是能够，让人能够享受其中。|几个人围桌笑着做面点，桌上摆着面粉、擀面杖和成品。|enjoy 是享受，-able 表示能做到。一起做面点让几个人笑，一次好玩的聚会就是 an enjoyable activity。|illustration
series|series|把 series 想成许多相关珠子沿着同一根线依次串起来。|一排骨牌绕弯排开，一部分正依次碰倒下一块。|从第一块沿线看到最后一块，记 a series of dominoes。series 表示依一定次序连成的一系列。|illustration
sweat|sweat|把 sweat 想成运动后从皮肤冒出、沿脸颊流下的小水珠。|跑步的人弯腰扶膝休息，额头和脸边有湿痕。|想象跑热后擦掉自己额头的水珠，记 sweat。sweat 指身体热时出的汗。|illustration
particular|part · icular|part 是部分，联想从许多部分中专门圈出这一份。|架上有各色茶壶，女子的手正对着一只蓝茶壶。|用整架许多只和她特指的一只作对照，记 this particular teapot，指这一只特定的壶。|illustration
hunt|hunt|把 hunt 想成顺着猎物留下的踪迹，一步步接近目标。|草里伏着一只狐狸，低头朝前方竖耳的兔子移动。|看狐狸怎样藏进草里，再看它要跟踪的兔子，记 hunt for prey。hunt 这里指主动追捕猎物。|illustration
lead|lead|把 lead 想成队伍最前面那条清楚的引路线。|几人沿山径排成一列，最前的人朝前伸手指出方向。|顺着手指看到下一段路，后面的人照这个方向走。lead the group 是走在前头带领一行人。|illustration
ignore|ignore|把 ignore 想成信息明明来到门口，你却不接也不回应。|沙发一边的人举手想引起注意，另一边的人盯着手里的东西。|一方给了明明可见的信号，另一方目光还是没有转过来。ignore 就是让那信号得不到注意或回应。|illustration
regularly|regular · ly|regular 是有规律，-ly 让事情按固定节拍重复。|跑者绕一条环形小路跑，路边用等距亮点标出轨迹。|亮点间隔相近，借这个节奏想每天差不多同一时间跑，记 run regularly。|illustration
babysitter|baby · sitt · er|baby 是小孩，sitt 提示 sit 坐守，-er 是人，暂时代家长守着孩子。|有人陪着孩子坐地搭积木，门边另外两人在准备离开。|baby 提示孩子，sitter 提示留下照看的人。父母外出时暂时负责陪伴的是 babysitter。|illustration
urgent|urg · ent|urg 联想催促，-ent 表示带这种逼近感，事情催着你立刻处理。|屋里管道破开喷水，有人越过积水伸手去够红阀门。|顺着水漫开想，阀门要马上关，不能等到晚上再说。这种需要立刻处理的事是 an urgent problem。|illustration
fasten|fast · en|fast 在这里联想牢固，-en 是使变成，把松散东西变牢。|两只手分别举起腰带两端，扣件正要插在一起。|想象扣进去听见咔哒一声，带子便系牢，记 fasten your seat belt。|illustration
role|role|把 role 想成舞台剧本里写给你的那一份任务。|餐厅里有人从灶边端盘，有人将食物送到面前坐着的人。|把谁做菜、谁上菜分开看，每人承担的一份作用就是 a role。|illustration
balance|balance|把 balance 想成两边重量刚好配平的天平。|孩子伸直两只胳膊，在水上细木梁上小心迈步。|感受身体向左偏时用两臂拉回中间，记 keep your balance。balance 是重心稳住的平衡。|illustration
cheat|cheat|把 cheat 想成比赛路线上有人偷偷切掉一大段弯路。|几人坐在桌边玩牌或棋，有人悄悄把手伸向桌上的物件。|设想趁其他人转头时动一下牌来占便宜，这种违反规则的动作就是 cheat。|illustration
lizard|lizard|把 lizard 想成贴着石头快跑、身后拖长尾的小爬行动物。|一只绿色小动物趴在暖岩上，四脚张开，尾巴细长。|用贴着岩石的身体、四条腿和长尾认 a lizard。图里小动物是晒太阳的蜥蜴。|illustration
departure|de · part · ure|de 联想分离，part 是部分，-ure 把离开变成事件。|有人站在站台挥手，提箱的旅客正走到火车门上。|depart 是离开。挥别的人留在站台，车从这里驶出，就是 a departure。|illustration
economy|econom · y|econom 联想资源安排，把生产、交换和消费连成一整套运行。|市场街上摊主卖果蔬，顾客拎篮选货，几处摊位同时交易。|把种货、运货、卖货、付钱放在一条链上，记 the local economy。economy 涉及当地物品和服务如何生产交换。|illustration
security|secur · ity|secur 提示 secure 安全，-ity 是状态，让危险难以进入。|女子用钥匙锁门，门边上方还装了摄像头。|用门锁和摄像头保护屋内的人和财物，记 home security。security 在这里是安全防护。|illustration
culture|cult · ure|cult 联想培育，-ure 是形成的东西；群体长期培育出共同生活方式。|人们穿传统服装在广场跳舞，旁边还有人伴奏。|把舞步、服饰和乐声当作一个地方传承的生活方式，记 local culture。|illustration
personality|personal · ity|personal 是个人的，-ity 把个人稳定特点收为整体。|几人在客厅聊天，一人站在中央比画，另一人安静坐在一旁。|用每个人习惯如何表现、和别人相处来理解 personality。例如 lively personality 描写常常很开朗的个性。|illustration
defeat|de · feat|feat 是壮举，de 联想打下，把对手的壮举压下去。|网边一名球员举拍庆祝，另一名低头垂下球拍。|把同一场比赛两人的结果连起来，She defeated her opponent。defeat 是赢过对手、使对方落败。|illustration
shot|shot|把 shot 想成 shoot 发射后形成的一次单独动作。|足球被球员踢向球门，守门员伸手扑向进球方向。|沿球从脚到球门那一趟看，记 take a shot on goal。shot 在图里是一脚射门。|illustration
junior|jun · ior|jun 联想年轻，-ior 用于比较，联想经验或级别较低。|厨师长站在台面一边示范切菜，身旁的同事跟着切。|把两人想成一位负责带教、一位资历较浅，后者可叫 a junior cook。junior 描写职位或级别较低。|illustration
global|glob · al|glob 提示 globe 地球，去掉 e 接 -al，把视野铺满地球。|人们牵手围住地球外缘，能看到球面上几块大陆。|globe 是地球或地球仪，-al 构成形容词。眼睛绕着球走一圈，覆盖许多地方就是 global 的范围。|illustration
complaint|complain · t|complain 是投诉，末尾 t 联想落成纸上的一份正式意见。|顾客在餐桌前朝服务员比画，服务员弯身听她说。|想象她在投诉餐点的问题，记 make a complaint about the meal。complain 是抱怨，complaint 是说出来的那一项投诉。|illustration
increasing|increas · ing|increas 提示 increase 增加，去掉 e 接 -ing，数量还在上升。|沿街队伍从面包店门口排到街角还有人在后方等候。|想象又来一人，队尾就再向后延一位，the number of customers is increasing。increase 是增加，increasing 抓住正在增多。|illustration
dig|dig|把 dig 想成铲头一次次向下，把土一块块搬出来。|人用长铲把土翻到坑边，小树等在旁边。|从铲尖压进土里，到抬出来留下一处空，记 dig a hole。dig 是挖。|illustration
cafeteria|cafe · teria|cafe 联想餐饮，-teria 联想自取区域，端盘沿台选餐。|人们拿餐盘沿长台取餐，另一侧几排餐桌已经有人在吃。|从拿盘、选菜再到座位坐下，就是在 a cafeteria 吃饭。图里的餐台提示常由顾客自行取餐。|illustration
mushroom|mush · room|room 是房间，mush 联想软软的小东西，像搭着小伞房间的菌子。|湖边湿软的地上冒出好几朵伞状菌体，顶有圆帽。|沿每朵圆帽找到短柄，记 a mushroom。图里的伞形是辨认蘑菇的视觉线索。|illustration
pattern|pattern|把 pattern 想成一块小模板不断重复，最终看出规律。|支架下五个圆球以相同间隔悬挂，排列很整齐。|同样的球形和间隔反复出现，可以看出 a pattern。pattern 指可辨认的重复方式。|illustration
servant|serv · ant|serv 提示 serve 服务，-ant 是人，专门提供家务等服务。|一个人端着托盘走向坐在扶手椅上的人。|serve 是服侍，-ant 指做事的人。家中受雇负责端饭等事务的人员可叫 a servant。|illustration
liquid|liqu · id|liqu 联想流动，-id 表示状态，能流动并随容器改变外形。|女子把透明物质从壶中倒出，细流弯向并铺到碗底。|看它能流动并随碗改变外形，记 a liquid。水就是图里这样看得见的液体。|illustration
tune|tune|把 tune 想成不唱歌词也能哼出的那条声音线。|男子拉小提琴，孩子听着弓弦发出的声音抬脚跳舞。|想象跟着音高的变化哼出一段旋律，记 a tune。tune 在这里指能认出并哼出来的曲调。|illustration
butcher|butch · er|把 butcher 想成肉案后拿分割刀、按部位处理肉的人。|穿围裙的人站在成排的肉类柜台后，正给顾客递东西。|沿柜台看分割好、摆出来卖的各种肉，记 a butcher 是负责切肉和卖肉的人。|illustration
seed|seed|把 seed 想成装着未来植物的小起点。|手指把小粒放进土，旁边的小苗已有两片叶。|先看到手里小小一粒，再看发芽的第一对叶片，记 plant a seed。|illustration
anniversary|anni · vers · ary|anni 是年，vers 是转回，-ary 联想日子；地球又转一年回到同一天。|两人面对面交接花束，桌上有烛光，身后摆着合影。|把合影想成某年这一天发生的事，下一年重逢同一天再庆祝，就叫 anniversary。|illustration
backward|back · ward|back 是后面，-ward 是朝向，动作朝身后而非前方。|人沿路移动，一只脚伸向身体背后的方向。|back 提示背后，-ward 表示朝向。图里的方向可用 a backward step 来说，就是向后一步。|illustration
ceremony|ceremony|把 ceremony 想成重要时刻有顺序、有象征动作的正式流程。|有学位帽的学生在台上接过文书，观众在台下看。|用正式的台上颁发、台下见证来记 a graduation ceremony。ceremony 是按仪式进行的典礼。|illustration
breathing|breath · ing|breath 是气息，-ing 把气息进出的过程展开。|人盘腿坐着，一只手贴胸前，口鼻旁画了气流线。|breathe 是呼吸，breathing 把一次次吸气呼气看成过程。图里的手可以感到胸口随气息起落。|illustration
celebrity|celebr · ity|celebr 联想广为称颂，-ity 联想受到公众关注的人。|穿白礼服者从车旁走上红毯，摄影者举起相机。|用许多镜头同时对准一个人的场面记 a celebrity。celebrity 是有公众知名度的人。|illustration
related|relat · ed|relat 提示 relate 联系，-ed 表示已经联系在一起。|水槽两边的水管在下方接到一套装置，地面各有一处积水。|沿管路看两处怎样连上，想象同一处故障如何解释两个湿点。related 说明两件事之间有关联。|illustration
useless|use · less|use 是用处，-less 是没有，把能帮上忙的作用拿掉。|人虽举着伞，伞面有大洞，雨线直接穿透。|use 是用途，-less 表示缺少。雨伞连雨也挡不住时，可以说 This umbrella is useless。|illustration
carnival|carn · ival|把 carnival 想成彩车、服装和音乐把整条街变成大舞台。|有羽毛头饰的表演者沿街跳舞，两侧挤满观看的人。|把彩服、鼓舞和街头队伍一起记作 a carnival parade，图中是狂欢节游行的情景。|illustration
average|aver · age|把 average 想成把高低不齐的沙堆重新均匀摊平。|原来大小不同的几堆硬币，按箭头摆成四堆相同高度。|想象总数不变，把硬币均分到每一堆。每堆的数量就是 the average number of coins。|illustration
upside-down|up · side- · down|up side 是原来向上的一面，down 是朝下，原本顶面转到了底下。|碗口贴在台面，小小的碗底反朝上。|原来朝上的一边现在贴着桌，记 The bowl is upside-down。这个词就抓上下位置掉转。|illustration
librarian|libr · arian|libr 提示 library 图书馆，-arian 是在那里负责相关工作的人。|儿童把书交到台前，书架间的接待人员伸手接过。|library 是图书馆，-ian 提示人员。图中帮助读者还书的这位可以称为 librarian。|illustration
gasoline|gas · oline|gas 联想加油站里的汽油简称，把它装进车辆油箱。|人手握加油枪插在汽车一侧，从软管连回油泵。|跟着软管想象燃料进入车里，记 fill up with gasoline。gasoline 是美式英语里的汽油。|illustration
creature|creat · ure|creat 提示 create 创造，-ure 是产生的东西，联想大自然创造出的生命。|孩子蹲低观察叶上一只红色小虫，离它近到能看清。|从动物的大小移到它是有生命的东西，哪怕小虫也可叫 a tiny creature。creature 可泛指生物。|illustration
delete|de · lete|de 联想去掉，lete 联想字母 letter，把选中的字从页面拿走。|屏幕上方有照片，虚线箭头从照片指向下边的垃圾桶图标。|把图片沿箭头送走，屏幕上的项目被移除，记 delete a photo。|illustration
starting|start · ing|start 是开始，-ing 把位置放在事情刚启动的地方。|几名跑者在跑道白线后伏低，脚还没踏出线。|start 是开始，别把目光放在远处终点，图中他们所在的是 the starting line，起跑线。|illustration
besides|be · side · s|side 是旁边，联想主清单旁边再添一项，不止原来的那些。|篮子里已有蔬果，女子又把长面包放进篮中。|看面包加进原来的蔬果之上，Besides the vegetables, she bought bread。besides 在这里是「除了已有的，还……」。|illustration
invention|invent · ion|invent 是发明，-ion 是发明过程或造出的新东西。|屋里的人旁边立着一台有多节关节的机械臂，末端对着盆栽。|invent 是发明，-ion 形成名词。假设它是为了替人浇花新做的设备，这台装置就是 an invention。|illustration
split|split|把 split 想成一根木头沿纹路从整体裂成两半。|斧刃卡在木头间，两块木材沿裂口向两边张开。|从完整的一块到分开的两半，记 split the log。split 表示沿中间分开。|illustration
pyramid|pyramid|把 pyramid 想成底面宽、几个三角侧面都朝同一顶点收拢。|沙地上一座巨型建筑由宽厚底部向上收成尖顶，游客站在旁边。|让视线沿三角形的面从底部抬到一点，记 a pyramid。图中沙地上的建筑就是金字塔。|illustration
thriller|thrill · er|thrill 是紧张刺激，-er 是带来这种体验的作品。|观众面对黑暗画面，戴帽子的人摸近昏暗门口，气氛紧绷。|thrill 带出惊险刺激。把画面想成追着读或看的悬疑故事，就是 a thriller。|illustration
overweight|over · weight|over 是超过，weight 是重量，秤上的数字越过参考线。|旅行者从秤上的行李箱取出厚书，柜台人员在一旁看。|over 表示超出，weight 是重量。若取书是为了满足限额，刚才的箱子就是 overweight baggage。|illustration
luxury|luxury|把 luxury 想成基本需要之外，再铺上一层昂贵享受。|人物在宽窗旁软椅上舒展双腿，室内摆着雅致的家具和鲜花。|把通常够用的客房和这幅图的讲究陈设作比较，记 stay in luxury。luxury 说的是奢华享受。|illustration
straw|straw|把 straw 想成谷粒收走后，田里剩下的干黄空茎。|人在牛棚旁抱着浅黄色干茎铺开，牛卧在同种材料上。|看谷物去掉穗和籽后剩下的干茎，可铺成牲畜的垫层。图中这一堆叫 straw。|illustration
unable|un · able|able 是能够，un- 把能力或条件否定。|女子双手握着罐身和盖，皱着眉试着拧开。|able 表示能做，un- 表示否定。假如盖再用力也不动，可以说 She is unable to open the jar。|illustration
congratulation|con · gratul · ation|grat 联想高兴，con 联想一起，-ation 把替别人高兴说出来。|毕业生拿着毕业证站在人群中，来人同她握手，旁人鼓掌。|听到朋友毕业，看着证书握手祝贺。congratulation 是一次祝贺；当面道喜通常会说 Congratulations!。|illustration
decade|dec · ade|dec 是十，联想把十张年历扎成一捆。|男子站在大树旁，手里的小画面也有一棵树。|把小画面当作十年前，再看现在的树冠和粗树干。a decade 就是十年，用同一棵树的变化来记。|illustration
razor|raz · or|raz 联想刮削，-or 是工具，锋利刀口贴着皮肤刮短毛发。|男子面对洗手台上的镜子，把刀头贴着有白泡沫的脸。|顺着小刀头滑过胡须的动作找物件，手里拿着的就是 razor，剃须刀。|illustration
involve|in · volv · e|in 是里面，volv 联想卷，把人或事卷进活动范围。|女子给多层蛋糕抹面，台面上还摆着面粉、鸡蛋和碗。|把烤蛋糕想成要经过混合、烘烤、抹面，Baking this cake involves several steps。involve 表示一件事包含或需要哪些步骤。|illustration
influence|in · flu · ence|flu 是流动，in 是流入，别人的想法像水流慢慢进入自己。|两个孩子给各自的饭盒装食物，桌上同时有水果和甜点。|想象一个孩子看见同伴选苹果，也跟着换了选择。one child’s influence 在这里就是别人的做法对自己造成的影响。|illustration
material|materi · al|把 material 想成作品尚未做成前，摆在工作台上的原料。|工匠拿工具对着一大卷蓝布裁剪，旁边有几卷线。|成品还没做好，桌上这卷布是要被裁、被缝的东西。material 指用来制作成品的材料。|illustration
decoration|decor · ation|decor 是装饰，-ation 在这里指用来打扮空间的东西。|餐桌上方悬着一朵大纸花，窗沿还挂了一串彩饰。|decorate 是把空间装点好，decoration 指做这事用的东西。看窗前大花，记 a paper decoration。|illustration
caravan|cara · van|van 是厢式车，cara 借 car 汽车作提示，联想汽车拖着一个小家。|汽车拖着有门窗的小车房沿湖边道路行进。|从汽车后面的连接处看到能住人的拖车，记 tow a caravan。caravan 在这里是拖挂式房车。|illustration
management|manage · ment|manage 是管理，-ment 表示管理的工作与过程。|仓库有两辆货车等着装箱，中间一人拿着夹板指挥搬运。|manage 是安排事务，-ment 让它成为名词。看谁把到货、装车、人员和箱子协调起来，记 warehouse management。|illustration
tight|tight|把 tight 想成绳圈一收再收，空间缩到几乎没有余量。|男子两手拉拢西装前襟，衣料在扣子旁绷成几道线。|想象扣子几乎合不上，记 The jacket is too tight。tight 是被拉紧或穿得太紧的感觉。|illustration
sailor|sail · or|sail 是航行或帆，-or 是人，和船帆一起出海的人。|穿条纹衣的人站在甲板上，把粗绳拉向船舷。|sail 是航行，-or 指做这事的人。看甲板上有人操作船绳，记 a sailor 是船上值勤的水手。|illustration
well-dressed|well- · dress · ed|well 是好，dress 是穿衣，-ed 表示穿好后的状态。|男子从门口进来，穿深色西服、西裤，配了领带。|well 表示做得好，dressed 说的是穿着。把图里的衣服和领带搭得合宜，就可说 He is well-dressed。|illustration
grown-up|grown- · up|grown 是 grow 长大的完成变化，up 联想长到成年。|成人蹲下给孩子拿食物，两个人的身高和动作不同。|grow up 是长大，grown-up 把已经长大的人称作大人。图中给孩子递食物的是 a grown-up。|illustration
hidden|hid · den|hid 提示 hide 藏，-den 联想已经藏好后的状态。|一只手把厚窗帘拉开，能看见后面的拱形空间和柜子。|把帘盖回去，柜子便从视野里消失。hide 是藏，hidden 是被挡住、看不见的状态。|illustration
membership|member · ship|member 是成员，-ship 把“是其中一员”变成资格。|来访者带着健身包，在有运动器材的场地前台递一张卡。|member 是成员，-ship 把资格变成名词。刷过卡能以成员身份入场，可用 gym membership 来记。|illustration
unpack|un · pack|pack 是打包，un- 反向进行，把包进去的东西取出来。|床上有打开的行李箱，男子把一叠衣物抱到柜子附近。|pack 是把东西装好，un- 让这个过程倒过来。目光跟着衣服从箱里到手上，记 unpack the suitcase。|illustration
studio|studio|把 studio 想成把创作设备集中到一起的专用房间。|女子站在画架前，室内还摆着画布、颜料和石膏像。|用放满绘画工具且可以专心创作的房间记 an artist’s studio。|illustration
frighten|fright · en|fright 是惊恐，-en 是使变得，把惊恐放进别人心里。|红气球刚炸开，小狗四脚离地，耳朵竖起来。|从爆响到狗突然跳开，记 The bang frightened the dog。frighten 表示使某个对象害怕。|illustration
photography|photo · graph · y|photo 是光，graph 是记录，-y 联想技艺，用光把画面记下来。|有人在湖岸把相机对着枝上的鸟，手指靠近快门。|photo- 是光，-graphy 与记录有关。借相机把进入镜头的光变成一张鸟的照片，记 wildlife photography。|illustration
heel|heel|把 heel 想成脚掌后端落地时，最先压住地面的那一块。|徒步者坐在石上，手摸向一只裸脚的后端。|沿脚趾往脚的另一端找，鞋里最靠后的部位就是 heel。图中手摸的地方是脚后跟。|illustration
buyer|buy · er|buy 是买，-er 是人，付钱把物品带走的一方。|摊主把一篮果递向戴头巾的顾客，旁边摆着待卖的货。|buy 是买，-er 指做动作的人。沿篮子移到准备买下它的一方，buyer 就是买家。|illustration
bat|bat|把 bat 想成黄昏展开薄膜翅膀、倒挂休息的小哺乳动物。|黑色动物倒挂在洞顶，翅膜折起来包着身体。|用倒挂和像披风一样的翅膜认出 a bat。图里这只 bat 是蝙蝠。|illustration
identify|ident · ify|ident 提示身份，-ify 是使确定，把问号变成明确姓名。|观察者拿着画有鸟的册子，一边指着同样轮廓的枝上小鸟。|先对照羽色和外形，再说出是什么鸟，记 identify a bird。identify 是认出并确定身份或类别。|illustration
fee|fee|把 fee 想成某项服务旁单独写出的收费数字。|泳池入口的小窗口，两人伸手交接东西，池边有人在游泳。|想象窗口先收一笔入场的钱，才让访客走进去。an entrance fee 就是这笔费用。|illustration
appetite|ap · petit · e|petit 联想小，想象一个小人住在胃里，看到美食就敲碗。|男孩把勺抬向嘴，低头看着冒热气的一大碗食物。|从眼睛盯着碗和迫不及待抬勺，记 have a good appetite。appetite 指想吃东西的胃口。|illustration
headline|head · line|head 是头部，line 是一行，新闻最上面那行醒目文字。|看报者把报纸摊开，照片上方留着一条大标题的位置。|head 提醒看上端，line 提示一行。读新闻先扫照片上方抓眼的那几个字，就是读 headline。|illustration
consider|con · sider|con 联想各方一起，sider 借 side 侧面，想象从不同侧面看。|人物坐在桌前盯着展开的地图，手撑下巴，旁边放着出行物件。|沿地图比较不同走法再下决定，记 consider the options。consider 就是拿来认真考虑。|illustration
credit|cred · it|cred 是信任，联想店家相信你以后会还，先让你拿走东西。|男子把大件物品搬进门，旁边的日历和一串钱币标了多个时间。|把物品先搬回家、之后按日期付款的次序连起来，记 buy something on credit，就是赊购。|illustration
mask|mask|把 mask 想成脸前多出的一层屏障，遮住原本面貌或口鼻。|戴蓝色面罩的人正在擦架子，面罩遮住鼻子和嘴。|看图里这件物品横过脸，只露出眼睛，记 wear a mask。mask 在这里是口罩。|illustration
royal|roy · al|roy 提示国王，-al 表示属于或关联，给物品印上王冠。|戴王冠的人穿礼服站在有旗帜的栏台，身边还有侍从。|先认王冠，再看围绕人物的侍从和旗帜，记 a royal ceremony。royal 形容与王室有关。|illustration
climate|climate|把 climate 想成把许多年天气照片叠起来，看到长期底色。|明亮日光下是干燥土地和高大仙人掌，远处露着岩山。|用能在干旱处长期生长的仙人掌记 a dry climate。climate 指一个地区长时间的天气特征。|illustration
cave|cave|把 cave 想成岩石里张开一张黑色的大口，里面能走进去。|背包客站在岩石的巨大开口外，里面暗处可见石尖和积水。|从明亮山壁跨进岩体内部的空腔，记 enter a cave。图里的暗处是天然洞穴。|illustration
explore|ex · plore|ex 是向外，plore 联想摸索，走到熟悉范围外逐步查看。|两位背包客停在岩壁旁，向远处湖泊与山谷张望。|设想沿陌生的山路往前走，弄清湖和山之间有什么，记 explore the valley。|illustration
peel|peel|把 peel 想成一层外衣从果肉上慢慢揭下来。|女子用削皮器划过一只土豆，薄条从手里落往碗中。|追着薄皮从土豆表面掉进碗里，记 peel a potato。peel 就是去掉外表的一层。|illustration
fiction|fict · ion|fict 联想编造，-ion 是作品，把想象造出的事写成文学。|孩子摊开书，头顶画出飞龙和悬在山上的城堡。|让只在故事中出现的龙和城堡帮你记 fiction。它可指虚构文学，读一本虚构作品可以说 read a work of fiction。|illustration
edit|edit|把 edit 想成手持红笔和剪刀，让初稿改成更清楚的一版。|电脑上并排显示好几帧画面，下方有时间线，女子指着其中一处。|在时间线上剪掉不需要的一段、重新接好，记 edit the video。edit 是修改后让材料适合发布或呈现。|illustration
fully|full · y|full 是满，联想把理解或准备的杯子加到全满。|打开的箱子里衣物挨着衣物，几乎没有剩余空间。|full 是满，fully 写到完全的程度。借衣服都归位的箱子记 The suitcase is fully packed。|illustration
policy|policy|把 policy 想成机构贴在墙上的一套长期行动准则。|食堂里孩子围桌用餐，老师与戴帽的工作人员在巡看。|借食堂想象学校规定餐食怎么提供。a school food policy 是这类安排遵循的正式政策。|illustration
spot|spot|把 spot 想成地图上圈出的一个小点，到现场就是一个具体地方。|湖边树下铺着格子毯，毯旁有帽子和篮子。|让地图上的大湖缩到树荫下面这一小处，记 a picnic spot。spot 在这里是具体的地点。|illustration
ought|ought|把 ought 想成心里立起一块“按道理该这样做”的指示牌。|门内的人把打开的伞递向准备出门的孩子，外面正在下雨。|看下雨后建议带伞，You ought to take an umbrella。ought to 表示这么做比较应该。|illustration
napkin|nap · kin|nap 是小睡，联想餐桌上给衣服盖一张小被子，防止汤汁弄脏。|餐桌上的男子举一张白布贴在嘴边，下面还有碗和盘。|把吃饭后擦嘴这一用途和白布连起来，记 use a napkin。|illustration
brave|brave|把 brave 想成害怕还在，脚步却没有后退。|孩子站在泳池上方的高跳板边，两只脚紧靠边沿。|想象站上高板会怕，仍敢试着往下跳就是 brave。用高板和池面的距离记住勇敢。|illustration
obviously|obvious · ly|obvious 是明显，-ly 表示不用绕很多推理就能看清。|门外的雨斜着落，来人站在门边，头上撑着深色伞。|图上雨和伞都是一眼能看到的证据，Obviously, it’s raining。obviously 表示情况明显。|illustration
porridge|porridge|把 porridge 想成燕麦在热水里慢慢煮到稠软的一碗早餐。|桌上碗里盛着浅色软燕麦，旁边放着勺。|想象燕麦煮到柔软黏稠就用勺舀，记 a bowl of porridge。|illustration
surf|surf|把 surf 想成浪把一块板抬起，人站在上面顺势滑走。|女子站在细长板上，沿一面卷起来的海浪滑行。|用浪向前推、板随浪滑的同一方向记 surf。surf 在图中就是踩板冲浪。|illustration
roughly|rough · ly|rough 是粗糙，-ly 联想边缘还没磨细，数字也只到大概。|女子直接往碗里倒颗粒，旁边有台还没用上的秤。|没过秤时只能报个接近的量，比如 roughly a cup。roughly 这里是大约。|illustration
get-together|get- · together|get 是来到，together 是一起，把散在各处的人叫到一处。|几人坐在客厅围着小桌聊天，桌上摆着零食。|get 是到一处，together 是一起。用在家凑一桌闲聊的场景记 a small get-together。|illustration
disk|disk|把 disk 想成能转动的圆形存储片，把信息记到片上。|手里托着拆开的硬盘，里面露出带反光的圆形盘片。|先看 disk 的扁圆形，再看它在机器中承载数据。hard disk 指图中这种存储用硬盘。|illustration
tray|tray|把 tray 想成给盘杯搭的一块能整体端走的平平台。|女子端着一块平托板，上面同时放了几套餐杯碟。|想象两只手一次把好几样东西都端走，下面平平托着它们的是 a tray。|illustration
mosquito|mosquit · o|把 mosquito 想成夜里耳边嗡嗡、落下后可能叮出小包的小虫。|细腿小虫停在皮肤上，细长口器靠向皮肤。|用长腿、细口器和停在皮肤上的位置记 a mosquito。被这种虫叮咬可叫 a mosquito bite。|illustration
secondly|second · ly|second 是第二，-ly 把它放进列举顺序。|讲解人站在几件展品旁，手指向从左数中间的一件。|先讲第一件，再转向中间，句首说 Secondly, look at this vase。secondly 用来引出第二点。|illustration
edge|edge|把 edge 想成桌面到此为止，再向外就空了的那条线。|水杯摆在桌面快到外侧的地方，再挪一点就会掉下去。|沿桌面向前看到平面结束的这一线，记 the edge of the table。|illustration
transportation|trans · port · ation|trans 是跨越，port 是搬运，-ation 是系统过程，把人货从这处搬到那处。|公交车贴近站台停靠，有几个人在路边等着上车。|transport 是运送，-ation 把它变成名词。图中公交把人从一处送到另一处，是 public transportation。|illustration
via|via|把 via 想成路线中间亮起的一站，不是起点也不是终点。|一段高架线路从海岸山腰绕过有建筑的区域，列车在桥上。|把看得见的海边小镇当作途中经过的一站，travel via the coastal town。via 用来指明经由什么地方。|illustration
improvement|improve · ment|improve 是改进，-ment 指改得更好的变化。|陶艺人手边有两个碗，一只表面起伏，另一只边缘更平整。|improve 是变得更好，-ment 形成名词。对照两只碗较平的一圈，那里能看出 improvement。|illustration
define|de · fine|fine 联想界线，de 联想划清，把一个概念的边界画出来。|成人给孩子看一个由三段木边围出的三角形。|用三条边这条规则说明什么叫三角形，可以说 define a triangle by its three sides。define 是说明含义或界定范围。|illustration
rail|rail|把 rail 想成列车轮下两条平行延伸的金属长线。|车头正沿着两根并排闪亮的钢条过弯，钢条下有枕木。|跟着轮子向前，轮子始终贴着一条钢制 rail。两根钢轨一起构成列车的行进路径。|illustration
idiot|idiot|把 idiot 放进生气责骂的画面里，记住这是侮辱人的说法。|男子立在车外扶着额头，车窗里仍可看到车内物品。|假设他把车钥匙锁进车内，可以懊恼地说 I feel like an idiot。idiot 是带贬义的「笨蛋」。|illustration
courage|cour · age|cour 联想心，-age 联想心里积起的力量，害怕时仍能推动行动。|孩子握着栏杆站在跳水板上，低头看下面的池水。|从攥栏杆到愿意往前一步，记 It takes courage to jump。courage 是面对害怕的事仍敢尝试的勇气。|illustration
canoeing|canoe · ing|canoe 是独木舟，-ing 把用这种船划行的活动展开。|有人在湖面上坐于窄船内，单头桨一侧入水。|canoe 是独木舟，canoeing 是划这种舟的活动。沿图中桨推水、船向前的方向来记。|illustration
handle|hand · le|hand 是手，联想把事情接到手里，再稳稳掌控。|拉杆箱旁的客人在前台问事，接待人员伸手解释。|想象她查预订、回答问题、给出办法，记 handle a guest’s request。handle 在这里是处理。|illustration
exchange|ex · change|ex 联想向外，change 是改变，双方把手中东西送出，再换来另一份。|坐在桌两侧的人各伸出一只手，把不同东西递向对方。|把两边同时出现的给和收合起来：你给我一样，我也给你一样，记 exchange items。|illustration
satisfied|satisf · ied|satisf 提示 satisfy 满足，-ied 表示已达到满意状态。|顾客笑着端详手中的鞋，店主在柜台对面看着。|图中她检查鞋后表情放松，可用 satisfied with the repair。satisfy 是满足要求，satisfied 是觉得达到期望。|illustration
stormy|storm · y|storm 是风暴，-y 表示有这种天气。|岸边树被吹弯，黑云下海浪扑向岩石。|storm 是风暴，-y 形容有这种天气。用风压和大浪一起记 a stormy day。|illustration
handout|hand · out|hand 是手，out 是向外，资料从老师手中一份份发出去。|老师绕到孩子们桌边，各人桌前都有一张印图的纸。|hand out 是用手分发。图里逐个发到同学面前的资料，就是 a handout。|illustration
sociable|soci · able|soci 联想同伴，-able 是能够，能自然与同伴打成一片。|大家坐在树下，一位来者走近，坐着的人正伸手招呼。|借主动跟别人打招呼、愿意加入谈话的样子记 sociable。这个词描述喜欢与人交往。|illustration
favor|favor|favor 与 favour 是拼写变体，联想顺手替人推开一道门。|门口有位带拉杆箱的人，邻近露台有人正在打理植物。|假设旅客请人暂时代浇花，Could you do me a favor? favor 是请人帮的一件事。|illustration
wolf|wolf|把 wolf 想成野外成群行动、外形像犬却更警觉的动物。|一只尖耳长吻的动物站在雪坡高处，尾巴垂长。|用警觉的尖耳、长吻和山地场面记 a wolf。wolf 就是狼。|illustration
waterskiing|water · ski · ing|water 是水，ski 是滑行板，-ing 表示在水上滑行的活动。|人踩着细板被前面的快艇用绳拖行，板后飞出水花。|water 是水，skiing 提示踩板滑行。被船拖着在水面滑就是 waterskiing。|illustration
reward|re · ward|re 联想返回，ward 联想送向，努力之后有好处送回来。|园丁站在种满菜的院里，把收成的一篮果蔬递出去。|把这一篮当作辛苦照料后得到的收获，记 a reward for hard work。reward 指因此获得的回报。|illustration
crew|crew|把 crew 想成同一艘船或同一架飞机上共同运作的一组人。|帆船上几人分站不同位置，有人扶舵，有人拉绳。|把负责掌舵、操帆和搬绳的人都数进去，记 the crew。crew 是共同操作这艘船的人。|illustration
defend|de · fend|fend 联想挡开，de 联想从目标旁移走，把威胁挡在外。|一只水鸟张开翅站在岸边，几只幼鸟靠在它身后，狗从对面过来。|看大鸟主动挡在幼鸟前面，记 defend its young。defend 在这里是为了保护而抵挡。|illustration
audience|audi · ence|audi 是听，-ence 联想集合，坐到一起听看演出的人。|台上的舞者一起谢幕，台下成排的人面向舞台。|把注意从台上的表演者移到台下看节目的人，记 the audience 指观众。|illustration
emergency|emerg · ency|emerg 提示 emerge 冒出，-ency 是状态，问题突然冒出，急需处理。|水从柜下涌到地板，一人蹲着够管道，另一个提桶赶来。|想象水很快漫到别处，先关水、再接水，必须立刻行动。这样的突发状况就是 an emergency。|illustration
sportswear|sports · wear|sports 是运动，wear 是穿的东西，给运动准备的衣物。|女子在长椅旁拉伸，穿短裤、运动上衣和跑鞋。|sports 是运动，wear 是穿的衣服。将适合跑跳的这一身合在一起记 sportswear。|illustration
revise|re · vise|re 是再次，vise 联想看，回头再看已学过的知识。|女子摊开植物图谱，举着一片实物叶子对照并回顾内容。|借用实物重看已学的特征，记 revise for a test。在英式英语中，revise 可指复习。|illustration
lid|lid|把 lid 想成落在罐口上、刚好封住开口的小片。|手提起深色锅上的盖，锅口立刻冒出一团蒸气。|看盖合上会遮住锅口，拿起能让水汽散出。盖住容器开口的这块叫 lid。|illustration
cashier|cash · ier|cash 是现金，-ier 联想负责处理的人，站在付款出口接钱。|购物篮放在收银台前，柜台后的人将一小张纸递给顾客。|cash 和收付款有关，-ier 提示从事者。负责收款并给小票的人是 cashier。|illustration
bargain|bar · gain|gain 是得到好处，bar 联想把价格拦低，价格低了自己多得实惠。|顾客举起一件厚外套与摊主交谈，摊上还有叠好的衣服。|如果她花比预想少的钱把外套买下来，就能说 It was a bargain。bargain 在这里是一件划算买到的东西。|illustration
emotional|emotion · al|emotion 是情绪，-al 表示与情绪相关或受它影响。|两个人在长椅上坐得很近，一人低头，另一人把手搭过去。|emotion 是情绪，-al 表示相关。低头和安慰的手势可以引出 emotional support，指对情绪和感受的支持。|illustration
educate|e · duc · ate|duc 联想带领，e 联想向外，-ate 是动作，把潜在能力引出来。|成人指着地球仪，孩子们围拢，桌上还有多种模型。|把模型用来教孩子理解地球，而不是只让他们背术语，可说 use models to educate children。|illustration
impressed|im · press · ed|press 是压，im 联想向心里，-ed 是被压下印记后的状态。|陶工手里的泥慢慢成了壶，旁边的孩子托脸睁大眼看。|impress 是留下鲜明印象，impressed 是已经被打动的感受。借孩子的表情想 She was impressed by his skill。|illustration
obey|obey|把 obey 想成耳朵听到规则后，脚步按规则落地。|人蹲着抬起手指，狗坐在对面看向他。|想象他发出坐下的指令，狗照着做，记 The dog obeys the command。|illustration
excitement|excite · ment|excite 是使激动，-ment 是被激发后的兴奋状态。|两个孩子在装着幼犬的篮子旁举手大笑。|excite 是使兴奋，-ment 变成名词。图中一看见小狗就举手笑起来的激动可称 excitement。|illustration
listener|listen · er|listen 是听，-er 是人，把注意力放在别人声音上的人。|两人在长凳聊天，一人抬手讲话，一人托腮朝向她。|listen 是听，-er 指做这事的人。关注说话者的第二个人就是 a listener。|illustration
attack|at · tack|tack 联想尖钉，at 联想朝目标，一群尖钉朝目标冲过去。|一只鹅展开翅膀靠近带包的人，那个人侧身快步离开。|抓住鹅从防备变成冲向对方的动作，记 a goose might attack。attack 表示主动攻击。|illustration
blow|blow|把 blow 想成鼓起腮帮，把空气从小口往外推。|女孩对着蒲公英鼓嘴呼气，种子已经散到空中。|顺着气流和飞开的种子，记 blow the seeds away。blow 在这里是用嘴把气喷出。|illustration
storeroom|store · room|store 是存放，room 是房间，把暂不用的东西集中放进去。|门后有一间小屋，架上放着一摞物品，地上有箱子和扫具。|store 是存放，room 是房间。各种未使用的东西先集中放进去，就叫 storeroom。|illustration
rid|rid|把 rid 想成从自己周围把烦人的东西推开，不再被缠住。|园丁从土里拔出一丛植物，旁边有蓝桶可装。|跟着杂草从土里到桶里，记 get rid of the weeds。get rid of 就是去掉碍事的东西。|illustration
antarctic|ant · arctic|arctic 是北极的，ant 联想相对端，把视线翻到南极那边。|几只企鹅站在冰缘，后方是冰川和积雪的山。|把画面放回南极附近的区域，记 Antarctic wildlife。Antarctic 形容与南极地区有关的。|illustration
indeed|in · deed|deed 是行动事实，in 联想放进事实里核对，结果确实如此。|厨师拿勺站在大锅旁，试吃者闭眼微笑并做出肯定手势。|借她尝过便肯定菜好吃，It is indeed delicious。indeed 放在已经证实的判断里加强「确实」。|illustration
region|region|把 region 想成地图上按共同特征涂出的一整块。|从上方可见一段很长的海岸，村镇、农田和山坡都在同一片范围内。|把视线从单个村镇扩大到整片海岸地带，记 a coastal region。region 是具有共同特征的一片地区。|illustration
breath|breath|把 breath 想成一次装进又送出胸腔的空气。|冬日里围巾的人朝前呼出气，嘴边凝出一团白雾。|看一团白雾随一次呼气出来，记 a breath。breath 指呼吸的一口气，breathe 是呼吸的动作。|illustration
second-hand|second- · hand|second 是第二，hand 是手，物品先后经过两位主人的手。|集市上摆着旧式木椅、自行车和挂起来的外套。|想象一把椅子从用过它的人手中到下一位买家，记 second-hand furniture，二手家具。|illustration
tutor|tut · or|把 tutor 想成坐在学生旁边、按个人难点一步步辅导的人。|大人坐在孩子身边，用彩色圆片与他一起比较分数。|桌边只针对一个孩子逐步讲，可以记 a maths tutor。tutor 指针对个人或小组辅导的老师。|illustration
allergy|allerg · y|把 allerg 联想身体的“误报警”，普通物质也触发强烈反应。|女子在鲜花旁用纸巾捂住鼻子，桌上另有纸巾盒。|如果花粉接触后反复这样，可说 have a pollen allergy。allergy 指身体对某物有的过敏反应。|illustration
ferry|ferry|把 ferry 想成水面上的来回接驳车，两岸各停一站。|汽车和行人顺码头进入一艘尾部开口的大船。|想象人和车从这一岸被载到另一岸，记 take the ferry。ferry 指往返运送乘客或车辆的船。|illustration
state|state|把 state 想成仪表盘此刻显示的一组状况。|锅碗和食材在台面散开，做饭的人叉腰看看凌乱的厨房。|借房间此刻呈现的样子记 the state of the kitchen。state 是某个时间的状态。|illustration
column|column|把 column 想成像柱子一样从上往下排的一列信息。|孩子指向棋盘上一列橙色圆片，旁边还有不同颜色的竖列。|顺着橙片从上到下一直数，这一组就是 a column。图中每种颜色竖着排。|illustration
remind|re · mind|re 是再次，mind 是头脑，让忘掉的事重新回到脑中。|男子要出门，女子指向门内放着伞的地方，门外正下雨。|让她的手势把忘掉的伞带回男子脑海，记 remind him to take an umbrella。remind 表示提醒。|illustration
promote|pro · mote|pro 是向前，mote 联想移动，把人或事往前推。|公园中有人带着一小群人做伸展，前景有孩子和成人一起参加。|把集体活动想成让更多人参与运动的一种做法，记 promote fitness。promote 在这里表示推动一件好事发展。|illustration
orchestra|orchestra|把 orchestra 想成弦管打击乐各坐一区，跟随同一根指挥棒。|指挥背对观众举起手，两侧是成组的弦乐手和其他乐器。|用指挥让多组乐器一起演奏的场景记 an orchestra。orchestra 在这里是管弦乐队。|illustration
physical|physic · al|physic 联想自然身体，-al 表示相关，落到真实肉身而非心里念头。|运动者一脚着地，另一手拉住后抬的脚做腿部伸展。|看关节、肌肉和身体协调是怎样用上的，记 physical exercise。physical 描写与身体有关。|illustration
pipe|pipe|把两个 p 想成弯折接头，中间 i 是细直管段。|水槽底有一根弯曲空管，工人蹲着处理它，下面放了桶。|让水沿槽底流进中空的弯管，这条排水用的路线就叫 pipe。|illustration
billion|billion|把 billion 写成一后面九个零，对照 million 多出三位。|很长的仓库走道两边货架一直延到远处，有成排货物堆高。|用数不清的货物体会数量级，再准确记 a billion 等于 1,000,000,000，1 后有九个零。|illustration
medical|medic · al|medic 提示医治，-al 表示相关，把事情放到诊疗环境中。|医生在诊室用听诊器检查坐着的病人。|medicine 和医疗有关，medical 用来形容诊治和保健。听诊这个动作可联系 a medical examination。|illustration
stripes|stripe · s|stripe 是条纹，-s 让它一条接一条铺开。|晾衣绳上一件衣服有深浅相间的横条，旁边白衣没有同样的纹路。|从一条蓝带扫到下一条，就能认出复数 stripes。每一条较窄的长色带叫 a stripe。|illustration
editor|edit · or|edit 是编辑，-or 是负责的人。|女子拿笔指向摊开的稿纸，旁边的人托腮看她指出的位置。|edit 是修改稿件，-or 指做这事的人。检查文句、在稿上标出要改之处的人是 an editor。|illustration
mixture|mix · ture|mix 是混合，-ture 是混成的东西。|大碗里用木勺拌着糊，周围还有鸡蛋、面粉和牛奶。|mix 是混合，mixture 是几样东西合在一起后的产物。把桌上分开放的原料对照碗里的一团糊来记。|illustration
delay|de · lay|lay 是放，de 联想向后，把本来现在做的事往后放。|几位带行李的人还在候机厅，窗外飞机停在雪中。|想象雪太大，原定起飞时间到了还得等，The snow delayed the flight。delay 是把原时间往后推。|illustration
laughter|laugh · ter|laugh 是笑，-ter 联想响出来的整片声音。|几人围着地垫上的动物，都张着嘴笑。|laugh 是笑的动作，把沙发边同时响起的笑声合称 laughter。图里的笑脸能帮你想象声音。|illustration
shave|shave|把 shave 想成刀口沿表面贴着滑过去，只带走上面的短毛。|男子面对镜子，脸颊有白色泡沫，手拿小刀划向下巴。|看泡沫旁已经露出的皮肤，想象刀把短胡子刮掉。shave your face 是刮脸上的胡须。|illustration
bend|bend|用 end 末端作线索，把两端向中间压，直线就弯了。|两只手握一截铁丝，把原本直的一段转成带弧的钩。|从工具台上的直线看到手里的弯线，记 bend the wire。bend 表示让东西弯曲。|illustration
lamb|lamb|把 lamb 想成刚会站、绒毛软软的羊宝宝，b 不发音。|小羊贴在大羊身边，腿和身体都小一截。|把视线从成年羊移到依偎在它身旁的小羊，记 a lamb 指一只羔羊。|illustration
pride|pride|把 pride 想成看到努力成果时，胸口自然挺起来的感觉。|孩子举起做好的小帆船，旁边的大人笑着看。|用孩子想给人看看自己成果的动作记 take pride in your work。pride 指对成就感到自豪。|illustration
cap|cap|把 cap 想成头顶一个小罩，前方还可伸出遮阳帽檐。|孩子戴有前帽檐的红蓝帽，手里拿着棒球手套。|帽檐伸出去能挡住正前方的阳光，记 a baseball cap。cap 是图里这种便帽。|illustration
disaster|dis · aster|aster 联想星，dis- 联想不顺，想象指路星突然出问题，酿成大祸。|洪水淹进村里，救援人员涉水推船，岸边房屋被水包围。|把需要转移居民、房屋也受损的整个事件记成 a flood disaster。disaster 指严重的灾难。|illustration
peach|peach|把 peach 想成带细绒毛、粉红圆润、咬开多汁的果子。|一颗红黄相间的果子旁摆着切开的半颗，里面露出粗纹果核。|把绒感的果皮和黄色果肉里的大核一起记 a peach。图中的核能帮你认出它是桃子。|illustration
burglar|burgl · ar|把 burglar 想成不是街头抢，而趁主人不在潜进房屋偷。|夜里戴帽遮脸的人挎着袋，正从窗台翻进房间。|看他避开正门从窗进入屋内，记 a burglar。burglar 指非法闯入建筑偷东西的人。|illustration
sender|send · er|send 是发送，-er 是人，把包裹从这一端送出去的人。|橙衣女子把箱子递到邮局窗口，工作人员伸手收下。|send 是把东西发出，-er 指做这个动作的人。看是谁最先把箱子拿来寄，sender 就是寄件人。|illustration
crop|crop|把 crop 想成一片田里按季种下、成熟后整片收获的植物。|农人蹲在田里察看一株绿苗，旁边是成排的同类苗。|从这一株看到整个地块上种来收获的植物，记 a crop。crop 在这里指庄稼。|illustration
fetch|fetch|把 fetch 想成箭头先去目标那里，再转弯带东西回来。|小狗嘴里叼着球往人物跑，对面的人蹲着伸手等。|先跑出去拿球，再带回到等着的人手里，两个方向连成 fetch the ball。|illustration
badge|badge|把 badge 想成衣服上那一小块能说明你身份的标记。|几位队员穿外套，中央人物把一枚圆牌别在胸前。|把视线放到告诉别人「我是这一组的」的小圆牌，记 wear a badge。badge 可以标示身份。|illustration
freeze|freeze|把两个 e 想成冷得缩在一起，水分子像被按下暂停键。|女子在打开的冷冻室旁把冰格倒过来，冰块落到碗里。|先想格里原来装水，放到很冷时变成有形状的块。Water freezes 成为冰，freeze 就是冻结。|illustration
customs|custom · s|custom 联想惯例，-s 联想跨境要遵守的一套检查规矩。|机场柜台上的旅客箱敞开，制服人员低头检查其中物品。|从到达机场到申报或现场查验行李，这个环节叫 customs。go through customs 是过海关。|illustration
pharmacy|pharma · cy|pharma 提示药，-cy 联想供应场所，按处方取药的地方。|柜台后有成排药盒，穿白衣的人将一件药品交给来客。|从药盒到有人协助配药、把药交给顾客，图里的营业地点就是 a pharmacy。|illustration
headmaster|head · master|head 是头领，master 是负责人，学校各项事务由他统筹。|一位男子站在学校礼堂讲台，学生们面向他坐着。|head 可想到带领学校的人。图里以校方身份向学生讲话的男校长可称 headmaster。|illustration
caring|car · ing|car 提示 care 关心，去掉 e 接 -ing，把关心落实到行为。|女子靠近裹着毯子的老人，一手扶肩，另一手端碗。|care 是照顾，caring 描写会留心别人需要的人。图中的扶肩和端碗就是这两个照料动作。|illustration
multiplication|multi · plic · ation|multi 是多，plic 联想重复层叠，-ation 是计算过程。|孩子把不同颜色圆片排成齐整的几行，每行有相同数量。|数每行有几个，再数有几行，用 multiply 求出合计。multiplication 就是这种乘法运算。|illustration
dislike|dis · like|like 是喜欢，dis- 转成相反，不喜欢的感觉浮出来。|女子在两盘食物之间把手抬向一盘，略皱眉把头转开。|like 是喜欢，dis- 反转它。用推开不合口味的一盘说 I dislike that dish。|illustration
lecture|lect · ure|lect 联想阅读讲解，-ure 联想一场系统展开的讲授。|阶梯教室里老师向一排排听众举起样品，背后有地层图。|讲者连续解释一个专题，学生以听和记为主，就在进行 a lecture。|illustration
filling|fill · ing|fill 是填满，-ing 在这里是填进去的东西。|酥皮派切出一块，露出里面厚厚的果片。|fill 是填满，filling 是填进去的料。从派皮边缘看进里面那层苹果片，就能记 apple filling。|illustration
admire|ad · mire|ad 联想朝向，mire 联想“目光停留”，优秀之处让你仰望。|孩子撑着脸，看木匠把椅边打磨得平整，桌上还有木屑。|用孩子专心看对方手艺的样子记 admire someone’s skill。admire 是因为本领或品质而欣赏、钦佩。|illustration
condition|condit · ion|把 condition 想成给物品拍一张“目前状况照”，看好坏与运行情况。|修车人蹲在自行车旁检查车轮，两辆车的新旧程度不同。|比较轮胎、车架哪里还好、哪里磨旧，就在问 each bike’s condition。condition 指当前状况。|illustration
separate|separ · ate|separ 联想分开，-ate 在这里描述各在各处的状态。|两个孩子在同一房间，却坐在各自不挨着的小桌前。|沿一张桌的边缘到另一张要越过空地，记 They work at separate tables，表示桌子是分开的。|illustration
pure|pure|把 pure 想成一杯只含一种东西、没有额外杂质的液体。|两只杯里原先一边浑浊，清澈的液体流过过滤装置后被举到眼前。|用杂质滤去后的清水联想 pure water。pure 表示纯净，图以滤前滤后的样子提示。|illustration
yawn|yawn|把 yawn 想成嘴从小缝张成大口，忍不住深吸一口气。|穿睡衣的人站在床边抬双臂，张大嘴。|和刚起床伸懒腰的动作一起记 yawn。yawn 是疲倦时不由自主张嘴吸气，也就是打哈欠。|illustration
chilli|chilli|把 chilli 想成细长红绿果子，一小片就能把嘴点得发热。|做饭的人在砧板上切细红椒，锅还冒着热气。|用细长红椒和会让菜变辣联想 chilli。图中的辣味来自这一类辣椒。|illustration
ripe|ripe|把 ripe 想成水果从硬青到甜软，正好能摘下来吃的节点。|手伸向枝上金黄、带红晕的果实，准备托住它。|到了颜色变足、可以摘下来吃的阶段，果实就叫 ripe。a ripe peach 是熟桃子。|illustration
stinky|stink · y|stink 是臭味，-y 表示带着明显臭味。|孩子用两根手指提起袜角，另一只手捂住鼻子。|把袜子散出的气味和捂鼻子的反应连起来，记 stinky socks。stinky 表示臭得难闻。|illustration
talented|talent · ed|talent 是天赋才能，-ed 表示拥有它。|一个孩子在大钢琴前演奏，周围听的人都朝他注目。|talent 是天赋，-ed 描写具有这种才能的人。图中若他擅长弹琴，可以叫 a talented pianist。|illustration
jealous|jeal · ous|把 jealous 想成目光紧盯别人拥有的好处，心里酸起来。|骑车的孩子从旁边经过，站在滑板车旁的另一个孩子低头看。|设想他希望自己也有那辆自行车，记 He is jealous of his friend’s bike。jealous 写因为别人拥有想要的东西而嫉妒。|illustration
peanut|pea · nut|pea 是豌豆，nut 是坚果，联想像豆子却有坚果口感的花生。|双手掰开有网纹的荚壳，露出两粒有红衣的仁。|顺着掰壳的手找到里面有红皮的花生仁，记 shell a peanut 就是剥花生壳。|illustration
legal|leg · al|leg 提示法律，-al 表示相关，把文件放进法律规则框架。|律师在法庭椅旁向一位人士说明，远处法官坐在高台。|用法庭和律师记 legal advice，即法律意见。legal 在这里形容与法律有关。|illustration
kit|kit|把 kit 想成打开一个小箱，完成某项任务所需工具恰好齐全。|徒步者坐在岩石上为膝盖处理伤口，旁边盒里有成套用品。|看剪刀、敷料和小包怎样装在同一个盒里，各有用途。a first-aid kit 就是一套急救用具。|illustration
farther|far · ther|far 是远，后面尾巴把距离再拉长一点。|人物已从近处长凳走开，沿水边弯路走向远处。|far 是远，用 farther 比较两个距离。站在长凳边看人走得更远，就可说 She walked farther along the path。|illustration
landlady|land · lady|land 联想到房产，lady 是女性，拥有并出租房屋的女士。|门口女子把钥匙递给带包来客，地上放着待搬纸箱。|假设接钥匙的人要租住这间屋，负责出租的女士就是 landlady。|illustration
hostess|host · ess|host 是主人或主持，-ess 表示女性。|女主人托着茶具站在敞开的门口，面朝前来的客人。|host 是招待客人的人。用她端茶开门接人的动作，记 hostess 可指招待来客的女主人。|illustration
easy-going|easy- · go · ing|easy 是轻松，going 是行进，日子轻松往前，不轻易因小事发火。|露天桌边水洒出来了，一位坐着的人仍托着脸，表情放松。|看碰上小意外也不紧张，记 an easy-going person。easy-going 形容随和、不容易为小事生气。|illustration
silent|sil · ent|sil 联想 silence 安静，-ent 表示没有发声的状态。|聚餐时周围人都在说话，正中一人闭着嘴安静听。|看安静的那一位和旁边手舞足蹈的人，记 remain silent 意为保持沉默。|illustration
enormous|e · norm · ous|norm 是常规，e 联想超出，-ous 表示状态，大得超出常规尺度。|菜地里的南瓜和旁边的人接近同样的高度。|把通常用手抱的南瓜与图中几乎和人一样高的南瓜比较，记 an enormous pumpkin，大得出奇。|illustration
arrangement|arrange · ment|arrange 是安排，-ment 指排好后形成的计划和筹备。|有人把叠好的布放到旅馆床上，打开的箱子在旁边。|把床、行李和需要用的布都事先准备好，记 make arrangements for a guest。arrangement 是事先作出的安排。|illustration
technique|techn · ique|techn 提示技术，-ique 联想具体的一招，把同一动作做好的手法。|教练在泳池里示范抬肘划臂，孩子并排练习。|把一次游泳分开看怎样抬肘、入水和划臂，这些能练得更好的方法就是 swimming technique。|illustration
lay|lay|把 lay 想成两手托住物品，再稳稳把它放到某个表面。|女子双手托着叠好的布，准备放到面前的架上。|沿手的路线看布被平放到架面，记 lay the towels on the shelf。lay 指主动把物品放下。|illustration
compliment|compli · ment|把 compliment 想成送给别人一份“你做得真好”的语言礼物。|客人在餐桌边竖拇指，端菜者把手放在胸前微笑。|借手势想象客人说这菜真好，give someone a compliment 就是当面给一句称赞。|illustration
refund|re · fund|re 是回来，fund 是钱款，把付出去的钱退回来。|店员站在柜台后递东西，柜台上放着买来的蓝色包。|假设顾客把包交回，付过的钱也退到顾客手里，就能记 a refund。re- 帮你记钱回到原付款人。|illustration
gymnastics|gymnast · ics|gymnast 联想体操运动员，-ics 是一类运动，把身体控制做到精细。|运动员在窄梁上用单腿站住，另一腿伸平，双手展开。|把单脚平衡、身体伸展和窄梁连起来，记 artistic gymnastics 中的平衡木项目。|illustration
power|power|把 power 想成控制台上的总开关，谁掌握它谁能影响整体运作。|指挥站在台上高举手，乐手的视线和动作都随他调节。|借全团由一个人决定速度、开始和停止的画面，记 have the power to direct the group。power 在这里强调能指挥行动的权力。|illustration
podcast|pod · cast|pod 联想随身音频舱，cast 是传播，把节目送进随身设备。|乘车者戴耳机看手机，气泡里两个人在麦克风前说话。|把两人录的一段谈话从话筒追到乘客耳机，记 listen to a podcast。podcast 是可按需收听的节目。|illustration
heavily|heav · i · ly|heav 提示 heavy 重，变成副词，数量或程度像重重压下来。|斜雨密集落下，撑伞的人踩过路面大滩积水。|把挡不住的雨线和深积水放一起，记 It is raining heavily。heavily 形容下得很大。|illustration
tank|tank|把 tank 想成给液体准备的大肚子，能把大量水或油收在里面。|花园旁有大圆柱形容器，顶上接排水管，底边有水管。|跟着水从屋顶进大容器，再从低处管子引向花坛，记 a water tank。|illustration
misunderstand|mis · under · stand|understand 是理解，mis- 是弄错，理解走到了错误岔路上。|两个人站在和面盆两旁，年轻人举着餐叉，厨师疑惑地看。|想象厨师要打蛋器，对方却递来餐叉。mis- 表示弄错，misunderstand 就是听懂方向不对。|illustration
elementary|element · ary|element 是基本组成，-ary 表示由基础部分起步。|孩子拿彩色木块与几何孔对形状，大人在旁指点。|先练圆、三角等最基本的形状，再学更复杂的组合，记 elementary geometry。elementary 描写基础的。|illustration
western|west · ern|west 是西，-ern 表示这个方向的。|海面一侧有低低的落日，金色光斜照岛岸。|太阳通常从西边落下，用受落日照的那一侧来记 the western coast。west 加 -ern 形成方向形容词。|illustration
zone|zone|把 zone 想成地图上用同一种颜色涂出的指定地带。|矮柱和链条隔出一片广场，路外侧还有汽车道。|用链条圈出特定用途的空间，记 a pedestrian zone。zone 指按一定功能或条件划出的区域。|illustration
iron|iron|把 iron 想成灰色坚硬金属，放久遇潮会出现红褐锈。|铁匠从炉旁把一段热金属放到砧上打，墙上挂着工具。|借烧热的金属段和锻打动作来记 iron 是铁。a piece of iron 可以是一段拿来打制的铁料。|illustration
movement|move · ment|move 是移动，-ment 是移动的过程或动作。|舞者挥动彩带，带子在她前后留下弯曲路线。|move 是移动，-ment 变成名词。跟着带子划出的路看手臂的 movement。|illustration
mixed|mix · ed|mix 是混合，-ed 表示已混到一起。|碗里不同颜色和形状的坚果已经堆在一起。|mix 是混合，mixed 是混完后的状态。图里一碗有几样坚果，可称 mixed nuts。|illustration
pint|pint|把 pint 想成英国杯身上的容量标记，大小依计量体系而定。|女子倾斜带刻度的透明壶，把白色液体倒进碗里。|借量壶记 a pint of milk，pint 是容量单位。英制一品脱约为 568 毫升。|illustration
apart|a · part|part 是部分，a 联想各自，原本相连的部分各走一边。|两人分别站在同一条长凳两头，中间空着。|把两人的位置连起来量，中间留出一段距离。They are standing apart 说的是彼此相隔。|illustration
expert|ex · pert|pert 联想实践经验，ex 联想显露，大量经验化成专业判断。|人弯腰近看博物馆的油画，几个人站在身后等她讲解。|假设她熟悉材料、年代和画法，可称 an art expert。expert 指在该领域有专门知识的人。|illustration
alike|a · like|like 是像，a 联想两边都，看上去两边都很相像。|两个穿绿外套的人并肩站着，发型和外表接近。|先在图中找一样的短发和外套，再说 They look alike。alike 形容彼此相像。|illustration
celebration|celebr · ation|celebr 提示 celebrate 庆祝，-ation 是组织起来的欢庆活动。|户外桌上摆了大蛋糕，众人拍手，树上还挂着彩色气球。|celebrate 是庆祝，celebration 是庆祝活动。用蛋糕、气球和掌声纪念同一件喜事，就是 a celebration。|illustration
triangle|tri · angle|tri 是三，angle 是角，把三个角连成封闭图形。|孩子用三根木条围成一个封闭的形状。|tri- 是三，把眼睛在图形上沿三条边走一圈，找到三个角，记 triangle 是三角形。|illustration
vinegar|vineg · ar|把 vinegar 想成厨房里让菜立刻变酸的一小瓶调味液。|女子把玻璃壶里的调味汁倒向一碗蔬菜。|假设她用酸味汁调沙拉，就可以用 add vinegar to the salad。vinegar 指加点酸味的醋。|illustration
chart|chart|把 chart 想成数字不再挤成段落，而变成柱子、线条等可看图形。|讲解者面对屏幕，指向用不同颜色分块的圆图，旁边还有柱子图。|把各组数据变成能比较长短或比例的图形，就能记 a chart。chart 可用来直观显示数据。|illustration
chilly|chill · y|chill 是寒意，-y 表示带着这股凉。|湖边长椅上的人缩着肩，秋叶被风吹过脚边。|借冷风让人把身体缩起来的动作记 a chilly afternoon。chilly 常用来形容凉得让人有点冷。|illustration
talent|talent|把 talent 想成某种能力里先亮起来的一颗小灯，练习能让它更亮。|孩子在纸上画猫，两位大人看他怎样把身边的猫画下来。|若他常能捕捉到形状和神态，可以说 He has a talent for drawing。talent 是某方面出色的天赋。|illustration
bounce|bounce|把 bounce 想成皮球压扁一瞬，马上恢复形状蹦回来。|球在跑道边刚弹起，地上画出先落下再上升的弧线。|沿弧线先触到地面再离开地面，记 The ball bounced。bounce 就是碰到地后弹起来。|illustration
tuna|tuna|把 tuna 和罐头、三明治里的成片鱼肉一起记。|一条流线型大鱼游在深蓝水中，背侧有几片小鳍。|认住粗壮流线形鱼身和尾部附近的小鳍，记 tuna。图中这是一条金枪鱼。|illustration
landing|land · ing|land 是陆地或着陆，-ing 是过程，从空中回到地面。|客机的轮子放了下来，已经靠近机场跑道。|land 是落地，landing 是这个过程。让眼睛跟着机轮对上跑道的位置来记。|illustration
stylish|styl · ish|styl 提示 style 风格，去掉 e 接 -ish，带着讲究的风格。|镜前人物用长外套配了浅围巾和靴子，正检查造型。|style 指风格，stylish 描写搭配讲究、有时尚感。图里的围巾和外套相合，可以说 a stylish outfit。|illustration
national|nation · al|nation 是国家，-al 表示与国家有关或覆盖全国。|赛场里几位运动员站在一起举着一面大国旗。|nation 是国家，-al 用来描写与它有关。代表国家站上领奖场合的队伍可叫 a national team。|illustration
flute|flute|把 flute 想成横在嘴边的一根细管，手指按孔改变音高。|女子把银色长管横在嘴边，双手按着管身的键。|把横吹姿势和手指在长管上移动的动作合起来，记 play the flute。|illustration
ceiling|ceiling|把 ceiling 想成抬头看到、遮住上一层结构的室内顶面。|人物抬头望向房顶内侧，吊灯从上面挂下来。|沿着灯向上看挂钩连到的室内平面，就是 ceiling。ceiling 是房间里的天花板。|illustration
peaceful|peace · ful|peace 是和平安宁，-ful 是充满，四周都被安宁填满。|湖面映出大树，没有明显浪纹，人物躺在岸边吊床上。|从水的倒影和舒服的睡姿体会四周安静，记 a peaceful place。peaceful 是平静安宁的。|illustration
imagination|imagin · ation|imagin 提示 imagine 想象，-ation 是脑中创造画面的过程与能力。|孩子坐在纸箱里，外面画上透明飞船和星球，好像在太空飞。|imagine 是在脑里想象，imagination 是这种能力。图里的纸箱经想象就成了飞船。|illustration
unfriendly|un · friend · ly|friendly 是友好，un- 否定，朋友般的亲切没有出现。|一人伸手打招呼，另一人叉臂把脸转开。|friendly 是友好，un- 把它反过来。用转头和叉臂的回应来记 an unfriendly reaction。|illustration
thunder|thunder|把 thunder 想成天空深处滚过来的沉重鼓声。|孩子捂住耳朵，暗窗外出现一道闪电。|先看见窗外闪电，再想听到让孩子捂耳朵的轰鸣，那声就是 thunder。|illustration
challenge|challenge|把 challenge 想成比现有能力高一截的横杆，必须努力才能越过。|人用手脚贴在近乎直立的岩面上，向更高处找抓点。|想象每一步要找稳固的下一个支点，记 a climbing challenge。challenge 指需要努力才能完成的难事。|illustration
teacup|tea · cup|tea 是茶，cup 是杯子，专门喝茶的杯。|碟上放着一只有把手的杯，里面茶冒热气，还配有饼干。|tea 是茶，cup 是杯。用茶水的热气加小杯的把手记 a teacup。|illustration
upload|up · load|up 是向上，load 是装载，把本地内容向上送到网络服务。|女子面前开着电脑，图片图标顺箭头由电脑指向云朵。|看文件从自己设备向云端发出，记 upload a photo。up 提醒向远端送，图中箭头直指云。|illustration
tissue|tissue|把 tissue 想成一抽就出来、薄而柔软的小纸片。|女子拉出纸巾捂住口鼻，桌边的盒子露出下一张。|从薄薄一张擦鼻子后可以丢掉，记 use a tissue。tissue 在这里指纸巾。|illustration
statement|state · ment|state 在这里是陈述，-ment 是陈述出的内容。|几个人把麦克风和录音器朝站着的女子伸去，她正在说话。|state 是陈述，-ment 形成名词。设想她面向记者正式表达情况，就是 make a statement。|illustration
bride|bride|把 bride 想成婚礼当天被介绍为新娘的那位女性。|身穿长白裙的女子手捧花束，和西装男子并排走过人群。|用裙子、花束和两旁撒花的宾客认出 the bride。bride 指婚礼上的新娘。|illustration
confused|con · fus · ed|con 是一起，fus 提示 fuse 混合，-ed 是线索混到一起后的状态。|背包客站在小路分岔处抬手挠头，不知朝哪边走。|两条路都可走，却没弄清走哪条的时候就是 confused。confuse 是使人糊涂。|illustration
rarely|rare · ly|rare 是罕见，-ly 把发生次数压得很少。|车库的墙上挂着自行车，一位人物走向门外的汽车。|把车常挂在墙上、很少拿下来的样子连成 He rarely rides his bike。rarely 意为很少发生。|illustration
reservation|reserv · ation|reserv 提示 reserve 保留，-ation 是事先留好的安排。|两人走进餐厅，服务员站在摆好餐具的桌旁请他们过去。|如果来之前已请店家留了一桌，就可说 We have a reservation。reserve 表示先留，reservation 是预订。|illustration
minimum|mini · mum|mini 是小，联想刻度向下拉到底，再少就越过底线。|罐子剖面只有底部一层液体，进水口贴近底端。|想象液面跌到再低就用不了的界线。minimum 指所允许或需要的最低量，比如 the minimum water level。|illustration
announcement|announce · ment|announce 是宣布，-ment 是正式发布出来的内容。|站台工作人员拿着话筒，许多人面朝他，头顶有扬声器。|从话筒到扬声器，再到大家同时听见，记 a station announcement。announce 是宣布，announcement 是那条公告。|illustration
wing|wing|把 w 想成向两侧展开的轮廓，空气从下面托起它。|白鸟在空中两侧伸出扇形长羽，正在离开树枝。|顺着鸟的肩部看向扇形羽毛的外端，一侧就叫 wing。展开两边可以说 spread its wings。|illustration
horn|horn|把 horn 想成从动物头部向外长出的坚硬尖角。|山羊抬着头，头顶一对弯而硬的角清楚突出。|从耳边向上找到硬角而非柔软的耳朵，记 a goat’s horn。|illustration
canal|canal|把 canal 想成在陆地上人工画出的水路。|一条长窄水道夹在整齐的石壁之间，小艇正穿过闸口。|用人砌的直边和船能通过的闸门记 a canal。canal 是人工开出的水道。|illustration
wildlife|wild · life|wild 是野外，life 是生命，把自然中自己生活的生命放一起。|树林的溪边有鹿低头饮水，岸石上另有野生动物。|wild 是野生的，life 指生命。把不靠人喂养、在溪边自然生活的动物合起来记 local wildlife。|illustration
chest|chest|把 chest 想成身体上半部保护心肺的大盒子。|女子双臂抱住小猫，猫头贴在她颈下、肚子以上的位置。|沿自己的颈部往下找，到图里小猫贴近的上半身前侧，记 hold it against your chest。|illustration
naturally|natural · ly|natural 是自然的，-ly 表示不是靠刻意加工安排。|人物坐在床边望向敞开的窗，阳光进了房间，白帘轻扬。|用太阳升起来后慢慢醒来的情形记 wake up naturally。natural 是自然的，-ly 说明动作自然发生。|illustration
hardly|hard · ly|hard 是困难，联想做到都困难，接近做不到。|被子遮住了大半个人，枕头前只露出一线眼睛。|图里几乎看不到她的脸，可说 You can hardly see her face。hardly 带出「几乎不能」。|illustration
safety|safe · ty|safe 是安全，-ty 把不受伤害变成一种状态。|孩子戴头盔学骑车，大人在旁扶着他。|safe 是安全的，safety 是保护下的安全状态。用扶车和戴头盔合起来记 bicycle safety。|illustration
cottage|cott · age|把 cottage 想成乡间不高不大的家，窗外就是花园和田地。|石砌小屋立在花园中，屋外是低篱笆和远处田地。|走过矮篱到乡间一两人能住的小屋，记 a stone cottage。|illustration
fond|fond|把 fond 想成看见某人某物时，心自然往它那边靠。|孩子闭着眼笑，把白色长耳玩偶抱在怀里。|看主动抱住舍不得放开的样子，记 be fond of a toy。fond of 表示喜欢、有感情。|illustration
exhibition|ex · hibit · ion|ex 是向外，hibit 联想拿出来，-ion 是集中公开展示的活动。|展厅内有画和立在底座上的雕塑，参观者停在作品前。|exhibit 是展出，-ion 形成名词。把房间里专门布置给人参观的一批作品叫 an exhibition。|illustration
difficulty|difficult · y|difficult 是困难，-y 把不容易做到的地方变成名词。|人物皱眉拧罐盖，两手方向相反，罐子还没有打开。|difficult 表示难，difficulty 指遇到的困难。图里她 has difficulty opening the jar，就是费力还拧不开。|illustration
steam|steam|把 steam 想成热水壶口升出的热气，用沸水场景锁定。|灶上壶嘴腾起大片白雾，火苗在壶底烧。|从壶底加热追到壶嘴冒汽，记 steam comes out of the kettle。steam 在这里是热水冒出的蒸汽。|illustration
horror|horror|把 horror 想成害怕程度冲到很高，整个人僵住。|有人在楼梯顶惊讶地捂嘴，物件正从台阶上往下掉。|把眼睛盯着落下的东西、捂住嘴的瞬间记 watch in horror，表示非常惊恐地看着。|illustration
bet|bet|把 bet 想成把一个筹码压到自己认为会发生的结果上。|两人拿着小赛车摆到桌面画出的赛道上，身旁有小圆筹码。|借小车谁先到终点的比赛，想象 I bet this car will win。bet 是打赌，也可用来表达有把握的猜测。|illustration
site|site|把 site 想成地图上已圈好的那块地，等事情在此发生。|吊车下能看到地基和钢筋，戴头盔的人站在空场边。|把正在搭建的具体地点圈出来，记 a construction site。site 是某种活动发生的地点。|illustration
respond|re · spond|re 是回来，spond 联想答话，把对方的问话接住再答回去。|服务员在餐桌边摊手解释，坐着的顾客抬头看他。|想象顾客先提一个要求，服务员随后作出回应，记 respond to a request。|illustration
agreement|agree · ment|agree 是同意，-ment 是双方同意后形成的约定。|篱笆两边的园丁隔着边界握手，身后各有一片花园。|agree 是同意，-ment 表示形成的结果。把握手理解成谈拢两家怎么维护篱笆，便能记 reach an agreement。|illustration
network|net · work|net 是网，work 是工作，许多节点像网一样协同运行。|四台电脑分布在不同桌上，连线汇到中间一台设备。|net 像网，几台各自使用的电脑经相互连接变成一个 computer network。顺线接到所有电脑就能记住。|illustration
daylight|day · light|day 是白天，light 是光，天亮时充满屋外的自然光。|用餐的人坐在窗边，室内地面被透进的大块光照亮。|day 是白天，light 是光。图里由窗外照进的光就是 daylight。|illustration
notepaper|note · paper|note 是便条，paper 是纸，专门给短留言找一张纸。|一只手从抽屉抽出纸，桌上放着信封和笔。|note 可指短笺，paper 是纸。看纸拿出来即可写信放进信封，用它记 notepaper。|illustration
backwards|back · wards|back 是后面，-wards 指方向，运动箭头朝身后。|路上女子面向过来的骑车人，身体朝骑车人，脚向另一边退。|保持身体朝着来车，步子向后退，记 step backwards。backwards 表示往后。|illustration
pale|pale|把 pale 想成颜色像被清水稀释，原本红润退去。|沙发上的人靠着同伴，脸色显得比旁边的人更浅。|借图里的脸色对照记 look pale 就是显得苍白。pale 可以指血色浅或颜色淡。|illustration
tough|tough|把 tough 想成很难掰开的硬块，引申为不好对付的任务。|背包客得弯腰用登山杖撑着，碎石山路还在向上。|把上坡坡度和每步都得撑住的费力连起来，记 a tough climb，就是一段艰难的攀登。|illustration
duty-free|duty- · free|duty 在此是关税，free 是免除，价格单上把关税一栏划去。|旅客拎着箱子在机场柜台接过小物，窗外是停机坪。|duty 在这里是关税，free 是免除。用机场购物情景记 duty-free goods，即免税商品。|illustration
religion|relig · ion|把 religion 想成把信仰、仪式和信徒共同生活连在一起的一套体系。|人们面对金像合手或跪坐，殿内点着灯。|借一群人在同一场地按习惯礼拜，记 religion 涉及对神圣事物的信仰与实践。|illustration
nap|nap|短词 nap 配一小段睡眠，眼皮合一下，不是睡一整夜。|日光下的人蜷在沙发上闭眼，身上搭着毯子。|在白天短时间睡一会儿，记 take a nap。沙发和斜进来的日光是图中的记忆线索。|illustration
slightly|slight · ly|slight 是很小，-ly 让变化只动一丁点。|女子的手停在窗扇边，窗只开了一条不宽的缝。|看开的幅度不大，The window is slightly open。slightly 描述只到一点点的程度。|illustration
licence|licence|把 licence 想成某项行为的通行钥匙，拿到后才被正式许可。|司机从车窗把一张小卡递给制服人员查看。|图中这张证明可以驾驶的卡可叫 a driving licence。licence 是作某事的许可证。|illustration
eagle|eagle|把 eagle 想成高空展宽翼、目光锐利的大型猛禽。|大鸟站在山石上展翅，白头下露出弯钩状嘴。|把宽大的翅膀、钩嘴和山岩上的站位合起来，认 a bald eagle 是图中的那类鹰。|illustration
diploma|diploma|把 diploma 想成课程结束后卷起的一张正式学习凭证。|穿学位服的人伸手从长者面前接过扎着带子的卷轴。|看离校典礼上交过来的正式文书，记 receive a diploma，就是领毕业文凭。|illustration
discovery|dis · cover · y|cover 是盖住，dis- 联想去掉，-y 是揭开后出现的新发现。|挖掘者跪在沙地上清扫，泥沙里露出一副骨骼的轮廓。|discover 是找到原来不知道的东西，discovery 就是这次发现。用沙土扫开露骨轮廓的变化来记。|illustration
process|pro · cess|pro 是向前，cess 是行进，事情一步步向前推进。|做面包的人按着面团，旁边还有整碗原料和烤好的面包。|沿原料、揉面、烤好三步走一遍，把整套步骤叫 the bread-making process。|illustration
entertainment|entertain · ment|entertain 是使人开心，-ment 指带来这种体验的活动。|杂耍的人抛起好几个彩球，草地上一群观众抬头看。|entertain 是让人得到乐趣，-ment 形成名词。图中的抛接表演是 entertainment。|illustration
wonder|wonder|把 wonder 想成脑中一个问号慢慢亮起，想知道后面是什么。|孩子踮脚朝关着的柜子伸出手，猫也坐在柜前。|假设柜子里有个未知东西，I wonder what’s inside。wonder 在这里是心里好奇、想知道。|illustration
addition|add · ition|add 是加，-ition 是增加的动作或新增部分。|女子把绿菜从小碗倒进大锅，锅里已经有不少其他材料。|add 是往里加，-ition 形成名词。看绿菜从额外一碗进到原来的锅，就是 the addition of greens。|illustration
deliver|deliver|把 deliver 想成包裹路线上的最后一段，真正交到收件人手中。|骑车送货的人来到门边，把箱子交给屋里的女子。|从自行车后面的货想到终点是对方手里，记 deliver a parcel，就是把包裹送达。|illustration
dusty|dust · y|dust 是灰尘，-y 表示表面或空间满是它。|布从柜面擦过去，留下比原来更深色的一条干净线。|dust 是灰，-y 表示带有这种状态。布没擦到的那片柜面是 dusty。|illustration
frozen|froz · en|froz 提示 freeze 冻结的变化，-en 是已经冻住的状态。|溪面盖着透明冰层，落叶留在冰里，岸上有雪。|freeze 是结冰，frozen 是结过冰后的状态。用叶子被困在硬冰里的样子记 a frozen stream。|illustration
occur|oc · cur|cur 联想跑来，oc 联想眼前，事情从可能性里跑到现实中。|家人吃饭时屋里很暗，窗外突然有闪电，众人抬头。|用普通的用餐场面作背景，闪电是突然发生的一件事。An outage can occur during a storm 里的 occur 表示发生。|illustration
rafting|raft · ing|raft 是筏，-ing 表示乘筏活动，随河水往下游。|几人穿救生衣抓桨，橙色充气筏正冲过水花。|raft 是筏，-ing 把在筏上的活动说出来。跟着筏冲下湍急水流，记 go rafting。|illustration
merry|merry|把 merry 想成笑意在人群中来回传，气氛轻快又开心。|树下野餐桌边有人弹琴，几个人笑着向演奏者侧身。|用边吃边唱、大家抬脸笑的氛围记 a merry gathering。merry 表示欢乐。|illustration
eyebrow|eye · brow|eye 是眼，brow 是眉，把目光移到眼睛上方那一道毛。|人物侧看一边，一双清晰的弧线在眼睛上方。|eye 是眼睛，brow 本身可指眉。沿眼睛往上找到深色弧线，记 raise an eyebrow。|illustration
discount|dis · count|count 是计算，dis- 联想扣除，结账计算时少算一部分。|店员举着外套，顾客在柜台另一边拿着付款物件。|假设外套原价较高、今天少付一部分，记 get a discount。discount 就是从原价上减下来的优惠。|illustration
ghost|ghost|把 ghost 想成恐怖故事里只有影子般身形、没有活人身体的存在。|月夜房间里，一个半透明的白影浮在地面上方。|用能透过白影看到后方房间的样子记 a ghost，指故事里出现的鬼魂。|illustration
hire|hire|把 hire 想成岗位空着，找来一个人按约付酬让他做事。|柜台里的人把一条围裙递给站在他对面的人。|假设把工作围裙交给刚录用的人，记 hire a new employee。hire 在这里表示雇用。|illustration
unemployed|un · employ · ed|employed 是受雇的，un- 表示没有处在这种状态。|一人提着工作箱站在锁住的工厂门外，另一人已经离开。|employ 是给人工作，un- 表示没有这种状态。借暂时无工可做的情形记 be unemployed。|illustration
positive|posit · ive|posit 联想放下肯定的一票，-ive 描述愿意看向可行一面的态度。|风折断的树还在远处，园丁已蹲在前景把新苗栽下。|用经历破坏仍着手恢复的选择记 a positive attitude。positive 在图里指积极面对。|illustration
drummer|drum · mer|drum 是鼓，接 -er 时双写 m，指敲鼓的人。|坐在鼓组后的人双手握槌，一手打向旁边的镲。|drum 是鼓，-er 指做这事的人。看谁控制鼓槌、维持节奏，谁就是 drummer。|illustration
divide|divid · e|把 divide 想成在整体中画界线，让一块变成几份。|人围着一个圆蛋糕，中心已经向边缘切出几条线。|把原本一整个饼面分成小块，记 divide the cake into slices。divide 表示分开。|illustration
recognise|re · cogn · ise|re 是再次，cogn 是知道，-ise 表示动作，是 recognize 的拼写变体。|站台里一名女子举手走来，对面的人从后方看向她。|把从人群中看出熟人是谁的那一刻记作 recognise a friend。recognise 是英式常见拼写。|illustration
upper|up · per|up 是上，后面尾巴强调位置较高的部分。|女子踮脚把一只盒子往柜子最上面的层板上送。|up 提醒向上，upper 描写在较高位置。图里的目标就是 the upper shelf。|illustration
fare|fare|把 fare 想成上车之前为这一段移动付的钱。|人站在公交车门口，朝车内的驾驶员伸出手。|假设上车前要付钱，pay the bus fare 就是付车费。fare 指用公共交通移动的票价。|illustration
worth|worth|把 worth 想成价值天平，物品放一边，等值金额放另一边。|自行车在两人之间，顾客对着卖家伸手商量价钱。|用车与报价问 How much is it worth? worth 说的就是它值多少钱。|illustration
collar|collar|把 collar 想成衣服围着脖子转一圈的边。|男子对镜把两只手放在衬衫领口两边，旁边是肩线。|沿衬衫纽扣向上找到围在脖子上的翻布，记 the collar of a shirt。|illustration
injury|injur · y|injur 提示 injure 使受伤，-y 指留下的身体损伤。|球员坐在球场边，另一人蹲下给膝盖周围缠包扎布。|injure 是使受伤，injury 指已经发生的损伤。顺着图里的包扎找到 a knee injury。|illustration
fold|fold|把 fold 想成纸的一边翻向另一边，中间留下转折线。|手把蓝毛巾的一侧对到另一侧，旁边已有几条叠好的。|看布边重合后占的面积缩小，记 fold a towel。fold 是把软片或纸折过来。|illustration
reliable|reli · able|reli 提示 rely 依赖，y 变 i 接 -able，能够放心依靠。|雨很大，送货员仍然带着纸箱走到收件人的门前。|rely 是依靠，-able 表示能够。能按约送到，即使路上有雨也可靠，记 a reliable delivery service。|illustration
surface|sur · face|sur 联想最上面，face 是脸，物体朝外的那张脸。|一只手贴着木桌发亮的水平面向前摸。|把手下和空气接触的这一层叫 surface。the surface of the table 就是桌面。|illustration
version|vers · ion|vers 联想转变，-ion 是变出的形式，同一内容换一种面貌。|女子把两只颜色相近、壶柄形状不同的水壶举在一起。|功能是同一种水壶，做法或式样有些不同，每种可叫 a version。|illustration
melt|melt|把 melt 想成硬块边缘先软下来，随后流成一小滩。|锅内有一块黄油，边缘已经变成流动的一圈液体。|眼睛从中间仍有形的块移向外侧液体，记 The butter melts。melt 是固体变成液体。|illustration
widely|wide · ly|wide 是宽广，-ly 把分布摊到很大范围。|广场上很多人分散站着，各自撑开伞走向不同方向。|把伞从一人扩大到广场许多人，记 Umbrellas are widely used on rainy days。widely 表示广泛地。|illustration
stapler|stapl · er|stapl 提示 staple 订书钉，-er 是工具，把钉压进纸里。|手在纸角按下一个蓝色用具，白纸按同一角叠好。|staple 是订住，-er 指工具。按一下让几张纸连接在一起的工具就是 stapler。|illustration
first-aid|first- · aid|first 是最先，aid 是帮助，在专业救治前先提供帮助。|成人给石边坐着的孩子包扎，橙色盒里还有剪刀和布卷。|first 是最先，aid 是帮助。图里先对伤口做简单处理，可记 a first-aid kit 是用来应急的成套用品。|illustration
joy|joy|短短的 joy 联想心里突然亮起、忍不住笑出来的一团光。|男孩笑着跳起，小狗也跃到半空，两者互相朝向。|用看见对方就跳起来的开心记 jump for joy。joy 表示强烈的喜悦。|illustration
skip|skip|把 skip 想成脚从这一格直接跳过中间格，落到后面。|人从敞门快步出去，桌上还留着一碗食物和一杯饮料。|假设来不及吃就直接出门，skip breakfast 就是略过早餐。|illustration
guard|guard|把 guard 想成站在入口替大家挡住风险的人。|制服人员站在展柜旁，身体朝走过的参观者。|看他守着展柜，保护这一带的人或物，记 a museum guard。guard 在图中指守卫。|illustration
underline|under · line|under 是下面，line 是线，把线画到文字下面。|孩子用笔在画有多种小图案的纸上做标记。|借那支笔练，在想强调的词正下方画一道线。under 是下，line 是线，合成 underline。|illustration
stream|stream|把 stream 想成山间一条连续往前走的小水线。|孩子从石头踩向下一块，清水只在石缝间窄窄流过。|顺着湿石头旁的水路看，能用几块石头跨过去的这条小水流就是 a stream。|illustration
ballet|ballet|把 ballet 想成舞者立起足尖，用身体画出精细而舒展的线。|舞者穿白色舞裙踮脚，双手从头上合成一个弧。|把脚尖的支撑和手臂圆弧放在一起辨认，记 dance ballet，就是跳芭蕾。|illustration
disappointment|dis · appoint · ment|appoint 联想约好的期待，dis- 打散，-ment 是落空后的失落。|孩子拎着篮子站在窗前，外面的雨挡住出门。|想象篮子本来要带去野餐，计划落空带来 disappointment。disappoint 是使人失望，disappointment 是那份感受。|illustration
workout|work · out|work 是用力做，out 联想把身体活动开，一整套用力训练。|人物穿运动服举哑铃，地上有水壶、垫子和毛巾。|把这一套有准备的举重练习看作一次 workout。work out 是锻炼。|illustration
angel|angel|把 angel 想成宗教或故事画面中带光环翅膀的使者。|白衣带翅的人形浮在林谷上方，头周围亮着一圈光。|用翅膀、白衣和头后的光认一认传统图像中的 an angel。|illustration
loss|loss|把 loss 和 lose 丢失联在一起，原有的一份现在空了。|女子在站牌边低头翻开自己的包，包里露出少许物品。|想象到了站牌才发现车票找不着，the loss of the ticket 指票弄丢这件事。lose 是丢失。|illustration
farming|farm · ing|farm 是农场，-ing 把种植饲养的工作连续展开。|田里有人蹲在分开的菜畦间，检查土和长出的菜。|farm 是农场或耕作，farming 是种植、养殖等农业活动。用成排栽植和照料记。|illustration
achievement|achieve · ment|achieve 是实现，-ment 指努力后真正实现的成果。|两位背包客到达岩石高处，其中一人张开胳膊庆祝。|把沿山上来的努力和站上高处的结果连起来，记 Climbing the mountain was an achievement。achieve 是达成。|illustration
spill|spill|把 spill 想成容器一歪，里面的东西跨过边缘散到外面。|杯子横倒在桌边，黄色饮料飞到白衣和桌面上。|追着液体从杯口到本不该去的位置，记 spill a drink。spill 表示意外洒出。|illustration
guesthouse|guest · house|guest 是客人，house 是房屋，为旅行客人提供住宿的小房。|带箱客人在乡间屋门前，里面的人开门迎接，能看到布置好的房间。|guest 是客人，house 是房屋。接待旅客住宿的一处小房屋可叫 guesthouse。|illustration
sharp|sharp|把 sharp 想成边缘薄得像一条线，轻轻一划就能切开。|刀刃切进番茄，落下的圆片边缘光滑。|想象刀刃轻松穿过番茄皮，记 a sharp knife。sharp 形容刃口锋利。|illustration
account|ac · count|count 是计数，ac 联想归到指定名下，收支都记到同一本账。|一人在银行式柜台交材料，职员面前有电脑和票据。|假设工作人员把存入、取出和余额记在同一名客户名下，那个账目叫 account。|illustration
unkind|un · kind|kind 是友善，un- 把善意否定。|男孩指着女孩笑，女孩低头抱住自己手上的东西。|kind 是友善，un- 把意义反过来。假如手势是在嘲笑她，就可以说 It was unkind to laugh at her。|illustration
silence|sil · ence|sil 提示 silent 安静，-ence 把不发声变成一片状态。|湖边人物和狗坐着望向水面，远处有平整的倒影。|借没有谈话或喧闹的这一刻想 silence。silent 形容安静，silence 是静下来之后的状态。|illustration
border|border|把 border 想成两种颜色区域之间那条不能混淆的分界。|关口有红白栏杆，访客在护栏前把证件递给看守。|把栏杆想成跨到另一国家必须通过的线，记 cross the border。border 指国界或边界。|illustration
acceptable|accept · able|accept 是接受，-able 是能够，结果达到可以点头的标准。|陶工把碗捧给旁边的人检查，对方仔细打量。|accept 是接受，-able 表示可以。想象审看后认为质量够用，就会说 The bowl is acceptable。|illustration
embarrassing|em · barrass · ing|barrass 联想被难堪场面卡住，-ing 形容会造成这种感觉的事。|有人弯腰去拾掉在路中的包，桌边和后面的人都望过来。|把突然掉东西并被旁人注意的场面当作 an embarrassing moment。embarrassing 形容让人难为情的经过。|illustration
booklet|book · let|book 是书，-let 是小，把厚书缩成轻薄小本。|医护人员打开一本很薄的彩印册给坐着的人看，页上都是食物图。|book 是书，-let 表示小。递过去可一会儿翻完的说明册叫 a booklet。|illustration
hunting|hunt · ing|hunt 是狩猎，-ing 表示持续追踪捕获的活动。|人蹲在泥路边看脚印，远处林中有一只鹿。|用脚印追认动物刚从哪里经过，可联系 hunting。hunt 是猎捕，hunting 指这种活动。|illustration
novel|novel|把 novel 想成故事长到需要一本厚书，让人物慢慢经历许多变化。|女子坐着读厚书，头上画出远方城堡和其中的人。|用故事人物与一座城堡撑起很多页的想象，记 a novel 是一部长篇小说。|illustration
wise|wise|把 wise 想成走过许多路后，懂得先看后果再落脚。|背包客停在高处，握着外套看黑云和远处的山路。|假设她根据山上的风雨改变计划，做了 a wise decision。wise 强调用判断避开错误。|illustration
priest|priest|把 priest 放在宗教仪式中心，主持礼仪并引导信徒。|穿礼服的人站在十字架下的祭台后，对着坐在长椅的人。|看他主持礼拜的站位和服饰，记 a priest 是图中主持宗教仪式的神职人员。|illustration
negative|neg · ative|neg 是否定，-ative 描述看向否定面或不利结果。|有人端蛋糕来，坐着的人叉臂并把脸转向一边。|以这个拒绝的姿势想象消极的回答，记 a negative reaction。negative 可以描述不赞同的回应。|illustration
consumer|consum · er|consum 提示 consume 消费，去掉 e 接 -er，最终买来使用的人。|购物者拿着一件商品看包装，旁边车里已经放了几样物品。|consume 指使用或消费，-er 指做事的人。图中选购给自己使用的一方是 consumer。|illustration
marriage|marri · age|marri 提示 marry 结婚，y 变 i，-age 是建立起来的婚姻关系。|一对白裙与西服装束的人面对面交换戒指，两旁有人观礼。|marry 指结婚，marriage 指由此建立的婚姻关系。图用交换戒指给这层关系一个清晰的起点。|illustration
tournament|tourna · ment|tourna 联想一轮轮转，-ment 是赛事，把选手按轮次不断比下去。|相邻几块网球场都有人在打，场边还有等候和观看的人。|假设多位球员一轮轮比，最后确立获胜者，就叫 a tennis tournament。|illustration
pregnant|preg · nant|把 pregnant 想成身体里正在孕育另一个生命。|女子腹部突出，一手放在那里，面对摆好的婴儿床。|用摸腹和准备婴儿床的两个细节记 be pregnant。pregnant 表示怀孕。|illustration
mat|mat|短词 mat 对应薄薄一层垫子，放在物体和地面之间。|门口铺着一小片棕色织物，人正踩过它进门。|想象进屋前在这小块上蹭掉鞋底泥，记 a doormat。mat 是铺来使用的垫子。|illustration
press|press|把 press 想成手掌贴上去，持续往里面施力。|门口等候的人旁，图上特写一根手指向门铃按钮按下去。|沿手指与按钮接触的方向记 press the button。press 是用力按。|illustration
persuade|per · suad · e|suad 联想劝，per 联想深入，用理由逐步走进对方心里。|站着的背包客向外面山路伸手，坐着的人抬头听。|想象她说服同伴穿好靴子一起去，记 persuade someone to go hiking。persuade 强调对方接受并愿意去做。|illustration
racing|rac · ing|rac 提示 race 竞速，去掉 e 接 -ing，让快慢在赛场上见分晓。|骑车人低伏在车把上，并排从弯道冲过，场边有人观看。|race 是比赛谁最快，racing 是这样的竞速活动。用弯道里两辆车争先的画面来记。|illustration
lavatory|lav · atory|lav 联想洗，-atory 是场所，把洗手设施和如厕空间一起记。|机舱座位之间有一扇窄门，门内能看见马桶。|借机舱走廊尽头的小厕所记 the lavatory。lavatory 可以指飞机等场合的盥洗室。|illustration
bomb|bomb|把 bomb 想成危险标识下、可能突然释放巨大爆炸能量的装置。|博物馆展柜卧放一件旧军用品，参观者隔着玻璃看。|用博物馆标签语境练 a historical bomb on display。bomb 的名词义是炸弹。|illustration
vet|vet|vet 是 veterinarian 的短称，短词配给动物看病的医生。|白衣人员在诊桌旁用听诊器接触小狗，主人扶着它。|从听诊器想到医疗，再从病人是小狗想到 a vet。vet 是兽医。|illustration
generation|gener · ation|gener 提示产生，-ation 联想一批接一批，把家庭树的一层圈起来。|祖母、成人和孩子坐在同一张沙发上，一起看照片。|把三个人各放回同一家庭的年龄层，每一层就是 a generation。three generations 指图中祖孙三代。|illustration
clinic|clinic|把 clinic 想成离家不远、能挂号看常见病的小诊疗点。|患者坐在看诊室里，一位医护处理她的手臂，另一位在旁。|用来做检查和小型诊疗的这处场所，可以记 a clinic。图里的诊椅和医护给出用途。|illustration
crown|crown|把 crown 想成头顶一圈向上冒尖的王权标志。|端坐在华丽椅中的女子头顶戴着带尖饰的金环。|看头顶最高的一圈金饰，记 a crown 是表示王室身份的王冠。|illustration
crime|crime|把 crime 想成行为越过法律红线，进入要承担刑事责任的一侧。|遮着脸的人弯腰碰别人的自行车，制服人员从后面接近。|假如他要偷走车，偷窃这件事就是 a crime。crime 指违法、可受处罚的行为。|illustration
escape|es · cape|cape 是披风，联想被抓住披风后甩掉它，从束缚中跑开。|兔子从篱笆中间的缺口跨向外面的草地。|用缺口把原来被围的地方和外面的地连起来，记 escape through a gap。|illustration
intermediate|inter · medi · ate|inter 是之间，medi 是中间，把等级放在入门和高级之间。|三个陶艺者坐成一排，手上做的器形从简单到复杂。|把中间的练习看成比初级多些要求、又还没到高级的课程，an intermediate class 就是中级班。|illustration
raw|raw|把 raw 想成食材还没经过火候，保持刚取来的样子。|案板上的黄瓜、胡萝卜和红椒刚被切片，旁边只有刀。|沿切片的动作想直接吃、未经过下锅的状态，记 raw vegetables。|illustration
fur|fur|把 fur 想成动物皮肤外一层柔软密密的保暖毛。|有人用手顺着猫弓起的背摸向尾巴，背上长毛蓬松。|把猫背上盖着的一层动物毛记作 fur。摸到的是被毛，所以不能直接用表示人的头发来代替。|illustration
suitable|suit · able|suit 是适合，-able 是能够，条件刚好能匹配。|徒步者站在泥泞小路上，穿着能盖住脚踝的结实靴子。|suit 是适合，-able 在这里表示可派上该用途。泥路和合用的靴子连成 suitable boots for hiking。|illustration
jungle|jungle|把 jungle 想成枝叶从四面挤过来，连路都难找。|背包客侧身穿过茂密叶片，粗藤横在前路上。|当叶片和藤让人得拨开才能走，就可以借图记 a dense jungle，指茂密的热带丛林。|illustration
hop|hop|把 hop 想成一只脚缩起，另一只脚短促地蹦一下。|女孩双臂张开，一脚踩向石径，另一脚抬在空中。|跟着同一只脚蹬地、离地再落下，记 hop on one foot。|illustration
ambulance|ambul · ance|ambul 提示移动，-ance 联想把医疗帮助装上移动的车。|救援人员推着担架，前方是开后门并亮警示灯的白车。|看担架要推入哪辆有医疗标志的车，记 an ambulance 是运送病人的救护车。|illustration
confirm|con · firm|firm 是稳固，con 加强，把还悬着的消息稳稳敲定。|两个实验人员分别举出有相似趋势的图，在仪器前比对。|如果两组结果相互支持，就能 confirm the finding，也就是证实先前的发现。|illustration
volcano|volcan · o|volcan 联想火焰锻炉，山体像通向地下大炉子的出口。|黑色山体顶部喷出灰柱，红色熔流沿两侧下来。|沿熔岩往上找到喷口，记 a volcano erupts。volcano 是可以喷出岩浆或火山物质的火山。|illustration
pin|pin|把 i 想成细针杆，顶端一点像小针帽。|手把一根有圆头的细针按进叠起来的布，近处有针垫。|看小圆头阻住布片松开，记 a sewing pin。这类大头针可在缝合前把布暂时定住。|illustration
shared|share · d|share 是分享共用，-d 表示已由多方共同使用。|两人在同一张厨房台面前，各处理一锅食物。|把各自锅具之外两人都在使用的地方圈起来，就有 a shared kitchen。share 是共同使用。|illustration
originally|origin · al · ly|origin 是起点，后面尾巴把时间拉回最开始。|人在店中拿一张旧照片，与眼前的柜台和橱窗作对照。|借照片说 This shop was originally smaller。originally 把描述移回最初的状态。|illustration
judge|judge|把 judge 想成把证据放上心里的天平，再决定怎么评价。|做饭的人分别从两碗食物中试味，正把一勺凑到嘴边。|比较两碗的味道再决定哪碗更好，记 judge the taste。judge 在这里是作出判断。|illustration
duty|duty|把 duty 想成岗位清单上自己必须接住的那一格。|举手的人站在斑马线上让车辆稍等，一队孩子从她身旁过路。|把保护孩子过街看成这位工作人员负责的事，记 It’s her duty to help children cross。|illustration
application|ap · plic · ation|plic 联想折，-ation 是提交的东西，填好的纸折起递给审核者。|办公桌前的人提包，伸手把文件递给坐在电脑旁的工作人员。|apply 是申请，application 是提出的申请。图中那份交到柜台的材料可叫 a job application。|illustration
sunscreen|sun · screen|sun 是太阳，screen 是屏障，给皮肤立一层防护屏。|海边的女子旁边摆着小瓶，正在往手臂上涂浅色膏。|sun 是太阳，screen 有遮挡感。涂在晒到的皮肤上来防护，记 apply sunscreen。|illustration
carbon|carbon|把 carbon 和元素符号 C 放一起，联想从炭到生命都有它。|实验人员举着一颗发亮的晶体，台面旁放着一块深色矿状物。|借图里的钻石状晶体联想 diamond is made of carbon。石墨和钻石外观差别很大，也都由碳元素构成。|illustration
honestly|honest · ly|honest 是诚实，-ly 表示把真实想法直接说出来。|孩子拿着破掉的杯子的一部分面对大人，其他碎片在脚下。|假设孩子把东西怎样打碎的实情说出来，记 answer honestly。honest 是诚实，-ly 用来描写回答方式。|illustration
childhood|child · hood|child 是孩子，-hood 是人生阶段，把小时候的照片装成一段时间。|孩子在沙滩堆沙堡，旁边的长辈坐着看他玩。|child 是孩子，-hood 是一段身份时期。带着挖沙和光脚玩耍的记忆回看，正是 someone's childhood。|illustration
complicated|com · plic · ated|com 是一起，plic 是折叠，-ated 表示层层折在一起的状态。|维修者一手抓头，一手握一团接到多组齿轮的线。|从任何一根线往里追，都会遇到其他部件，记 a complicated machine。这么多线与齿轮互相连接，事情便复杂了。|illustration
thumb|thumb|把 thumb 想成握东西时从侧面抵过来、比其他手指粗的一根。|一只手握着橙子，一根较短粗的手指扣在对侧。|用那根短指对着几根长指一起捏橙子的动作记 thumb，就是拇指。|illustration
client|client|把 client 想成带着具体委托来找专业服务的一方。|设计人员站在房屋模型旁指给坐着的访客看。|把眼睛放在为自己项目请这位设计师的人，记 an architect’s client。client 指接受这类专业服务的客户。|illustration
lane|lane|把 lane 想成宽路被线分成的几条窄通道之一。|公路上的虚线把汽车分成平行几排，每排都向前走。|沿两条分隔线之间看，留给一排车行驶的带状区域是 a lane。|illustration
aloud|a · loud|loud 是有声音，a 联想向外，把脑中默读的词送成声。|大人把书摊在腿上，张嘴向身边的孩子讲。|用孩子能直接听见书中文字的画面记 read aloud。aloud 就是读出声。|illustration
thermometer|thermo · meter|thermo 是热，meter 是测量仪，量出冷热程度。|孩子躺在床上，成人手持细长体温计伸向孩子嘴边。|thermo- 与热有关，-meter 是测量装置。想象测完数值才能知道是否发热，记 thermometer。|illustration
laundry|laundr · y|把 laundry 想成衣服从脏衣篮到洗衣绳的整趟旅行。|篮里装满衣服，女子正把一件蓝衣放进滚筒。|把攒在篮子里等着洗的衣物合称 laundry。do the laundry 就是洗这批衣服。|illustration
worm|worm|把 worm 想成雨后湿土里一截细长柔软、没有腿却会蠕动的身体。|泥土剖面下，一条粉色软体动物在根旁弯成曲线。|看没有腿却能在土里弯伸前进的一条，记 an earthworm。worm 在这里可指蠕虫。|illustration
drunk|drunk|把 drunk 和 drink 喝的变化联起来，喝酒后失去平常清醒状态。|夜间餐厅附近一人走路有些歪，另一人扶着她前进。|若站立不稳是因为酒喝多了，可以说 She is drunk。drunk 形容醉酒的状态。|illustration
brother-in-law|brother- · in- · law|brother 是兄弟，in law 指婚姻法律关系，通过婚姻连来的男性亲属。|新郎在婚礼上和旁边的男子握手，新娘挽着他。|假如新娘旁边的男子是她的亲兄弟，他就是新郎的 brother-in-law。in-law 提示通过婚姻形成关系。|illustration
miserable|miser · able|miser 提示 misery 痛苦，-able 描述被难受包围的样子。|孩子抱膝坐在下雨的窗边，前面放着没有带出门的篮子。|想象计划泡汤后她沮丧得什么也不想做，记 feel miserable。miserable 比一般的难过语气更重。|illustration
shame|shame|把 shame 想成做错后不敢抬头，脸和心一起发热。|花盆破在鞋边，孩子头垂着，手藏到背后。|把想藏起刚才所做之事、又觉得不好意思的感受记作 shame。|illustration
willing|will · ing|will 是意愿，-ing 表示心里的意愿正向这件事靠近。|一人捧着装满菜的筐，旁边的人向筐伸出两手准备帮忙。|主动把手伸过去接住，说明愿意帮忙，记 be willing to help。|illustration
nightlife|night · life|night 是夜晚，life 是生活，白天工作结束后的夜间活动。|月牙下的街道还亮着灯，露天餐馆座位上有人，另一边有人跳舞。|night 是夜晚，life 是生活。夜里还在这里用餐、跳舞和聚会，便构成当地的 nightlife。|illustration
icy|ic · y|ic 提示 ice 冰，去掉 e 接 -y，表面出现冰。|行人在雪后小路上张开手，脚下有发亮的冰层。|ice 是冰，-y 形容布满或带有冰。鞋踩上去容易滑，可记 an icy path。|illustration
layer|lay · er|lay 是铺，-er 联想每一次铺成的一片，上面还能再铺一片。|一块蛋糕的切面中，褐色蛋糕和白色奶油一层一层叠着。|指着白色的横层说 a layer of cream，再指深色的一层说 a layer of cake。layer 就是叠放的一层。|illustration
costume|costume|把 costume 想成穿上后进入某个角色的一身衣服。|小演员站在幕布中间，背上戴着大蝴蝶翅膀，头上有触角。|平常衣服添上一对翅膀便扮成了别的角色，记 a butterfly costume，即蝴蝶戏服。|illustration
rare|rare|把 rare 想成大收藏柜里只有唯一几格放得下的稀罕物。|观察者用望远镜看远处一只带鲜艳头冠的鸟。|假设这种鸟很少能见到，看到它会说 It’s a rare bird。rare 指出现频率很低。|illustration
dough|dough|把 dough 想成面粉喝进水后，能揉成一团的柔软整体。|两只手反复按着一团白色面食材料，木桌上洒了面粉。|摸到它能捏能揉、还等着发酵烘烤，记 knead the dough。dough 指这团面。|illustration
lack|lack|把 lack 想成完成任务的拼图里空着一格，没有对应那块。|女子拿倾斜的水壶，面前盆栽已经枯垂，旁边有龙头。|用叶子垂下想它缺的是水，The plant suffers from a lack of water。lack 指缺乏所需之物。|illustration
failure|fail · ure|fail 是失败，-ure 把没达到目标的结果收成名词。|桌上面包显得扁塌，烤箱开着，做面包的人托着头。|fail 是没达到目标，failure 是这个失败的结果。图中可用没烤成预期形状来记 a baking failure。|illustration
deaf|deaf|把 deaf 想成声音来到门口，却无法像平常那样传入听觉世界。|两名孩子面对面，两人的手都举起来比画。|用图里的手势交流联想 deaf children may use sign language。deaf 指听不见或听力严重受损。|illustration
doubt|doubt|把 doubt 想成答案上还悬着一个问号，b 不发音。|背包客握住绳桥的扶索低头，桥下面是急水。|看窄木板和脚下的水，想他怀疑桥是否撑得住，记 have doubts about the bridge。|illustration
unwell|un · well|well 是身体好，un- 是否定，健康状态没有到位。|女子躺在沙发上盖着毯子，一手扶额，旁边放了碗。|well 可以表示身体好，un- 让意思变为不适。图里需要躺着休息，可记 feel unwell。|illustration
original|origin · al|origin 是起点，-al 是属于，回到修改和复制前的第一份。|人物揭起浅色铺层，底下现出曾经使用的木板地面。|从新覆盖层看到更早铺的那一层，记 the original floor。original 形容最初的。|illustration
dining|din · ing|din 提示 dine 用餐，去掉 e 接 -ing，把进餐当作活动。|一家人围着摆满菜的桌子，有人正把食物送到嘴边。|dine 是用餐，dining 指进行用餐的活动。图中的共享桌可以记 a dining table。|illustration
gather|gather|把 gather 想成把散在四面的小点往一个篮里收。|树下两人正把落果从草地放入同一只篮子。|跟着苹果从原先分散的位置到同一个筐，记 gather the apples。gather 是收拢收集。|illustration
fortnight|fort · night|fort 联想 fourteen 十四的缩影，night 是夜晚，十四个夜晚走完就是两周。|带行李的旅客站在海边，远处一排小太阳按日期般排起。|把小太阳当作每天的记号，准确记 a fortnight 等于十四天，也就是两周。|illustration
whatever|what · ever|what 是什么，ever 把选择展开到任意一个。|餐桌上有很多种菜，大人朝孩子伸手请他选。|假想她说 Choose whatever you like。桌上究竟选哪一种都可以，whatever 给出这个开放范围。|illustration
relative|relat · ive|relat 提示 relate 联系，-ive 联想与自己有家庭联系的人。|女子抱着孩子迎到门旁，身后还有笑着走来的家人。|借家里迎来客人的画面想一位有亲属关系的来访者，a relative 指亲戚。|illustration
necessarily|necessar · i · ly|necessar 提示 necessary 必要，变成副词，表示结果有必然联系。|骨牌连续撞向下一块，后面一排跟着倾倒。|借骨牌来想必然性，再改变条件：如果下一块离得太远，The next tile won’t necessarily fall。necessarily 表示必然地。|illustration
flow|flow|把 flow 想成没有一块块停住的水，连续从高处向低处走。|水从两块大石之间下来，再顺着坡度流进前方清潭。|沿水一路向下看，记 Water flows downhill。flow 表示像这样连续流动。|illustration
trainee|train · ee|train 是培训，-ee 是接受行动的人，与教练分站训练两端。|年轻人侧身看师傅转动陶轮、用手捏出陶器形状。|train 是训练，-ee 指接受动作的人。图中正学陶艺的一方就是 trainee。|illustration
grab|grab|把 grab 想成手突然伸出，五指立刻收紧，不慢慢挑选。|女子正迈出门，反手迅速伸向挂在门边的伞。|想象来不及仔细挑，一手先抓到东西，记 grab an umbrella。grab 强调一下子抓住。|illustration
effective|effect · ive|effect 是效果，-ive 表示能够产生所需效果。|女子擦有污点的玻璃，布经过的地方显出清楚的景色。|用擦前和擦后能不能看清湖景来检查效果。This cleaner is effective 说明方法确实管用。|illustration
frequently|frequent · ly|frequent 是频繁，-ly 让发生节奏密起来。|有篮子的园丁从开着的门走进菜地，旁边小径已踩平。|用走了很多次的路径想象她常来这里，She frequently visits the garden。frequently 表示经常。|illustration
realize|real · ize|real 是真实，-ize 联想让事实在脑里成为清楚的东西。|男子站在锁着的门外摸口袋，旁边的想象画面画出室内台上的钥匙。|从摸空口袋到突然想起钥匙在门内，可以说 He realizes he left it inside。realize 表示意识到。|illustration
cheer|cheer|把 cheer 想成观众把高兴化成向前送去的一阵喊声。|跑者张臂冲过红线，赛道两边的人都举起手朝她。|用运动员过线时两边爆出的喝彩记 cheer for the runner。cheer 指大声欢呼或助威。|illustration
nowadays|now · a · days|now 是现在，days 是日子，把眼前这一时期的日子装在一起。|顾客把手机举到收银机前，店员站在机器后等待。|把手机付款放在现今的日常里，Nowadays, many people pay by phone。nowadays 指如今。|illustration
gum|gum|把 gum 想成可以反复嚼、却不会像饼干那样碎掉的一小块。|女孩吹出粉红泡泡，另一只手还拿着小包装。|想象在嘴里嚼软才吹得鼓，记 chewing gum 或 bubble gum。gum 在图中指口香糖。|illustration
population|popul · ation|popul 是人民，-ation 联想整批，把某地住的人全部统计起来。|广场上各处有人交谈或走动，背景是一排排住宅。|把住在这些房屋里、在广场来往的人合起来数，得到 the town’s population。|illustration
charity|char · ity|把 charity 想成把愿意帮助的心组织起来，资源送到需要者手中。|几位帮忙的人在门口把装有物品的箱子递给来领的人。|想象长期组织这样的援助的人受雇或服务于 a charity，也就是慈善机构。|illustration
cushion|cush · ion|把 cushion 想成硬椅与身体之间多塞进的一朵软云。|人物斜靠在单人椅上，身后夹着鼓鼓的软垫。|用软垫把椅背的硬感减轻，这块能贴着人形压下去的就是 a cushion。|illustration
remove|re · move|move 是移动，re 联想离开原位，把原本在这里的东西搬走。|人从地垫上提起用过的靴子，脚已经从靴里抽出来。|从靴子原本在脚或垫上的位置，移动到别处，记 remove your boots。remove 是取下或移走。|illustration
theme|theme|把 theme 想成串住整篇作品的一根中心线。|餐桌上摆着贝壳形碟子和带浪花纹样的蛋糕，窗外有海。|图中不同装饰共享「大海」这一个想法，a seaside theme 就是海边主题。|illustration
separately|separate · ly|separate 是分开的，-ly 指各自进行，不混成一份。|两位用餐的人各拿自己的付款物件朝服务员伸手。|想象服务员分别结两份账，They pay separately。separately 说明各付各的。|illustration
temporary|tempor · ary|tempor 是时间，-ary 联想只借用一小段时间，不长期留下。|院里支起睡人的帐篷，后面的房子屋顶正在修。|房屋修完就不需要住帐篷，可称 a temporary shelter。temporary 形容只用一段时间。|illustration
criminal|crimin · al|crimin 提示 crime 犯罪，-al 表示属于这一领域。|夜里有人从破损的窗边出去，后方有执勤人员持灯靠近。|把这个场面放进警方调查的语境，记 criminal activity 是违法的犯罪行为。|illustration
dinosaur|dino · saur|dino 联想可怕巨大，saur 提示蜥蜴，把远古动物骨架竖起来。|一只高大的长颈动物立在河边，头够到岸边树梢。|用很高的长颈和史前场景识别一种大型 dinosaur。dinosaur 指恐龙。|illustration
bother|bother|把 bother 想成正在做事时，有人不断来拉你袖口。|孩子从后面伸手碰正坐着看书的人，她把头转来。|把专心阅读被触碰打断的瞬间记 Please don’t bother me。bother 在这里是打扰。|illustration
battle|battle|把 battle 想成两边力量在同一片阵地上正面较量。|示意画中两队古代士兵隔空相对，前排各持盾而立。|把注意从一个士兵移到双方在同一地点发生的交战，记 a battle。|illustration
unnecessary|un · necessary|necessary 是必要，un- 是否定，把任务里多余那项划掉。|人物在有屋顶的客厅里撑开伞，地面和家具都是干的。|necessary 是需要的，un- 是否定。图中屋里没雨，用伞就成了 unnecessary。|illustration
puzzle|puzz · le|把 puzzle 想成看着一堆线索或碎片，需要动脑才拼得起来。|两个孩子俯身选桌上的彩色碎片，中间已拼出一部分景物。|想象每个零件只和某些边对得上，找齐才完成 a jigsaw puzzle。puzzle 指需要动脑解决的游戏或问题。|illustration
spoil|spoil|用 oil 油作线索，联想好好的衣服突然溅上一大片油。|雨打在野餐毯和已经摆好的饭菜上，一家人蹲着遮挡。|设想食物和野餐计划都被雨弄坏，The rain spoiled the picnic。spoil 就是把本来好的情形破坏掉。|illustration
bleed|bleed|把 bleed 与 blood 血的词形联起来，两个 e 像流出的两滴血。|手指靠近指尖有一点红痕，桌上已经放了一片创可贴。|从小伤口流出的血来看动作，The cut is bleeding。bleed 是流血。|illustration
choir|choir|把 choir 想成不同声部的人排成几行，共同唱成一首。|许多人拿着歌页站成几排，前方有人举手指挥。|他们跟同一个指挥一起唱，由此认 a choir 是合唱团。|illustration
element|element|把 element 想成搭建复杂模型时，最先摆开的那些组成块。|锅边分碗摆着香料、蔬菜等，女子正把其中一项放进锅。|把菜的味道拆回其中一些组成成分，每一项可看成 an element。element 指构成整体的要素。|illustration
creative|creat · ive|creat 提示 create 创造，-ive 是能够产生新想法的特点。|孩子把彩色纸片和翅膀拼到自己做的小动物模型上。|create 是创造，creative 描写会想出新做法。图中把常见材料变成带彩翼的造型，是 a creative idea。|illustration
sail|sail|把 sail 想成风把帆鼓起，船顺势离开岸边。|两人坐在帆船上，斜张的帆兜住风，后方水面起了白线。|看风推帆、船向前连成一次动作，记 sail across the lake，就是乘船驶过湖面。|illustration
boxing day|boxing day|boxing 联想 box 盒子，day 是日子，用圣诞之后的礼盒记日期。|树上还有圣诞装饰，屋里人坐在一圈打开的礼物盒旁。|用节后的圣诞树和打开的礼物盒做记忆提示。Boxing Day 是英国等地的节礼日，日期是 12 月 26 日。|illustration
murder|murder|把 murder 想成刑事案件板上最严重的一类：蓄意非法杀人。|有人躺在盖布下，几名调查人员在房间地面附近查看。|想象警探在查是否有人故意杀人，可说 investigate a murder。murder 指谋杀。|illustration
district|district|把 district 想成城市地图被清楚边线分出的一块。|城市鸟瞰图里高楼集中成一片，周边道路把它与住宅隔开。|沿道路画出这片高楼聚集的范围，记 a business district。district 指城市或地区里划出的区。|illustration
differ|dif · fer|dif 联想分开，fer 联想带着，两个对象带着不同特点走开。|女子举起两件颜色相近的夹克，领口和口袋做法有差别。|逐项找两件在哪些地方不一样，记 The jackets differ in design。differ 表示存在差异。|illustration
general|gener · al|gener 联想整类，-al 表示相关，视线从单个细节退到整体。|房间里许多人听到问题后同时举手，有少数人在旁看。|把多数人的共同回应看作 a general opinion。general 可形容普遍的、涉及整体的。|illustration
fog|fog|把 fog 想成许多微小水滴停在近地空气里，给远景罩上白纱。|骑车人停在林边，远处岸线和树木浸在浅色雾中。|从近处清晰的骑车人看到消失的远树，领会低处这片让人看不远的就是 fog。|illustration
blame|blame|把 blame 想成手指从问题处伸出，指向被认为该负责的人。|花盆碎在两人中间，一人伸手指向对方。|想象指人的一方认定对方弄破了花盆，blame someone for breaking it。blame 表示把过错归给某人。|illustration
surely|sure · ly|sure 是确信，-ly 把判断说得带有较强把握或期待。|两人站在敞开的垃圾桶旁，一人伸手示意，另一人手里拿着东西。|借摊手追问的语气想 Surely, we can sort this out。surely 常用来表达说话人相当有把握。|illustration
secondary|second · ary|second 是第二，-ary 表示阶段，从基础教育往后一层进入中学。|教师同一组学生围在台边研究器材，黑板画着科学图样。|用已经开始分科且动手做科学实验的课堂联想 secondary school，即中等教育阶段的学校。|illustration
underneath|under · neath|under 是下面，neath 也提示在下方，两层线索把位置压到物体底下。|男子掀起地毯一角，小玩具露在毯子下面。|under 提醒下面，掀开毯边才看到玩具在被盖着的一面。The toy was underneath the rug 就是图中的位置关系。|illustration
permitted|permit · ted|permit 是允许，接 -ed 时双写 t，表示已获准。|几名孩子进到围栏门内，看守在一侧伸手指路。|看对方打开门又指向里面，记 Visitors are permitted to enter。permitted 表示得到允许。|illustration
spotted|spot · ted|spot 是斑点，接 -ed 时双写 t，表示身上带着这些小点。|两只狗并排，一只浅色，另一只身上散着棕斑。|spot 是斑点，-ed 表示有这种特征。对照两只狗，a spotted dog 是带斑点的那只。|illustration
monument|monu · ment|monu 联想提醒记住，-ment 是东西，把值得记住的事立成实体。|广场上立着有花环浮雕的石柱，有人把花放在柱脚。|从献花的举动想到这座建筑为了让人记得某些人或事件，记 a monument。|illustration
grill|grill|把两个 l 想成烤架的平行金属条，食物架在火上方。|女子用夹子翻烤网里的红椒，网下有热源。|看食物摆在网架上受热，翻面时仍留在网格上，记 grill vegetables。|illustration
ruin|ruin|把 ruin 想成原本完整的房子被毁到只剩残墙。|厨房搁架倾倒，碎碗和洒出的东西盖在蛋糕上。|把蛋糕原本好好的样子和现在的乱堆对照，The accident ruined the cake。ruin 是毁坏。|illustration
workshop|work · shop|work 是动手做，shop 联想工坊，把学习搬到一起动手的地方。|几个人围在同一张桌子亲手塑陶，中央的人边做边示范。|work 提示实际动手，shop 可想到工坊。人聚在一起学并练同一技能，就是 a pottery workshop。|illustration
mate|mate|把 mate 想成与你同船同路、能互相搭把手的人。|两位男子坐在公园长椅上放松聊天，互相看着笑。|借非正式聊天的情境记 a mate 就是朋友，英式口语中常用。|illustration
grocery|grocer · y|grocer 是食品杂货商，-y 联想他店里卖的一类日用品。|台上购物袋里露出蔬菜、面包等，旁边放着苹果。|把买回家的这类日常食品合起来，可说 groceries。a grocery store 就是卖这些食品杂货的店。|illustration
amuse|a · muse|muse 借 music 的欢快感作提示，a 联想把快乐送进人心。|男子把细长东西顶在脸上作滑稽表演，小孩张嘴笑。|用动作引出笑声来记 amuse someone。amuse 表示用好玩的事逗乐对方。|illustration
citizen|citiz · en|citiz 提示 city 城市，-en 联想成员，把人和公共共同体连起来。|在国旗旁，一人把证书递给女子，亲友站着观看。|设想她刚获国籍，就可以说 She became a citizen。citizen 指某国公民。|illustration
recipe|recipe|把 recipe 想成菜还没做，纸上已给出材料和操作路线。|女子把液体倒进碗，孩子在旁照着做，桌上有分好的原料。|想象知道先放什么、各放多少才做得出来。写下原料和步骤的就是 a recipe。|illustration
hunger|hung · er|hung 联想“空空挂着”，胃像空袋子晃动，催你找食物。|孩子坐在只有空碗的桌旁，盯着大人端来的锅。|hungry 是肚子饿，hunger 是饥饿感。图中想快点吃到食物的神情就是线索。|illustration
fever|fever|把 fever 想成身体温度表的刻度不断升高。|大人扶着卧床孩子的额头，孩子盖着被子。|摸一摸额头觉得异常热再量体温，可说 check if the child has a fever。fever 表示发烧。|illustration
locker|lock · er|lock 是锁，-er 是物件，带锁保护个人物品的小柜。|泳池边女子打开竖排柜子中的一格，正拿取里面的包。|lock 能作锁，-er 在这里提示可用的物件。能把自己的东西锁在里面的柜子叫 locker。|illustration
lately|late · ly|late 联想时间轴较靠后的一段，-ly 把目光放在近来。|园丁蹲在新整理的盆栽旁，地上还有工具和修剪下来的叶子。|假设她这段时间常在这儿照料花，She has been gardening a lot lately。lately 指最近这一段。|illustration
clip|clip|把 clip 想成一小段金属弯来绕去，两层之间夹住纸。|手正捏住一个黑色金属夹的两臂，把它夹到纸叠边上。|用一按松开、一放夹紧的动作记 a clip。图里的东西把多张纸夹成一叠。|illustration
primary|prim · ary|prim 是第一，-ary 表示属于，把最重要那项放在队头。|女主人抱着孩子离开散落食材的厨房，灶上还有锅。|借同时有多件事需处理的情形，设想安全是 the primary concern。primary 在这里是最优先、最重要的。|illustration
obvious|ob · vious|vious 联想路，ob 联想就在面前，摆在眼前路上，想不见都难。|厚帘遮住狗的大半身体，外面还露着摇起来的尾巴和脚。|一看尾巴就能知道躲着的是狗，It’s obvious where the dog is。obvious 意为明显到无需再猜。|illustration
mop|mop|把 m 想成成束布条，接一根长柄就能吸走地上的水。|女子双手推长柄清洁工具，地面有一串泥脚印，旁边是桶。|看底部吸水的布头怎样经过脚印，记 a mop 就是用来拖地的拖把。|illustration
baby-sitter|baby- · sitt · er|baby 是孩子，sitt 提示坐守，-er 是人，家长出门时替他们看孩子。|成人和孩子坐在地毯搭积木，门外两个人背对他们离开。|baby 指孩子，sitter 暗示留在旁边照看。家长出门后留下陪孩子的就是 baby-sitter。|illustration
approve|ap · prove|prove 是证明，ap 联想朝对方，审核后给对方一个肯定结论。|戴安全帽的人把工程图放到桌上，另一人手里拿笔查看。|假设他审看后认可项目可以开工，记 approve the plans。approve 指正式同意。|illustration
presentation|present · ation|present 是呈现，-ation 是过程，把准备的内容展现在大家面前。|孩子站在火山模型旁向同学讲，听众都坐在对面。|present 是把内容展示给别人，-ation 形成名词。用一个模型讲清所学，可以是 a class presentation。|illustration
limit|limit|把 limit 想成刻度上的挡块，推到这里就不能再增加。|女子膝盖靠近装得很满的行李箱，双手压着箱盖。|想象箱盖一合就是最多能装到的地方，记 the luggage limit。limit 表示数量、容量等的上限。|illustration
striped|strip · ed|strip 提示 stripe 条纹，接 -ed 去掉 e，长条色带留在表面。|女士举起蓝白横条上衣，颜色在同一方向交替排开。|stripe 是一道长条纹，-ed 表示带有。用衣服上反复的蓝白横带记 a striped shirt。|illustration
brick|brick|把 brick 想成一块方整的小建筑积木，许多块能砌成墙。|工人拿一块长方红色块放到砌了一半的墙上。|看墙面是同样的红块一层层叠起来的，每一块就是 a brick。|illustration
architect|archi · tect|archi 联想总负责，tect 是建造，总体规划建筑怎么建的人。|男子伏在画满线条的桌上，伸手调整建筑小模型。|从纸上的建筑图到可立起来的模型，负责这些设计的是 an architect。|illustration
souvenir|souvenir|把 souvenir 想成旅程结束后，替你保存回忆的一件小物。|旅客站在港口的纪念品摊边，手里托着一件小物。|借港湾的旅行现场想回去也能记起这个地方的东西，就是 a souvenir。|illustration
cheek|cheek|把两个 e 想成左右眼，下面两侧鼓起的是脸颊。|小孩面对镜子，用手碰一侧眼睛下方的圆脸颊。|从眼睛往下、鼻子往外找下面那片柔软的地方，记 her cheek。|illustration
ambition|ambi · tion|ambi 联想环绕，-tion 联想内心动力，目光绕过眼前小事望向更高目标。|背包客站在低处的山岩上，望向远方很高的雪峰。|把雪峰想成他用很长时间想达到的目标，His ambition is to climb the mountain。ambition 是想做到大目标的抱负。|illustration
advanced|advance · d|advance 是前进，-d 表示已经走在前面的状态。|手术室中，医生在屏幕前操控多节机械臂，患者在灯下。|看设备能让复杂的操作做得更精细，记 advanced technology。advanced 强调发展到了较高的阶段。|illustration
earphone|ear · phone|ear 是耳朵，phone 是声音，把发声装置送到耳边。|女子走在湖边，用手把小小的耳机按在耳旁。|ear 是耳朵，-phone 与声音相关。声音从手里的小装置传到耳里，记 an earphone。|illustration
mayor|mayor|把 mayor 想成城市议事桌上负责统筹市政的那个人。|戴仪式用链章的人在建筑前剪开红带，旁边镇民拍手。|借地方公共场合的开幕剪彩想象代表市政府的人，记 the mayor。|illustration
poison|poison|把 poison 想成瓶身警告下，进入身体会造成伤害的物质。|实验室玻璃柜中有带危险图案的小瓶，柜旁放着手套。|用小瓶被隔在柜里和警示标识提醒用途，记 poison 是会使生物受伤害的毒物。|illustration
code|code|把 code 想成用一组约定符号替代原来信息的表达。|人物在门旁按一个排列有序的按钮面板，门仍关着。|想象要依次按对几位才能进门，记 enter the door code。code 在这里是一组约定的符号或数字。|illustration
slide|slide|把 slide 想成底面贴住光滑表面，不抬起来也能向前移。|一只手把盘子推向桌对面，另一双手伸过来接。|让盘底贴着桌面移动，中间没有抬起来，记 slide a plate across the table。|illustration
maximum|maxi · mum|maxi 提示最大，与 mini 最小成对，指针已到顶端。|水从龙头接进玻璃壶，水位已靠近壶的上端。|想象再加就会溢出，壶能装的最大量是 its maximum capacity。|illustration
saving|sav · ing|sav 提示 save 节省，去掉 e 接 -ing，留下本来可能花掉的那部分。|在蔬果摊前女子翻着钱包，身边篮里已经装了一些菜。|如果挑性价比高的那一份让花掉的钱少了，结果是 a saving。save 在这里表示节省。|illustration
champion|champ · ion|把 champion 想成比赛结束后，唯一站到最高领奖位置的人。|站在最高台的运动员举起奖杯，另外两人拍手。|用最高一格和冠军杯认出 a champion，是一场赛事的获胜者。|illustration
torch|torch|把 torch 想成手里握一束光，光柱跟着手指方向走。|暗屋里有人压低身子，用一束光往沙发底照。|从她手里的小物走到照亮的地面，记 a torch。在英式英语中，torch 可以指手电筒。|illustration
crack|crack|把 crack 联想“咔”的一声后，完整表面多出一条细缝。|蓝杯从杯口往下有一条窄而弯曲的裂纹。|图里的杯子还未碎开，但材料已经裂出一条线。a crack in the cup 就是杯上的裂缝。|illustration
payment|pay · ment|pay 是付钱，-ment 是支付的行为或款项。|顾客在菜店柜台伸手交钱，店员递装好的纸袋。|pay 是付款，-ment 把动作或付出的数额变成名词。柜台的交钱动作就是 payment。|illustration
cheerful|cheer · ful|cheer 是欢快或鼓劲，-ful 是充满，让笑意填满表情。|女子在花园中抬手跟邻居打招呼，两人都带着笑。|把笑和轻快的招呼记成 a cheerful greeting。cheerful 表现出心情愉快。|illustration
preposition|pre · position|pre 是在前，position 是位置，常站在名词前提示关系。|孩子和成人围着篮子及椅子，猫和玩具分布在几个位置。|借图练 in the basket、under the chair 这样的说法。in 和 under 每个都是一个 preposition，交代位置关系。|illustration
terrified|terr · ified|terr 提示惊恐，-ified 表示被置入这种状态，怕得全身僵住。|窗外亮起闪电，孩子用毯子从头遮住身体，只露着眼。|比普通害怕更强烈时，可以说 She’s terrified of the storm。用缩起身体躲进毯子的动作来记。|illustration
row|row|把 row 想成把零散东西沿一条直线排齐。|几把不同的椅子沿一条横线排开，孩子坐在最右边。|从左边椅子逐一数到右边，合在一起是 a row of chairs。|illustration
tax|tax|把 tax 想成按法定规则，从收入交易等项目中缴给公共财政的一份。|公共建筑外几人把钱放进同一个大容器。|把大容器想作公共资金，大家按规定缴入的一部分叫 tax。pay tax 就是缴税。|illustration
shelter|shel · ter|shel 联想 shell 壳，-ter 联想容身处，像壳一样替你挡住外界。|雨幕在屋檐外垂落，一家人和狗在屋檐里面坐着。|看干的地方和雨线落下的界线，take shelter from the rain 就是找到能挡雨的庇护处。|illustration
fairly|fair · ly|fair 联想还算过得去，-ly 在程度上表示达到一定水平。|徒步者站在山径上，前面一道上坡陡起。|假设看过路线后形容它 fairly steep，意思是相当陡。fairly 表示有这种程度，语气比 extremely 轻。|illustration
sense|sense|把 sense 想成身体向外打开的几个感知窗口。|女子闭上眼，把一只橙子凑到鼻前。|不用看颜色也能闻出橙香，靠的是 the sense of smell。sense 在图里指感觉能力。|illustration
tape|tape|把 tape 想成长长一条有黏性的带子，粘上就把两边固定。|手在箱盖的接缝上拉开一条透明长带，另一手把带压平。|看两片可打开的箱盖被一条黏带连住，记 seal the box with tape。|illustration
tunnel|tunnel|把 tunnel 想成山体或地下被打通的一条长洞。|列车从岩壁拱形口开出，铁轨继续穿出山腰。|顺着轨道从看得到的路面进入山体内部，记 a railway tunnel。|illustration
footpath|foot · path|foot 是脚，path 是小路，专给脚走的小径。|背包客走的是一条窄道，两边是高草和石头，没有车。|foot 提示用脚，path 是小道。把只够人走的这条路记作 footpath。|illustration
sum|sum|把 sum 想成把几笔钱合进同一个袋子，最后得到的金额。|自行车店店员把头盔向前托，顾客朝他伸手付款。|把这次购买所要付的钱合起来，可说 a sum of money。sum 在图中指一笔款额。|illustration
wallpaper|wall · paper|wall 是墙，paper 是纸，把花样印在纸上再贴到墙。|人物把一大幅花纹纸贴到卧室的一面墙上，地上还有一卷。|wall 是墙，paper 是纸。看图纹从一卷铺成整面墙，记 wallpaper。|illustration
spread|spread|把 spread 想成中心一滴颜色，逐渐向周围铺开。|圆碗中的蓝色从中间一滴慢慢伸成许多弯曲的细线。|沿墨滴从一点向更多地方扩开，记 The ink spreads through the water。|illustration
undress|un · dress|dress 是穿衣，un- 反过来，把穿上的衣服脱下。|人站在床边，把上衣往头上拉，床上还有叠好的衣服。|dress 在这里是穿衣，un- 使动作倒转，衣服是从身上往外拉。undress 就是脱衣。|illustration
scene|scene|把 scene 想成相机定格的某一刻，人和环境共同进入画面。|湖边有人坐在毯子上饮食，也有孩子在水边看鸟。|把人、湖、树和正在发生的动作装进同一视野，这就是 a lakeside scene。|illustration
passion|pass · ion|把 passion 想成普通兴趣升温成一团持续燃烧的火。|夜里有人用望远镜观测，身旁摆着备用器材，还看得到月亮。|愿意晚上花时间、带上器材观察，借此记 a passion for astronomy。passion 是很强的热爱。|illustration
revision|re · vis · ion|re 是再次，vis 是看，-ion 是过程，把学过的内容再看清。|女子面前展开好几页笔记和课本，拿着笔复盘。|re- 提醒再一遍。把已经学过的内容重新看和练，在英式英语里可叫 revision。|illustration
escalator|escal · ator|escal 联想上升台阶，-ator 是装置，把楼梯装进自动运行的带子。|几位购物者站在移动阶梯上，被送往楼层高处。|看人站稳不迈步，阶梯自己把他们送到上面，记 take the escalator。|illustration
generally|general · ly|general 是总体，-ly 表示看大多数情况，不逐一计较例外。|门外车位上的车罩着布，人物提包沿小道步行出门。|假设他大多时候走路，把车留在家，He generally walks to work。generally 在图里可表示通常。|illustration
pile|pile|把 pile 想成东西不断往同一处放，慢慢鼓起一座小山。|脏衣从白篮上口溢出来，地面还有衣物堆在一起。|看东西上下压叠、有的从边上滑下来，记 a pile of clothes。|illustration
flashlight|flash · light|flash 是闪亮，light 是光，手边随时能点亮的一束光。|在暗卧室里，有人拿一束集中的灯光照进床下。|flash 和 light 都提示发光，从手中照到床底那束光来自 a flashlight。|illustration
handkerchief|hand · kerchief|hand 是手，kerchief 是方巾，把小方巾放进手里随时擦。|人物把一方布按在鼻口，布角从手下垂出。|hand 是手，kerchief 指小方巾。能随身拿来擦鼻子的小布巾就是 handkerchief。|illustration
automatic|auto · mat · ic|auto 是自己，mat 联想运转，-ic 表示特性，机器按设定自己运行。|女子提着购物袋走近玻璃门，两个门扇已滑到两侧。|手没有拉门，门感应到靠近就打开，记 automatic doors。|illustration
keen|keen|把 keen 想成目光紧紧朝向想做的事，机会一来就往前凑。|老师在演示火山模型，孩子凑向前并有人举手。|用愿意看、想上前提问的动作记 keen to learn。keen 表示有热情、很想做。|illustration
shell|shell|把 shell 想成生命外面坚硬的一层盔甲。|孩子手心托着掰开的半块坚果，能看到外面硬壳和里面的仁。|对着同一颗果子区分外层和里仁，the shell of a walnut 指硬壳。|illustration
ink|ink|把 ink 想成沿笔尖流出来，把空白纸变成文字的液体。|钢笔旁打开的方瓶有蓝液，桌上洇出蓝色一摊。|追着液体从瓶子到笔尖再到纸迹，记 blue ink。|illustration
string|string|把 string 想成比粗绳细得多、能牵住风筝的一条线。|双手在纸盒外把细白绳交叉，旁边是一团线。|跟着细绳绕包回到结上，记 tie it with string。string 在这里是细绳。|illustration
profit|pro · fit|pro 联想向前得到，fit 联想放得下，收入扣掉成本后口袋还能留下的钱。|面包前摆出一排钱，做面包者站在有原料和售品的台后。|把收到的销售钱扣掉买料等开支，剩下的才是 profit。用面包与原料、硬币三处来记。|illustration
embarrassed|em · barrass · ed|barrass 联想卡在难堪处，-ed 表示人已经陷入这种感觉。|餐桌旁的人弯着头遮面，地面有掉下的酒杯和洒落液体。|想象别人都看向这里的难为情，She felt embarrassed after spilling the drink。|illustration
excite|ex · cite|cite 联想唤起，ex 联想向外，把心里安静的能量唤出来。|孩子掀开篮子旁张手跳，里面探出一只小狗。|小狗出现让孩子瞬间激动，The puppy excited the child。excite 是使人兴奋。|illustration
cruel|cruel|把 cruel 想成明知别人会痛，还故意继续施加伤害。|孩子举高玩具飞机，小女孩跪着伸手去够，表情着急。|假设他明知对方难受，还故意举得更高，这样戏弄可以说 cruel。cruel 强调造成痛苦仍不体恤。|illustration
atlas|atlas|把 atlas 想成把世界各处地图装订到一本里。|人俯在打开的大书上，跨页印着世界地图，旁边有地球仪。|把多张地图装订成一本供查找的书，记 an atlas。|illustration
hike|hike|把 hike 想成背上小包离开公路，用双脚走一段自然路线。|两个人背装备沿裸露岩面的小路走，脚下是层层碎石。|顺着不太容易的山路走一段距离，记 go on a hike。hike 是一次徒步远行。|illustration
chick|chick|把 chick 想成蛋壳刚裂，露出一团会叽叽叫的小绒毛。|母鸡蹲在草窝里，旁边一只小黄鸡站在裂开蛋壳边。|把小黄鸡从壳里钻出来的样子记成 a chick，即刚孵出的小鸡。|illustration
stock|stock|把 stock 想成后仓里已备好、前台缺了就能补上的一排箱子。|女子打开后门，里面由地到高处排满箱罐和货品。|把货架和后屋里准备卖、还没有卖出的货合在一起叫 stock。in stock 表示有现货。|illustration
stranger|strang · er|strang 提示 strange 陌生，去掉 e 接 -er，眼前还不认识的人。|带行李的旅客在公交门边遇到另一人帮忙抬箱。|假设两人此前互不认识，搭把手的人对她来说就是 a stranger。|illustration
shadow|shadow|把 shadow 想成光被身体挡住，在另一面留下深色轮廓。|太阳在高处，女孩脚旁有一道沿地面斜拉出去的暗形。|沿女孩从脚到远端找到她挡住阳光留下的形状，记 her shadow。|illustration
drug|drug|把 drug 想成能影响身体功能的一类物质，在医疗场景按规范使用。|白衣药师面前是成排药盒，正向柜台外递一小件。|借药房里的用法记 a drug can treat an illness。drug 在图里的意思是药物。|illustration
alcoholic|alcohol · ic|alcohol 是酒精，-ic 在此表示含有它。|服务员把红酒从瓶子倒入一只高脚杯。|alcohol 是酒精，-ic 表示有关或含有。用图中的酒练 an alcoholic drink，表示含酒精的饮料。|illustration
grain|grain|把 grain 想成穗子收下来，脱出一颗颗可吃可磨粉的种子。|麻袋中漏出的金黄小粒向木箱汇成一堆。|从一粒种子状谷物到半箱一起收存的东西，可以统称 grain。a grain 则是一粒。|illustration
unfair|un · fair|fair 是公平，un- 使公平天平歪向一边。|蛋糕的两份大小悬殊，孩子分坐两边看成人分盘。|fair 是公平，un- 反转它。假设两人应平分却一大一小，That’s unfair。|illustration
careless|care · less|care 是留心，-less 是缺少，把检查这一步随手略掉。|桌上的玻璃杯倒向摊开的纸，女子拉包时杯边有飞溅水线。|care 是留心，-less 表示缺少。借没留神碰翻杯子的动作记 a careless mistake。|illustration
detective|detect · ive|detect 是侦察发现，-ive 联想以此为工作的人。|一个人蹲在开窗下，拿放大镜沿泥地查看脚印。|detect 是发现，detective 是找线索弄明白发生什么的人。图中脚印是用来查案的线索。|illustration
hundredth|hundred · th|hundred 是一百，-th 把数量换成顺序位置。|女子给一排排小烤点加上最后几只，烤盘像一个方阵。|假设从第一排连续数到 100，落在序列最后那个就是 the hundredth。hundred 加 -th 表示第一百。|illustration
sweep|sweep|把 sweep 想成长扫帚贴地划过一大片，把碎屑往同一点赶。|女子握长把扫帚，把散在地上的碎屑扫到一起。|用扫帚刷毛贴地移动、碎屑跟着走的画面记 sweep the floor。|illustration
proof|proof|把 proof 与 prove 证明相联，指能让判断站稳的那块实证。|一串泥脚印连着散落的泥土和坐在旁边的狗。|若脚印和狗爪完全对上，可当作它走过的 proof。proof 指用来支持结论的证据。|illustration
rocket|rocket|把 rocket 想成尾部喷出高速气流、顶端直指天空的飞行器。|细长飞行器从塔架边向上升，底下拖出长长火焰。|从火焰往下喷看到飞行器往上走，记 A rocket launches。rocket 是火箭。|illustration
pause|pause|把 pause 想成时间线上的两根竖杠，停一小会儿还会继续。|徒步者坐在岩石上喝水，伙伴也在旁，山路仍向远处延伸。|坐下短暂休息，再接着沿同一条路走，记 pause for a drink。pause 是暂停一下。|illustration
literature|liter · ature|liter 提示文字，-ature 联想文字形成的作品世界。|女子在很高的书架边坐着读书，面前还有几叠书。|把可供阅读和研究的小说、诗、戏剧等作品合起来记 literature。|illustration
translation|trans · lat · ion|trans 是跨越，lat 联想搬运，-ion 是结果，把意思搬过语言边界。|三人面对面说话，两边气泡画着同一个苹果。|假设中间的人把一方的话换成另一方的语言，意思仍是同一个苹果，换出的内容就是 a translation。|illustration
unlikely|un · likely|likely 是可能发生，un- 把可能性往低处压。|湖岸人物抬头看一条跃到很高处的鱼，下面的水花离鱼很远。|想象通常不预料鱼会跳得这么高，It is unlikely to jump that high。unlikely 表示发生的可能性低。|illustration
windscreen|wind · screen|wind 是风，screen 是屏障，在驾驶者面前挡风。|车内视角前方是带雨点的玻璃，雨刮器扫过湖边道路的倒影。|wind 是风，screen 有隔挡作用。图中把风雨隔在驾驶室外的玻璃叫 windscreen。|illustration
voucher|vouch · er|vouch 联想凭据保证，-er 是一件凭证，出示它就能按规则换东西。|店员在鞋店柜台伸手，来客拿出一张小券。|把小券当作能抵一部分付款的东西，记 use a voucher。voucher 指代金券或兑换凭证。|illustration
wrap|wrap|把 wrap 想成长布或纸绕物品一圈，直到外面被包住。|女子把花纸边向礼盒中央折，台面有剪刀和丝带。|跟着纸从平面绕上盒的四周，记 wrap a present。wrap 是包裹起来。|illustration
character|character|把 character 想成一个人反复作选择后留下的稳定纹路。|地毯上的两个孩子一起搭积木，年长的孩子把一块放到同伴面前。|借他愿意耐心和小孩一起玩的样子，想这也许是 a caring character。character 指一个人较稳定的品性。|illustration
possibility|possibil · ity|possibil 提示 possible 可能，-ity 把可能发生变成一条备选路。|山路左边有太阳，右边压着大团乌云，人物已经拿着伞。|possible 是可能的，possibility 是一种可能性。看仍有阳光却备着伞，There’s a possibility of rain。|illustration
neither|n · either|either 是两者任一，n 联想 no 不，把两个选项同时否定。|面前有人分别举来两件外套，女子举起双手对两边都不接。|用 I want neither coat 记两件都不选。neither 同时排除图中的两个选项。|illustration
hug|hug|把 u 想成张开双臂形成的怀抱，合起来把人温柔圈住。|门口长辈俯身搂住孩子，孩子也把双手绕上去。|看两人的手臂都绕到对方背后，记 hug someone。a hug 就是一次拥抱。|illustration
historic|histor · ic|histor 提示历史，-ic 在此强调重要得值得载入历史。|游客望向城山上的老堡垒，有人举手向别人指示。|假设这座堡垒曾见证重要事件，便可记 a historic castle。historic 强调历史意义。|illustration
immediate|im · medi · ate|medi 是中间，im- 是否定，中间没有等待环节。|角柜下的管道往外喷水，女子迅速蹲下伸手去够。|水还在持续喷出，动作要立刻开始。immediate action 对应图中眼下就要解决的事。|illustration
tin|tin|把 tin 想成金属薄片围成的小容器，打开后里面存着食物。|桌面上有盖子掀开、有螺纹的金属圆罐，里面盛豆子。|看金属的圆壁和能封住食物的盖，记 a tin of beans。这里 tin 作名词指罐头。|illustration
chemist|chem · ist|chem 提示 chemistry 化学，-ist 是研究者。|白衣观察者从滴管往锥形瓶加液体，桌上另有试管。|从 chemistry 想到研究物质与反应的人。图中做化学实验的就是 a chemist。|illustration
vowel|vowel|把 vowel 想成气流顺畅通过、能把音节撑起来的声音。|女子张嘴，旁边模型以剖面画出口腔和舌头。|借不把气流明显截断的开口声记 vowel，比如发 ah 时的声音是一个元音。|illustration
amazed|a · maze · d|maze 是迷宫，-d 联想被奇妙景象震住。|孩子撑着脸、张嘴抬头，眼前一只蝴蝶从蛹处出现。|amaze 是使人吃惊，amazed 是已经感到惊讶。图里孩子目不转睛，可以说 He’s amazed by the butterfly。|illustration
value|value|把 value 想成给一件东西挂的价值标签，不只算钱也算作用。|工匠把小物放到天平上，旁边堆了几摞硬币。|想象称过并鉴定小物后才能估出它值多少，记 estimate its value。value 是价值。|illustration
thunderstorm|thunder · storm|thunder 是雷声，storm 是风暴，雷电和强降雨一起登场。|窗外是密密的雨线和分叉闪电，屋内有猫躲在椅上。|thunder 是雷，storm 是风暴。用暴雨和闪电联想到有雷声的那场风雨，就是 thunderstorm。|illustration
architecture|archi · tect · ure|archi 联想总规划，tect 是建造，-ure 是体系与成果。|人物在桌前量模型，手边是建筑图纸和画线工具。|把模型和图纸连起来想如何让建筑既能用又好看。architecture 指建筑设计这门学问。|illustration
selfish|self · ish|self 是自己，-ish 表示这种倾向，视线只绕自己打转。|户外几名孩子朝饼干伸手，抱着盘子的孩子把盘护到自己胸前。|self 提醒心思在自己，selfish 形容只想到自己。图里抱住整盘不愿分的动作给这个词作提示。|illustration
clerk|clerk|把 clerk 想成窗口后把资料一件件录入、核对和归档的人。|来客走到柜台，工作人员接过他递来的小件，旁边有电脑。|用核对资料、在柜台办手续的动作记 a clerk。clerk 是负责日常业务的职员。|illustration
device|device|把 device 想成专门为某个问题设计的小帮手。|女子蹲在盆栽旁举着一个带屏幕的小仪器。|借这个设备想象读出盆里的一个数据，记 a measuring device。device 指有专门用途的装置。|illustration
coupon|coupon|把 coupon 想成结账时能把价格切掉一小块的优惠纸。|顾客把小纸片递到柜台内，蔬果篮还摆在两人之间。|假设交出纸片就能少付一些，记 use a coupon。coupon 是购物时兑换优惠的一张券。|illustration
conditioner|condition · er|condition 是状态，-er 是改善它的东西，在洗护中让头发状态变好。|女子在淋浴处揉着湿发，旁边台面有一瓶护理用品。|condition 有使状态改善的意思。把洗过头后抹一层让发丝柔顺的产品记成 hair conditioner。|illustration
definition|de · fin · ition|fin 提示边界，de 联想划清，-ition 是划清含义的说明。|成人伸手指向三根条围出的三角形，让孩子看每条边。|define 是给出含义，definition 是说出来的那条定义。图里「有三条边的平面图形」就是可以指出来的条件。|illustration
standard|stand · ard|stand 是站立，联想立在那里的一根参照尺，大家都对它核验。|观察者带夹板，比较两张椅子上放的重物，其中一张椅子已经损坏。|想象以固定重量测试椅子够不够结实，能达到才算 meet the standard。|illustration
within|with · in|in 是里面，with 联想被边界带着，始终没有越出那圈范围。|小狗坐在圆栅栏里面，球放在栅栏外。|沿栅栏走一圈，里面的小狗是 within the fence。within 指被某个范围包含。|illustration
punish|pun · ish|pun 联想处罚，-ish 联想施加后果，让违规行为付出相应代价。|裁判举着红牌，犯规的球员低头走开。|借红牌使球员离场的后果记 punish a player for breaking the rules。|illustration
experiment|ex · peri · ment|peri 联想尝试，ex 联想把问题拿出来，-ment 是验证过程。|观察者用滴管向架上的长量筒逐滴加试剂。|用控制加多少并观察变化的动作记 do an experiment。experiment 是为了检验想法的实验。|illustration
gentleman|gentle · man|gentle 是温和，man 是男性，温和有礼地对待别人。|一道雨里，穿西服的男士把伞移到与他同行的年长者上方。|用愿意分伞和照顾步速的举动记 a gentleman。gentleman 在图中可指讲礼貌的人。|illustration
ache|ache|把 ache 想成身体某处拉出一条低低不断的疼痛线。|运动后的人坐在楼梯边，一手扶膝，旁边是运动包。|从活动后持续的隐隐痛想 My knee aches。ache 常表示持续疼。|illustration
equal|equ · al|equ 是相等，-al 表示状态，两边恰好一样多。|两个孩子各拿一份大小接近的点心，中间的天平平着。|看两边平衡，说明可以用 Both portions are equal 来描述两份一样多。|illustration
donate|don · ate|don 联想给予，-ate 是行动，不索取同价回报地交出去。|来访者抱着叠好的衣物，门口另一人伸臂接住。|从自己拥有到无偿给需要的人，记 donate clothes。donation 就是捐出去的物品或钱。|illustration
retire|re · tire|tire 是疲倦，re 联想往回退，工作多年后从岗位退下来。|年长职员面前摆着装私人物品的纸箱，同事拿花围在附近。|把收拾工位和同事送别记成 retire from work。retire 在此指退休。|illustration
quote|quote|把 quote 想成给原话加一对引号，照着说过的话再说一遍。|女子坐在播放器对面，带色的声音线一端在机器、一端在她口边。|想象她照着录音原话复述一句，记 quote the speaker。quote 表示引用原话。|illustration
explorer|explor · er|explor 提示 explore 探索，去掉 e 接 -er，走向未知的人。|背包客走到洞口附近，手里带仪器，望向有光的陌生谷地。|explore 是探索未知之处，-er 指这样做的人。图里深入这里察看的就是 explorer。|illustration
quotation|quot · ation|quot 提示 quote 引用，-ation 是摘出来的那段话。|孩子手指着图画书，正在照着页上的内容说，头上出现同样的鸟。|quote 是引用，-ation 形成名词。一句逐字取自书里的话可叫 a quotation。|illustration
wrist|wrist|把 wrist 想成手和前臂之间戴表的窄窄转轴。|手放松垂下，手链正戴在前臂和手掌交接之处。|找到手掌可以转弯活动的位置，记 wear a bracelet on your wrist。|illustration
adverb|ad · verb|ad 是加到旁边，verb 是动词，想成给动作补上怎么做等信息。|两名孩子在小路上不同速度前进，大人从后面看。|借跑步比较 She runs quickly 和 He walks slowly。quickly 和 slowly 分别描述动作怎么做，属于 adverb。|illustration
owe|owe|把 owe 想成借来的钱还没回去，账上留着一条必须归还的线。|桌上的钱包打开，男子把钱放向对方摊开的手里。|想象今天先借，日后还，I owe you ten dollars。owe 说的是现在还欠着。|illustration
whisky|whisky|把 whisky 与酒桶、琥珀色酒液和威士忌标签绑在一起。|木桶前一只短玻璃杯盛有琥珀色液体，旁边有方瓶。|用桶、琥珀色和短玻璃杯一起记 whisky。whisky 是威士忌酒。|illustration
nation|nat · ion|nat 提示出生，-ion 联想共同体，把共同国家身份的人连起来。|整个岛上画着公路、田地、几个村镇，岸外还有船。|把村镇和田地当成一个国家范围内各地来看，记 an island nation。|illustration
perform|per · form|per 联想完整，form 是形式，把准备好的内容完整呈现成动作。|小提琴手独自在聚光下拉琴，台下座位朝着她。|看她面向听众完成一首曲子，记 perform on stage。perform 在图中指表演。|illustration
lounge|lounge|把 lounge 想成旅途中可把脚步放慢、身体靠下来的舒适空间。|机场落地窗前放着软椅，旅客把行李带在身边休息。|借原地等航班时可以松坐的地方记 an airport lounge。|illustration
deer|deer|把 deer 想成林边细腿、警觉、轻轻跃起的动物身影。|林间一只长角的公鹿陪着一只身体有浅斑的小鹿。|顺公鹿的长腿看到枝杈状角，再认后面的幼鹿，记 deer 的单数和复数都可用同一拼写。|illustration
importance|import · ance|import 联想分量大，-ance 是具有分量的状态，重要事能压低天平。|人物站在桥上，桥下水面把两岸明白地隔开。|先想没有桥时很难过河，再从它能连两岸看出 the importance of the bridge。important 是重要的。|illustration
intend|in · tend|in 是心里，tend 联想伸向，心里的方向先伸向某个行动。|女子拿着小刷和漆站在空墙前，脚边是油漆桶，墙还没有涂。|看已经备好工具但尚未开始，She intends to paint the wall。intend 表示心里打算。|illustration
squash|squash|把 squash 想成软东西被从两侧使劲一夹，形状立刻扁了。|手掌向下压一块松软的面包，面包扁下去。|感受原来厚厚的东西被手压低，记 squash the bread。squash 就是压扁。|illustration
sore|sore|把 sore 想成皮肤或肌肉碰一下就提醒你疼的状态。|人物在岩石上坐下摸着小腿，登山靴已经脱到旁边。|走完长路，小腿摸着疼时可以说 My calf is sore。sore 指酸疼或压痛。|illustration
push-up|push- · up|push 是推，up 是向上，用手把身体从地面推起来。|人物手脚撑在运动垫上，腿和背排成直线。|push 是推，up 是向上。想象屈肘下降后再用双臂把身体推上去，就是 a push-up。|illustration
figure|figure|把 figure 想成报告里一个个承载具体数量的数字。|桌上有成摞硬币和计算器，两人一起核算。|把一摞钱换成算出来的具体数字，记 check the figure。在这种语境里 figure 可指金额数字。|illustration
diamond|diamond|把 diamond 想成经切割后多面闪光、硬度很高的宝石。|女子用小夹子捏着一颗切面有闪光的透明晶体，手边放着首饰盒。|借光在多处切面反射的样子记 a diamond，指金刚石或切磨后的钻石。|illustration
stewardess|steward · ess|steward 是乘务服务人员，-ess 表示女性。|飞机座位旁，穿航空制服的女乘务员把杯子递给旅客。|把服务乘客和飞机舷窗相连，记 stewardess 指女空乘。flight attendant 是不限性别的称呼。|illustration
cassette|cass · ette|cass 联想盒子，-ette 是小，把磁带盘装进小盒子。|手把有两只小卷轴的盒装磁带插进打开的播放器。|看两个带轴和正要合上的播放仓，记 insert a cassette。cassette 指图中这种盒式磁带。|illustration
jar|jar|把 jar 想成口开得较宽，能把勺子伸进去的罐。|打开的玻璃容器装着红果酱，旁边放旋盖和勺子。|用勺从宽口伸进玻璃器皿来记 a jar of jam。jar 是广口罐。|illustration
achieve|achieve|把 achieve 想成目标原在远处，努力后终于把它握进手里。|背包客站到突出的山顶岩石上，举着两臂，身后是长长的上山路。|从开始攀登到站稳山顶，最终做成了想完成的事，记 achieve a goal。|illustration
humid|hum · id|hum 联想空气中含水，-id 表示状态，衣服和皮肤都觉得潮。|温室里密布植物和悬垂的叶，人物擦拭额头。|想象这个有植物蒸腾和灌溉的温暖空间里空气含水多，记 humid air。|illustration
youth|youth|把 youth 想成童年之后、精力旺盛地探索世界的那段年华。|年长的人笑着拿起一张照片，照片里的人正在户外活动。|把她景象中的现在和照片记录的年轻时期分开，in her youth 指她年轻的时候。|illustration
custom|custom|把 custom 想成一个群体重复多年、大家自然照做的生活步骤。|不同年龄的一家人围坐，端上放中央的食物，似在聚餐。|假设他们逢节日就按习惯围桌分享，记 a family custom。custom 是长期遵守的风俗或习惯。|illustration
fascinating|fascinat · ing|fascinat 提示 fascinate 迷住，-ing 形容让目光和心思都不想离开的。|孩子们凑近透明箱，睁大眼睛盯着枝上的蛹和蝴蝶。|看本来平常的一根枝成了大家都移不开目光的焦点。The change is fascinating，表示变化极吸引人。|illustration
daytime|day · time|day 是日，time 是时间，光亮白昼占据的那段时间。|太阳照在公园草地上，有人在野餐，有人跑动玩耍。|day 加 time，想到人在自然光下活动的那段时间，记 in the daytime。|illustration
wherever|wher · ever|wher 提示 where 哪里，接 ever 时共用一个 e，ever 把地点范围展开到任意一处。|两人站在花园小路旁，张手比画不同的散步方向。|借多条可去的路练 Wherever you go in this garden, you’ll see flowers，强调无论到哪。|illustration
absolutely|absolute · ly|absolute 是完全，-ly 让肯定达到没有保留的程度。|女子站在清爽的厨房，明亮台面和墙边整齐排列。|借整片台面干干净净的感觉说 The kitchen is absolutely spotless。absolutely 把肯定的程度加强到完全。|illustration
force|force|把 force 想成箭头压到物体上，使它加速或变形。|阵风把树吹弯，带动伞反转，人物正用手拉住伞柄。|从被压弯的树和翻起的伞，看到推着物体改变形状的作用，记 the force of the wind。|illustration
murderer|murder · er|murder 是谋杀，-er 是实施行为的人。|两名执勤人员陪同一人在法庭前，法官坐在高台。|把场景放在法院判明故意杀人有罪之后，记 a convicted murderer，指被定罪的谋杀者。|illustration
channel|channel|把 channel 想成信息水流走的一条专门通道。|沙发上的人拿遥控器对着屏幕，电视正播放有鹿的节目。|用遥控器从正在看的电视台切到另一个，记 change the channel。channel 在这里指电视频道。|illustration
romance|romance|把 romance 想成两人靠近时，平常日子也蒙上一层爱情光晕。|一对男女在夜色中的小桌边面对面，桌上点着蜡烛。|用烛光、彼此注视和共进晚餐记 a romance，也就是一段恋爱关系。|illustration
route|route|把 route 想成地图上从起点划到终点的一条连续线。|骑车人沿海岸小道往前，前方的路线绕向石桥和山坡。|沿骑车人脚下的路追到桥，再看到终点方向，这条有起终点的走法就是 a route。|illustration
valuable|valu · able|valu 提示 value 价值，去掉 e 接 -able，东西对人有价值。|老师傅俯身指点，年轻人照着做，正在用工具调车轮。|value 是价值，-able 构成形容词。能帮她把车修好的指点可以称 valuable advice，有用而宝贵。|illustration
historical|histor · ic · al|histor 提示 history 历史，后面的尾巴表示有关过去的事实与研究。|参观者在展柜前欣赏一整套盔甲，旁边还有旧容器和武具。|这些物件留下了过去生活的证据，可叫 historical objects。historical 描写与历史有关。|illustration
operation|oper · ation|oper 联想操作，-ation 是有计划地执行，在医疗中是手术操作。|手术灯下几名戴帽医护围着一张铺绿布的床。|手术台上的人需要几名医护合作治疗，记 have an operation。operation 在图里表示手术。|illustration
trust|trust|把 trust 想成把重要东西交到别人手里，心里不必一直抓着绳。|孩子从高处朝蹲下的大人跳，大人已经伸手准备接住。|孩子愿意跳，因为相信对方会接牢。trust 就是把自己交给别人时的这份信任。|illustration
session|sess · ion|sess 提示坐，-ion 联想一次坐下来持续开展的活动。|泳池边几名孩子围坐，教练扬臂讲接下来要练的动作。|从教练开始讲到大家完成这一次练习，可以称 a swimming session。session 是有起止的一场活动。|illustration
minivan|mini · van|mini 是小型，van 是厢式车，车身较紧凑却有多排座位。|车侧滑门敞开，家人拿着海边用的东西准备上车，里面有几排座。|mini 是小，van 是厢式车。用滑门和多排乘客座位记 a minivan。|illustration
unexpected|un · expect · ed|expected 是预料中的，un- 否定，事情没写在脑中剧本里。|开门的人捂着嘴，门外访客带着准备好的蛋糕来了。|expected 是预料中的，un- 表示否定。借吃惊表情记 an unexpected visit，因为她事先没想到对方会来。|illustration
vote|vote|把 vote 想成每个人把选择投入一个公共决定箱。|人们排成队，前方女子把一张票插进桌上的箱子。|让票从手上落进票箱，就是 vote。vote 可以指投票动作，也可以指投出的一票。|illustration
avocado|avocado|把 avocado 想成粗绿外皮里，藏着黄绿软果肉和一颗大圆核。|碟中果实切成两半，里面浅绿，一侧留着圆褐大核。|黑绿外皮、淡绿肉和圆大核组合起来记 avocado。切开能看见这三层。|illustration
forgive|for · give|give 是给，for 联想放开，把对方从自己的追责绳里放出去。|孩子在散落的花土旁拿着物件，大人没有站远，反而蹲近拥抱。|想象大人接受孩子的道歉，不继续责怪，记 forgive someone。forgive 就是原谅。|illustration
aircraft|air · craft|air 是空中，craft 是交通工具，能在空气中飞行的载具。|一架机翼下带圆发动机的飞机升到跑道上方。|air 是空气，craft 是载具。图中的喷气机是一种 aircraft，这个词可统称能飞行的器具。|illustration
baggage|bag · gage|bag 是包，后面联想一堆装袋装箱的随身旅行物。|旅客在旋转传送带边提起一个大箱，身边还有机场小推车。|把这次出行带的箱包统称 baggage。机场到达后在 baggage claim 提取行李。|illustration
generous|gener · ous|gener 联想产生给出，-ous 表示充足，愿意把自己那份多分出去。|园丁捧着装满蔬菜的大筐隔门递给邻居。|用收到一大篮而不是留给自己的动作记 a generous neighbour。generous 表示肯拿出东西分享。|illustration
flood|flood|把两个 o 想成两大片连起来的积水，水已经漫出原来的边界。|泥水盖住街道，有人坐着皮划艇在房屋之间通过。|本来供车走的街已经能划船，记 a flood。flood 是水漫到正常干燥的地方。|illustration
fox|fox|把 fox 想成尖嘴、立耳、拖着蓬松长尾的野生犬科动物。|红棕色动物从树干后探身，耳朵尖，尾巴大而蓬。|先看尖吻、再看蓬松的大尾巴，记 a fox。图中色泽也能帮你认出是狐狸。|illustration
centigrade|centi · grade|centi 是百，grade 是刻度，用水的冰点到沸点间一百分格记摄氏。|冰水和沸水中各竖着一支温度计，读数落在不同高度。|centi- 提醒「一百」。标准气压下，水的冰点和沸点在 centigrade 温标相隔 100 度。|illustration
typical|typ · ic · al|typ 提示 type 类型，后面尾巴描述能代表这一类的样子。|面包师站在传统炉旁托着圆面包，台上排着同样烤法的几只。|把这些圆面包想成这个店常见的代表款，a typical bakery loaf 就是典型的面包样式。|illustration
geometry|geo · metry|geo 是地，metry 是测量，从量土地联想到研究形状空间。|孩子用圆规在纸上画圆，桌上还摆着三角板和量角器。|用圆规画形、用尺量角，这些对图形的研究属于 geometry。|illustration
repeated|repeat · ed|repeat 是重复，-ed 描述同样事情已经再次出现。|女子握住水龙头把手，下面落下一串水滴，盆面起小圈。|repeat 是再做一次，repeated 描写一次又一次发生。把每一次滴落接起来，记 a repeated sound。|illustration
atmosphere|atmo · sphere|atmo 提示气，sphere 是包围的层，场所仿佛被一种情绪空气包住。|夜里的室内亮着暖灯，几个人围小桌聊天，窗外是城市灯光。|把灯光、谈话和坐得舒展的感觉合起来，可说 a relaxed atmosphere。atmosphere 在此指氛围。|illustration
council|council|把 council 想成多人围桌商议公共事务的正式组织。|人们围着市镇模型讨论，有人抬手示意想发言。|借讨论街道和住宅怎么规划这个场景记 the local council，也就是议决地方事务的议会。|illustration
motivate|motiv · ate|motiv 提示 motive 动机，-ate 是使产生，让行动的发动机启动。|跑道边有人拍掌鼓励，跑者继续向终点带迈步。|旁边的加油声给她继续冲的动力，记 motivate someone to keep going。|illustration
irritation|irritat · ion|irritat 提示 irritate 惹烦，-ion 是累积后的烦躁感。|读书的人双手揉太阳穴，旁边放着摊开的书和手机。|想象读到一半一直被声响分心，越积越烦的感觉就是 irritation。irritate 是使人烦恼。|illustration
pit|pit|把 pit 想成地面被挖走一块，形成向下陷的空间。|园丁带着铲子站在一处挖开的凹地旁，近处堆着翻出的土。|顺着铲子带出的土找到地面缺下去的地方，记 a pit in the ground。|illustration
philosophy|philo · sophy|philo 是爱，sophy 是智慧，喜爱追问最根本的道理。|书开在石台上，一群猫头鹰在书与星图旁，一大一小地站着。|猫头鹰和书借来提示思考，星图提示对世界的追问。philosophy 研究知识、存在和怎样生活等基本问题。|illustration
errand|errand|把 errand 想成从大任务里分出的一个短往返：替人去办一件小事。|顾客从面包柜前接过纸袋，另一手还拿着清单或书册。|想象专程出来买完面包就回家，记 run an errand。errand 是外出处理这样一件小事。|illustration
stunning|stun · ning|stun 是使惊呆，接 -ing 时双写 n，好看得让人愣住。|背包客俯望雪山和深蓝湖水，日落把山脊染成橙色。|想象刚抬眼看到这片景色就站着看了许久，记 a stunning view，形容美得令人惊叹。|illustration
syrup|syrup|把 syrup 想成糖化进水后，浓稠得缓缓拉出一条甜线。|壶口倒出一线金色的稠液，慢慢覆盖煎饼的表层。|凭糖浆流得比水慢又会裹住食物的质地，记 pour syrup over pancakes。|illustration
puff|puff|把 puff 当成嘴唇轻轻爆开的一声“噗”，推出一小团气。|壶嘴冒出短短一团白雾，白团在上方变成圆形。|把连续的蒸汽分成眼前这小团，记 a puff of steam。puff 在这里指短暂吹出的一团。|illustration
trademark|trade · mark|trade 是商业交易，mark 是标记，在商品上标明商业来源。|面包店的人往每个纸袋盖下同一个麦穗图样。|trade 是商业，mark 是标记。用图样识别为同一家面包店的商品，联想 trademark。|illustration
cosmetics|cosmet · ic · s|cosmet 联想修饰容貌，-s 把不同修饰用品收成一组。|梳妆台抽屉里排着彩色粉盒、唇膏和刷具。|按可用来为脸上添色的用途把这些物品归到一起，叫 cosmetics。|illustration
approachable|approach · able|approach 是靠近，-able 是能够，让人敢放心走近交流。|孩子站到桌边，女子放松地托着脸微笑看他。|approach 是走近，-able 表示能做到。图里让孩子敢走上前说话的态度叫 approachable。|illustration
release|re · lease|lease 联想松开，re 联想向外，原来扣住的东西终于解开。|女子在打开的动物笼旁仰头，鸟正展翅飞远。|从关在笼里到能飞出去，这一步就是 release the bird。|illustration
touching|touch · ing|touch 是碰，-ing 表示产生作用，故事轻轻碰到内心柔软处。|孩子拿着心形卡片抱住老人，老人低头相拥。|卡片递出后变成一个拥抱，记 a touching moment，指触动人心的时刻。|illustration
novice|nov · ice|nov 是新，联想刚拿到工具、每一步还要跟着学的人。|陶艺老师从背后帮学员扶住泥坯，两人的手都在转盘边。|还得有人帮着把手放稳时，可说 She is a novice at pottery。novice 指才入门的人。|illustration
decent|decent|把 decent 想成质量刻度已过合格线，拿出来也不寒酸。|旅客在干净的客房里站着，床铺整齐，窗外能看见城市。|用整洁、住起来还不错的房间记 a decent room。decent 在这里是体面、尚好的。|illustration
nursery|nurs · ery|nurs 提示 nurse 照料，-ery 是场所，把幼小孩子安置在有人照料的地方。|成人坐在地毯上，几名幼儿围着积木和玩具。|一边有人照看，一边有适合小孩子的玩具，记 a children’s nursery。|illustration
scholar|schol · ar|schol 提示 school 学问，-ar 是人，把学习推向深入研究。|研究者伏在画有植物的大册子上，用放大镜看一处细节。|借反复查资料、看细节的工作记 a scholar，就是做学术研究的人。|illustration
rally|rally|把 rally 想成散在各处的人被同一个诉求召到广场。|户外许多人聚在台前，有人举起手，台上的人伸手发言。|把零散的人聚到同一地点公开表达诉求，就得到 a public rally。|illustration
consistency|con · sist · ency|con 是一起，sist 是站，-ency 是状态，前后表现始终站在同一条线上。|烤盘并排，上面的面包一个个颜色和大小相近。|从第一盘看到最后一盘，品质保持相近，记 consistency in baking。|illustration
optimism|optim · ism|optim 提示最好，-ism 是倾向，遇事先看仍可能变好的方向。|园丁在雨后泥地里继续种植，远处的太阳透出乌云。|用泥地和重新见光的天空联想，即使目前不顺，也期待好转。optimism 是这种乐观。|illustration
principle|princip · le|princip 提示首先最根本，联想每次决策都要回到的那条底线。|店员递找零，顾客把一些钱送回去。|想象多找了钱，他仍照诚实的准则退回去。a principle 是指导做法的原则。|illustration
bouquet|bouquet|把 bouquet 想成花店把不同花茎握在一起，扎成可送人的一束。|女子举着多种鲜花，花杆收在一起并扎着一条带。|沿花头看到一根系带把多枝合起来，记 a bouquet of flowers。|illustration
implement|implement|把 implement 想成把墙上的方案拿下来，放进工具和行动里。|园丁带着划分地块的图，在菜畦里按位置栽种。|把纸上的计划真正落到每一畦，记 implement the plan，也就是实施。|illustration
ensure|en · sure|sure 是确定，en- 是使成为，把结果从也许推到有保障。|大人查看小骑手下巴处的头盔扣，两辆车停在旁边。|用检查扣牢来保证头盔能戴稳，记 ensure the helmet is secure。|illustration
species|species|把 species 想成自然分类树上一张具体的物种名牌。|观察者拿放大镜看花间几种不同花纹的蝴蝶。|按共同特征区分并识别蝴蝶，可以用 identify a species。species 指生物分类中的物种。|illustration
extent|ex · tent|ex 是向外，tent 联想伸展，一块布向外摊开到底有多大。|水从橱柜下面漫到整片厨房，人物站着打量。|沿原先漏点看到积水已经扩到哪里，问 the extent of the flooding，就是问影响的范围。|illustration
claw|claw|把 claw 想成脚趾末端伸出的弯钩，能抓住树皮或猎物。|猫抬爪按着绳柱，几根弯尖从趾头伸出来。|看能勾住绳纤维的弯钩状尖端，每根就是 a claw。|illustration
dawn|dawn|把 dawn 想成黑夜边缘裂开的一道亮线。|帐篷外的人望向山边刚出现的浅金色光带。|夜色正退而太阳还低，记 at dawn，就是黎明时。|illustration
transparent|trans · par · ent|trans 是穿过，par 联想出现，-ent 表示特性，隔着材料也能看见后面。|玻璃碗装了水，孩子隔着碗壁仍能看见橙子。|用视线能穿过去这一点记 transparent，透明的玻璃让里面的果子可见。|illustration
upbringing|up · bring · ing|bring 是带，up 是长大，把孩子一路带到能独立生活。|大人坐在孩子身边，和他们一起做家务或分食物。|bring up 是养育。日常怎样教孩子做事、相处，经年累月就是他们的 upbringing。|illustration
calory|calor · y|calor 提示热，把食物提供的能量想成加进身体的小热量格。|火焰加热容器里的水，温度计立在旁边。|把火给水的热想成可以度量的能量，记 calory 指卡路里，现代常写 calorie。|illustration
subheading|sub · head · ing|sub 是下一级，heading 是标题，大标题下面再立一块小路牌。|文件夹里分着几张有彩色标签的小页。|sub- 表示下一级，heading 是标题。把每个标签当作大标题下的分段名，就是 subheading。|illustration
handful|hand · ful|hand 是手，-ful 是满一份，把手掌装满算一次。|一只手托着少量坚果，正要撒进碗里。|hand 是手，-ful 表示装满。把一手能抓住的量记作 a handful of nuts。|illustration
derive|de · rive|rive 联想 river 河，把收获沿支流追回原来的水源。|养蜂人戴面罩举起蜂巢板，下方摆着收集好的蜂蜜。|从装瓶的蜜回到蜂巢这个来源，记 We derive honey from honeycombs。derive from 可以表示从某处获得。|illustration
fellow|fellow|把 fellow 想成胸前贴着同款队徽、和自己在同一组的人。|两位带旅行箱的人共撑一把伞，身旁是停靠的列车。|如果他们同走这一程，就可以把另一人称作 a fellow traveller，同行的旅客。|illustration
drip|drip|把 drip 当作水珠从高处一颗颗落下的轻声。|水龙头嘴下吊着一滴水，下面水面有一圈波纹。|盯着第一滴落下，再等下一滴，记 The tap is dripping。drip 即滴落。|illustration
shallow|shallow|把 shallow 想成水面下面很快就能碰到的底。|小孩踝部没进水，脚下的石头透过水仍能看清。|从水面到河底的距离很小，记 shallow water。shallow 就是浅的。|illustration
wink|wink|把 wink 想成两扇眼窗只合上一扇，再迅速打开。|成人用手靠在脸旁，笑着对桌对面的孩子眨一只眼。|只合一边眼皮来暗示有默契，这个动作就是 wink。|illustration
graze|graze|把 graze 和 grass 草联在一起，牛低头一路把草尖啃短。|几只羊垂着头，把嘴凑近草地。|想象走几步便在地上吃草，记 Sheep graze in the field。|illustration
emerge|e · merge|e 联想向外，merge 联想从混在一起的背景里分出清楚身影。|兔子从草窠下的黑洞探出头，身子正向亮处出来。|沿它从原来不可见到露出来的路线记 emerge from a hole。|illustration
humble|humble|把 humble 想成即使站上高台，也愿弯下身听别人说话。|得奖者拿着杯却把手指向身边同伴，同伴在拍手。|把功劳也分给别人，记 stay humble after winning。humble 表示谦逊。|illustration
administration|ad · ministr · ation|ministr 联想服务管理，-ation 是组织过程，把事情排成能运转的秩序。|桌前有人抱着文件，其他职员也在整理成排资料夹。|把收材料、分类、安排人办理看成一整套事务，记 office administration。|illustration
alcoholism|alcohol · ism|alcohol 是酒精，-ism 在这里指依赖问题，生活被饮酒牵住。|桌上有酒杯，男子头低着、伸手靠近杯子。|借这幅图理解长期难以控制饮酒的情况叫 alcoholism。单次喝酒的画面只是记忆线索。|illustration
hopeful|hope · ful|hope 是希望，-ful 是充满，心里给好结果留着亮光。|女子撑脸看着花盆里一点新芽，表情比担忧更像期待。|hope 是希望，-ful 表示充满。看到苗冒出来便期待它长大，可说 She is hopeful。|illustration
clarinet|clarin · et|把 clarinet 想成黑色细管配一片簧片，手指在银色键上跳动。|女子把黑色长管的吹嘴含在嘴边，手指按住银键。|从靠近嘴的单簧吹嘴顺着直管看到张开的末端，记 play the clarinet。|illustration
dove|dove|把 dove 想成和平画面里衔橄榄枝的白鸽。|白鸟站在石墙端头，抬头衔着一小根叶枝。|用白羽和橄榄枝的传统形象记 a dove。dove 可指鸽子。|illustration
rewarding|reward · ing|reward 是回报，-ing 描述能带来成就满足的事情。|小孩在池里朝前划水，后面的老师微笑并拍手。|看到孩子终于学会划水，老师觉得付出值得，可以说 Teaching is rewarding。|illustration
forbid|for · bid|bid 联想发出命令，for 联想挡在前面，一声命令把行动挡住。|展柜边工作人员抬起手，阻挡来客伸手碰雕像。|借抬掌示意停下想 The museum forbids visitors to touch the sculpture。forbid 是禁止。|illustration
superior|super · ior|super 是在上面，-ior 表比较，把品质放到更高一档。|雨中一把伞仍撑得稳，另一把已被风吹翻。|拿两把比挡雨和抗风的效果，可以说 The yellow umbrella is superior in strong winds。|illustration
astonishment|astonish · ment|astonish 是使惊讶，-ment 是被惊住后那一刻的感觉。|魔术师举着突然出现的一大片花，旁边孩子向后仰、张嘴看。|把不可思议的花束和孩子表情合在一起，记 stare in astonishment。|illustration
leak|leak|把 leak 想成容器外壁多出一条细口，里面的东西偷偷跑出去。|水槽下面管子滴水，蓝桶在滴落处接水。|顺着水从原来封闭的管里跑出来，记 a leak in the pipe。|illustration
modification|modific · ation|modific 提示 modify 修改，-ation 指在原样基础上作调整。|工人扶住旧椅背加工，地上摆着新布和拆下来的部件。|想象在现有椅上改个座面而非重新做椅，换掉的一处就是 a modification。|illustration
auction|auction|把 auction 想成同一件物品前，出价牌一次比一次举得高。|台上的人举着槌，观众朝一件花瓶举手。|把举手看成轮流报更高的价，价最高的人买到，图中就是 an auction。|illustration
blade|blade|把 blade 想成刀具真正接触物品、带着锋利刃口的薄硬部分。|菜刀斜在案板上，金属刃前有刚切下来的胡萝卜片。|沿手柄找到真正能切进菜里的金属部位，记 the blade of a knife。|illustration
stubborn|stub · born|stub 是树桩，born 联想天生，像生来就是扎死在原地的桩。|门外下雪，成人举起厚外套，孩子叉臂扭开身体。|看有理由穿暖仍不改主意的姿势，记 stubborn，形容固执。|illustration
armour|arm · our|arm 联想到武装，our 联想护住我们，给身体套一层硬保护。|展厅里人形架上是从头盔到腿都覆盖的成套金属护具。|沿胸甲和腿甲看防护覆盖了身体哪些地方，整套叫 armour。|illustration
buck|buck|把 buck 想成朋友聊天时随口说的一美元，不是正式账目用语。|市集顾客从钱包里拿钱，摊主在等着收款。|借讨价时说 It costs five bucks，记 buck 是美元的口语说法。|illustration
torture|tort · ure|tort 联想扭曲，-ure 联想折磨状态，痛苦把身体和心都拧紧。|候诊室的人坐着望向墙上的钟，旁边的门还关着。|借等得煎熬的夸张说法 Waiting was torture。torture 也有酷刑的本义，这句用它表示折磨。|illustration
sufficient|suf · fic · ient|fic 联想做成，suf 联想托住，资源足够托着事情完成。|家人围桌用餐，有人端来一盘菜，桌上已经有多盘。|假设每个人都能分到足量，There is sufficient food for everyone。sufficient 表示足以满足需要。|illustration
capsule|caps · ule|caps 联想小盒，-ule 是小，把药装进小小可吞的外壳。|一只手拿着两色药丸，杯旁另一粒已经分成两半。|看能装住药粉的小外壳，记 take a capsule with water。|illustration
comprehension|com · prehens · ion|com 是一起，prehens 是抓住，-ion 是状态，把散开的意思整体抓牢。|孩子看大人挪动拼板里的形状，自己的小板也已拼成图案。|理解为什么这块要朝这一边才拼得上，就是 comprehension。comprehend 表示理解。|illustration
slogan|slogan|把 slogan 想成把长长主张压成一句，大家可以一起喊。|活动现场有人拿喇叭讲话，周围的人同时举手响应。|想象大家反复喊一句短而好记的话，记 a campaign slogan。|illustration
greedy|greed · y|greed 是贪欲，-y 表示带这种心态，已经够还想全拿。|男子已抱着一堆金币，却伸手去拿别人手上的钱。|用越有越想继续拿的动作记 greedy。greedy 表示想占有过多。|illustration
residence|re · sid · ence|sid 是坐下停留，re 联想长期，-ence 指安顿居住的地方。|家人提着包走进亮灯的住宅，孩子和狗跟在旁边。|把进门的这栋建筑看成长期居住的地方，记 a family residence。|illustration
ballroom|ball · room|ball 在此是舞会，room 是房间，专门供舞会使用的大空间。|大厅吊灯照亮宽阔地面，几对人穿礼服旋转跳舞。|ball 在这里是舞会，room 是房间。可让多对舞伴同场跳舞的厅就是 ballroom。|illustration
shaded|shad · ed|shad 提示 shade 遮阴，去掉 e 接 -ed，位置已被遮住阳光。|几个人坐在大树正下方，远处草地亮而椅边很暗。|沿树荫的边缘比较明暗，记 a shaded bench。有遮挡、晒不到直射阳光是 shaded。|illustration
sack|sack|把 sack 想成粗布做的大肚口袋，能塞进许多散装物。|园丁把一只大布袋倾斜，土豆滚到地面。|看一袋能装多少土豆，记 a sack of potatoes。sack 是给这类东西用的大袋。|illustration
soul|soul|把 soul 想成不等于皮肉、却承载一个人精神本质的内在自己。|湖边人坐着抬头，人物胸前升起淡淡的人形光影。|把光影看作精神或内在自我的象征，记 soul 可以指灵魂。|illustration
crystal|crystal|把 crystal 想成内部微粒排得有规律，外面显出整齐棱面的石块。|放大镜下能见到透明小颗粒的平直面和整齐棱角。|借放大的平面和棱角认 crystal 是晶体，如 a salt crystal。|illustration
abundant|abund · ant|abund 联想漫出来，-ant 表示状态，数量多得容器快装不下。|几株果树满枝是果，地上还放着几筐已摘下的。|看篮子已经装满、树上仍有很多，记 abundant fruit。abundant 表示数量丰富。|illustration
beneath|be · neath|neath 提示下方，联想被上面的东西遮住、位置更低。|全家在桌旁吃饭，猫卧在桌面以下的地毯上。|把视线从桌面移到猫贴着的地面，The cat is beneath the table。|illustration
bear|bear|用熊 bear 作画面钩子，想象一头熊肩上扛着沉重负担。|女子坐在转着的风扇旁，两手捂耳，皱着眉。|如果响声让她实在受不了，可说 She can’t bear the noise。bear 在这里意为忍受。|illustration
modest|modest|把 modest 想成获得掌声也不把自己说得特别大。|运动员站在队友中间，收到赞许时向一旁的队友伸手。|借把肯定也归给队友的样子记 modest，指不夸耀自己的成绩。|illustration
activated|activ · ated|activ 提示 active 活跃，-ated 表示使它进入运行状态。|猫经过门廊时，灯在暗处亮起并照到台阶。|设想是动作感应触发了门灯，The motion activated the light。activate 是启动，activated 是它的过去式。|illustration
landscape|land · scape|land 是陆地，scape 联想整体视野，把一片地貌装进一眼。|从高岩往下能看见树林、湖、弯曲河谷和远处雪山。|把几种地形放到同一个远眺画面，记 a mountain landscape。|illustration
videotape|video · tape|video 是影像，tape 是磁带，把活动画面留在带上。|有人把带轮的盒子放入电视下的机器，屏幕上有家庭影像。|video 是影像，tape 是磁带。把录着影像的磁带装到机器回放，就是播放 videotape。|illustration
houseboat|house · boat|house 是房子，boat 是船，把能住的房屋放到水上船体。|湖中船体上有窗和门，像一间小屋，停在岸不远处。|house 是住所，boat 是船。窗、门和下面浮着的船身合为 houseboat。|illustration
moped|mo · ped|mo 提示 motor 马达，ped 提示 pedal 踏板，用两种线索拼出轻便小车。|戴头盔的人骑沿湖小路的双轮车，车架下可见小型动力装置。|用类似自行车的轻车架和发动机记 moped，也就是轻便摩托车。|illustration
hopeless|hope · less|hope 是希望，-less 是缺少，心里的亮点看起来都熄灭了。|海浪已经拍到低低的沙堡，小孩坐在旁边看。|hope 是希望，-less 表示没有。若下一波水一定会打散城堡，It’s hopeless to save it。|illustration
anonymous|an · onym · ous|an- 是无，onym 是名字，-ous 表示状态，把署名处留白。|门边只伸进一只手递来纸条，坐在桌前的人没有看见递者脸。|假设纸条上也没有署名，记 an anonymous note。anonymous 表示身份或姓名不公开。|illustration
ally|ally|把 ally 想成两边原本各站一处，为共同目标握手并肩。|两人面对同一阵风并肩抓紧挡风板，后方植物也被吹斜。|在同一个难处里一起用力的一方就是 an ally。ally 是合作互助的人或团体。|illustration
civilian|civil · ian|civil 联想普通公民事务，-ian 是人，与军事身份分开。|水边救援人员在船上伸手，来登船的一家人穿普通外衣。|从执行救援任务的一方转向等待撤离的居民，civilian 在这里指平民。|illustration
truthful|truth · ful|truth 是真实，-ful 是充满，话语里尽量不混入虚假。|成人蹲下来听，一个孩子拿着球，地上有碰碎的物品。|假设他说实话承认球打碎了物品，可以说 He was truthful about it。truthful 表示诚实。|illustration
boarding school|boarding school|boarding 联想膳宿，school 是学校，读书和晚上住下都在校园。|学生穿着校服在床边整理箱子，门内可见一排书桌。|board 可与膳宿有关。住在学校的宿舍、白天在校上课，便是 boarding school 的生活。|illustration
low-risk|low- · risk|low 是低，risk 是风险，仪表上的危险指针在低位。|戴头盔的孩子在平直小路骑车，成人在身边同行。|用头盔、平路和陪同把受伤的可能性降小。low-risk 形容风险较低。|illustration
accelerate|ac · celer · ate|celer 是快，ac 加强，-ate 表示使变得，把速度旋钮向上拧。|骑手前倾用力踩踏，围巾向后飞，车沿空路前移。|让这一幕从慢速变成更快，记 The bicycle accelerates。accelerate 表示加速。|illustration
ineffective|in · effect · ive|effective 是有效，in- 否定，努力没能推到想要的结果。|水龙头仍在往下流水，人物用抹布擦已漫开的水。|水源没关时继续擦会赶不上涌进来的水，This method is ineffective。effective 是有效，in- 表示否定。|illustration
bunk|bunk|把 bunk 想成卧铺车厢里上下叠放的一格睡觉位置。|狭窄车厢中两个床铺叠放，一人正沿扶架往上爬。|用在有限空间垂直叠出睡位来记 the upper bunk，也就是上铺。|illustration
labor|labor|把 labor 想成时间精力真正落到生产和服务上的付出。|两人弯腰合力抬石板，面前铺出的路还剩一段。|用肩背和胳膊共同承担的费力感记 manual labor，体力劳动。|illustration
naive|naive|把 naive 想成一张还没画上风险地图的白纸。|小盆里还只有一点东西，人物已经想着结满果的大树。|假设她以为刚种下明天就结果，这样忽视过程的期待可说 naive，天真。|illustration
negotiate|negoti · ate|把 negotiate 想成双方各拖一条条件绳，来回调整到能打同一个结。|两人隔着桌谈话，桌上有资料和计算器，后方摆着一张沙发。|把要买的沙发、价格和双方开的条件来回对照，记 negotiate the price。|illustration
troop|troop|把 troop 想成一组组士兵按编制站进同一支队伍。|洪水旁一辆军绿色车辆打开，几名穿同样制服的人卸下物资。|用在人群中协作执行任务的这一小队记 a troop。troop 可指一队士兵。|illustration
steady|stead · y|stead 联想站稳，-y 表示状态，不忽高忽低地晃动。|徒步者一脚一脚沿窄坡走，脚印沿路径分布。|借步伐一直匀稳向前，记 walk at a steady pace。steady 指稳定。|illustration
cubic|cub · ic|cub 提示 cube 立方体，去掉 e 接 -ic，用三个方向量空间。|鱼缸棱角清楚，顶面和侧面看起来是相同大小的方形。|cube 是立方体，cubic 可描写立方的形状或量。图里可记 a cubic tank。|illustration
lord|lord|把 lord 放到封建庄园画面里，他拥有领地并有相应贵族地位。|穿礼服披斗篷的人站在城堡门前，另一人弯身行礼。|把这位受礼的人想成城堡领主，记 a medieval lord。|illustration
resort|resort|把 resort 想成旅行地图上让人停下来玩住休息的一处大圆点。|海边泳池旁摆着一排躺椅，后方是棕榈树和住宿屋。|把住宿、游泳和休息集中到同一旅游地，记 a beach resort。|illustration
warranty|warrant · y|warrant 是保证，-y 是书面承诺，把维修责任写到产品旁。|顾客和店员把单据拿到装小家电的柜台上。|假设单据写着期限内坏了可修或换，这项保证叫 warranty。|illustration
ignorance|ignor · ance|ignor 联想不知道，-ance 是状态，知识地图上有一大片空白。|人用大量水浇仙人掌，地上积水，旁边的人向他摆手。|想象根本不知道这种植物不耐积水，可说 ignorance about cactus care。ignorance 表示缺少相关知识。|illustration
banker|bank · er|bank 是银行，-er 是从事相关业务的人。|西装男子坐到有账册和钱币的桌后，面向两位来客。|借顾客找他办大笔存贷业务的场合记 a banker，银行从业者或银行家。|illustration
affection|af · fect · ion|fect 联想心里被触动，-ion 是留下的暖意，对人有亲切依恋。|老人坐在沙发上把孩子搂在怀里，两人面颊贴近。|用拥抱和靠近表现的爱意记 show affection。|illustration
outlook|out · look|out 是向外，look 是看，从自己的窗口怎样望向世界。|野餐者一边看着乌云，另一人抬头朝亮起来的天空。|同一场阵雨，有人只担心中断，有人期待放晴。a hopeful outlook 是对情况的乐观看法。|illustration
auto|auto|auto 提示自行，联想不靠马拉、依靠动力自己行驶的车。|修理工站在轿车打开的引擎盖下察看，墙边摆着工具。|用 auto repair 联想到修的是哪种车。auto 是汽车的简短说法。|illustration
tiptoe|tip · toe|tip 是尖端，toe 是脚趾，把重量放到脚趾尖。|夜里有人抬起脚跟走过婴儿床旁，床上的孩子仍睡着。|tip 是尖端，toe 是脚趾。让脚尖先着地、脚跟抬起走，就是 tiptoe。|illustration
indication|indic · ation|indic 提示 indicate 指出，-ation 是指向某事的信号。|背包客面对浓黑的云，已拿出黄色雨衣。|看云怎样让人推测接下来有雨，记 an indication of rain，就是下雨的迹象。|illustration
moss|moss|把 moss 想成潮湿石面上贴着的一层细小绿绒。|溪边圆石大半覆着连片绿色绒垫，水在旁边流过。|用贴着湿石长成一片的绿色植物认 moss，苔藓。|illustration
acceptance|accept · ance|accept 是接受，-ance 是点头接纳的结果或状态。|女子伸手接过男子递来的一件礼物，两人面对面。|accept 是接纳，-ance 形成名词。礼物从递出到对方愿意收下，便是 acceptance。|illustration
arms|arm · s|arm 联想武装，-s 把各类用于战斗的装备汇在一起。|玻璃展柜立着多种历史兵器，有长杆和不同形状的锋端。|把目光停在展馆的历史藏品上，可用 historic arms 概括展出的旧武器。arms 在这里用复数。|illustration
inflation|in · flat · ion|flat 联想 flate 充气，in 是往里，-ion 是胀起的状态，价格像气球变大。|顾客在市场摊位把钱递向卖菜的人，篮里只装了一些食品。|设想过段时间花同样的钱买到的蔬菜少了，而许多商品都涨价，便能理解 inflation。|illustration
interpreter|interpret · er|interpret 是解释或口译，-er 是人，让两种语言当场接通。|诊室里两人分坐，站在中间的人侧向他们说话。|借三人的位置想，她把医生的话用患者懂的语言立即说出来。这位 interpreter 是口译员。|illustration
spear|spear|把 spear 想成长杆顶端装一枚尖头，手握后可刺向远一点的目标。|玻璃展柜里横放有尖头的古代长杆兵器。|用展柜标签 an ancient spear 认出这是一支古代长矛。|illustration
sob|sob|把 sob 想成哭声被一口气一口气打断，胸口也跟着抽动。|孩子在长椅上捂脸，肩膀缩起，大人拿着纸巾蹲近。|想象哭声断断续续还带喘息，记 sob。sob 指抽泣。|illustration
draft|draft|把 draft 想成字已落到纸上，但旁边还留满可以修改的箭头。|桌上有揉皱的纸，女子拿着画到一半的设计图思考。|把手里这张还能改的初稿记成 a draft。完成前可以修改多次。|illustration
mileage|mile · age|mile 是英里，-age 是累计量，车轮每转一程就往里加。|汽车停在路边，前方连续弯道通向很远的山谷。|用行驶了多少英里来记录旅程，记 mileage。旧车里程也可用 the car’s mileage 表示。|illustration
jaw|jaw|把 jaw 想成让嘴能开合、托住牙齿的骨性支架。|医生拿骷髅模型，指向可以张开的下颌。|跟着手指找口腔底下托住下排牙的骨头，记 the lower jaw。|illustration
rear|rear|把 rear 想成车头指向前进时，离车头最远的尾部。|厢式车的尾门朝我们打开，一人弯腰取里头的箱子。|从驾驶位沿车身看到另一端，货厢能打开的尾部是 the rear of the van。|illustration
vegan|veg · an|veg 提示蔬菜，-an 是人，把选择扩到不使用动物来源食物。|女子叉取蔬菜，面前另一道盘里有肉。|借选植物食物的情形记 a vegan。vegan 不吃任何动物来源的食物，包括蛋奶。|illustration
seal|seal|把 seal 想成开口周围压上一道完整边线，不留漏出去的缝。|两手一起压住透明盒盖的扣槽，使盒盖紧贴着盒沿。|看盖子压紧后液体难以漏出，记 seal the container。|illustration
agricultural|agri · cultur · al|agri 是田地，cultur 是耕作培育，-al 表示相关。|一人在作物间察看，另一人开拖拉机穿过农田。|agriculture 是农业，-al 形容与农业有关。图中用到的拖拉机是 agricultural equipment。|illustration
islam|islam|把 Islam 与穆斯林信仰、清真寺及《古兰经》连成一组识别线索。|室内有穹顶和拱廊，一排礼拜者面朝同一方向站着。|用清真寺和集体礼拜联想 Islam，指伊斯兰教。|illustration
tow|tow|把 tow 想成两车之间接上一根牵引线，前车拉后车走。|橙色拖车和后面小车连在一起，沿湖边道路走。|前车用连接件牵着后车移动，记 tow a car。tow 指拖引。|illustration
supervisor|super · vis · or|super 是上方，vis 是看，-or 是人，从整体上查看工作。|工坊里一人站在学员旁查看，他的手指向正在做的椅子。|super- 在上方，vise 与看有关。站在旁边指导和检查工作的，可以是 supervisor。|illustration
repeatedly|repeat · ed · ly|repeat 是重复，-edly 让同样动作一次又一次出现。|来访者站在蓝门前手抬起，拳边的线条表示敲动。|用门内一直没人应答、同一动作做多次来记 knock repeatedly。|illustration
unsuitable|un · suit · able|suitable 是合适，un- 把匹配关系否定。|徒步者赤脚踩在雪地上，裤脚卷高，身后是雪山。|suitable 是适合，un- 表示相反。光脚与雪路不相配，记 unsuitable for snowy conditions。|illustration
positively|positive · ly|positive 是积极肯定，-ly 表示带着这种态度行动。|一人举着建筑模型给同伴看，同伴微笑着仔细听。|如果见到模型给出赞赏，可以说 She responded positively。positively 表示以积极方式回应。|illustration
plot|plot|把 plot 想成故事骨架上，一个事件牵出下一个事件的线。|女子面前有一条连续图带，图里不同人物在山林做不同事情。|把每处当一个事件，并按前后因果连接为故事的 plot。|illustration
adoption|ad · opt · ion|opt 是选择，ad 是朝向，-ion 是结果，选中了就正式拿来用。|食铺女子一手持平板，一手碰着原先使用的工具或册子。|借她改用平板收单来记 the adoption of a new system，指开始采纳并使用新办法。|illustration
evidence|e · vid · ence|vid 是看见，e 联想显露，-ence 是材料，让判断有可核验的依据。|检查者蹲在窗前地板上，放大镜对着从窗边延入的脚印。|这一串脚印能支持「有人从窗边进来」的推断，记 evidence 指可用来支持判断的证据。|illustration
stitch|stitch|把 stitch 想成针穿过去又回来，在线与布之间留下一个小连接。|双手拉针线缝深蓝布，原先的开口已有几道浅线牵住。|看线穿过去再从另一侧出来，每一道形成一个 stitch。|illustration
largely|large · ly|large 是大，-ly 让比例的大部分占据判断。|藤篮中的苹果以红色为主，间着少数绿苹果。|用大部分是红色的情形记 The apples are largely red。largely 表示主要地。|illustration
faith|faith|把 faith 想成眼前路还没看全，心里仍握着一根相信的线。|孩子从石边跳出，下方成人张开两臂接他。|孩子敢跳是相信大人会接住，记 have faith in someone，也就是信任某人。|illustration
energetic|energet · ic|energet 提示 energy 能量，-ic 表示具有，像电量总在高位。|孩子跃起来伸臂够球，双腿弯开，旁人坐椅上看。|energy 是精力，-etic 构成形容词。用仍能用力跳起的样子记 energetic。|illustration
drastic|drast · ic|把 drastic 想成调节旋钮不挪一点，而一下转过很大一段。|理发椅旁落了一整堆长发，顾客镜中的头发已经变短。|从很长一下变很短是 a drastic change。drastic 强调变化幅度很大。|illustration
sword|sword|把 sword 想成一段长金属刃加握柄，手握挥动便能劈刺。|博物馆中一件长刃带护手的旧兵器摆在绒垫和玻璃下。|在展柜说明里认 a sword 是一把剑。绒垫和隔着玻璃的陈列给出识别情境。|illustration
tolerate|toler · ate|toler 联想承受，-ate 是行动，不舒服但先不排除它。|餐桌边男子发出声音或动作，旁边女子托脸侧望他。|想象她虽不喜欢那声音但仍让谈话继续，She tolerates the noise。tolerate 指容忍。|illustration
imitate|imit · ate|imit 联想照着样子，-ate 是做，先看别人再按同样方式来。|幼童站在成人旁边，同样把一条手臂抬过头。|从成人的姿势到孩子照着做，记 imitate the movement。imitate 就是模仿。|illustration
soundtrack|sound · track|sound 是声音，track 是轨道，把声音铺到影像旁的一条轨上。|大屏幕放映海浪画面，前方的乐队在指挥下演奏。|想象海浪这段配的是乐池奏的背景音乐，整部影片的伴音可叫 soundtrack。|illustration
wound|wound|把 wound 想成身体保护层破开，留下可见损伤口。|医护人员扶住孩子的腿，正在膝盖附近包扎。|透过包扎的位置想里面的伤口，记 clean a wound。wound 作名词指伤口。|illustration
overflow|over · flow|over 是超过，flow 是流动，流过容器最高那条线。|浴缸里的水从缸边瀑布似地倾下，地面已经积水。|over 是越过，flow 是流。水继续越过容器上缘就是 overflow。|illustration
terror|terr · or|terr 提示极度恐惧，想象普通害怕被放大到满屏。|女子睁大眼睛靠在床上，紧紧抓起被子，窗外是黑夜。|用缩在被子内、心里吓得厉害的状态记 stare in terror。terror 指强烈恐惧。|illustration
feeding|feed · ing|feed 是喂食，-ing 把给食物的过程展开。|女子把容器里的食物倒进盆，几只小狗聚过来。|feed 是给吃的，feeding 指把食物送到小狗碗里、让它们进食这个过程。|illustration
progressive|pro · gress · ive|pro 是向前，gress 是行进，-ive 是倾向，愿推动改变往前走。|楼梯旁新设坡道，轮椅使用者沿坡道进门。|用改善无障碍通行的政策联想 a progressive change，即让制度或条件向更包容方向进步的改变。|illustration
approach|ap · proach|proach 联想靠近，ap 联想朝向，想解决问题就先选从哪边接近。|孩子给小桥搭出两组方块柱，再把一块板跨放到顶端。|他先造支点再盖桥面，这样解决拼搭问题的做法就是 an approach。|illustration
angle|angle|把 angle 想成两条直线从同一点向不同方向张开的口。|女孩握两根可以张合的条，把一端都对准中间的量角处。|从两条边共用一个端点向外张开的大小来理解 angle。量角器能量出这个角。|illustration
occasionally|occasion · al · ly|occasion 是某次，后面的尾巴让事情只在个别时刻出现。|公园小道分岔，一边是平时散步的路，另一边有个摊点。|想象他多数时候直走，偶尔拐去买东西，He occasionally stops at the stall。|illustration
persuasive|persuas · ive|persuas 提示 persuade 说服，-ive 表示具有这种作用。|讲解者指着桌上模型，几个人围坐顺手势看。|若讲者用模型和理由说服别人相信方案可行，这就是 a persuasive presentation。|illustration
pointless|point · less|point 是要点或目的，-less 是没有，箭飞出去却没有靶。|大雨中，人拿着水壶往已经湿透的盆栽上浇。|水已经足够，继续浇对它没有帮助，记 It’s pointless to water the plant now。|illustration
tighten|tight · en|tight 是紧，-en 是使变成，把松动处收紧。|女子蹲在自行车轮旁，用工具转动轮轴附近的小件。|tight 表示紧，加 -en 可表示使变紧。转到零件不再松动就是 tighten the nut。|illustration
critical|crit · ic · al|crit 联想到判定关口，后面尾巴描述结果就取决于这一处。|崖顶的人双手拉绳，另一人在岩壁下靠绳支撑。|当安全有赖绳索保持固定时，The rope is critical to safety。critical 在这里是至关重要。|illustration
calf|calf|把 calf 想成牛妈妈旁边还要吃奶的小一号身影。|小牛的身子紧挨大牛的腿，毛发颜色相近。|用母牛和体型小很多的幼牛对照，记 a calf 是小牛。|illustration
uneven|un · even|even 是平整或均匀，un- 否定，水平线变成高低不齐。|路面由高低不同的石块组成，人物抬脚小心避开突起。|even 是平坦，un- 表示相反。让脚感受每一块的不同高度，记 an uneven path。|illustration
hesitation|hesit · ation|hesit 联想停顿，-ation 是状态，脚想往前又收回来。|女子站在紧闭的门前举手，手抬着还没碰到门。|把想敲又暂时停住的一刻定格，记 a moment of hesitation。hesitate 是犹豫的动作。|illustration
taxpayer|tax · pay · er|tax 是税，pay 是支付，-er 是人，把依法应交的一份付出去。|一人把硬币放进容器，旁边有公共道路正在维修。|tax 是税，payer 是付款者。借纳税支持公共设施的比方，记 taxpayer 是纳税人。|illustration
carrier|carri · er|carri 提示 carry 搬运，y 变 i 接 -er，承担运送的一方。|有箱子的送货车停在仓库边，工人把货搬到小车。|carry 是运送，-er 提示承担者。负责把箱子送往另一地的企业就是 carrier。|illustration
moral|mor · al|mor 联想到行为准则，-al 表示相关，用什么判断事情应不应该做。|一人拿着捡到的钱包递向另一人，大伙都注意着交接。|想象他可以私留，仍选择送还，记 a moral choice。moral 形容与是非行为有关。|illustration
drill|drill|把 drill 想成尖头不断旋转，材料中逐渐空出小圆孔。|女子用电工具垂直对准木板，钻尖下有木屑掉落。|从旋转的钻尖和留下的圆孔来记 a drill。这是开孔的工具。|illustration
respectfully|respect · ful · ly|respect 是尊重，-ful 是充满，-ly 表示态度。|来者略微低身，双手方向朝坐着的长者，像在交接物品。|respect 是尊重，-fully 表示带着这种态度。用缓和的姿态记 greet someone respectfully。|illustration
clubhouse|club · house|club 是俱乐部，house 是房屋，成员共同活动的基地。|几名拿球拍的人在运动场旁的房子露台交谈。|club 是俱乐部，house 是房子。打完球后一群会员回去交流的会所就是 clubhouse。|illustration
enclose|en · close|close 是关闭围拢，en- 是使处在其中，在四周合出边界。|小花园四面都有连续木篱笆，花草在篱笆包围内。|用篱笆把花圃从四周围起来，记 enclose the garden with a fence。|illustration
astronomer|astro · nom · er|astro 是星，nom 联想规律，-er 是人，研究星空如何运行。|人坐在天文台内，一架大镜筒对着圆顶开口外的星空。|astro- 与星有关。使用设备研究星体的人叫 astronomer。|illustration
changeable|change · able|change 是变化，-able 是能够，状态很容易换。|同一片山前，一边有雨，另一边有日光从云里照出来。|change 是变化，-able 表示容易或能够。天气很快从一边的样子变成另一边，就是 changeable weather。|illustration
input|in · put|in 是里面，put 是放，把数据或资源放进系统。|工人在机器入口放入材料，成品从另一侧送出。|用入口处先送进去的东西作比方，input 可以是交给系统处理的信息。|illustration
commute|com · mute|mute 联想变换，com 联想反复衔接，在住处与工作地之间切换。|穿通勤衣着的人在站台排队上车，远处是城市高楼。|想象每天早上从住处搭车去办公室，记 commute to work。|illustration
correlation|cor · relat · ion|cor 是共同，relat 是联系，-ion 是关系，两个量的变化常一起出现。|书和硬币分成几组，矮书堆旁是少量硬币，高书堆旁更多。|两种数量往往一起升高，这样的联动就是 correlation。图里用堆的高度作示意。|illustration
filthy|filth · y|filth 是污物，-y 表示满是它，脏到让人不愿碰。|靴底满是泥，室内浅色地砖上踩出大片泥脚印。|看浅色地板被泥弄得脏到发黑，记 a filthy floor。filthy 指很脏。|illustration
fuss|fuss|把 fuss 想成一粒灰落在桌上，却引出全屋人绕着忙。|有人慌张举手，其他人围着地上洒出的一点东西蹲下收拾。|想象一件小事引起太多忙乱，可以说 make a fuss over a spill。|illustration
interpret|interpret|把 interpret 想成在符号与意思之间架桥，不同人可能架出不同桥。|人指着泥地里的脚印说明，另一人顺足迹方向看。|把看见的脚印转化成「有什么走过」的解释，记 interpret a clue。|illustration
literacy|liter · acy|liter 是文字，-acy 是能力状态，既能读懂也能写出。|成人和孩子并排读一本打开的书，另一只手拿笔准备写。|把读懂页面和用笔写字合成一种基本能力，就是 literacy。|illustration
crumble|crumb · le|crumb 是碎屑，-le 联想逐渐变成碎屑，完整东西散开。|手把块状食物捏开，细碎屑正落进碗里。|看一整块变成许多小碎粒，记 crumble the biscuit。|illustration
radish|rad · ish|把 radish 想成叶子下面藏着爽脆的圆或长根。|板上摆着带叶红圆根，切片里面白、外沿红。|把切下来的白芯红边和叶子连起来记 a radish。图里这种是小萝卜。|illustration
enquire|en · quire|quire 是寻求，en 联想进入，把问题送进对方那里求答案。|带箱住客站到前台，抬头向工作人员打听，工作人员指向室内。|借想问还有没有空房来记 enquire about a room。enquire 指询问。|illustration
masterpiece|master · piece|master 是大师，piece 是作品，作品好得能代表大师水平。|展厅中正面一幅大型金框风景画，很多参观者停下看。|可把这一幅看作画家最出色的作品之一，记 a masterpiece 也就是杰作。|illustration
orphan|orphan|把 orphan 想成家庭树上父母位置空缺、需要照护的孩子。|孩子捧着照片站在墓前，旁边有大人蹲着陪他。|借照片和墓前的陪伴联想失去父母的孩子，记 an orphan。|illustration
imaginary|imagin · ary|imagin 提示 imagine 想象，-ary 表示存在于其中。|孩子端茶杯朝一把空椅子说话，头顶的想象图里有小兔子。|从空椅子到心中出现的角色，记 an imaginary friend。imaginary 表示只在想象中。|illustration
suffering|suffer · ing|suffer 是受苦，-ing 把承受痛苦的经历展成一段。|病床上的人盖着被子，医护稳稳扶住他正在抬的手。|suffer 是承受痛苦，suffering 是遭受的痛苦。借护理想 ease someone’s suffering。|illustration
disposable|dis · pos · able|pos 联想放置，dis 联想移开，-able 是可，用完就可处理掉。|女子拿一次性杯走向垃圾桶，一旁还有叠好的新杯。|把用一次就能丢掉的一只杯和准备替换的新杯相连，记 disposable cups。|illustration
bronze|bronze|把 bronze 想成古代器物表面暗金褐色的金属质感。|桌上摆着一件暖褐色、带金属反光的马雕像。|用这种常见的铸造材料来记 a bronze horse。bronze 是青铜，常用于制作雕塑。|illustration
seek|seek|把两个 e 想成四处扫视的双眼，主动找还没到手的东西。|女子在打开引擎盖的车旁，向会修车的人寻求帮助。|从发现车有问题再找知道怎么办的人，记 seek help。seek 表示寻找或寻求。|illustration
triumph|triumph|把 triumph 想成经过重重难关，最后把旗插到高处。|棋盘旁的获胜者把杯高举，其他人围在旁边拍手。|把经过比赛终于获奖的时刻记成 a triumph。triumph 指值得庆祝的胜利。|illustration
effectively|effect · ive · ly|effect 是效果，-ive 是有作用，-ly 让行动真正达到目的。|女子沿一条积灰的地带擦过，已经擦过的地板露出原色。|对照污面和干净的部分，可说 She removed the dirt effectively。effectively 指做法确实达到目的。|illustration
skull|skull|把 skull 想成包住大脑的一层硬盔甲。|教师举起有眼窝和牙齿的骨头模型，旁边立着骨架。|沿整副骨架看到顶端保护脑部的骨，记 a skull。|illustration
opener|open · er|open 是打开，-er 是工具，把封闭容器弄开。|手把金属小工具的边卡住瓶盖，正在用力撬。|open 是打开，-er 指工具。图中可以把瓶盖撬开的叫 a bottle opener。|illustration
suspicion|sus · pici · on|pici 联想看，sus 联想从下打量，观察时心里出现不确定的问号。|成人拿着有盖盒看孩子，孩子把手背到身后。|想象她怀疑有人先拿了饼干，虽还没证实，先有 a suspicion。|illustration
digestion|digest · ion|digest 是消化，-ion 是过程，把大块营养拆成身体可吸收的小份。|人体剖面示意图里，食物从胃向盘绕的肠道走。|沿图想象身体把原先吃下的食物分解吸收，记 digestion。digest 是消化的过程所用的动词。|illustration
dissatisfaction|dis · satisfact · ion|satisfact 提示满足，dis- 是否定，-ion 是未被满足的心情。|顾客皱眉对着盘里的食物，服务员上前听她说明。|satisfaction 指满足，dis- 表示相反。觉得端来的东西没达到期望，就是 dissatisfaction。|illustration
simplicity|simplic · ity|simplic 提示 simple 简单，-ity 是特性，删去多余后结构清楚。|桌上左边是单一用途的水壶，右边则是布满部件的复杂机器。|用几乎不用弄懂什么就能烧水的壶来记 simplicity。simple 形容简单。|illustration
crate|crate|把 crate 想成木条或硬材料拼出的结实运货箱。|门边的木条箱装满红苹果，小推车靠在附近。|看板条让箱子结实可搬，记 a crate of apples。|illustration
sprain|s · prain|prain 借 pain 疼痛作线索，多一步拧偏就疼，锁定关节扭伤。|跑者在不平路上停下，扶住脚踝并抬起另一只手找平衡。|假设落脚滑了一下伤到脚踝，可以说 sprain an ankle。sprain 指扭伤关节。|illustration
mint|mint|把 mint 想成一片清凉绿叶，气味像把呼吸擦亮。|手伸向盆里的绿叶，旁边有放柠檬和叶子的饮料。|用叶片放进饮料后带来的清凉气味来记 mint。|illustration
pail|pail|把 pail 想成带弧形提手、可从井边提起的一小桶。|女孩在户外龙头旁握住铁桶上方的弧形提手。|沿提手找到能接水并拎走的圆桶，记 a pail of water。|illustration
ministry|minist · ry|minist 提示 minister 部长，-ry 联想所属机构，部长所负责的一整部。|几位官员聚在展示公共建筑的模型边看图和讨论。|把负责这些公共事务的政府部门想成 a ministry，如 the Ministry of Education。|illustration
salute|salute|把 salute 想成身体站正，再用规定动作表达敬意。|两名制服人员相对站立，一人举手到帽沿。|看手升到帽沿停一下的动作，记 salute a superior。salute 可指敬礼。|illustration
foul|foul|把 foul 想成恶劣气味一冲出来，人本能地想退远。|垃圾桶敞开，旁边的人一手捂鼻、一手朝桶方向推拒。|用闻到后立刻想退开的反应记 a foul smell。foul 在这里形容恶臭。|illustration
gigantic|gigant · ic|gigant 提示 giant 巨人，-ic 表示像巨人一般大。|一个南瓜几乎把整张饭桌占满，站着的孩子只及它的半高。|用桌和孩子作比例尺说 a gigantic pumpkin。gigantic 表示极其巨大。|illustration
tide|tide|把 tide 想成海岸这条水线按周期来回走。|小船系在海边石阶旁，水面已涨到下面几级台阶。|以石阶为参照，想象海面过一段时间升降，记 the tide。tide 指潮汐。|illustration
past-due|past- · due|past 是过去，due 是到期，付款日已经被时间越过去。|桌上堆满信件，男子打开空瘪的钱包，门外有人等。|due 表示已经到了支付期限，past 再把时间往后推。过了期限仍没付的就是 past-due bills。|illustration
oval|ov · al|ov 提示卵，-al 表示这种外形，把圆轻轻沿一边拉长。|桌上长形餐盘和近乎圆形的小盘并排。|用两只盘作对照，左边的轮廓拉得像蛋形，记 an oval plate。|illustration
cure|cure|把 cure 想成问题源头被解决，病不再继续占着身体。|医生坐在老年患者旁，伸手听他说话并检查。|把咨询之后病最终被治好的结果记成 cure。cure the illness 表示治愈疾病。|illustration
pistol|pistol|把 pistol 想成有短握把、可单手持用的短管枪械。|玻璃展柜中有一件旧式手枪，固定在陈列底座上。|用展品说明 an antique pistol 记住 pistol 指手枪。|illustration
jobless|job · less|job 是工作，-less 是没有，日程里的上班格暂时空着。|穿工作服的人拎着箱子站在锁住的厂门外。|job 是工作，-less 表示没有。图中可联想 become jobless，指失业。|illustration
accounting|account · ing|account 是账目，-ing 是处理账目的系统工作。|桌边人物用计算器核对账本、硬币和成摞单据。|把收到的款和花去的款逐项记入账目，就是 accounting 所做的工作。|illustration
extraordinary|extra · ordinary|ordinary 是普通，extra 是超出，把刻度推过平常范围。|小钢琴手坐在大钢琴一侧，前排听众站起来为他鼓掌。|ordinary 是普通，extra- 有超出之意。借听众起立的反应记 an extraordinary performance。|illustration
overtake|over · take|over 是越过，take 联想占到前方，先赶上再超过。|两人同向骑，前轮位置错开，右边一人已经超过左边。|over 带出越过去的方向，take 在这里提示抢到前面。由后赶到前方可说 overtake another cyclist。|illustration
somewhat|some · what|some 是一些，what 联想程度多少，只多一点不推到极端。|开车的人皱眉紧握方向盘，身旁的乘客相对放松。|借驾驶者稍带紧张的神情练 She looks somewhat nervous。somewhat 表示有一些这种感觉。|illustration
dominant|domin · ant|domin 联想主导，-ant 是状态，在几股力量中占最大话语权。|一棵大树占据全幅中心，周围的小树低了许多。|看树冠占去眼前最大一片，记 the dominant feature。dominant 也可描述在人群或市场里占主导。|illustration
entitle|en · title|title 是名衔或资格，en- 是给予，把资格牌正式交到手中。|访客向入口处的工作人员递出随身票券，旁边是闸杆。|票使持票人有权入场，The ticket entitles you to enter。entitle 强调授予资格或权利。|illustration
slip|slip|把 slip 想成脚底抓地力突然消失，支点从脚下溜走。|杯子倒在地上，湿地上的人物一脚滑出，双臂向外找平衡。|盯住鞋底在湿地上突然滑走的地方，记 slip on a wet floor。|illustration
deepen|deep · en|deep 是深，-en 是使变得，把底部往下挖或理解往里推。|两人靠坐在沙发上谈话，腿前摊着共同看的相册。|deep 是深，-en 使词义发生变化。假设谈过这些回忆后两人更了解彼此，可说 The conversation deepened their friendship。|illustration
infinite|in · finite|finite 是有限，in- 否定，把数字队列尽头的挡板拿掉。|一列相对的镜面让橙衣人物重复出现在越来越远处。|finite 是有限的，in- 表示否定。借镜中好像永远还有一个倒影来记 infinite。|illustration
edition|edit · ion|edit 是编辑，-ion 是一次编辑形成的出版版本。|女子在同一桌边举起两本封面不同的书作对照。|假设同一本作品先后经过重新编辑、印行，拿在两手的是 different editions。edition 指版本。|illustration
struggle|strug · gle|把 struggle 想成手脚都在用力，阻力却让前进很慢。|提着多只购物袋的人弯身上楼，腿在台阶上吃力迈步。|用袋子的重量和台阶的高度记 struggle up the stairs，指一边费力一边努力向上。|illustration
regional|region · al|region 是地区，-al 表示属于，把范围圈在某片区域。|露天摊主在镇上出售本地风貌背景下摆出的奶酪等食品。|region 是地区，-al 表示有关。借地方市场记 regional products，地方特产。|illustration
dependable|depend · able|depend 是依靠，-able 是能够，把重要任务交出去也放心。|一个人上梯擦窗，另一个人在梯脚牢牢扶着。|depend 是依靠，-able 表示能。图中能把安全交托给扶梯的人，可以说 dependable。|illustration
inaccurate|in · accurate|accurate 是准确，in- 是否定，测量线没有对上真正位置。|背包客在湖岸看地图，在现实中的岸线并不容易与纸面对上。|accurate 表示准确，in- 构成否定。假设地图画错岸线，可说 The map is inaccurate。|illustration
fabric|fabric|把 fabric 想成线交织铺开，衣服还没做成前的整片材料。|一匹绿色织物从桌上展平，旁边还有卷起来的几匹布。|看剪刀能沿它裁片、再缝到一起，记 a piece of fabric。fabric 是织成的布料。|illustration
urgently|urgent · ly|urgent 是紧急，-ly 表示事情催着人立刻动起来。|洗衣机向外涌水，人物提桶奔到水边，一只手抬向脸。|水越流越多，事情急得不能等，She urgently needs help。urgently 表示紧急地。|illustration
oral|or · al|or 提示口，-al 表示相关，信息从嘴里说出来而不是落纸。|一人在办公桌一边空手讲述，另一人在面前专注听。|借当面用嘴回答问题的情境记 an oral examination，也就是口试。|illustration
delightful|delight · ful|delight 是喜悦，-ful 表示带来这种感受。|两人坐在花团环绕的桥畔小桌，喝茶聊天。|delight 是愉悦，-ful 带出能带来这种感受。图中的轻松聚会可用 a delightful afternoon 来形容。|illustration
strip|strip|把 strip 想成一整张材料沿窄窄方向剪下一条。|剪刀旁的白纸已经剪成好多窄长小条。|从一整张纸看到被剪下的长而窄的一片，记 a strip of paper。|illustration
subjective|subject · ive|subject 联想观察者自己，-ive 表示由这边出发，判断带着个人感受。|画前两个人分立在两边，边看边想着各自的评价。|同一幅画给不同人不同感受，判断依赖看画者本人，记 subjective taste。|illustration
impossibility|im · possibil · ity|possibil 提示 possible 可能，im- 否定，-ity 指不能成立的状态。|人用力推一张宽沙发，沙发斜嵌在比它窄的门边。|若不拆东西就永远无法挪进去，这种情况可以叫 an impossibility。im- 否定 possible。|illustration
idle|idle|把 idle 想成机器已在场、电源也许开着，却没有接到任务。|一台复古缝纫机摆在桌上，布料叠着，眼前无人操作。|有机器也有布，但暂时没在用，记 The machine is idle。|illustration
institution|institut · ion|institut 联想设立，-ion 是长期设立起来的一套组织。|许多人带包走上台阶，进入一处较大的学校建筑。|用组织、场所和长期教学工作联想 an educational institution。|illustration
basin|basin|把 basin 想成张开的大凹面，水倒进去就汇在中央。|人物用手捧水洗脸，下方是一只盛足水的大圆盆。|从掌里水回溯到接水的圆形容器，记 a wash basin。|illustration
vertical|vertic · al|vertic 联想顶点，-al 表示方向，从地面直指头顶。|人把一根柱子从地面竖起，旁边另一根平放在地。|用平躺和直立对照，沿竖柱从下到上就是 vertical 的方向。|illustration
eastward|east · ward|east 是东，-ward 是朝向，把箭头指向地图右侧。|几位人沿山中道路走向太阳刚升起来的一侧。|east 是东，-ward 提示朝向。顺图里日出方向走，记 head eastward。|illustration
commerce|com · merce|com 是一起，merce 联想商品，货品在人与人之间交易流转。|市场上顾客在选择水果，摊主把商品递出并向来客收款。|把不同商家和顾客之间的一笔笔买卖合起来，记 local commerce。|illustration
appoint|ap · point|point 是点，ap 联想朝向，负责人指一点，把某人点到职位上。|会议室里一人与另一人正式握手，周围同事拍手或观看。|若握手是正式安排新职务，就说 appoint her as chair。appoint 指任命。|illustration
audio-visual|audio- · visual|audio 是听觉，visual 是视觉，让耳朵和眼睛一起接收。|讲解者站在屏幕旁，放映鸟的近景，屏幕两侧架有音箱。|audio 是听到的，visual 是看到的。同时用图像和声音，就是 audio-visual material。|illustration
exhaust|ex · haust|ex 是向外，haust 联想抽取，把精力箱里的能量全部抽出去。|人坐在台阶上垂着手，两边堆了很多搬到这里的箱子。|想象一箱箱抬上楼把体力用尽，Moving the boxes can exhaust you。|illustration
catalogue|cata · logue|logue 联想记录，cata 联想逐项向下，把物品按次序记成册。|女子翻开册子，两页按格排着不同椅子和桌子的图片。|要比较能买的几款，便逐项翻看，有照片和类别的这种商品册叫 catalogue。|illustration
childish|child · ish|child 是孩子，-ish 是像，特指本该成熟却像小孩闹脾气。|游戏桌旁有人抱胳膊背过身，其他人还在举手庆祝。|若因为输一局就闹别扭，可以说 It’s childish to sulk over a game。childish 形容行为幼稚。|illustration
hedge|hedge|把 hedge 想成不用砖头，用一排密枝绿叶砌出的墙。|园丁修剪路旁一整排齐腰且密集连在一起的灌木。|从庭院的一头沿剪齐的叶墙看到另一头，记 trim a hedge。|illustration
pickpocket|pick · pocket|pick 是挑取，pocket 是口袋，专挑别人衣袋里的东西。|拥挤车厢里，帽子下的一人将手伸近前方乘客的衣袋。|pick 有取走的意思，pocket 是衣袋。图书里偷走别人衣袋里物件的人叫 a pickpocket。|illustration
outskirts|out · skirt · s|out 是外侧，skirt 是裙边，城市最外一圈像裙摆边缘。|近处住宅稀疏，周围有草地和田；成片楼群立在远方。|从城市中心的高楼往外移，移到住宅与田边相接的外围，就是 the outskirts。|illustration
disturbing|disturb · ing|disturb 是扰乱，-ing 描述会把心中平静打乱的事。|女子坐在沙发边捂嘴看电视，屏幕上是混乱的水灾景象。|用她由安稳观看变成不安的神情记 disturbing images。disturbing 写引起不安的那一方。|illustration
organ|organ|把 organ 想成身体大团队里各自承担任务的专门部门。|讲解者拿着心脏模型，旁边人体剖面还有肺和消化系统。|心脏能推动血液，每个承担专门功能的身体部位可叫 an organ。|illustration
symphony|sym · phon · y|sym 是共同，phon 是声音，多种乐器的声音共同织成大作品。|指挥面对成排弦乐和其他演奏者，双手抬起给节拍。|想象整支乐队演奏分多个乐章的一部作品，记 perform a symphony。|illustration
defect|de · fect|fect 联想做成，de 联想欠缺，成品里少做好的一处。|女子把杯子拿到眼前察看，目光停在杯口一处。|若杯沿有影响使用的小缺口，那一处就是 a defect。defect 指已有的缺陷。|illustration
variation|vari · ation|vari 是变化，-ation 是变出来的差别，同一主题生出不同样子。|园丁托着一盘西红柿，颜色从黄、绿渐到深红。|vary 表示有变化。颜色或大小一项里面有多种样子，可以说 variation in colour。|illustration
honour|honour|把 honour 想成别人郑重抬起一束光，照向值得尊敬的人。|领奖台上有人低头接受奖牌，旁边运动员鼓掌。|用得到队友和观众认可的时刻记 It’s an honour to receive the medal。honour 表示受到敬重的荣誉。|illustration
deny|deny|把 deny 想成一句说法推到眼前，你明确摇头说并非如此。|空蛋糕盘两边坐着两个孩子，其中一人举起双手。|假设被问是不是自己吃了蛋糕，她回答没吃，可说 She denies eating it。deny 是否认。|illustration
bond|bond|把 bond 想成看不见却很牢的一条系带，连接两个人。|两个孩子头靠着头，共同把一只小狗抱在怀里。|把彼此的亲近想成看不见的纽带，记 a close bond。|illustration
globe|globe|把 globe 想成把平面世界地图重新包成一个球。|孩子用手指点在可转动的蓝色地球仪上。|沿球面一转能看到不同的洲和海洋，这个球形模型就是 globe。|illustration
constantly|constant · ly|constant 是持续不变，-ly 让发生次数连成不停的线。|厨房里的人在灶边搅锅，旁边手机亮起几道提示线。|假设忙着做饭时手机接连不断地响，The phone is constantly ringing。constantly 表示反复不断。|illustration
habitat|habit · at|habit 联想生活习惯，at 是所在，能让动物按本来方式生活的地方。|同一片池边画出芦苇、蛙，水下还有小动物。|用水、岸边和植被提供食物与藏身处的条件记 a pond habitat。|illustration
assessment|assess · ment|assess 是评估，-ment 是检查分析后作出的判断。|修理者蹲在举起的汽车下，拿着工具仔细看轮部。|在修之前检查有没有问题、严重到什么程度，是 an assessment。|illustration
loop|loop|把两个 o 想成线绕出的圆圈，终点又接回起点。|人把一截绳在桌上绕成一整圈，手压在两端相接的地方。|从绳的任一处走一圈回到起点，记 a loop of rope。|illustration
disgrace|dis · grace|grace 联想体面光彩，dis- 把光彩拿走，留下丢脸。|比赛表彰正在进行，一名队员低头垂肩走开。|假设他因比赛中违纪而很丢脸，就可以说 leave in disgrace。disgrace 是失去体面后的耻辱。|illustration
sue|sue|把 sue 想成争议没法私下解决，带着材料走进法院。|法官坐在台上，一方在席前展示图片资料。|如果一方通过法院要求另一方赔偿，就可以说 sue for damages。sue 指提起诉讼。|illustration
electronics|electron · ic · s|electron 是电子，-ics 联想技术领域，用电子器件控制信号与功能。|孩子伏在桌前连接小线路板，有一处元件发出橙色亮光。|用小电路控制灯的场景想 electronics，指涉及电子线路、元件和设备的技术。|illustration
newly|new · ly|new 是新，-ly 把完成时间贴在刚刚那一刻。|一家人来到外观崭新的房子，门前还有搬运人员在忙。|假设房子刚建好，可称 a newly built house。newly 修饰刚完成的动作。|illustration
certainty|certain · ty|certain 是确定，-ty 是状态，把悬着的问号换成稳稳的句号。|女孩面前的风景拼图只差一块，她正把一块移向缺口。|如果试过形状、颜色都吻合，就可说 know with certainty。certainty 指毫无疑问的确定。|illustration
damn|damn|把 damn 想成愤怒批评时落下的重重一锤，语气很强。|观众坐在红椅上把手伸向空台，彼此似在激烈交谈。|若评论者一开口便严厉指责这场演出，可用 damn the performance。damn 用在这种语境语气很重。|illustration
counsellor|counsell · or|counsell 提示 counsel 提供咨询，-or 是人，陪人把难题谈清。|客厅式房间里两人相对坐，一位上身略前倾听另一位说。|借安静而专注的倾听联想 a counsellor，就是提供心理支持或咨询的人。|illustration
marine|mar · ine|mar 是海，-ine 表示相关，把对象放到海洋环境里。|海龟和鱼群从珊瑚之间游过。|把这些生物放回海水、珊瑚礁的环境，记 marine life，海洋生物。|illustration
remedy|re · med · y|med 是医治，re 联想恢复，帮助身体或问题重新回到较好状态。|感冒样的人裹被坐着，另一人把热饮递到他手边。|若用热饮缓解喉咙不舒服，可以记 a home remedy。remedy 是可用来缓解症状或处理问题的办法。|illustration
recognition|re · cogn · ition|re 是再次，cogn 是知道，-ition 是认知过程，熟悉特征重新对上。|人群中有人朝熟悉的方向举手笑，前景的人转过来。|一眼辨出是谁、继而招手的这一步就是 recognition。recognize 是认出。|illustration
additional|add · ition · al|add 是加，-ition 是增加，-al 表示加上来的。|一人将额外一把椅子拉到已摆好座位的餐桌边。|add 是加，additional 描写在原数量上再来的东西。图里新加的是 an additional chair。|illustration
cooperating|co · operat · ing|co 是共同，operat 提示 operate 运作，-ing 是进行中，共同让事情跑起来。|几人立在木篱两边，一人扶板，另一个人在下方装。|一人稳住，另一人固定，他们 are cooperating。cooperate 是合作，-ing 表示合作正在发生。|illustration
overdose|over · dose|over 是超过，dose 是剂量，越过按医嘱规定的量。|天平一端是少量药片，另一端堆满药丸并明显下沉。|over 是超过，dose 是一次用量。超过安全或规定用量就是 an overdose。|illustration
affordable|afford · able|afford 是承担得起，-able 是能够，钱包足以跨过价格门槛。|买菜者在售货人前付款，手上还拿着钱包，篮里有食物。|afford 是付得起，-able 表示可以放在预算内。借日常能负担的食物记 affordable groceries。|illustration
layout|lay · out|lay 是摆放，out 是展开，把各部分摊开排到合适位置。|从上面看到沙发朝向茶几，椅子、地毯各在不同位置。|lay out 指铺开安排，把每件家具放在哪的整体结果就是 room layout。|illustration
slight|slight|把 slight 想成刻度只挪了一小格，不是大幅跳动。|女子举起手机对着光仔细看，屏幕上只有细细一道痕。|要迎着光才看出的磨损，可说 a slight scratch。slight 描写幅度轻微。|illustration
convert|con · vert|vert 是转，con 联想整体，把形式功能转到另一种。|人正把沙发从敞口空间往里移动，屋内还有几样起居家具。|假如原来是车库，现在布置给人休息，就可以说 convert a garage into a living room。|illustration
shipping|ship · ping|ship 是运输，接 -ing 双写 p，把货物运送的工作展开。|码头吊机把货箱吊向大船，甲板上已经码起多只箱。|从岸上装船再运到另一地，整项运输可以叫 shipping。|illustration
grasshopper|grass · hopp · er|grass 是草，hopp 提示 hop 蹦跳，-er 是行动者，在草间跳的虫。|绿色虫子蹬离草叶，后腿比前腿长，弯成两节。|grass 提示草地，hopper 提示跳跃者。看它蹬出长腿扬到空中，就记 grasshopper。|illustration
expire|ex · pire|ex 是向外，pire 联想气息，想象许可的最后一口气呼完。|机场柜台人员看着证件抬手示意暂停，旅客面向他等候。|假如护照已经过有效期，可说 The passport has expired。expire 表示到期失效。|illustration
mold|mold|把 mold 想成先留好空腔，材料灌进去就学会这个形状。|女子将巧克力液沿小格倒入烤盘，旁边是同样形状的成品。|让液体固成小格原有的形状，记 pour it into a mold。mold 是模具。|illustration
gulf|gulf|把 gulf 想成海岸张开一个大口，海水深入陆地怀中。|大范围海水深入陆地，几面岸线由开口处向内包拢。|沿岸线把宽阔的海湾圈出来，可以叫 a gulf。gulf 通常指较大的海湾。|illustration
eternal|etern · al|etern 联想永远，-al 表示状态，把时间线一直拉不封口。|一只透明罩里有火苗，四周同时画着有雪、开花和秋叶的枝条。|把火想象成四季轮换后仍在，记 an eternal flame，用永不熄灭的火象征永恒。|illustration
distinct|dis · tinct|dis 是分开，tinct 联想染色，把两类涂成清楚不同的颜色。|两只碗并排，一只盛白色圆粒，一只盛黑色不规则块。|在颜色和形状上一眼能区别开的两类物件，可称 two distinct groups。|illustration
speculate|spec · ulate|spec 是看，后面联想隔着雾看，只能根据有限线索猜。|两人在干地上看着枯苗，其中一人指向烈日。|看到干土便猜是不是长久日晒，却还没有测量结果，记 speculate about the cause。|illustration
existence|exist · ence|exist 是存在，-ence 是状态，把并非空想这件事变成名词。|观察者伏着看显微镜，旁边示意圆内画了大量微小生命。|exist 是存在，existence 是存在这件事。镜头帮助人发现肉眼看不到的微小生物确实在样本里。|illustration
confront|con · front|front 是前面，con 联想正对着，不再躲到背后。|泳者站在池沿，戴好眼镜，低头面对将要跳下的水面。|把害怕的事放到眼前并准备迎上去，记 confront one’s fear。|illustration
experimental|experiment · al|experiment 是实验，-al 表示基于它或用于它。|白衣研究者让几盆小苗在颜色不同的灯下生长。|把灯光设成不同条件，想比较幼苗长得怎样，记 experimental conditions。|illustration
offence|off · ence|off 是偏离，-ence 联想行为状态，脚步跨出了规则线。|球场上两人冲撞后倒地，裁判在旁举手。|如果动作触犯比赛规则，便是 an offence under the rules。offence 可指违规或违法行为。|illustration
mistaken|mis · taken|taken 联想理解拿取，mis- 是弄错，把意思拿到了错误那边。|雨中男子将手伸向另一人的伞，对方回头显得吃惊。|想象他把别人的伞认成了自己的，He was mistaken about which umbrella was his。|illustration
telegram|tele · gram|tele 是远，gram 是书写，把简短文字通过电信送到远方。|工作台上的人物在旧式通信设备旁收纸，另一人站在边上。|tele- 表示远，-gram 与写下来的信息有关。过去用电报系统发来的短消息叫 telegram。|illustration
unaffordable|un · afford · able|affordable 是负担得起，un- 否定，预算怎么铺也够不到标价。|人隔橱窗看橙色沙发，手里拿着打开的钱包。|afford 是付得起，un- 否定。若算下来钱不够买它，That sofa is unaffordable。|illustration
self-employed|self- · employ · ed|self 是自己，employed 是受雇工作，自己安排自己的工作生计。|工坊主人在自己的柜台后，亲手把陶器交给顾客。|self 是自己，employed 是受雇。假设她靠自己经营店铺，而非领取别家工资，可说 self-employed。|illustration
fund-raising|fund- · rais · ing|fund 是资金，rais 提示 raise 筹集，-ing 是过程，把零散款项聚起来。|集市桌上摆着蛋糕和收款罐，摊主把食物卖给来客。|fund 是资金，raising 是筹集。把每块蛋糕收入积到公共目标里，就是 fund-raising。|illustration
slam|slam|把 slam 想成动作最后重重落下的一声砰。|强风吹得两片窗帘飞起，孩子惊得向后缩。|想象同一股风把窗猛力撞回框里，The wind slammed the window shut。slam 强调关得猛且响。|illustration
license|license|把 license 想成审核通过后，正式把许可证交到申请者手里。|制服人员站在小车旁看递来的卡，驾驶者在等。|把官方准许开车这件事记为 license someone to drive。license 这里作动词，指向人授予许可。|illustration
trek|trek|把 trek 想成长路加陡坡，背包里装着多天行程的准备。|两位背包客在岩石陡坡上逐步往山顶走，后面是很长的谷。|借崎岖地面和远距离一起记 a mountain trek，指长途艰苦跋涉。|illustration
beetle|beetle|把两个 e 想成硬翅下面藏着的薄翅，外壳先打开才能飞。|一只黑色有硬翅壳的小虫停在宽大叶片上。|从硬亮的背壳看到藏在下面的翅，记 a beetle 是甲虫。|illustration
strap|strap|把 strap 想成一条扁长带，一端接物品、一端绕过身体。|徒步者抬着背包顶部的一条长带，背包随带子离地。|看力沿带子传给背包，手里这条结实的窄带就是 strap。|illustration
hydrogen|hydro · gen|hydro 是水，gen 是产生，联想与氧结合能形成水的元素。|桌面上简化的原子模型只有一个中心球和一颗外侧小球。|用只有一个质子、在中性原子中有一个电子的模型记 hydrogen，氢是元素中最轻的。|illustration
gallon|gallon|把 gallon 想成大液体桶上的单位标签，并记住不同地区容量有别。|超市冷柜里有一排大把手塑料壶，顾客伸手拿其中一壶。|借这种整壶装的牛奶记 a gallon of milk。gallon 是容量单位，美制一加仑约 3.785 升。|illustration
findings|find · ing · s|find 是找到，-ings 把研究中找到的结果一项项列出。|研究者把长势好的幼苗举给同事看，桌上还有较小的一盘。|把观察不同条件下幼苗表现后得到的结果叫 findings。|illustration
tender|tender|把 tender 想成叉子轻轻一压就能分开，不必费劲嚼。|用餐者用叉子举起一小块肉，旁边切面整齐。|设想肉一切就开、咬起来软，记 tender meat。tender 在图中表示嫩。|illustration
best-selling|best- · sell · ing|best 是最好，selling 是卖，销量在同类里排到前列。|不少客人从书架间聚到同一堆书旁，伸手拿来购买。|用许多人选同一本书来记 a best-selling book。best-selling 是卖得特别好的。|illustration
administrative|administr · ative|administr 提示管理，-ative 表示相关，指向组织内部运转。|办公室里一人整理叠起的文件，身后柜台在接待人员。|administration 是行政管理。把整理材料和安排办理的任务记成 administrative work。|illustration
thinker|think · er|think 是思考，-er 是人，把追问和推理变成长期习惯。|女子在桌上摊开书和立体模型，撑着下巴望向窗外。|think 是思考，-er 指人。用对资料和模型反复琢磨的人记 a thinker。|illustration
utter|utter|把 utter 想成程度旋钮拧到尽头，前面所说的状态没有保留。|厨房里盆、碗和内容物洒得满地，人物抬手按头。|用桌里外都乱了的样子记 utter chaos。utter 放在名词前可表示完全的、十足的。|illustration
estate|estate|把 estate 想成地图上围成一大片、连土地与建筑都归一处的财产。|湖边一座大宅连着草坪、树带和周围的田园。|把大宅和归它使用的整片土地一起圈出，记 a country estate。|illustration
gratitude|grat · itude|grat 是感激，-itude 是心里的状态，把得到的帮助好好珍存。|两人隔着白篱笆交接一篮蔬果，收的人笑着看向对方。|用收下帮助后想回一句感谢的心情记 express gratitude。gratitude 是由他人的善意引起的感激。|illustration
evaporate|e · vapor · ate|vapor 是蒸气，e 是向外，-ate 是转变，液体慢慢变成气体出去。|阳光下地面一滩积水，上方有几道示意水汽的曲线。|想象水从地面慢慢变为看不见的蒸气，The puddle evaporates。evaporate 表示蒸发。|illustration
predictable|pre · dict · able|pre 是提前，dict 是说，-able 是能够，事情能提前说中。|首张倒下的骨牌撞向下一张，孩子沿着牌列向前看。|predict 是预测，-able 表示能。看第一张倒下就能猜到后面会怎样，结果是 predictable。|illustration
harsh|harsh|把 harsh 想成声音和态度像砂纸擦过，让人难受。|教练伸手指着低头站在球场上的队员，其他人略向后站。|想象教练的责备让队员觉得太严厉，记 harsh criticism。|illustration
resemble|re · semble|semble 联想到似乎相同，re 联想再次看，特征像同一个模子出来的。|大人同孩子坐在一起，两人都有相近的卷发和笑容。|沿同样蓬松的卷发比较两张脸，记 The child resembles his father。|illustration
saddle|saddle|把 saddle 想成背部上方凹下的小坐席，帮助人稳稳跨坐。|男子在马旁把皮质坐具放到马背上，能看到垂下的带子。|找骑手坐在马背时身下托住人的部件，记 put a saddle on a horse。|illustration
fate|fate|把 fate 想成故事里尚未翻开的下一页，人物无法全由自己安排。|人站在弯路起点，上方的大手仿佛在安排道路走向。|把画里的路看作人生前程、伸手视作自己难控制的力量，记 fate 指命运。|illustration
desperate|de · sper · ate|sper 是希望，de 联想失去，-ate 表示状态，希望快没了就可能拼尽一切。|背包客在偏远崖上张开胳膊，拼命朝救援直升机示意。|借孤立无援、迫切盼对方看见来记 desperate for help。|illustration
skeleton|skeleton|把 skeleton 想成拿走肌肉皮肤后，仍能撑出身体轮廓的硬架。|展厅中央一副巨大的恐龙骨架，能从头一直看到尾骨。|沿脊椎找到肋骨、腿骨和尾骨，合起来是 a skeleton。|illustration
precaution|pre · caution|pre 是提前，caution 是小心，先把防护做在危险前。|骑车人出发前在下巴边扣头盔，车还停在她身旁。|把可能摔倒的事想在前面，预先扣头盔是 take a precaution。|illustration
candidate|candid · ate|把 candidate 想成名字已进名单，但结果还没决定的人。|几个人在面试室外排座等待，屋内有人坐在评审桌对面。|把等待进入房间争取同一个职位的人记作 a job candidate。|illustration
encyclopedia|en · cyclo · ped · ia|cyclo 联想一圈，ped 联想教育，把一整圈知识领域收进书里。|孩子翻开一大本书，两页分别有行星、动物和建筑图片。|这一本按类别解释许多种知识，叫 an encyclopedia。|illustration
swollen|swoll · en|swoll 提示 swell 膨胀的变化，-en 是已经变鼓的状态。|运动者坐着提起腿，医护在膝部附近检查，膝部显得鼓起。|swell 是胀大，swollen 描写已经肿起来。用与另一膝的对照记 a swollen knee。|illustration
reputation|re · put · ation|put 是放，re 联想反复，-ation 指大家反复放在某人身上的评价。|面包店前排起长队，好些人还专程走来等。|假设顾客听说店里面包很好才来，记 have a good reputation，表示有好名声。|illustration
refresh|re · fresh|fresh 是清新，re 是重新，让疲倦混浊回到清爽。|背包客在石泉旁捧水凑向脸，背包仍在身上。|把走热了、用凉水洗脸后重新清醒连起来，记 refresh yourself。|illustration
silky|silk · y|silk 是丝绸，-y 是像它一样，指尖滑过去几乎没有阻力。|女子的长发发亮，手从一股发束上抚过。|silk 是丝，-y 提示具有它的质感。用像丝绸般顺滑记 silky hair。|illustration
housekeeper|house · keep · er|house 是房屋，keep 是照管，-er 是人，维持房屋整洁和运转。|人在房间里拉平床面，旁边停着带清扫用品的推车。|house 是房屋，keeper 是管理照料者。负责日常清扫和整理房间的可以是 housekeeper。|illustration
strain|strain|把 strain 想成绳子被持续拉住，负荷已经让它绷得很紧。|背包客弯腰上坡，沉重的包压过肩顶，脚前是陡路。|想象肩和腰被重量拉得很紧，记 put a strain on his back。|illustration
straighten|straight · en|straight 是直，-en 是使变成，把弯曲部分拉回直线。|工坊里有人用双手把金属线两头向外拉，盘曲的余线在桌上。|straight 是直的，-en 表示让它变成这样。把弯线拉直就是 straighten the wire。|illustration
accuracy|accur · acy|accur 提示 accurate 准确，-acy 是性质，看结果离真实值有多近。|圆靶中央扎有一支箭，另外几支落在外围或地面。|看命中点离中心有多近，就能比较 accuracy，即射得是否准确。|illustration
debate|de · bate|bate 联想来回击打，de 联想分成两边，用观点在两边交锋。|两人在台前面向彼此讲，听众坐在正面看。|想象两人就同一个议题分别提出理由，记 hold a debate。|illustration
porch|porch|把 porch 想成房门外多伸出一个有顶小空间，先替来客挡雨。|门外屋檐下有一片带台阶的平台，旁边搁着摇椅。|从室外走上台阶、还未跨进门前停留的有遮顶区域叫 porch。|illustration
harvest|harvest|把 harvest 想成一年照料的成果终于从田里装进篮子。|收割者站在金色麦田，旁边篮里放着已经割下的麦穗。|从成熟穗子到割下集中装篮，记 the wheat harvest。|illustration
found|found|把 found 和 foundation 基础联在一起，先打底座再建立组织。|有人在刚布置好的场所门边欢迎来访者，身后的箱子刚打开。|把这场开门迎客当成新机构从此开始运营，记 found an organization。这里 found 指创立。|illustration
calcium|calc · ium|calc 联想石灰，-ium 提示元素，把骨骼与钙的标签连起来。|牛奶杯和乳制品旁放着一截剖开的骨模型。|把奶中的这种矿物质与骨骼健康一起记成 calcium，也就是钙。|illustration
economically|economic · al · ly|economic 是经济的，后面的尾巴限定讨论角度在经济层面。|硬币排成一层托着模型，上方画着城镇和工厂。|借硬币托住生产和民生的比方记 economically。讨论在钱和生产方面的表现，可说 grow economically。|illustration
fort|fort|把 fort 想成厚墙围成的硬壳，守军在里面抵挡外敌。|石墙和高塔沿山口排开，守望者可以从墙上看向外侧。|用高处瞭望和厚墙保护通道来记 a mountain fort，就是山地堡垒。|illustration
shrub|shrub|把 shrub 想成一团不高的木枝，从基部长出多个分叉。|园丁蹲在一株低矮木本植物旁，许多小枝从根边向外分。|看它从下部就长出多根木质枝，整团也比人低，记 a shrub。|illustration
academic|academ · ic|academ 提示 academy 学院，-ic 表示相关，把讨论放到学习研究环境。|白衣的人在显微镜和书本之间对照样本，旁边还有研究盒。|用查资料并观察样本服务于学习研究的场景，记 academic work，学术工作。|illustration
polish|pol · ish|把 polish 想成布反复擦过表面，让灰暗一点点变亮。|手拿布来回擦皮鞋，鞋面已映出一点亮光。|把从发暗到反光的过程连起来，记 polish your shoes。|illustration
landfill|land · fill|land 是土地，fill 是填，把经过管理的垃圾填入专门场地。|卡车旁的土坡下堆了大片废物，推土机正把废物推拢。|land 是地，fill 是填。把垃圾集中填入地面的处置场所就是 landfill。|illustration
dealer|deal · er|deal 是交易，-er 是人，专门把某类货物买进卖出。|展厅里一人向顾客介绍一辆车，两人面向车辆交谈。|deal 可指做买卖，-er 指人。以卖车为业务的一方是 a car dealer。|illustration
verse|verse|把 verse 想成文字换行后，声音也有节奏地起落。|坐在窗边的人拿书开口朗读，图上方以彩色曲线示意声音。|把有节奏、分行写的一段读出来，可以叫 a verse。verse 也可总称韵文。|illustration
era|era|短词 era 对应时间长轴上被着色的一大段历史。|旅客在老站台等候，蒸汽火车驶近，衣着也显得年代久。|用蒸汽列车代表一段有共同特点的时期，记 the steam era。|illustration
trait|trait|把 trait 想成人物档案上反复出现的一条性格标签。|孩子和长辈并肩，眼睛和微笑有相似处。|从外貌中指出一项共有特征，它可以叫 a trait。trait 也可以是性格上的一个特征。|illustration
gay|gay|把 gay 放到人物关系介绍中，记作同性恋身份描述。|两名男子在长椅上亲昵地肩靠肩，面颊贴近。|如果图中的两人是相爱的伴侣，可以说 a gay couple。gay 在此指同性恋的。|illustration
sympathetic|sym · path · etic|sym 是共同，path 是感受，-etic 表示能和别人一起感受。|一人弯身捂脸，坐在旁边的人轻触肩头并看向他。|用看到别人难过、愿意体谅和安慰的动作，记 a sympathetic friend。|illustration
adolescent|ad · olesc · ent|olesc 联想成长，ad 联想正在朝向，-ent 是阶段，走在孩子到成人之间。|一家三人走路，中间的孩子看起来比年幼同伴高大，仍比旁边成人年轻。|借从儿童到成人中间的阶段记 an adolescent，指青少年。|illustration
peacock|pea · cock|cock 是雄鸟，pea 借豌豆圆点，尾屏像铺着许多彩色圆眼。|蓝颈的鸟展开一整扇绿尾羽，每条末端都有眼状花纹。|用蓝色颈和眼状扇尾记 a peacock，就是雄孔雀。|illustration
entirely|entire · ly|entire 是整个，-ly 把所有部分都包括进来。|桌椅和花坛全蒙上一层厚雪，原来表面看不见。|entire 是完整的，-ly 描述完全的程度。The garden is entirely covered in snow。|illustration
parade|parade|把 parade 想成队伍从固定路线经过，把整齐与特色展示给路旁的人。|行进乐队排成列沿街走，观众在两侧看。|用队伍沿公开路线行进和观众等待经过来记 a parade。|illustration
classic|class · ic|class 联想等级，-ic 联想经时间检验仍在优秀那一档。|长者和孩子并肩读同一本书，后方书架还有成排故事。|假设这是几代人都爱读的故事，可以说 a classic children’s story。|illustration
snore|snore|把 snore 的音感想成睡梦中低沉连续的呼噜。|床上一人张嘴睡觉，旁边的人拿枕头捂耳朵。|由有人睡着却发出声音、吵到另一人，记 He snores。snore 是打鼾。|illustration
digest|di · gest|gest 联想处理，di 联想分开，把大块食物拆成身体能利用的小份。|人体模型剖开展示盛着食物的胃，下面接着肠道。|沿着吃进去的食物到胃肠，记 digest food，即把食物分解以便身体吸收。|illustration
motto|motto|把 motto 想成写在书桌正前方、每天提醒自己的一句短话。|背包客停在分岔小道，背着包望向远方的山和湖。|假设支撑他选路的一句话是 Keep going，这句短短的行动准则就可以是 a motto。|illustration
endure|en · dure|dure 提示持续，en 联想让自己撑住，难受仍持续时也坚持承受。|徒步者裹着外衣在密雨中逆风爬坡，背包依旧在肩上。|从不舒服到还是继续走，记 endure the cold rain。endure 强调把艰难忍受过去。|illustration
dam|dam|把 dam 想成横放在河道里的一道厚墙，把水拦住抬高。|山谷之间一堵宽厚的水墙挡住高处的湖水，下方出口放出水流。|从上游水库到受控制地泄下，中央挡水的建筑就是 dam。|illustration
sake|sake|把 sake 想成句子里指向受益者或目的的一根箭头。|成人靠近门时向另一人示意收声，门旁床上的孩子仍在睡。|借轻声说话为孩子睡眠着想，for the child’s sake。sake 常出现在这个结构，表示为了谁的利益。|illustration
groom|groom|把 groom 想成拿刷子把乱毛一点点理开，恢复整洁。|女子拿刷子跪在小马旁，正顺着长鬃毛梳理。|沿刷子从毛根到毛梢的动作记 groom a horse，就是梳理马的皮毛。|illustration
polar|pol · ar|pol 提示 pole 两极，-ar 表示相关，视线朝地球两端移。|白熊在破开的海冰上，周围还有大冰山。|pole 提醒地球两头，polar 形容接近两极或属于极地。图中的白熊就是 a polar bear。|illustration
delight|de · light|light 是光，de 联想点亮，喜悦把脸上的灯点亮。|女孩咧嘴笑着抚摸怀中摇尾的小狗。|把这份强烈的开心说成 to her delight。delight 在这里是欣喜。|illustration
uncertainty|un · certain · ty|certain 是确定，un- 否定，-ty 是状态，结果仍悬在问号里。|人背包站在两条山道分开处，雾使两个去向都看不到底。|看不到哪条路会通向目的地，心里举棋不定就是 uncertainty。certainty 表示确定。|illustration
hurrah|hurrah|把 hurrah 当成队伍成功后一起喊出的那一声欢呼。|孩子们跳起来举手，云间太阳把游乐场照亮。|想象等待的晴天终于来了，大家可以喊 Hurrah!。hurrah 是表示高兴的欢呼。|illustration
renewable|re · new · able|re 是再次，new 是新，-able 是能够，资源能在适当周期重新补充。|房顶装着太阳能板，身后的山上有正在用风的风机。|renew 是更新，-able 表示能。太阳和风会持续补充，记 renewable energy。|illustration
sunshade|sun · shade|sun 是太阳，shade 是阴影，用物件制造一片遮阳处。|沙滩上一家人坐在彩伞的暗影里，伞外沙地都很亮。|sun 是阳光，shade 是阴凉。帮沙滩上的人挡出这块影子的东西就是 sunshade。|illustration
removal|remov · al|remov 提示 remove 移走，去掉 e 接 -al，碍事物离开原地。|园丁把剪下的枝装到手推车里，地上留着收拾过的空处。|remove 是移走，removal 是这项操作。跟着枝条离开原位置再运走来记。|illustration
rotate|rot · ate|rot 联想轮，-ate 是动作，让物体围绕轴心转。|孩子手放在地球仪侧面，正在推动球体绕着架子转。|用球的中心线没有移动、外面一圈在转的样子记 rotate。|illustration
enthusiasm|en · thus · iasm|把 enthusiasm 想成心里点燃一团愿意行动的火。|几个孩子蹲花畦边笑着动手，挨得很近还抢着参与。|借参与种菜时主动凑上来和笑开的神情记 enthusiasm for the project。|illustration
sneak|sneak|把 sneak 想成脚步被调成静音，努力不让别人注意。|人物屈膝抬脚经过门，身后的动物仍安静躺着。|想象他放轻脚步以免被发现，记 sneak out of the room。|illustration
throne|throne|把 throne 想成大厅最高处那张专为君主保留的椅子。|戴冠的人坐在高台中央有金色靠背的座椅，旁边有人站立。|把阶前陈列的普通位置与这张供君主坐的高座区分开，记 a throne。|illustration
downside|down · side|down 是向下，side 是方面，把好处翻过去看不利的那面。|阳台上坐着很舒适，往栏外看却有正在施工的地方。|同一个住处既有好位置，也可能有噪声，The downside is the construction noise。downside 是不利面。|illustration
escort|escort|把 escort 想成给某人走的路线外面加一圈陪伴保护。|医院走廊中，医护挽着持杖者往前，步速跟着对方。|从等候处一路陪对方走到诊室，可以说 escort the patient。|illustration
identification|ident · ific · ation|ident 是身份，-ification 是确定过程，把特征与身份牌对上。|看蝶的人拿图册在近处对照，目光从手边图片转向真蝶。|把形状和花纹比对到能判断是哪一种，这个过程可以叫 identification。|illustration
motion|mot · ion|mot 是移动，-ion 是过程，位置随时间发生变化。|悬球用几处浅影示意从中间向两侧来回的位置。|顺着一连串位置追到它的路线，记 the motion of the pendulum。|illustration
madness|mad · ness|mad 联想失去理智，-ness 是状态，决定已脱离正常审慎。|有人在楼梯上倒退着捧一大摞歪斜的盘，有人惊慌看着。|借这么搬很可能一下打碎的夸张评价，It’s madness to carry them all at once。|illustration
unaware|un · aware|aware 是察觉，un- 否定，信号已经发生却没进入意识。|女子专心给花盆浇水，后方小狗正叼着鞋走。|aware 是知道，un- 是否定。她没留意身后的事，可说 She is unaware of the dog。|illustration
peer|peer|把两个 e 想成站在同一高度的两个人，年龄或地位相近。|同一桌的孩子互相展示作品，每个人都在读看相似的材料。|把一起上课、年龄或水平接近的同学记作 a peer。|illustration
defence|de · fence|fence 是围栏，de 联想挡开，用围栏般的措施阻止攻击靠近。|河岸边沙袋堆起短墙，后方居民站在房屋前。|沙袋墙阻在涨水和房子之间，便是 a flood defence。defend 表示抵挡。|illustration
diameter|dia · meter|dia 是穿过，meter 是量，从圆一边穿过圆心量到另一边。|圆形木板上有一条直线穿过中心小柱，两端碰到圆周。|沿线从圆周一边经圆心到另一边，走的就是 diameter，直径。|illustration
senior|sen · ior|sen 联想年长，-ior 表比较，引申为资历职位较高。|年长同事站在模型前解释，其他人坐着听他安排。|借资历较深、负责带动讨论的角色记 a senior manager。|illustration
activate|activ · ate|activ 提示 active 活跃，-ate 是使成为，把休眠状态切到运行。|手指按向小开关，花园走道边几盏灯已经亮起。|从按下开关到灯开始工作，记 activate the garden lights。|illustration
attribute|at · tribute|tribute 联想归给，at 指向某处，把结果的原因牌贴到某个因素上。|园丁指着太阳和水壶的图样，眼前的花已经开放。|把花长得好这个结果归给充足的太阳和水，记 attribute the growth to sunlight and water。|illustration
multifunction|multi · function|multi 是多，function 是功能，一件设备承担多种任务。|一台机器上有可打开的玻璃盖，下方还有纸张出口。|multi- 是多，function 是功能。一台能扫描也能打印的设备是 a multifunction machine。|illustration
sympathize|sym · path · ize|sym 是共同，path 是感受，-ize 是行动，试着站到对方感受里。|长椅上的人把手伸向哭泣的同伴，脸转过去倾听。|设身处地体会朋友的难过，可说 sympathize with her。|illustration
steadily|stead · i · ly|stead 提示 steady 稳定，变成副词，让变化像平稳向前的线。|水龙头持续送出一股流速均匀的水，碗内水面会上升。|steady 是稳定，-ly 修饰流法。The water flows steadily 把水柱连贯、不忽强忽弱的样子说出来。|illustration
protein|protein|把 protein 想成身体里既搭结构、又组成许多工作工具的重要材料。|台面摆着豆、鸡蛋、鱼和几样别的食材。|用鱼、鸡蛋和豆类这些不同来源记 foods high in protein，即富含蛋白质的食物。|illustration
logic|log · ic|log 联想论理，-ic 联想规则，让结论沿着理由一步步接上。|孩子从小齿轮看向相扣的大齿轮，想弄懂下一只为什么会动。|沿着一环带动下一环寻找其中的道理，记 the logic of how the gears move。|illustration
radiation|radi · ation|radi 联想向四周伸出的射线，-ation 是传播过程，能量向外放送。|从太阳通向宇航员一侧的波浪线，在黑色太空中向外延伸。|看能量离开太阳向空间传播，记 solar radiation。radiation 指辐射。|illustration
specialised|special · ised|special 是专门，-ised 表示为特定领域形成的特点。|修表人在放大目镜下用细小工具处理许多微型零件。|用专为钟表设计的工具记 specialised equipment，指用途专门的设备。|illustration
pine|pine|把 pine 想成针叶、松果和树脂气味组成的树木名片。|山岩上一棵树有成簇的细针叶，枝头还能看见松果。|用针叶和松果一起认出 a pine tree。|illustration
folk|folk|把 folk 想成村口那些具体而亲切的人，不是抽象数字。|院子里大人和孩子坐在大桌前分食物聊天。|用日常交往里称呼这些人的口语说法 local folk，folk 表示人们。|illustration
discipline|disciplin · e|disciplin 联想训练，持续按规则做，行动不只跟着当下心情。|房中有人独自坐在钢琴练习，身后桌上还放着游戏手柄。|想象先按计划练完琴再去玩，需要 discipline，也就是自律。|illustration
terrace|terr · ace|terr 是土地，-ace 联想铺平的台面，把户外地面抬成可活动的平台。|两个人在房屋外高出花园的平整台面坐着，前面有短台阶。|从室内出来能在这一块平台晒太阳、坐着聊天，记 sit on the terrace。|illustration
forefinger|fore · finger|fore 是前，finger 是手指，常伸到前面指方向的那根。|一只手伸出靠近拇指的长指，正按门上的圆铃。|在五指里找到拇指旁、常用来指东西的那根，记 forefinger。|illustration
anxiously|anxious · ly|anxious 是担忧，-ly 表示带着这种不安做事。|旅客坐在一扇门外，皱眉向门边盯着，手紧靠在身前。|借怕坏消息又急着等的姿势记 wait anxiously，表示焦虑地等。|illustration
boundary|bound · ary|bound 是界限，-ary 联想那条边线，把范围清楚圈定。|花园草地到矮石墙停止，墙外是一片成熟作物。|用墙把两片范围划开的那条线，记 the boundary between the garden and the field。|illustration
rebuild|re · build|re 是重新，build 是建造，在原来基础受损后再建立起来。|原有房墙只剩小半，工人正把新砖叠到破墙下面。|re- 表示再一遍，build 是建。用旧屋坏了又重砌记 rebuild the wall。|illustration
detergent|de · terg · ent|de 是去掉，terg 联想擦，-ent 是起作用的东西，帮助把污垢从表面带走。|女子从蓝瓶往洗衣机的抽屉倒液体，篮里装着衣服。|想象从瓶里加的清洗用品帮助去掉污渍，记 laundry detergent。|illustration
freelance|free · lance|free 是自由，lance 是长矛，想象不固定属于一队、按任务受聘的持矛者。|人在家中桌前用电脑，四周摊着不同样式的设计图。|假设她自己接不同客户的项目而不长期受雇于一家公司，可说 a freelance designer。|illustration
horizon|horizon|把 horizon 想成远处天空与大地看起来相接的一条细线。|太阳正贴近海平面与天空接在一起的那道线。|顺着海天相接的视线向左右延伸，the horizon 指地平线。|illustration
dimension|di · mens · ion|mens 是测量，di 联想分开看，-ion 是角度，把复杂事拆成不同测量方向。|工匠把分开的建筑模型组件摆到一起，能观察大小和内部布局。|若讨论模型设计的一个方面，例如它的空间利用，可以说 one dimension of the design。dimension 也指具体尺寸。|illustration
thus|thus|把 thus 想成推理最后一枚箭头：前面条件已齐，结果沿箭头出来。|翻倒的浇水壶朝土边漏水，水沿坡聚成一小道。|用因果说 The can tipped over, thus soaking the soil。thus 把前因直接接到它造成的结果。|illustration
textile|text · ile|text 联想编织，-ile 联想成品，线交错后成为可用布面。|店内整架卷着花布，女子展开一大段给人看。|从成卷到展开，看到材料是线织成的软布，记 a patterned textile。|illustration
craftsman|crafts · man|crafts 是手艺，man 是人，靠精细手工把材料变成作品。|工匠用小工具细削木头，工作台边卷起一层长刨花。|craft 是手艺，man 提示人。用能靠熟练手法把木块加工成器物的角色记 craftsman。|illustration
emit|e · mit|e 是向外，mit 是送，把光热声音气体从源头送出来。|厂房的高烟囱向云下排出粗长的灰烟。|跟着烟从烟囱内部散到空气，记 The chimney emits smoke。|illustration
impatience|im · patience|patience 是耐心，im- 是否定，等待的绳子很快被自己扯断。|排队者抱臂又抬脚，目光看向队伍前端。|patience 是耐心，im- 是否定。用等着时已经站不住的姿态记 impatience。|illustration
organic|organ · ic|organ 联想到有机生命，-ic 表示相关，种植时遵循相应有机生产要求。|农夫提桶在密植的菜畦间手工照料，旁边有新收的蔬菜。|借小菜园联想 organic vegetables，指按有机生产要求种出的蔬菜。|illustration
stake|stake|把 stake 想成在共同项目旁插一根写有自己名字的桩，成败都牵着自己。|三个人各拿着一份馅饼，桌上还剩分切过的一整盘。|把一整盘当作共同生意，手里的一份相当于所占的利益。have a stake in the business 表示在这盘生意里有一份利益。|illustration
forth|forth|把 forth 想成从门内跨出去，再继续朝前走。|背包客从黑岩洞走向有阳光的湖谷，登山杖已伸出去。|从洞里走到开阔处，记 go forth。forth 表示向前、向外继续。|illustration
volt|volt|把 volt 贴在电表的 V 旁，记住测的是电压而不是电流。|一根线从电源通到亮起来的灯泡，有人持测量线对准电源。|把电压想成推动电荷运动的电势差，volt 是量它的单位。灯泡亮起帮助你把单位与电路联系起来。|illustration
fertilizer|fertil · iz · er|fertil 提示 fertile 肥沃，-izer 是使土地更能供养植物的东西。|园丁从菜畦旁的袋中取出一把颗粒，撒在西红柿根周围。|fertile 表示肥沃。加到土里给作物供养分的颗粒就是 fertilizer。|illustration
publication|public · ation|public 是公众，-ation 是过程，把写好的内容送到公众能读的位置。|印刷机送出成叠书页，工人在旁把印好的东西整理成摞。|publish 是出版，publication 可指这个过程或出版物。图里成叠的印品是完成出版后能发给人的东西。|illustration
beam|beam|把 beam 想成光不再四散，而被拢成一条可见的亮路。|阁楼窗向暗处投下一束斜光，箱面被它照亮。|从小窗往前追亮线，看见一束光同一个方向穿过屋子，记 a beam of light。|illustration
await|a · wait|wait 是等，a 联想朝着目标，目光放在即将到来的那件事上。|几个人坐在门边往外张望，面前放着空宠物篮。|设想都在等新宠物来到门口，They await the puppy。await 后面可以直接接等待对象。|illustration
weakness|weak · ness|weak 是弱，-ness 把不够强的那一处变成名词。|绷紧的粗链中一枚颜色不同的链环已显出要断的缺口。|整条链表现如何可能取决于最先裂开的环。weak 是弱的，weakness 就是像图中那样的薄弱点。|illustration
applause|applause|把 applause 想成许多手掌同时开合，把赞赏变成一片声浪。|舞台上演奏者弯身致意，台下伸出一双双拍动的手。|applaud 是鼓掌，applause 是许多人一起鼓掌发出的掌声。|illustration
medieval|medi · ev · al|medi 是中间，ev 联想时代，-al 表示属于历史上的中间时期。|骑马的人经过吊桥进城门，石塔上有垛口和旗帜。|用吊桥、城堡和骑士作时代线索，记 a medieval castle 是中世纪城堡。|illustration
guidance|guid · ance|guid 提示 guide 引导，去掉 e 接 -ance，给人一条可循的方向线。|年长园丁和另一个人蹲在土边，一人手指坑位，一人扶苗。|guide 是指引，guidance 是给对方的指点。看后一位如何依着手势把苗放到合适的位置。|illustration
bribe|bribe|把 bribe 想成偷偷递出一封好处，试图让公正的判断偏向自己。|车窗中伸出的手向制服人员递东西，制服人员抬手拒绝。|如果司机试图私下给钱让执勤者不按规定办事，就叫 bribe an official。bribe 表示行贿。|illustration
remarkable|re · mark · able|mark 是记号，-able 是值得，re 加强，出色到值得再做个标记。|一株小苗从石地的裂缝钻出，一旁的人蹲下盯着它。|在本来很难长苗的地方看到它，会让人特意停下来提起。remarkable 形容这样不寻常、值得注意的事。|illustration
making|mak · ing|mak 提示 make 制作，去掉 e 接 -ing，把从原料到成品的过程展开。|手在案板上揉面，旁边是一只烤好的面包和一碗原料。|make 是制作，making 把从材料到成品的过程合起来。the making of bread 可以用这个顺序记。|illustration
blunt|blunt|把 blunt 想成刀尖和刃口磨圆了，切东西只能压不能利落划开。|女子用刀按着西红柿，番茄皮被压住却没有轻易分开。|想象刀使番茄变形才切得下去，记 a blunt knife。blunt 在这里指刀刃钝。|illustration
linen|linen|把 linen 想成亚麻纤维织成的布，常见清爽而略有纹理的质感。|织物从裁剪桌垂下，旁边铺着浅色纤维作物。|用把亚麻纤维纺线再织成布来记 linen，也就是亚麻布。|illustration
cutter|cut · ter|cut 是切，接 -er 时双写 t，专门完成切割的工具。|做饼干的人把环状工具按进面片，旁边已有圆面块。|cut 是切，-er 指工具。压一下就从面片切出一块的就是 a cookie cutter。|illustration
demanding|demand · ing|demand 是要求，-ing 描述不断向人索取精力能力的任务。|搬运者双手抱着大木箱往台阶上走，身体前倾。|看这活儿怎样同时要求体力和平衡，记 a demanding task。demanding 描写要求高或费力。|illustration
supposedly|supposed · ly|supposed 联想被认为，-ly 提醒信息来自说法而未必已经核实。|人物提起一只靴子，下面连续滴水，另一人吃惊。|假设靴子号称防水，她可说 The boots are supposedly waterproof。supposedly 是「据说」，此处真实表现值得怀疑。|illustration
carve|carve|把 carve 想成刀具去掉多余部分，藏在材料里的形状渐渐露出。|工匠沿手里木块削下一片，桌上已堆满卷刨花。|顺木块表面看它被逐层削成形，记 carve a figure from wood。|illustration
conceal|con · ceal|ceal 联想遮藏，con 加强，把真正的东西放到遮挡后。|人物朝来客方向转头，同时把一件东西放到沙发靠垫后。|隔着靠垫看不到东西，记 conceal a gift behind a cushion。conceal 表示故意隐藏。|illustration
horizontal|horizont · al|horizont 提示 horizon 地平线，-al 表示朝那个方向，像远方平平的一线。|两人捧着一块横板，板上有用来找平的水平仪。|看两端相对地面同高，记 keep the shelf horizontal。|illustration
strategy|strateg · y|strateg 联想统筹用兵，-y 是总体办法，先想清走哪条大路。|棋手托着下巴面对棋子，还没有把手伸向任何一枚。|把不止一步的预想连成最后获胜的办法，记 a chess strategy。|illustration
motor|mot · or|mot 是移动，-or 是装置，把能量变成旋转等机械运动。|风扇前罩拆开，叶片之后露出轴及内部的动力部件。|跟着电力让轴转，再让叶片转，驱动这一动作的就是 motor。|illustration
wander|wander|把 wander 想成没有画死路线，脚步随兴趣左右延伸。|人物独自沿两边摆满花果的市场小道走，边走边看。|若她不赶去特定摊位，只随兴看街，便是 wander through the market。|illustration
splash|splash|把 splash 当成水面受到冲击后啪地散开的一声。|孩子的橙靴踩进水洼，水从靴两侧炸成扇形。|让靴落地前后的水形动起来，记 splash water，也就是把水溅起来。|illustration
extinction|ex · tinct · ion|ex 是完全向外，tinct 联想熄灭，-ion 是结果，一种生命的灯全部熄灭。|渡渡鸟的模型和它的骨骼一起展出，游客站在展品前。|extinct 指物种已灭绝，extinction 是这一结果。图里借只能在展馆看这些遗存来理解。|illustration
baggy|bag · gy|bag 是袋子，接形容词尾巴双写 g，衣服宽得像松垮袋。|男子穿着裤腿宽松的深蓝裤，裤脚堆起几道褶。|bag 是袋子，baggy 让人想到像袋子一样宽松下垂。记 baggy trousers。|illustration
violent|viol · ent|viol 联想侵犯伤害，-ent 表示带这种力量，动作可能造成严重损害。|女子挥起椅子撞向另一把，附近出现飞散的木块。|用突然的猛力和明显的破坏来记 violent outburst，表示暴力的发作。|illustration
confidential|con · fid · ential|fid 是信任，con 联想托付，-ential 表示相关，因信任才交出的信息。|在桌边的人把材料朝自己收拢，来客站在门边尚未进屋。|如果这份文件只让获准的人查看，就是 confidential information。confidential 表示机密的。|illustration
priority|prior · ity|prior 是在先，-ity 是地位，把任务先排到队头。|洗衣篮在地上等着，一位成人却先弯腰安抚孩子。|当几件事不能同时做，先抱孩子这一件是 the priority。priority 指优先事项。|illustration
marble|marble|把 marble 想成白底上流着天然纹路的石板，磨亮后像冻住的云。|石块露出灰白细纹，旁边是这种石料雕成的半身像。|顺石块纹理找到雕像同样的底色，记 a marble statue，大理石雕像。|illustration
bravery|brave · ry|brave 是勇敢，-ry 把敢面对危险的品质收成名词。|孩子被成人扶住，仍看着医护正在准备的注射。|brave 是勇敢的，bravery 是面对害怕仍能镇住自己的表现。|illustration
component|com · pon · ent|com 是一起，pon 是放，-ent 是部分，把零件放一起组成机器。|修理者揭开设备，外壳内有多只齿轮、轴和线圈。|每个零件有自己的作用，合起来才能转。a component 指组成整机的一部分。|illustration
eve|eve|把 eve 想成大日子前面的最后一晚，日历下一页就是节日。|夜色下客厅有圣诞树，家人正在树边摆好礼物。|假设明天就是圣诞节，这一夜是 Christmas Eve。eve 表示节日或大事的前夕。|illustration
formerly|former · ly|former 是以前的，-ly 把状态放回过去。|现代咖啡馆墙上挂一张黑白旧照，照片里同一空间布置不同。|用旧照来记 formerly 表示从前。This building was formerly a shop 可以描述后来用途改变的场所。|illustration
shove|shove|把 shove 想成温和推移变成突然加力，东西猛地挪开。|人物把双手撑在门上，身体用力往前倾，一腿向后蹬。|用比普通推门更猛的发力来记 shove the door open。|illustration
ceramics|ceram · ic · s|ceram 联想烧陶，-ics 是技艺，泥坯经过火成为作品。|人物在转盘上制陶，身后架子摆满碗罐成品。|从泥坯转出形状再烧制，架上的硬质成品可以合称 ceramics。|illustration
conservation|con · serv · ation|serv 是保存，con 联想共同，-ation 是行动，共同把自然家底留住。|沙滩上的人把罩网设在一处巢区，海在不远处。|借围出沙滩保护范围、让野生动物能繁育来记 marine conservation。|illustration
hearing|hear · ing|hear 是听见，-ing 在此表示接收声音的能力。|检查者在坐着的人旁举起会发出声响的小物，对方抬手回应。|发出声音，等对方示意听到，记 test someone’s hearing。|illustration
integrate|integr · ate|integr 联想完整，-ate 是使成为，让分散部分接成一套。|工匠在一台有皮带和大轮的设备前，把独立部件接入。|把分开的零件安装到同一台机器并让它们配合工作，记 integrate the components。|illustration
curved|curv · ed|curv 提示 curve 曲线，去掉 e 接 -ed，轮廓沿弧线延伸。|桥栏从一边向上拱，再弯下接到另一边。|curve 是曲线，curved 用来形容有弯曲的轮廓。图中的桥是一座 curved bridge。|illustration
shutter|shut · ter|shut 是关闭，-ter 联想遮挡装置，关起来把窗口挡住。|人物把窗两侧的板往窗中央推，外面的天变暗。|shut 是关上。开时装在两侧，合时遮挡玻璃的板叫 window shutter。|illustration
marking|mark · ing|mark 是做记号评分，-ing 是过程，在作业旁写评价。|老师捧起一张作业打量，桌面还有高高的待批纸堆。|mark 可以指评阅打分，marking 是逐张看并写反馈的工作。|illustration
exclusive|ex · clus · ive|ex 是外面，clus 是关闭，-ive 是性质，把无关对象关在门外。|海边泳池外有一扇门，来客在入口接受工作人员核查。|假设只让本店住客进入，记 an exclusive pool for guests。|illustration
dignity|dign · ity|dign 是值得尊重，-ity 是状态，每个人都应被有尊严地对待。|一位人物蹲到轮椅旁，视线与老人接近，与她交谈。|用平视并认真听对方的姿态记 treat someone with dignity。dignity 指人的尊严。|illustration
tactics|tact · ic · s|把 tactics 想成大战略下面一张张具体行动卡。|训练者在球场图板上指向队员位置，几名运动员围近。|把如何站位、怎样配合一次进攻看成具体办法，这些是 tactics。|illustration
grumble|grum · ble|把 grumble 想成不大声争辩，却一直低低咕哝着不满。|车旁的男子竖起手边说话边皱眉，同行者皱着脸听。|借等车或乘车遇到不便时的低声不满，记 grumble about the bus。|illustration
flesh|flesh|把 flesh 想成骨架外包着的柔软肉质，不是硬骨本身。|手臂剖面有粉红色肌肉，肌腱和骨被画在下面。|把骨头外侧构成身体的软组织想作 flesh，图里的手臂对照很直观。|illustration
relieved|reliev · ed|reliev 提示 relieve 减轻，去掉 e 接 -ed，心里压着的石头终于移开。|人物坐在打开的行李箱旁闭眼舒气，手里握着刚找到的证件。|想象以为护照弄丢，结果找到了，She was relieved to find it。|illustration
introductory|intro · duct · ory|intro 是向里面，duct 是带领，-ory 表示起引导作用，先把人带进门。|陶艺人手把手带一个孩子做第一个碗，其他孩子围着学。|记 an introductory workshop 是先教浅显基本步骤、方便第一次进入这门活动的课。|illustration
proceed|pro · ceed|pro 是向前，ceed 是行进，休整后继续往下一步走。|陶艺人正在转盘前端详泥，身边来者拿着一个新泥团。|借材料准备好就着手下一道步骤，记 proceed with the work。|illustration
principal|princip · al|princip 是首位，-al 是相关，众多因素里站到最前面的那一个。|最大齿轮在中央，几枚小齿轮都与它啮合。|把带动全组的中央轮看成 the principal gear。principal 描写最主要的部分。|illustration
likewise|like · wise|like 是相同相似，wise 是方式，这边怎样，那边也照样。|进门的两个孩子都穿雨衣，把湿雨伞朝下收起。|先说一个孩子收伞，再说 The other did likewise。likewise 表示也同样如此。|illustration
so-called|so- · call · ed|so 是如此，called 是被称为，先转述别人给它起的名称。|人物穿着黄色防雨衣站在雨里，里层衣服明显湿了。|借这种表现称它为 a so-called waterproof jacket。so-called 可以表示这个名称值得怀疑。|illustration
graphic|graph · ic|graph 是图画记录，-ic 表示相关，让信息通过视觉图形表达。|电脑屏幕上的内容由几种大色块、叶片和简洁图形组成。|把意思通过可见图案组织出来，记 graphic design，也就是平面或图形设计。|illustration
satellite|satellite|把 satellite 想成围着地球运行、不断传回信息的小助手。|地球上方有一台展开太阳能翼板的航天器，远处是黑色太空。|让它在脑海里绕地球走一圈，记 a satellite in orbit。图中是人造卫星。|illustration
surrender|sur · render|render 是交出，sur 联想彻底，把武器和继续抵抗的选择交出去。|城门旁一排人举起双手，另一侧持盾者在看。|用古代故事中举双手表示停止抵抗的场面，记 surrender，意思是投降。|illustration
analysis|ana · lysis|lysis 是拆开，ana 联想逐层，把大问题拆出组成与联系。|观察者在透镜下检查手中样品，桌上不同材料已分类摆开。|把混在一起的问题分成可分别检查的部分，记 sample analysis。|illustration
scarcely|scarce · ly|scarce 是稀少，-ly 让能做到的份量少到几乎没有。|徒步者已将壶倾斜很大，但只有一点点水落向杯口。|用壶几乎空了的情形练 There is scarcely any water left。|illustration
evaluate|e · valu · ate|valu 是价值，-ate 是判断，把资料放到价值尺旁量一量。|工匠把两款头盔放在同一个台面，分别检查外壳和部件。|按照能否护头、大小是否合适逐项判断，就在 evaluate each helmet。|illustration
stool|stool|把两个 o 想成圆凳面，下面几条细腿支住，不带靠背。|人物坐在厨房高桌边，身下只有圆座面和长腿，没有椅背。|从座面往后看不到靠背，记 sit on a stool。|illustration
patrol|patrol|把 patrol 想成保护范围里一条反复走的检查路线。|两名人员穿制服沿林间带门的小路走，看向两侧。|来回走同一片区域留意情况，记 patrol the trail。|illustration
consonant|con · son · ant|con 是一起，son 是声音，-ant 联想参与者，与元音配合组成音节。|剖面图画出口腔里嘴唇、舌头与气流经过的通道。|例如两唇一闭再放开能发 /p/，可以用这个阻住再放气的动作记 a consonant。|illustration
banner|ban · ner|把 banner 想成长布展开在入口上方，大字能让远处也看见。|人把一块大彩旗用两根杆撑在活动人群上方。|沿顶部看到整片展开的布，人群远处也能辨认，是一幅 banner。|illustration
preceding|pre · ced · ing|pre 是前面，ced 是行进，-ing 表示排列中走在当前项前头。|两位背包客一前一后踏过雪路，后面的人踩着相近的路径。|借前面的脚印已在、后面才走来，记 a preceding step。preceding 指先于当前事物的。|illustration
confirmation|con · firm · ation|firm 是稳固，con 加强，-ation 是敲定后的正式回应。|旅店前台把钥匙或凭据交给带箱客人，桌上还有记录。|出发前尚需知道订房是否成功，收到确认即是 confirmation。|illustration
logical|logic · al|logic 是推理规则，-al 表示符合，结论能沿理由接得上。|孩子看着四枚连续啮合的轮子，最前一枚由他手推动。|顺着轮带轮检查下一步是不是由前一步推出，记 a logical explanation。|illustration
attempt|attempt|把 attempt 想成手先伸向目标，能否抓到还没确定。|女孩把最后一块积木抬向高塔，下面的几块已不太稳。|即使塔未必站得住，她仍试着完成一次搭建。这一次试做叫 an attempt。|illustration
burner|burn · er|burn 是燃烧，-er 是装置，把燃料在指定位置燃起来。|红锅的下面，灶上一圈蓝焰从金属底座喷出。|burn 是燃烧，-er 提示做这件事的部件。锅下能点火加热的灶头是 burner。|illustration
hillside|hill · side|hill 是山丘，side 是侧面，不在顶点而在斜着的一面。|草地沿坡向湖边低下去，几只羊分散在坡面吃草。|hill 是小山，side 是侧面。从坡顶走向湖岸，羊所在的斜面就是 hillside。|illustration
judgement|judge · ment|judge 是判断，-ment 是形成判断的能力或结果。|买车人在两辆车中间蹲下，分别看轮子和车架。|用观察结果决定哪辆更值得买，这时靠的是 judgement，也就是判断力。|illustration
immoral|im · moral|moral 是合乎道德，im- 否定，把行为移出道德准则范围。|有人趁另一位转头，把手伸向摆在桌上的装钱容器。|假设他打算偷偷拿走公共钱，就可称 an immoral act。moral 是道德的，im- 否定。|illustration
cast|cast|把 cast 想成舞台上所有角色站到一起的一张合照。|演出结束时多个角色穿着各自戏服在台上向观众鞠躬。|从舞台上的主角数到配角，合起来就是 the cast。|illustration
brake|brake|把 brake 想成车轮转动时，一只手把它夹住减速。|手把车把上的弯柄往内捏，车轮旁能看到夹住轮缘的部件。|从手捏把到轮子转慢，这套让车减速的装置叫 brake。|illustration
landlord|land · lord|land 是地产，lord 是主人，把房屋土地出租的一方。|一人把钥匙交给站在新房门边的来客，门里还有纸箱。|若来者是租客，交钥匙并租出房屋的人就是 landlord。|illustration
faint|faint|把 faint 想成声音颜色都被调低，只剩一点点痕迹。|暗走廊里只有尽头小小一团橙光，墙面很难辨清。|眼睛要看向尽头才能察觉那一点，记 a faint light，就是微弱光线。|illustration
insane|in · sane|sane 是理智，in- 否定，判断好像越过正常安全轨道。|骑车人试图沿峡谷上的一根很窄的梁跨过去，旁边有人伸手。|借一眼就觉得危险到不合理的场景，可说 It would be insane to ride across。|illustration
numerical|numer · ic · al|numer 是数字，后面的尾巴让信息变成可计算的数。|桌上同类小粒分成几堆，旁边还竖着计数算盘。|先把每堆数成具体数字，再比较数字，记 numerical information，数字形式的信息。|illustration
determination|de · termin · ation|termin 是界限终点，de 联想定下，-ation 是认定目标后不轻易改的劲头。|雨里运动者仍沿很陡的碎石坡向上，身体用力前倾。|借不因天坏或坡陡就停下的姿态记 determination，就是继续做下去的决心。|illustration
pathetic|path · etic|path 是感受，-etic 在此提示可怜到令人看不起的差劲表现。|淋浴头几乎只落一滴水，人物拿着浇水壶抬眼看。|如果淋浴连一股水都出不来，可以抱怨 The water pressure is pathetic。这里表示差得可怜。|illustration
situated|situ · ated|situ 是位置，-ated 表示已放在某处，地图点钉在哪里。|一座房子贴着林边的湖岸，背后是山坡，前面倒映在湖里。|把地图上具体位置说清楚，The hotel is situated by the lake。situated 表示位于。|illustration
lease|lease|把 lease 想成把暂用权与付款期限写到同一张合同。|一人把房屋钥匙交给另一人，双方手边还有正式纸张。|若这份文件约定在一定期限内可付租金住进来，就是 a lease。|illustration
crawl|crawl|把 crawl 想成身体降低，手脚贴近地面一点点往前挪。|婴儿在地毯上双手双膝着地，朝前方的玩偶移动。|沿手膝交替前进的方式记 crawl towards the toy。|illustration
bankruptcy|bank · rupt · cy|bank 联想资金台，rupt 是断裂，-cy 是状态，钱链断到无法按约还债。|柜台的抽屉空着，店老板托头坐着，门外有人搬空货架。|想象店不能偿还所欠的款，进入法定破产程序，便叫 bankruptcy。|illustration
drowsy|drows · y|把 drowsy 想成眼皮越来越重，意识还在却快合上门。|车窗旁的人歪头闭眼，手还放在包上。|借旅途上眼皮沉、又还没完全睡着的样子记 feel drowsy。|illustration
intellectual|intellect · ual|intellect 是思维能力，-ual 表示相关，让大脑完成分析理解。|两人托腮盯着木块拼图，从不同角度反复看。|解它主要靠看结构、推顺序，记 an intellectual challenge，即需要动脑的挑战。|illustration
rating|rat · ing|rat 提示 rate 评级，去掉 e 接 -ing，把表现放上等级尺。|几人并排查看一张评价资料，有人对着表上的选项思考。|如果用星数或分数表达给出的评价，那个等级就是 a rating。|illustration
deliberate|de · liber · ate|liber 联想天平衡量，-ate 是已作选择，不是无意碰巧发生。|孩子伸指对着已倾斜的高积木塔推了一块。|假设他知道会倒还愿意亲手推，记 a deliberate push。deliberate 强调有意。|illustration
climax|cli · max|max 提示最大，把故事情绪推到最高点。|台上指挥把手高举，满台乐队演奏，听众面朝舞台。|想象曲子慢慢推到打击乐和各种乐器齐响最强的一刻，记 the climax。|illustration
circular|circul · ar|circul 提示 circle 圆，-ar 表示形状，一条线绕回自身。|俯视图上中央茶几是圆的，周围还有一块大圆地毯。|circle 是圆，circular 表示呈圆形。把目光沿桌沿绕一周就能记。|illustration
toll|toll|把 toll 想成桥前的一道收费门，付这一程才能通行。|一辆汽车停在桥前栏杆处，车边有收费亭。|想过桥先在这里交钱，记 pay the toll。toll 指道路或桥的通行费。|illustration
sexual|sex · ual|sex 是性，-ual 表示相关，把讨论限定到性与生殖健康等方面。|医生拿生殖系统模型，面对坐在诊室中的患者讲解。|用图里的医学咨询记 sexual health，指与性及生殖有关的健康。|illustration
participation|part · icip · ation|part 是部分，icip 联想取得一份，-ation 是过程，进入活动成为其中一部分。|花园里几名邻居合作种花，有人搬盆，有人整理花畦。|participate 是亲身参加，participation 是参与这件事。图中邻居各做一项，就是 community participation。|illustration
fascinate|fascin · ate|fascin 联想系住，-ate 是动作，兴趣像细绳把目光系住。|几个孩子贴近鱼缸，张嘴盯着一条大条纹鱼。|从走过时瞥一眼到忍不住仔细看，记 The fish fascinates the children。|illustration
axis|axis|把 axis 想成转动轮子中间那根不跑偏的中心线。|手推地球仪，球由一条斜着穿过上下两端的杆固定。|想象球围着这条中心线转，这条 axis 就是转轴。|illustration
statistics|statist · ic · s|statist 联想统计，-s 把一条条调查数据汇成整体。|桌面上豆粒按颜色分组，屏幕把不同颜色的数量画成柱。|从一堆物件逐一计数，再归到可比较的表里，得到 statistics，也就是统计数据。|illustration
storage|stor · age|stor 提示 store 储存，去掉 e 接 -age，把东西暂时留在指定处。|人把装好衣物的透明箱推到架子上，架子还有不同储物盒。|store 是存放，storage 是把东西留待以后用。图里的架子是 storage space。|illustration
conjunction|con · junct · ion|con 是一起，junct 是连接，-ion 联想语言连接件，把词句接起来。|大人用中间一件连接物把两串积木对在一起。|借中间连接件想象 and 把两个词或句子接起来。这样的词就叫 conjunction。|illustration
meditate|medit · ate|medit 联想静思，-ate 是行动，把散开的注意力慢慢收回。|人在静室中盘腿坐好，手搭在膝上，眼睛闭着。|把注意力收回呼吸和身体，借静坐姿势记 meditate。|illustration
anxious|anxi · ous|anxi 联想绷紧，-ous 表示状态，未来结果把心里的线拉紧。|背包客坐在门边弓着背，手靠在一起，紧盯门口。|像等着不确定的消息时很不安，可说 anxious about the result。|illustration
justify|just · ify|just 是正当，-ify 是使被认为，把理由摆出让选择站得住。|孩子拿着车轮，大人看着有问题的自行车，托腮听他说明。|假设孩子要证明更换轮胎有足够理由，可以说 justify the repair。|illustration
fragrance|fragr · ance|fragr 联想芬芳，-ance 是气味，轻轻一缕就让人觉得好闻。|女子把鼻尖靠近花园里的一朵玫瑰，闭着眼轻嗅。|从鼻子闻到的香气联想 the fragrance of roses。fragrance 指令人愉悦的香味。|illustration
genius|gen · ius|gen 联想产生，-ius 联想人，像能不断生出卓越见解的脑袋。|围观者看一件带翅膀的精巧模型，几人露出惊奇表情。|假设很少有人能独立想到并做出这样的结构，可称创作者 a genius。|illustration
bibliography|biblio · graph · y|biblio 是书，graph 是记录，-y 是列表，把用过的书文献写清。|人围着摊开的研究书和资料，把各份出处记在一张清单上。|biblio- 指书，-graphy 有书写记录的意思。把查过的书和资料出处列在一起，就是 bibliography。|illustration
inherit|in · herit|herit 联想继承，in 是进入，财产按规则进入后继者名下。|坐着的人伸手接钥匙，背景墙上挂着亲属的肖像。|设想房产按遗嘱从家中长辈留给晚辈，记 inherit a house。inherit 表示继承。|illustration
squirrel|squirrel|把 squirrel 想成抱着坚果、尾巴像蓬松问号的小动物。|红棕小动物蹲在枝上，蓬尾卷起，前爪捧着一粒东西。|用树枝、蓬尾和前爪抱坚果的模样记 a squirrel。|illustration
aluminium|alumin · ium|alumin 提示铝，-ium 是元素尾巴，轻质银白金属配符号 Al。|一只手把亮色薄箔攥皱，桌上还摆着浅银色的锅与罐。|把常用的薄铝箔与轻质金属锅联想到 aluminium，指铝。|illustration
spy|spy|短词 spy 联想躲在暗处收集信息的人，行踪与目的都不公开。|人物藏在树后，用望远镜远望对岸建筑。|借秘密观察并收集信息的人物情节记 a spy。spy 作名词指间谍。|illustration
lighting|light · ing|light 是光，-ing 联想光怎样被布置运作。|夜里房间有数盏灯，灯罩附近亮，窗外较暗。|把顶灯和边灯怎样照亮室内一起看，记 room lighting。lighting 指照明及布置。|illustration
hostage|hostage|把 hostage 想成自由被扣住、被别人拿来当谈判筹码的人。|女子坐在房间里，另一人挡住唯一能出去的门。|如果有人被扣住以迫使另一方满足要求，便是 a hostage。图用被看守的房门提示处境。|illustration
overlapping|over · lapp · ing|over 是在上，lapp 联想叠合，-ing 表示两块边缘正在盖到彼此上面。|两只不同颜色的圆相交，中间出现一块颜色混合的区域。|顺两只圆的边看到它们覆盖的共同部分，记 overlapping circles。|illustration
abnormal|ab · normal|normal 是正常，ab- 联想离开，读数离开通常范围。|菜地里大多植株绿而直立，有一颗叶片卷曲下垂。|ab- 可提示偏离，normal 是正常。和附近的普通植株相比，那株表现异常，可说 abnormal growth。|illustration
enhance|en · hance|en 是使，hance 联想抬高，把已有水平再抬上一档。|做饭的人把柠檬向锅上挤，桌上还有切好的柠檬。|用酸香让菜的味道更突出，可说 enhance the flavour。|illustration
percussion|per · cuss · ion|cuss 是敲击，per 联想作用到表面，-ion 是声音或声部，靠敲打出声。|一名乐手敲鼓，另外两人分别持铃鼓和木琴槌。|看几种乐器都靠击打或摇击来响，把它们归进 percussion。|illustration
devote|de · vote|vote 是表明选择，de 联想全心，把时间精力投票给一个目标。|一人把很多小盆摆在桌上，正逐棵给新苗培土。|用把一段时间集中用来照料花苗的做法记 devote time to gardening。|illustration
self|self|把 self 想成拿走姓名职业等标签后，仍指向本人的那个自己。|女子在镜子前拿开面具，镜里的脸露出来。|借露出面具下真实面貌的画面，联想 be your true self，也就是做自己。|illustration
dental|dent · al|dent 是牙，-al 表示相关，诊疗范围聚焦嘴里的牙齿。|戴口罩的医生俯到患者面前，工具靠近牙齿。|dent- 与牙有关。用这幅牙医工作图记 a dental examination，牙科检查。|illustration
punch|punch|把 punch 想成五指握拢，把拳头的力量集中向前送。|练拳者带着拳套，手臂向前击中吊起来的沙袋。|拳头向前击中袋子、袋子向后摆，记 punch a punching bag。|illustration
dine|dine|把 dine 想成坐到摆好的餐桌前，开始享用一餐。|人们围着临湖餐桌坐，给彼此传食物，一起用餐。|把多人坐下来正式吃一顿的情形记 dine together。|illustration
knot|knot|把 knot 的 k 当成几段线交叉，一绕一穿再拉紧。|两只手各握绳一头，中央交叉的地方已经扣紧。|看绳环互相穿过后形成一团，记 tie a knot，就是打结。|illustration
drift|drift|把 drift 想成没有主动掌舵，方向交给风与水。|一片秋叶漂在向下延伸的湖面，周围水纹缓缓散开。|叶子没有自己用力，跟着水慢慢被带走，记 The leaf drifts away。|illustration
adapt|ad · apt|apt 是合适，ad 是朝向，逐步把自己调到新环境的尺寸。|海风吹着草与树，帐篷支在挡风的一侧岩石旁。|把住处挪到岩石背后以适应风况，就是 adapt to the wind。|illustration
temptation|tempt · ation|tempt 是引诱，-ation 是作用或对象，把想要的东西吊在眼前。|女子盯着装饰好的水果蛋糕，一根手指已经伸向一颗草莓。|还没行动却想拿一颗的冲动就是 temptation。tempt 是引诱。|illustration
cigar|cigar|把 cigar 想成卷得较粗的整段烟叶，与细纸烟外形区别开。|打开的长木盒里有一根粗棕色卷烟。|借它比普通香烟粗，常被放在硬盒里的形状，记 a cigar。|illustration
mutual|mut · ual|mut 联想交换，-ual 是关系，信任或帮助的箭头两边都有。|两位邻居分别从自己园里拿出菜篮，隔篱笆相互递过去。|帮助同时从两边发生，记 mutual support，即相互支持。|illustration
goodness|good · ness|good 是善，-ness 是品质，把好意变成稳定待人的方式。|雪地里，孩子弯身给冷着的人裹上厚毯。|good 是好的，-ness 形成表示品质的词。把分出温暖这份善意记作 goodness。|illustration
charcoal|char · coal|char 是烧焦，coal 是炭，木材在缺氧条件下炭化后变成黑块。|烤网上摆了蔬菜，网格下有冒着红气的黑色燃料块。|看木炭在网下燃烧、把上面的食物烤熟，记 a charcoal grill。|illustration
fragile|frag · ile|frag 是碎片，-ile 联想容易变成，轻碰就可能碎成片。|女子托着一只细玻璃挂件，盒中还有软衬。|用双手托和放入软衬想象它掉下就易碎。fragile 形容易碎的物件。|illustration
rib|rib|把 rib 想成胸口一根根弯曲护栏，从脊柱绕向前方。|医生的手指向骨架前胸的一根弯形骨，胸前还有好几根。|沿胸部绕向背部看到保护胸腔的一排弯骨，单根就是 a rib。|illustration
lonesome|lone · some|lone 是独自，-some 表示带来这种感受，一个人待着也想有伴。|一人坐在小桌一侧，另一把椅子空着，他望着桌面。|用对面的空位和独自坐着的神态记 feel lonesome。|illustration
coffin|coffin|把 coffin 想成葬礼中郑重安放逝者的长形容器。|花束摆在封好的长木箱上，几人肃立在箱两侧。|用葬礼的花束和供遗体安放的木箱辨认 a coffin。|illustration
transaction|trans · act · ion|trans 是双方之间，act 是行动，-ion 是过程，两边完成钱物或业务往来。|菜摊处货物装袋递给顾客，顾客伸手付款。|把给货与付钱视为同一次买卖，记 a transaction。|illustration
catalog|cata · log|log 是记录，cata 联想逐项向下，是 catalogue 的另一拼写。|客人在家具陈列间看一本放着不同椅子照片的册子。|可以翻册去选实际摆出来的家具，记 a furniture catalog。catalog 是美式拼写。|illustration
remote|re · mote|mote 联想移动，re 联想离开熟悉中心，越移越远。|一小片村庄坐落在深山之间，近处和远处是大片树林与山。|看要走很远才抵达的小村，记 a remote village。|illustration
dumb|dumb|把 dumb 想成没经过脑子就按下决定键，b 不发音。|人站在玻璃门外扶额，屋内桌面上能看见她想拿的东西。|假设她把钥匙留在屋内，可懊恼地说 That was a dumb mistake。dumb 在这里是口语里「很傻」的意思。|illustration
breed|breed|把 breed 想成同种动物把生命接力棒交给下一批幼体。|两只鸟站在一窝幼鸟两侧，雏鸟刚从巢里露头。|从成鸟筑巢到孵育幼鸟，Birds breed in spring 里的 breed 表示繁殖。|illustration
nerve|nerve|把 nerve 想成身体内部传递信号的细长通信线。|人体模型上细黄色线从背部延伸到肩和臂，医生手正指着线。|把传递感觉和动作信号的线联想到 nerve，也就是神经。|illustration
sustainable|sustain · able|sustain 是维持，-able 是能够，今天用了也不毁掉明天继续用的条件。|树桩旁有人种下一株新苗，后方仍有森林。|从砍过的地方补种新树联想 sustainable forestry，重点是现在使用后还顾得上未来森林。|illustration
pottery|pot · tery|pot 是陶罐，-tery 联想成组陶制品，把泥做的杯盘罐收一起。|棚架上摆着多只罐、杯和碗，颜色与花纹各不相同。|把由泥塑成再烧硬的这些器物合在一起记 pottery。|illustration
dependence|depend · ence|depend 是依靠，-ence 是状态，支撑线一直连向外部来源。|学步的孩子抬头，两手攥住成人的手指维持站立。|depend 是依赖，dependence 是依靠某人才能完成动作的状态。|illustration
boast|boast|把 boast 想成把自己的成果装进扩音喇叭，越说越大。|得奖的人举着奖杯又弯臂给旁人看，表情得意。|若他反复说自己比别人强，记 boast about winning。boast 是夸耀。|illustration
conservative|con · serv · ative|serv 是保存，con 联想守在一起，-ative 是倾向，更愿保留旧办法。|有新式圆椅送来，一人仍站在传统木椅旁表示选择。|借家具的选择联想 conservative taste，指偏爱保留原有式样、对新变化谨慎。|illustration
turnip|turnip|把 turnip 想成泥土里白紫相间的圆根，叶子从顶部伸出。|泥土上露出圆根，靠叶的一圈紫，往下渐白。|从绿叶摸到紫白圆根，记 a turnip 是芜菁。|illustration
encounter|en · counter|counter 联想对面，en 联想进入，突然与某人某事打照面。|徒步者停在林间小道，一只狐狸从前方横过。|双方本无约定却在一条小道相遇，记 encounter a fox。|illustration
acid|acid|把 acid 想成化学标签上的酸类，不靠尝味判断实验材料。|实验员戴着手套，往一小块白色固体上滴液体，出现气泡。|用实验室里辨认溶液的场景记 an acid，指具有酸性的物质。|illustration
proportion|pro · portion|portion 是一份，pro 联想对照，把这一份和整体比。|玻璃碗中红果较多，蓝果只占一角。|把蓝果数量和整碗总数相比较，得到 the proportion of blue berries，也就是它们占的比例。|illustration
sniff|sniff|把 sniff 想成鼻子短短向里吸一口气，专门接收气味。|小狗伸鼻子贴近刚进门的人鞋前，尾巴翘起。|想象短短地连续吸气来辨气味，记 sniff a shoe。|illustration
faithfully|faith · ful · ly|faith 是信任忠诚，-ful 是充满，-ly 是方式，承诺一直照着做。|病床旁的大狗坐在同一处朝病人望，离床沿很近。|借一直不离开主人身边的样子记 wait faithfully。faithfully 在此表示忠实地。|illustration
furnish|furn · ish|furn 提示 furniture 家具，-ish 是配备，把空房变成可住空间。|两个人把长沙发抬向空墙，室内还有几样刚放好的家具。|从还没有沙发到把它安排进客厅，记 furnish the room。|illustration
farewell|fare · well|fare 联想前行，well 是好，告别时祝对方走得好。|乘车的人从车窗挥手，站台上的人也把手伸得很高。|看两只手隔着列车告别，记 wave farewell，就是挥手告别。|illustration
glitter|glitt · er|把 glitter 想成很多小亮点轮流闪，像把星光撒在表面。|几滴水挂在绿叶叶尖，阳光照出很亮的反光。|让反光在一颗颗水滴间闪动，记 The drops glitter in the sun。|illustration
flock|flock|把 flock 想成一群鸟的方向连成同一个整体。|牧羊人站在草坡边，多只羊聚在附近一起吃草。|用 a flock of sheep 把这些羊合成一群。flock 也常用于鸟群。|illustration
pesticide|pest · icide|pest 是害虫等有害生物，-icide 是杀灭，用于控制这类生物。|戴护具的人在菜地边操作喷雾，叶上能见到虫咬的孔。|pest 是害虫，-cide 有杀灭的意思。pesticide 指用于防治有害生物的农药。|illustration
hose|hose|把 hose 想成能绕弯、能收卷的中空长线。|园丁握着末端喷嘴，长绿管绕回墙角水龙头处。|顺水从龙头经可弯曲的长管到花上，手里的这一条就是 hose。|illustration
cling|cling|把 cling 想成手指变成小钩，紧紧抓住不松开。|小孩两臂抱住成人的一条腿，身体紧紧贴着裤管。|像图里牢牢抓住不松手，记 cling to someone。|illustration
clash|clash|把 clash 当成两个硬物撞在一起的铿锵声，再联想两个安排撞车。|两个人各搬一把椅子，恰好从两头挤向同一扇门。|把对向的路线当作冲突的形象，a clash 可指两种意见或安排撞到一起。|illustration
counter|counter|把 counter 想成顾客与服务人员之间那张长工作台。|人把装菜的篮子放在店员与自己之间的长条台面。|在这个台面上交货、付钱、接小票，记 a shop counter。|illustration
decimal|decim · al|decim 提示十，-al 是体系，把单位按十分之一继续细分。|桌上一根整长条和数根分成相同小块的短条并排。|假设每小块是长条的十分之一，可以写 0.1。decimal 是按十进位表示的小数。|illustration
liver|liver|把 liver 想成身体里的大型加工站，参与代谢与物质处理。|医生指向人体模型里腹部右上方一大片红褐色器官。|跟着指尖找胃旁这块大的器官，记 the liver，即肝脏。|illustration
behalf|behalf|把 behalf 想成发言牌上写着别人名字，你替那一方说话办事。|有人从颁奖者面前接过杯，旁边轮椅上的人鼓掌。|若她替同伴上前拿奖，可以说 She accepted it on his behalf，代表他。|illustration
jerk|jerk|把 jerk 想成平稳拉绳突然变成猛的一下。|女子突然拉开厨房抽屉，里面的铲勺都被带得向上飞。|从很平稳到猛地扯动，记 jerk the drawer open。|illustration
lens|lens|把 lens 想成一片透明弯曲材料，让光路按需要会合或散开。|放大镜罩在绿叶上方，镜内的叶脉明显比外面粗。|改变光线、让叶脉看得更大的是镜框里的 lens。|illustration
sideways|side · ways|side 是侧面，ways 是方向，身体朝旁边挪而非正前方。|人物侧转身，收肩通过家具和门框之间的窄空。|正着过不去时让身体侧着移动，记 move sideways。|illustration
deeply|deep · ly|deep 是深，-ly 将程度推到内心深处而非浅表。|女子把花盆抱紧贴在胸口，闭眼微笑。|用动作和表情想 she cares deeply about the plant。deeply 在这里加深关心的程度。|illustration
octopus|octo · pus|octo 是八，pus 联想足，把八条腕从中心伸出去。|橙色水生动物向不同方向伸出多条带吸盘的腕。|octo- 表示八。认腕上的吸盘、再想到八条腕，记 octopus。|illustration
former|form · er|把 former 想成档案里排在当前版本之前的一张旧任职牌。|老人端详一幅旧照片，照片里年轻的人们穿着制服。|若照片是过去工作时期所照，可称 the former staff。former 形容从前的。|illustration
slot|slot|把 slot 想成机器外壳上一条刚能放进硬币卡片的窄口。|手指捏住一枚硬币，对准自动售货机上狭窄的长口。|沿硬币能刚好插进去的缝找到 a coin slot。|illustration
astronomy|astro · nomy|astro 是星，nomy 是规律研究，从天体运动寻找宇宙规则。|观测者把望远镜架在野外朝向月亮，背景布满星点。|从通过镜筒看月球和星空联想 astronomy，也就是研究天体的学科。|illustration
scold|s · cold|cold 是冷，s 联想声音，责骂像冷硬的声音迎面压来。|大人站在地毯边指着泥脚印，小孩低头听。|借因把泥带进门而受训的场景记 scold a child for the mess。|illustration
circuit|circ · uit|circ 是圈，联想电从起点出发，沿连接回到另一端形成通路。|电池、亮灯泡和开关由电线绕成一圈。|沿线从电池出发，经灯和闭合开关又接回电池，这一路叫 an electric circuit。|illustration
freshen|fresh · en|fresh 是清新，-en 是使成为，把沉闷环境换成清爽。|女子把两扇窗打开，窗帘随进来的风扬起。|fresh 是清新，-en 表示使变成。开窗换掉闷空气可说 freshen the room。|illustration
evident|e · vid · ent|vid 是看见，e 是显露，-ent 表示特性，证据直接摆在眼前。|男孩嘴角沾着碎屑，蛋糕托盘几乎空了，大人望着他。|不用再问也能看出他吃过，It’s evident that he ate some。evident 表示很明显。|illustration
lottery|lot · tery|lot 联想抽签，-tery 是方式，获奖取决于随机抽取。|有人手持从装满彩球的透明筒里抽出的一个球，旁人看结果。|抽中某个号码才得奖，借随机抽选的环节记 a lottery。|illustration
retail|re · tail|tail 是尾部，re 联想交易链，商品走到流通末端卖给消费者。|服装店柜台前来客正在付款，店员将包装好的货递给她。|一件件把商品卖给最终用的人，就是 retail，零售。|illustration
canyon|canyon|把 canyon 想成地表被河流切开的一道深长大缝。|人靠在红色崖缘，崖下水流在两侧高陡岩壁之间蜿蜒。|从脚下边缘看向深处河道，纵深很大的谷叫 canyon。|illustration
terminal|termin · al|termin 是终点边界，-al 表示所在，旅程在此结束也可从此开始。|拖着箱子的人走过玻璃大厅，窗外能看见停靠的飞机。|用进航站楼后值机、候机、上飞机这套动作记 an airport terminal。|illustration
rage|rage|把 rage 想成怒气超过正常音量，像火一下蹿得很高。|人物在自行车前皱眉攥拳，前轮在路边的碎地上。|从小小的不顺到压不住的强烈怒气，可说 He was shaking with rage。|illustration
bullet|bullet|把 bullet 想成枪械发射时向前飞出的那一小段弹体。|旧式兵器展柜的下部单放着一件小展品，参观者隔着玻璃看。|借历史展柜标签 an old bullet 记 bullet 指子弹。|illustration
tornado|torn · ado|torn 联想撕扯，-ado 联想旋转力量，风柱把地面物体卷起撕动。|田野上天色发黑，一条漏斗状云旋到地面，卷起土。|沿粗云底看到细漏斗碰到地面，记 a tornado，也就是龙卷风。|illustration
instinct|in · stinct|in 是里面，stinct 联想天生刻入，没学过也自然发生。|几只刚孵化的小海龟沿沙面朝海水爬。|从未学过却自然朝海爬，记 act on instinct。instinct 表示生来具有的本能。|illustration
privilege|priv · ilege|priv 是私人个别，ilege 联想规则通行牌，少数人持有额外权限。|绳栏留出一个入口，工作人员放一位来客先进去，其他人还在等。|若只有得到许可的人能优先进场，这项待遇就是 a privilege。|illustration
controversial|contro · vers · ial|contro 是对着，vers 是转，-ial 表示状态，意见转向相反两边。|桌边的人围着建筑模型，有人鼓掌，也有人举手辩论。|假设方案引起赞成和反对的激烈争论，可称 a controversial proposal。|illustration
insufficient|in · sufficient|sufficient 是足够，in- 否定，供给刻度没碰到需求线。|刷墙者看着杯中余漆，墙上的好大一片仍是原来的色。|sufficient 是足够，in- 表示否定。只剩这些漆涂不完墙，The paint is insufficient。|illustration
viewing|view · ing|view 是观看，-ing 是活动，目光跟着画面内容走。|一家人背对画面坐在沙发上，电视正播放豹子或象等动物画面。|将大家一起看节目的活动称 a family viewing，也就是一次观看。|illustration
dim|dim|把 dim 想成亮度旋钮被调低，轮廓还能看到却不清楚。|夜里房间只有床头小灯亮着，远处的被子和墙变成暗影。|比较灯下小圈光和四周暗处，记 a dim light，就是亮度很低的光。|illustration
triangular|tri · angul · ar|tri 是三，angul 是角，-ar 是形状，三个角组成轮廓。|女孩拿着红色三角积木，旁边还有圆柱和方块。|tri- 是三，angular 和角有关。沿积木走过三条边和三个角，认出 triangular。|illustration
tutorial|tutor · ial|tutor 是辅导者，-ial 是相关，小范围带着学生练会。|成人围着桌面模型给两三位孩子讲解，孩子可以凑近观察。|tutor 是辅导老师。这种用模型和提问逐步讲给一小组的课可记 tutorial。|illustration
stroll|s · troll|troll 联想慢慢挪步，s 联想舒缓，走路不是为了赶时间。|两人沿平静的湖岸慢慢走，手边没有急着赶路的行李。|借不赶时间、边走边看风景的动作记 stroll by the lake。|illustration
plentiful|plenti · ful|plenti 提示 plenty 充足，y 变 i，-ful 是满，供给满得不怕缺。|水果摊从台面到下面的筐都装满蓝莓和其他果子。|plenty 是大量，-ful 带出丰富之意。连下层篮子都满的样子可以记 plentiful supplies。|illustration
psychologist|psycho · log · ist|psycho 是心理，log 是研究，-ist 是专业人员。|两人坐在各自椅子上，一侧在问话或倾听，另一侧举手叙述。|psychology 是心理学，-ist 提示从事者。图中专业听取并分析想法的一方可以是 psychologist。|illustration
trunk|trunk|把 trunk 想成树的主承重柱，上方许多枝条从这里分出去。|大树有一根粗直的木干，小孩张臂抱住它，地下还能看到根。|沿根向上到树枝分开之前，这一根粗大的支架就是 tree trunk。|illustration
literary|liter · ary|liter 是文字，-ary 是相关，进入作品语言与艺术表达的领域。|几个人在书架前各拿着一本书，有人正在读给别人听。|用分享小说和诗歌的聚会记 a literary discussion。literary 形容与文学作品有关。|illustration
honor|honor|honor 与 honour 是拼写变体，联想把尊敬郑重授给有贡献的人。|台上年长者接受颁奖，台下的人鼓掌。|用被当众认可的时刻记 receive an honor。honor 是美式拼写，对应荣誉。|illustration
status|stat · us|stat 是站，-us 联想所处位置，在社会关系图里站在哪一格。|中央有人坐华丽座椅，两侧分别有人站立或跪地行礼。|比较座位与礼节，就能看出人物在社会中的不同位置。social status 指社会地位。|illustration
adequate|ad · equ · ate|equ 是相等，ad 是朝向，数量刚好对得上需要。|几个人的野餐碟都分到了食物，桌中央还有盛主食的大碗。|假设份量满足这一群人的需要，There is adequate food for everyone。|illustration
optional|option · al|option 是选项，-al 是相关，列出来可以选但不是必须勾。|两个孩子各有一个碗，一个伸手加配料，另一个仅看着。|用一种可加也可以不加的配料，记 The topping is optional。option 是可选项。|illustration
frequency|frequen · cy|frequen 提示 frequent 频繁，-cy 是数值特性，单位时间里数发生多少次。|两只龙头一边不断落滴，另一边只落一滴。|对比同一段时间从两头各数到几滴，这个每段时间的次数就是 frequency。|illustration
demonstrate|de · monstr · ate|monstr 是展示，de 加强，-ate 是动作，把证据演示到眼前。|讲解者在茂盛幼苗和萎蔫幼苗旁举手示意，听众面朝两盆。|把两盆植物放一起展示差别，便能 demonstrate that plants need water。|illustration
disapproval|dis · approv · al|approv 提示 approve 赞同，dis- 否定，-al 是态度，不给肯定票。|大人叉腰望着狗，门边到室内有一串泥脚印。|approve 是赞同，dis- 意思反转。用大人显出不认同的姿势记 disapproval。|illustration
sane|sane|把 sane 想成决定始终留在现实与安全的轨道上。|汽车停在路边，一人见到同伴举着证件或小物，手还贴着额头。|借车坏了一时紧张、随后想清楚解决办法的情形，记 a sane decision，就是理智的决定。|illustration
concept|con · cept|con 是一起，cept 是拿住，把同类事物的共性抓成一个想法。|人物拿木块试做房子模型，头顶画着一座想实现的建筑。|先在脑中出现房子该怎么设计，然后才拿木块试做。前一步的基本构想就是 concept。|illustration
sigh|sigh|把 sigh 想成一口气从胸口缓缓放走，带着情绪。|人物在一堆衣物旁坐着，嘴边画了一团吐气。|想象看到任务还没完，长长呼出一口气，记 sigh at the pile of laundry。|illustration
convinced|con · vinc · ed|vinc 联想征服疑虑，con 加强，-ed 表示疑问已被理由解决。|维修者和住户在水槽边握手，住户朝维修者微笑。|假如检查过水槽后相信问题已经修好，可说 He’s convinced that it works now。|illustration
contemporary|con · tempor · ary|con 是共同，tempor 是时间，-ary 是相关，与眼下生活处在同一个时代。|参观者在现代馆里看颜色鲜明、形状抽象的雕塑。|借与我们同一个时期创作的艺术来记 contemporary art。|illustration
solo|solo|把 solo 想成舞台上只留一束聚光灯，独自完成主要声部。|拉琴的人独自站在聚光下，其他乐手都坐在旁边。|听众这一段只听见她一个人演奏，记 a violin solo。|illustration
arabian|arabia · n|Arabia 指阿拉伯半岛地区，-n 把地名接成描述词。|骆驼队沿沙丘走向有棕榈的绿洲，远处是干燥山地。|借沙漠、骆驼和绿洲联想到 Arabian Peninsula。Arabian 在这里形容阿拉伯半岛的。|illustration
whisper|whisper|把 whisper 想成尽量只让身边人听到的一小股气声。|男孩把嘴凑近女孩耳旁，前面还有小孩正在睡。|为了只让旁边的同伴听见且不吵醒别人，把说话变得很轻，记 whisper。|illustration
gravel|gravel|把 gravel 想成大石头碎成许多小硬粒，铺路时脚下会沙沙响。|园丁从独轮车倒出灰白小石子，铺宽一段花园路。|看小石子一颗颗滚开、铺好就能踩，记 a gravel path。|illustration
curriculum|curric · ulum|curric 联想 course 路程，把整个学习阶段要走的课排成路线。|老师身前有地球仪、画具和球，代表班级里要学习的几类活动。|把地理、艺术、体育等都纳入校内学习计划，得到 a school curriculum。|illustration
welfare|wel · fare|wel 提示 well 好，拼合时保留一个 l；fare 联想生活前行，人们能否过得健康有保障。|大人给老人递碗，老人坐在扶手椅上，腿上还铺着毯子。|把吃得好、有人照料、身体安适都当成需要关心的事，记 care about someone’s welfare。|illustration
offensive|offens · ive|offens 联想冒犯，-ive 表示会产生这种作用，让人感到被侮辱。|餐桌上一人夸张做手势，旁边的女子皱眉侧过身。|如果他说的话让人感到被冒犯，就可叫 an offensive remark。|illustration
territory|terr · itory|terr 是土地，-itory 是范围，把受某方管辖的一片地圈出来。|山谷、村落和田地被圈在同一个透明圆罩下。|借罩的边线来想这片地方由谁占有或管辖，记 the territory。|illustration
warehouse|ware · house|ware 是货物，house 是房屋，把交易货品集中收进去。|叉车正举着箱子，高货架分多层存放物资。|把运来的箱子一批批存高、等待送走，这样的大库房就是 warehouse。|illustration
fame|fame|把 fame 想成人的名字从一张嘴传到许多陌生人口中。|走红毯的人被许多相机包围，摄影者相继对着她。|从远处就有很多人认出来、争着拍她，借这个场面记 fame 即知名度。|illustration
prior|prior|把 prior 想成时间列车里排在当前车厢之前的一节。|小泳者来到教练旁拿给他看一块奖牌。|用已获得的奖牌提示以前练过，可以说 have prior swimming experience。prior 放在时间或顺序上表示先前的。|illustration
sewage|sew · age|sew 联想 sewer 下水道，-age 是流经里面的生活污物。|粗管朝水道排出大量褐色污水，近处水面起泡。|从污水管流出的含废物的水就是 sewage。|illustration
ratio|ratio|把 ratio 想成两堆东西之间一座比较桥，不一定先合成整体。|两只碗盛着不同数量的颗粒，可以并排看大小份。|假如一碗两份、另一碗一份，写成 2:1。ratio 就是拿两个数量相比较得到的比。|illustration
poll|poll|把 poll 想成挨个问大家倾向哪一项，再数出不同意见。|市集里有人拿话筒问路人，后面排着几位等着回答。|如果每人回答同样的一个问题以了解大家的看法，便是 a poll。|illustration
intersection|inter · sect · ion|inter 是之间，sect 是切，-ion 是位置，两条路互相切过。|俯视两条路交叉的地方，四边都有人行横道和车道。|inter- 提示之间，sect 有切过的意思。两条道路相交的位置就是 intersection。|illustration
surroundings|sur · round · ing · s|round 是一圈，sur 联想周围，-ings 把身边事物全部收进来。|坐在长椅上的人四周有花、树、步道和池塘。|以长椅的人作中心，看环绕他的一切，记 his surroundings。|illustration
unbearable|un · bear · able|bear 是忍受，-able 是能够，un- 否定，负担超过承受线。|人站在破路的机器旁，两手把耳朵紧紧捂住。|bear 可指忍受，un- 是否定。若声音让人无法忍受，可以说 The noise is unbearable。|illustration
filter|filter|把 filter 想成通道中一张挑选网，让部分通过、把其余拦住。|水倒向装有几层不同材料的锥形器具，下方杯接清水。|跟着水穿过几层、颗粒被留下，记 a water filter。|illustration
consume|con · sume|sume 联想取用，con 加强，资源一份份取出用掉。|人把木柴送进炉膛，橙红火焰已围住旁边的木头。|用火把木料慢慢烧掉的样子记 The fire consumes the wood。consume 可指耗掉。|illustration
numerous|numer · ous|numer 是数，-ous 表示充满，数着数着发现实在很多。|湖面、草岸和远处浅滩都能看到成群的水鸟。|用视线从近处数到远处、到处还有鸟来记 numerous waterbirds，即数量众多。|illustration
pace|pace|把 pace 想成步子与步子之间的节拍，快慢决定推进速度。|两人沿湖边同方向走，年轻的一人放慢脚步配合拄杖者。|用每一段时间走多远的感觉理解 pace。walk at a slow pace 是步行速度慢。|illustration
dread|dread|把 dread 想成事情尚未到来，阴影已经压到心头。|候诊的人坐在门外，斜望房里可见的牙科椅。|从还没坐上去就害怕接下来的诊疗，记 dread the appointment。|illustration
narrative|narr · ative|narr 是讲述，-ative 是展开的内容，把事件按某种方式串成故事。|老人在营火旁讲述，头顶画出一艘船驶在浪里。|把船遇到的事按先后讲给大家听，就成为 a narrative。|illustration
clause|clause|把 clause 想成合同大框里一个单独圈出的约定小格。|双方在一张书面文件前握手，纸上有不同的文字行。|若其中一项专门约定付款日期，可以称 a payment clause。clause 是文件里的一条约定。|illustration
beak|beak|把 beak 想成鸟脸前伸出的硬尖工具，可夹起食物却不是人的嘴唇。|蓝橙鸟跨坐在树枝上，尖嘴正衔一枚红果。|沿果子被牢牢夹住的地方找，鸟嘴这一部分就是 beak。|illustration
chorus|chorus|联想合唱团一到熟悉段落就集体开口。|几个人围篝火唱歌，有人弹奏带节奏，其他人一起张嘴。|想象唱到同一句时大家都能合唱，这一段反复回来的是 the chorus。|illustration
supportive|support · ive|support 是支撑，-ive 表示有这种作用。|赛跑场边有人俯下身搂着另一名运动者肩膀，面对她说话。|用陪在身边鼓励的姿态记 a supportive teammate。support 是支持。|illustration
utterly|utter · ly|utter 是彻底，-ly 把程度推到尽头。|人在叠满箱子的客厅里摊倒在沙发上，四肢放松。|想象搬完箱子已经彻底没力，He’s utterly exhausted。utterly 表示完全。|illustration
democratic|demo · crat · ic|demo 是人民，crat 关联统治，-ic 表示具有这种性质。|几人排队等待，把票放入桌上共同使用的箱子。|把每人的一票留给全体共同决定的做法，记 a democratic election。|illustration
peninsula|pen · insula|insula 提示岛，pen 联想「差一点」，几乎是岛。|细长陆地接着大陆向海面伸去，沿两岸和端头都能看到水。|pen- 来自表示「几乎」的词，insula 是岛。三面水、一端连陆，所以 peninsula 是「几乎像岛的陆地」。|illustration
bound|bound|借 bound 的「绑住」记必然，条件仿佛绑住了结局。|球已碰近桌边的杯子，杯子倾斜，几滴水飞出去。|看杯子已经失去平衡，可以提前说 It’s bound to fall。be bound to 表示必然会。|illustration
allowance|allow · ance|allow 是允许，-ance 指允许支用的一笔分量。|成人在桌边把一小笔钱放向孩子手中，旁边有钱包。|把这笔定期发给孩子自由使用的钱记成 a weekly allowance。|illustration
smuggle|smuggle|把整词联想成货物绕过本该经过的检查。|机场检查者面对打开的箱子，从衣物下看到笼里的小动物。|借海关发现隐藏动物的新闻场景记 smuggle，指违法地秘密运过关境。|illustration
astonish|aston · ish|aston 联想 stun 的「惊呆」，把惊讶拉到说不出话。|魔术师挥手变出一大束花，坐着的孩子抬头张嘴。|从没料到能变出鲜花到全场惊讶，记 The trick astonishes the children。|illustration
realistic|real · ist · ic|real 是真实，把想法拉回现实条件来判断。|背包客望向距离很远的雪峰，脚下先有一段可走的低路。|若体力只够先走到近处，选择这一段才是 a realistic goal。realistic 表示符合实际条件。|illustration
pearl|pearl|用一个白亮小圆点记整词，画在贝壳里面。|海边打开的贝壳内有一颗圆而发亮的浅色珠。|把视线从粗壳转向光滑圆珠，记 a pearl 是一颗珍珠。|illustration
chill|chill|联想凉意钻进衣领，让人打一下寒颤。|风卷秋叶，人物握紧肩边往上拉外衣。|借秋风让人感到一阵凉意，记 feel a chill。|illustration
rake|rake|把整词和梳齿相连，想成给草坪梳头的工具。|花园里有人用长柄耙把散叶拉到一堆。|看工具前端一排齿能把叶拨拢，记 a garden rake。|illustration
recreational|recreat · ion · al|recreation 是消遣，-al 把它变成用途标签。|一家人坐在湖上的划艇里，岸边还有野餐的人。|把划船当作消遣放松，记 a recreational activity。recreation 是休闲活动。|illustration
threat|threat|把危险想成还没落下、已经投出阴影的石块。|大浪冲到崩落的岩岸，房屋就在后面的地面。|看海水再侵蚀就可能危及住宅，The waves pose a threat to the houses。|illustration
pursuit|pur · suit|联想 pursue 追寻，把目光放在一路追赶的目标上。|背包客沿山脊向前，在远处能清楚看见想去的高峰。|把眼睛在目标上、脚步一直追过去的做法记成 the pursuit of a goal。|illustration
atomic|atom · ic|atom 是原子，-ic 表示有关。|人物举着中心聚在一起、外围小球绕行的模型。|atom 是原子，-ic 表示有关。图中的器具是 an atomic model。|illustration
vocational|vocat · ion · al|vocation 是职业，-al 把学习连到将来的岗位。|工匠指导学员使用工具，学员在同一个工作台练手。|用学到后可在工坊上岗的技能记 vocational training，也就是职业技能培训。|illustration
manner|manner|把它想成给同一个动作换一种做法。|一位陶工慢慢扶住泥坯，另一位双手从不同角度操作。|比较两个人怎样塑形，可以说 They work in a different manner。manner 指做法。|illustration
isolation|isol · ation|isol 联想岛，-ation 表示状态，陆地间的连接都断了。|一人坐在窗边室内，远处广场上却是一群正在往来的人。|把室内一人和远处的人群隔开的距离看成 isolation。isolation 指隔离或孤立。|illustration
cheeky|cheek · y|cheek 是脸颊，联想笑着顶嘴还不脸红。|孩子伸手偷摸盘中的饼干，脸上带着调皮的笑，大人转头看。|借大胆拿一块还笑着回看，记 a cheeky grin，即放肆又调皮的笑。|illustration
controversy|contro · vers · y|contro 是相对，vers 是转，双方看法转向不同方向。|多方坐在模型边讨论，有人指另一边，有人举手反驳。|一份计划引起公开的意见对立，便是 a controversy。|illustration
master|master|借名词「大师」记动词，练到自己成了这方面的老手。|陶艺人已经能不用老师扶手，直接把转盘上的泥做得平整。|从需要示范到独立控制形状，记 master a skill，也就是熟练掌握。|illustration
obesity|obes · ity|obes 提示 obese，-ity 表示状态，联想医生评估脂肪是否积累过多。|医生用软尺测量患者的腰围。|借医疗评估记 obesity 指肥胖这种健康状况。实际判断不能仅靠外形。|illustration
fleece|fleece|联想从羊身上剪下、仍连成厚厚一片的毛。|浅色羊站在桌边，桌上摊着从羊身上剪下的大团卷毛。|把剪下来的这整团羊毛记成 a fleece。顺着羊走到桌上的毛来记。|illustration
numb|numb|末尾 b 不发音，联想手指也安静到不再传来触感。|下雪时人摘了一只手套，皱眉看着露出的手指。|冷得手指一时感觉不到触碰，可以说 My fingers are numb。|illustration
observe|ob · serve|ob 联想面对，serve 借「守」，守在一处仔细看。|人藏在叶后用望远镜对着枝头鸟巢，保持一段距离。|慢下来仔细看它的活动，记 observe the birds。observe 表示观察。|illustration
outlet|out · let|out 是出去，let 是放行，把商品从仓库送进销售出口。|顾客在衣架旁选衣，柜台就在同一个售卖空间里。|把售出同品牌商品的这间店记成 a retail outlet。|illustration
accessory|access · ory|借 access 的「接入」，联想给主体接上的附加物。|拍摄者从包里拿出一小件，往已经拿着的相机身上装。|主体相机能独立使用，另外配的闪光灯一类可以叫 an accessory。|illustration
publicity|public · ity|public 是公众，-ity 表示受到公众关注的状态。|电视摄制者在面包店外对着店主、面包桌和新招牌拍。|拍摄后会让更多人注意这家店，这种公开曝光就是 publicity。|illustration
suck|suck|联想用嘴把空气往里抽，液体跟着上来。|孩子含住吸管，果汁从玻璃杯里沿细管往上。|图里的气流让饮料沿吸管上升，记 suck juice through a straw。|illustration
treaty|treat · y|treat 联想双方打交道，想象谈妥后把约定写成正式文件。|几方代表在旗帜前隔桌伸手，资料摊在各自面前。|设想代表们按同一份书面协议落实约定，记 sign a treaty，签条约。|illustration
stable|sta · ble|sta 提示站立，把东西想成稳稳站住。|人在桌边双手推桌面，桌上的碗依然稳稳留在原处。|有人用力也不容易摇晃，The table is stable。stable 指稳定。|illustration
division|divis · ion|divis 提示 divide 分开，-ion 表示分成几份的过程。|在同一室内一人扫地，一人整理台面。|把整屋清洁拆成各自的一项，就是 a division of labour。divide 是划分。|illustration
rooster|roost · er|roost 是鸟歇脚处，想象鸡棚里最先从栖架跳下来打鸣的那只。|大公鸡立在木桩上，冠红、背后日光刚照出来。|用红鸡冠、弯尾和清晨站在高处报晓的样子记 rooster。|illustration
competent|compet · ent|compet 联想 compete，能上场也能独立把工作做好。|修车人把车轮放稳，附近各样工具已经分好。|假设他能独立检查并装好轮子，可以说 a competent mechanic。|illustration
margin|margin|把它想成文字停下后，纸边剩的一条走道。|白页中央只有一幅小鸟画，四边围着宽宽的空白。|从画走向纸的边缘，留出的这圈地方就是 margin。|illustration
virtually|virtual · ly|virtual 联想实际效果已近似，-ly 把差距压到可忽略。|女子倾着大碗往里看，碗里只剩小小一粒。|还有一粒，但跟空碗几乎一样，可说 The bowl is virtually empty。|illustration
coldness|cold · ness|cold 是冷，-ness 把冷变成感受或状态。|冰水边有人披毯缩身，腿刚从水中抬出。|cold 是冷，-ness 把人感到的冷变成状态名词。借冰水记 the coldness of the water。|illustration
conventional|convent · ion · al|convention 是惯例，-al 表示按惯例进行。|教师站在黑板前，学生在一排排面朝黑板的座位上。|把这类长期常见的讲台式课堂记成 a conventional classroom，表示沿用通常做法。|illustration
fortress|fort · ress|fort 是堡垒，联想再套一圈厚墙，把防守做得更坚固。|很高的石城立在陡崖，外围是厚墙和有垛口的塔楼。|把厚墙、险峻地形和高处守望合成一个有防护的地点，记 a fortress。|illustration
inadequate|in · adequate|adequate 是够用，in- 否定，现有数量没够到需求线。|冰冷大厅一角有人围一小团火，离他们稍远就是暗处。|一小团火供不起整个大厅的热，The heating is inadequate。in- 否定 adequate。|illustration
effectiveness|effect · ive · ness|effect 是效果，-ive 表示能奏效，-ness 关注究竟有多奏效。|女子擦过积垢的桌面，布经过处留下一个干净圆斑。|对比沾污和干净的两块，观察清洁方法有没有达到目标，记 its effectiveness。|illustration
pollutant|pollut · ant|pollut 提示 pollute 污染，-ant 指造成污染的东西。|水管口附近流出黑色物质，水面铺开有油光的一层。|pollute 是污染，pollutant 是进入环境造成污染的东西。|illustration
reflection|re · flect · ion|re 是回，flect 是弯转，-ion 表示光线折返形成的像。|山和树在平湖水中形成几乎对称的倒影。|让目光从真实山峰越过水线去看下面反过来的山峰，记 a reflection。|illustration
actual|actu · al|actu 联想实际发生的事，-al 把目光从预测拉回事实。|近处台上是屋子的缩小模型，后面有能进去居住的大房子。|从表示设计的模型转向真实造好的房子，记 the actual house。|illustration
occasional|occasion · al|occasion 是某一次，-al 表示只落在个别时刻。|野餐者伸手感到落下的几滴雨，背景的天空大致明亮。|如果雨滴间隔很长才有，记 an occasional drop of rain。|illustration
bitterly|bitter · ly|bitter 是苦，-ly 让言语或感受带着苦味。|骑车人站在已经脱出的锁旁皱眉，垂下手望着车架。|借遇到损坏或失落时很难受的语气记 complain bitterly，表示痛苦或愤愤地抱怨。|illustration
fragment|frag · ment|frag 提示破碎，-ment 联想破开后留下的一小件。|手里捏着带釉色的碎瓷片，旁边同样花纹的碗缺了一角。|沿断边找到可对上的位置，这一小块从整体断开的东西就是 fragment。|illustration
abolish|abol · ish|把 abolish 想成按正式程序把一整条旧规定从册子划掉。|工人在拆公路上原有的收费亭，汽车从旁经过。|把拆除想成废除旧收费办法的结果，记 abolish the toll。abolish 常指正式废除制度或规则。|illustration
bamboo|bamboo|用两个 o 联想竹竿截面，圆而中空，竹节一段段接起来。|高高的绿色细秆成片生长，秆上可见一节节的节点。|沿一根秆从下到上找节点和窄叶，记 a grove of bamboo。|illustration
rap|rap|借 rap 的「短促敲击」联想字词紧贴节拍落下。|表演者握话筒，一旁的人用调音设备配合。|用话筒里的词跟上节拍、像讲话似地有节奏地说出，记 rap。|illustration
shepherd|shep · herd|shep 提示 sheep 羊，herd 是群，照管羊群的人。|背包的牧者沿坡前行，成群白羊沿同一方向跟着他。|sheep 是羊，herd 是成群照管的动作。跟着羊群前面领路的人记 shepherd。|illustration
striking|strik · ing|strik 提示 strike 击中，-ing 形容视觉或感受像被击中。|俯视许多暗伞，正中一把红伞一眼能找到。|借红色像突然击中视线的感觉记 a striking contrast，即格外醒目的对照。|illustration
copyright|copy · right|copy 是复制，right 是权利，把复制等使用行为连到权利人。|创作者拿着画，来客的手被隔在透明隔板另一侧。|copy 是复制，right 是权利。用玻璃隔开来比喻复制作品前通常需要权利人许可，记 copyright。|illustration
disgust|dis · gust|gust 联想尝味，dis- 联想拒斥，像尝到怪味马上后退。|桌上一碗东西让女子皱眉，手掌向外把它推开。|把看见或闻到后立刻想避开的强烈反感记作 disgust。|illustration
accomplish|ac · compl · ish|compl 提示 complete，把事情补足直到做成。|工匠站在一把做好了的椅子旁，桌边还有制作工具。|先有木头和工具，最后有能坐的椅子，记 accomplish a task。accomplish 就是完成。|illustration
hostile|host · ile|host 联想敌对一方，-ile 表示带着这种态度。|有人试着伸手交谈，另一人叉臂转身，表情生硬。|若她表现的不只是冷淡，还有敌意，可说 a hostile response。|illustration
typhoon|typhoon|把整词和气象图上西北太平洋的巨大云旋相连。|岸边浪冲上来，棕榈树被风压弯，天上是巨大的旋云。|用狂风暴雨、巨浪和旋转云系记 a typhoon，指西北太平洋等地的强热带气旋。|illustration
county|county|把 county 想成地图上比城市标签大、包含若干城镇的一块。|鸟瞰图把好几个村镇、农田与道路圈在同一片。|把图上的几个镇看成由一个地方行政单位管辖，这里可用 a county。|illustration
curl|curl|把 c 当作卷到一半的弧线，再把发尾向里绕。|窗台上的干叶向内卷，边不再贴着台面。|跟着边角逐渐收进弯弧，记 The dry leaf curls up。|illustration
moreover|more · over|more 是更多，over 联想在前一点上再加一层。|桌边一人讲建筑模型，指出结构之外的另一处设计特点。|借添加另一条优点练 It is spacious. Moreover, it gets plenty of light。moreover 用于递进补充。|illustration
harmony|harmony|把几个不同声音和谐叠在一起，转到人与人相处。|邻居们在菜园分享花盆和工具，有人站着交接物品、有人蹲着照料。|从各自做不同的事却相互配合，记 live in harmony，也就是和谐相处。|illustration
relevant|relev · ant|relev 联想「连回题目」，-ant 表示有这种联系。|修车人举起车轮，台面却同时放着与修车无关的骰子。|如果要找故障，轮是 relevant to the repair 的，骰子帮你看出何谓「相关」。|illustration
melody|melody|把 melody 想成乐谱上可以单独哼出来的一条线。|女子横吹长笛，旁边的孩子倚着地板看她吹。|想象把笛声中可跟着哼唱的一串音挑出来，记 a melody。|illustration
mortgage|mort · gage|gage 联想抵押担保，想象房屋在还清借款前一直挂着担保牌。|买家与银行人员在房屋模型旁商量，桌面有成摞钱。|把房子用作担保、借来的钱用于买房，这种贷款就是 mortgage。|illustration
promising|promis · ing|promis 提示 promise 承诺，-ing 描述像给未来作出好承诺。|老师看学员把泥碗做得很匀，抱臂微笑，似乎满意。|眼下的成品让人期待他的进步，可以说 a promising student。promising 指有发展前途。|illustration
dent|dent|把 d 的圆边想成原来平整的面，再用拇指压出凹位。|红色自行车的车架有一小处向内凹的伤痕。|把管子原来的圆弧跟凹进去的地方对比，记 a dent in the frame。|illustration
dialect|dia · lect|lect 提示说话，把同一种语言想成各地说出的不同调子和用词。|旅行者驻足听当地的人说话，他们在同一个村口交谈。|若人们说同一种语言，却有当地惯用词和发音，可以说 a local dialect。|illustration
surgeon|surgeon|把整词和手术室里负责外科操作的医生连在一起。|戴口罩的人站在强光下操作，病床有干净布层覆盖。|用专业手术室里的操作分工记 surgeon，指做外科手术的医生。|illustration
dynamic|dynam · ic|dynam 提示力量，-ic 表示带着这股劲。|创作桌旁几人同时站着、讨论和动手，有人快步走来。|用人来回走、工作持续推进的场面记 a dynamic team。|illustration
follow-up|follow- · up|follow 是跟随，up 联想把初次处理后仍没做完的事接续起来。|医生在屏幕上的手部影像前，再次托起患者的手查看。|假设是处理后回来复查进展，可说 a follow-up visit。follow-up 是后续检查或行动。|illustration
self-employment|self- · employ · ment|self 是自己，employment 是工作安排，自己的活由自己经营。|陶艺人独自在自家柜台后把产品交给来客，周围都是她的陶器。|self 是自己，employment 指就业。靠经营自己的小生意工作可记 self-employment。|illustration
alongside|along · side|along 是沿着，side 是一侧，双方在同一方向并行。|两人并排骑车，沿湖边同方向前进。|从一辆车看另一辆紧挨在一侧，记 ride alongside someone。|illustration
substance|sub · stance|sub 是下面，stance 是站立，联想撑起眼前样子的真实材料。|戴手套的人用匙举起浓稠的紫色材料，材料垂到小瓶。|若还不确定它究竟是什么，就可称 a purple substance。substance 指一种物质。|illustration
fortunate|fortun · ate|fortun 提示 fortune 好运，-ate 表示有好运相伴。|雨幕外很湿，有人已经站到屋檐下，衣服没被雨淋。|碰巧在开淋之前走到挡雨处，可以说 She was fortunate to find shelter。|illustration
harmful|harm · ful|harm 是伤害，-ful 表示会带来这种后果。|倒伏的桶流出深色液体，边上植物的叶子已经发蔫。|harm 是伤害，-ful 表示能带来这种影响。黑液可能对植物有害，记 harmful to plants。|illustration
mineral|miner · al|miner 联想到矿工，-al 把线索连回地下的矿物。|桌面摆着紫色、蓝色和白色的结晶石块，观察者手里托一块。|把天然晶体中的不同矿物材料看作 different minerals。|illustration
purely|pure · ly|pure 是纯的，-ly 表示理由或用途只含这一种。|做饭的人往碗中放草莓，跟另一些可选配料分开。|若味道只由草莓提供，可以说 It’s made purely from strawberries。purely 在此表示完全、仅仅。|illustration
significance|signific · ance|signific 提示 signify 表明，-ance 是所传达的分量。|工人站在架子上摸拱门顶石，其他楔形石都拱向那里。|看中间那块石怎样帮助拱保持结构，记 the significance of the keystone，就是它的重要性。|illustration
willingness|will · ing · ness|will 是意愿，-ing 表示愿意，-ness 把这种态度变成名词。|人从门口伸手帮来者接住大木箱，来者尚未要求。|手主动伸过去接住的做法体现 willingness to help。willing 是愿意的。|illustration
technician|techn · ic · ian|techn 提示技术，-ian 指从事这个领域的人。|工人蹲在打开的洗衣机旁，工具和拆下来的部件都在地上。|用技术查故障再修到能用的人可称 a repair technician。|illustration
possess|possess|联想把钥匙和写着你名字的所有权牌都握在手里。|人物打开陈列柜向人展示自己收集的许多钟表。|钟表都是他所有的，可以说 He possesses a collection of clocks。possess 表示拥有。|illustration
soy|soy|把 soy 放在豆浆到豆腐的豆制品路线起点。|桌上摆着成荚的豆、碗里的豆粒、豆腐和豆奶。|从原料的豆追到豆腐和饮料，记 soy 指大豆。|illustration
decline|de · cline|de 是向下，cline 联想倾斜，折线开始往下坡走。|鱼缸从高到低排成一列，水位和可见的鱼都逐步减少。|沿这几个缸比较数量，The fish population declines。decline 可指下降。|illustration
puncture|punct · ure|punct 是刺点，-ure 联想刺过后留下的孔。|骑车人蹲着沿轮胎找破损，手贴到轮子外缘。|如果尖东西扎出让气漏掉的小孔，能说 repair a puncture。|illustration
unconscious|un · conscious|conscious 是有意识，un- 否定，意识像灯突然熄灭。|病床上的人闭眼平躺，医护俯身检查他的反应。|conscious 是有意识的，un- 是否定。若确实叫不醒没反应，可说 He is unconscious。|illustration
inevitably|in · evit · ably|evit 联想避开，in- 否定，后面把不可避开变成副词。|杯在桌沿翻倒，水正沿固定方向流进下面敞开的包。|假设此刻再也来不及挪包，水会不可避免流进去，The water will inevitably get into the bag。|illustration
shovel|shovel|把它想成把手延长的大勺，可以舀起沙土。|雪堆里插着长柄工具，尖端的宽铲面正埋进雪边。|用宽面一次铲起一大块雪，记 a snow shovel。|illustration
ignorant|ignor · ant|ignor 联想没有了解，-ant 描述知识还没补上的状态。|孩子看着棋盘摊手，对面的长者正把一枚棋子举给他看。|假设孩子第一次听某条规则，记 be ignorant of a rule，表示不了解。|illustration
acquaintance|acquaint · ance|acquaint 是使认识，-ance 联想只建立了一层表面认识。|公园路上两人从各自方向经过，远远抬起手打个招呼。|若两人认识但并无深交，可以用 greet an acquaintance 来表达。|illustration
apparent|appar · ent|appar 提示 appear 显露，-ent 表示样子已显在眼前。|孩子在拆开的礼盒旁张开双臂跳起，大人看见后笑了。|开心不必开口就能从动作看出来，His excitement is apparent。apparent 表示显而易见。|illustration
frustration|frustr · ation|frustr 提示阻挠，-ation 是一次次撞墙留下的心情。|打印机出口卡着皱纸，办公者抓头，桌边还有纸团。|想把一件事做好却接连被堵住，记 feel frustration。frustration 指受挫感。|illustration
proverb|pro · verb|verb 联想话，pro 联想说到人前，想象大家口口相传的短话。|年长者边和孩子谈话边指地上的苗，想象图里画出大棵树。|借长辈用种树劝人有耐心的场合，记 a proverb。proverb 是流传开来的简短经验话。|illustration
transition|trans · it · ion|trans 是跨越，it 联想走，-ion 是从一种状态走到另一种的过程。|桥的一端是冒烟工厂，另一端是风机，人正从旧侧走向新侧。|用过桥把来自旧做法、走向新系统的一段过程形象化，记 an energy transition。|illustration
yacht|yacht|把整词与码头边供休闲航行的船配在一起。|湖上小船挂着两面白帆，甲板里有人坐着享受航行。|把用于游览、消遣的这类帆艇记作 yacht。|illustration
lantern|lantern|用一盏有罩、能拎着走的小灯记整词。|露营者夜里拿着一盏带提手的灯，脚边被照亮一圈。|跟着手提的灯从帐篷往湖边走，记 carry a lantern。|illustration
apparently|apparent · ly|apparent 是表面显现的，-ly 提醒判断来自看到或听到的信息。|屋檐下的人撑伞，脚边地面都是积水，仍能看到落雨。|借现场迹象可以推知天气，Apparently it rained for hours。apparently 可表示看起来或据说如此。|illustration
pimple|pimple|把 p 的圆肚想成皮肤小小鼓起一点。|男孩对着镜子触摸脸上的一个小红凸点。|把视线定位到手指触着的单个小包，记 a pimple。|illustration
starve|starve|把饥饿想成食物储量降到零，还持续很久。|露天聚会的人各拿空碗，中间是一只看起来没剩什么的大锅。|借缺食的情形记 If there is no food for long enough, people can starve。starve 表示长期挨饿。|illustration
envy|envy|把目光放在别人手里那份自己也想要的东西上。|两名骑车人交谈，一人低头靠在自己的车旁，目光朝另一辆。|如果他希望也有那辆新车，就可以说 He envies his friend’s bike。envy 是羡慕。|illustration
assumption|as · sumpt · ion|sumpt 联想先拿来用，-ion 指还未核实就被放进推理的前提。|人物一边伸手去拿雨衣，一边想起乌云，窗外仍见日光。|她先按「可能下雨」作准备，即使还没证实。这种用来先做判断的念头就是 an assumption。|illustration
crisis|crisis|联想时间线上的红点，事情已紧迫到需要马上决定。|天花板向下漏大量的水，一家人忙着搬桶接水。|需要很多人立刻一起处理，否则水还会扩散，借这种紧急转折记 a household crisis。|illustration
logo|logo|把 logo 想成名字缩成一个一眼可认的小图案。|面包店工作人员捧着印有相同麦穗图案的纸袋。|让人看到麦穗就认出是哪家店的标记就是 its logo。|illustration
bloom|bloom|把 oo 想成两个花苞同时撑开。|窗边粉色玫瑰有的还是花苞，有的已完全展开。|沿花苞到张开的花瓣想象 Roses bloom。bloom 作动词表示开花。|illustration
aisle|aisle|借同音 isle「岛」来记，两排座位像两座岛，中间留出通道。|旅客拖箱沿飞机上两排座椅之间的长通道走。|从一排座位的边缘看到对侧座位，中间给人走的是 the aisle。|illustration
ancestor|ancest · or|ancest 联想家谱前端，-or 提醒这里指人。|长辈指着旧相册，让孩子看几代人的黑白肖像。|把照片中比祖父母还早的家庭成员记作 an ancestor，即祖先。|illustration
possessive|possess · ive|possess 是拥有，-ive 表示倾向，想把人或事牢牢圈成「我的」。|孩子把一堆玩具紧贴胸前，旁边孩子伸手也拿不到。|possess 是拥有，possessive 形容对属于自己的东西很想独占、不愿与人分享。|illustration
motivated|motiv · ated|motiv 提示 motive 动机，-ated 联想内在发动机已启动。|女孩戴着耳机坐在书前，主动拿另一册资料过来。|借知道要完成什么就主动找书开始的样子记 feel motivated。|illustration
odour|odour|把整词贴到鼻子在看见源头前就收到的信号上。|女子掀开桶盖后把手放到鼻子前，头往后避。|用眼睛看不见、鼻子能察觉到的那味来记 an unpleasant odour。|illustration
soften|soft · en|soft 是软，-en 表示变成。|勺尖按进方形黄油，表面留下一圈明显的凹痕。|soft 是软，-en 使它成为动作。待黄油没那么硬了可说 Let the butter soften。|illustration
breakthrough|break · through|break 是打破，through 是穿过，联想终于穿过挡路的墙。|研发者对着已立起来的装置举起双臂，周围还散着零件。|设想先前卡在一个难关，多次尝试后装置终于成功，便是 a breakthrough。|illustration
convention|con · vent · ion|con 联想一起，vent 联想来到，把人们反复聚在一起形成的做法记下来。|多人围桌时，开口前有人先站起来，旁人坐着听。|借社交场合虽没有写在纸上、大家却习惯照做的规则记 a social convention。|illustration
approval|approv · al|approv 提示 approve 批准，-al 指审核后的同意。|机关式办公场景中，一人在建筑图上盖章，另一人拿着材料站在旁边。|approve 是准许，approval 是得到这道准许。盖章动作可记 get official approval。|illustration
memorable|memor · able|memor 提示记忆，-able 表示能做到，事情过去了还能记得。|年长的徒步者拿着一张照片，想起山中日出并微笑。|memory 是记忆，-able 提示值得记或容易记。多年后看照片仍想起的日出就是 memorable。|illustration
lighten|light · en|light 是轻，-en 是变得，卸下一部分重量。|登山者已经把几本厚书从大背包搬到桌面。|light 是轻，加 -en 表示使变轻。少背几本书就能 lighten the load。|illustration
mislead|mis · lead|mis 是错误，lead 是带领，把人领到错误的路上。|女子拿着漂亮客房照片，却惊讶地望向实际房间。|mis- 表示错，lead 是引导。照片若把她引向不合真实房间的想象，就会 mislead the customer。|illustration
alarming|alarm · ing|alarm 是警报，-ing 描述引起这种警觉的事。|橙色汽车引擎盖已掀开，上方冒出一大团黑烟。|见到滚滚黑烟的人马上担心情况严重，记 alarming smoke from the engine。|illustration
external|extern · al|extern 提示外边，-al 表示属于，把位置放到边界外。|人在梯上用滚筒涂房子的窗外墙面，宠物留在室内。|比较窗内与刷子所在的窗外，the external wall 指房屋的外墙。|illustration
praise|praise|把 praise 想成把掌声变成说得具体的一句话。|教练蹲在球场上，竖拇指鼓励刚帮助同伴的球员。|把竖拇指换成一句说他做得好的话，记 praise someone for helping。|illustration
surgery|surg · ery|surg 提示 surgeon，-ery 联想外科医生进行的操作及其领域。|手术室上方亮着两组环灯，几位医护站在铺好布的床边。|用器械、遮布和灯下的配合场面记 undergo surgery，接受外科手术。|illustration
southward|south · ward|south 是南，-ward 是朝向。|地球仪上出现向下的示意路线，从北侧带到南美洲靠近极地的一端。|south 是南，-ward 表示朝向。沿图从高纬北侧向南一带走，记 head southward。|illustration
arch|arch|在整词上画一道弯梁，两端落地，中间抬高。|石头门两侧竖立，上方以一道弯起的砖石连接。|顺拱上缘从一侧往上再下到另一侧，记 a stone arch。|illustration
implication|im · plic · ation|plic 联想折叠，想象一句话里还折着未明说的后果。|骨牌从一点倒下后，分成几条路线通向工厂、住宅等。|把第一张牌看成一项决定，每条支路是它可能造成的影响，记 an implication。|illustration
triple|tri · ple|tri 是三，把同一份数量复制成三份。|桌上一只盘只有一张松饼，旁边另一盘叠了三张。|tri- 表示三。把三层对照单层，记 triple the amount，表示三倍。|illustration
genetic|genet · ic|genet 提示基因遗传，-ic 表示与它有关。|成人与孩子在双螺旋模型旁，孩子伸手触它。|gene 是基因，-etic 描写与基因有关。用双螺旋联想到 genetic information。|illustration
ostrich|ostrich|把整词配给长腿长脖子、跑得快却飞不起来的大鸟。|高脚大鸟从草原走过，颈很长，黑色身体带白羽。|先认长脚、再看到小头离身体很高，记 an ostrich。|illustration
nutrition|nutri · tion|nutri 提示滋养，-tion 指身体获取并利用营养的过程。|孩子拿勺进餐，桌上备有蔬菜和不同种类的食物。|把这些食物供给身体所需的材料和能量一起理解，记 good nutrition，好的营养摄入。|illustration
creation|creat · ion|creat 提示 create 创造，-ion 指过程或成果。|转动的陶轮上双手塑出一个碗，旁边还有原先的一块泥。|create 是创造，creation 是创造出的东西或过程。用泥坯变成碗来记。|illustration
decay|decay|联想完整结构一小块一小块地失去原样。|森林里断木已出现松散碎屑，表面长着苔藓和蘑菇。|从完整树干到能轻易碎开的朽木，The log is decaying。decay 是逐渐腐烂。|illustration
mammal|mamm · al|mamm 提示乳房，借母体用乳汁喂幼崽来记。|花猫侧卧，几只小猫贴在它身边吃奶。|用母猫哺育幼仔这一能看见的特征记 a mammal，也就是哺乳动物。|illustration
spiritual|spirit · ual|spirit 是精神，-ual 让话题落在内在信念和体验。|人物脱鞋坐在溪边，静静看水流过山石。|借宁静中反思生活和内心的场景记 spiritual well-being，表示精神上的安适。|illustration
quarterly|quarter · ly|quarter 是四分之一年，-ly 把事件按这一周期排开。|同一聚会分在四格里，周围分别是春花、夏叶、秋叶和冬雪。|quarter 指一年四分之一，每一季出现一次就是 quarterly。|illustration
occupy|occupy|联想一块位置被人或物填住，别的东西暂时进不来。|搬来的箱子堆满房间，一人从门口已经不容易走进去。|空间被箱子用了，The boxes occupy most of the room。occupy 指占据。|illustration
pebble|pebble|把两个 b 的圆肚想成被水磨圆的石子。|掌心托着一颗灰色圆石，溪边还有一排被冲圆的。|用被水磨得圆、能握在掌中的小石头记 a pebble。|illustration
pitch|pitch|在整词旁画出有白线和球门的一块草地来记球场义。|围观者看向一片有球门和界线的绿地，球队正在奔跑。|沿白线圈出的运动区域就是 a football pitch，足球场。|illustration
minimal|minim · al|minim 提示 minimum 最小量，-al 表示接近最低限度。|女子只把少许水浇到一盆很小的仙人掌根。|mini- 提示小。图中只用所需的一点水，可以说 a minimal amount of water。|illustration
disappearance|dis · appear · ance|appear 是出现，dis- 反转，-ance 指从眼前不见这件事。|魔术师抬起红布，笼中空了，小孩俯身去看。|appearance 是出现，dis- 把含义倒转。用掀布后再也看不到笼中物的结果记 disappearance。|illustration
potter|pot · ter|pot 是罐，联想双写 t 像扶住泥坯的两根手指。|工匠双手触着转轮上的泥坯，周边已有烧成的碗。|pot 是罐或锅，-er 指从事者。做陶器的工匠就是 potter。|illustration
suite|suite|联想几间房互相接起来，当成一套使用。|房门一开从卧室可以看到连着的起居间，里面还有桌椅。|把同一客人能使用的相连房间作为整体，叫 a hotel suite。|illustration
color-blind|color- · blind|color 是颜色，blind 联想辨别某些颜色的能力受限。|孩子看着不同颜色成堆放着的果子，像在比较红与绿。|借区分红绿来记 color-blind 表示色觉异常的一种情况。它可使某些颜色难以区分。|illustration
faculty|faculty|把大学想成一幢楼，按学科分成几个大部门，faculty 就是其中一个。|剖开的大学建筑里有多间不同用途的教室与工作区。|把专门教同一大类学科的这些房间和师生划在一处，记 a faculty of science，理学院。|illustration
ripen|rip · en|rip 提示 ripe 成熟，-en 表示逐渐变成。|果农伸手摘红果，旁边同株藤上仍有更浅色的果实。|ripe 是成熟的，-en 表示变成。沿青果长成可吃的红果来记 Tomatoes ripen。|illustration
huddle|huddle|联想大家把肩膀挪近，缩掉彼此之间的空隙。|狐、獾与兔子都缩到同一把伞下，彼此贴在一起。|雨大、伞下位置小，所以大家挤成一团，记 huddle under an umbrella。|illustration
cater|cater|把它和服务人员按客人要求备餐的画面连起来。|老师在同一陶艺桌边把工具交给大人，也照顾做小件的孩子。|照顾不同学员的水平和需求，可以说 cater to different learners。cater to 指满足特定需要。|illustration
exception|ex · cept · ion|ex 是向外，cept 联想拿，-ion 指从通用规则里拿出去的一项。|一群羊多是白色，中间只有一只黑羊格外显眼。|假设规则是这一群通常为白色，黑羊是不符合的一例，记 an exception to the rule。|illustration
profile|pro · file|把整词联想成脸朝前伸，只留下鼻尖到下巴的一条边线。|女子侧坐当模特，画家沿她额头、鼻子和嘴的侧边勾线。|从画架上的一条轮廓辨出侧着坐的脸，记 draw her in profile。|illustration
exotic|exot · ic|exot 联想外来的，-ic 把它变成形容，像从陌生地方带来的。|来客在热带果摊捧着一颗带硬刺的大果子，旁边挂着香蕉。|借在远方见到不常见的果实记 exotic fruit。exotic 从当地以外的陌生感带出异国风情。|illustration
erode|e · rode|rode 联想啃咬，e 联想向外带走，水风一点点带掉表层。|巨浪冲到崖脚，岩壁下已落有大小不同的碎石。|想浪一遍遍磨掉崖脚的石头，记 Waves erode the coast。erode 是逐渐侵蚀。|illustration
tailor|tailor|借 tail「尾巴」想象把拖地的衣摆改到合适长度。|男子跪到裤脚旁拿着软尺，穿裤子的人站在镜前。|看他按照实际身量调整裤腿长短，记 a tailor 是量身裁衣的裁缝。|illustration
tense|tense|联想绳被拉得紧紧的，紧张时身体也是这样。|人物坐在门外比较靠前的位置，肩背绷直，双手靠拢。|借马上要进门的紧张样子记 feel tense。tense 有身体或情绪绷紧的感觉。|illustration
civilization|civil · iz · ation|civil 联想公民社会，后面指逐渐发展成有制度的社会。|古代河边有船、市场、层叠房屋以及较高的公共建筑。|把定居、交易和组织建设放到同一社会，记 an ancient civilization。|illustration
consideration|consider · ation|consider 是考虑，-ation 是逐项斟酌的过程。|女子站在两件颜色不同的外套之间，左右查看。|consider 是考虑，-ation 形成名词。逐项想哪件更保暖或尺寸合适，就是 give the choice some consideration。|illustration
crane|crane|借 crane 的「鹤」来记，细长的吊臂像伸出去的鹤颈。|工地塔架伸出长吊臂，将一根梁吊离地面。|沿吊索从钢梁向上找到能举起重物的机器，记 a construction crane。|illustration
inquiry|in · quir · y|quir 提示寻求，in 联想往问题内部查。|两人在排水口的河边取水样，一个人拿着记录材料。|若要查污染来自哪里，便会取样和记录，记 carry out an inquiry。|illustration
keyhole|key · hole|key 是钥匙，hole 是孔，钥匙刚好插进这个开口。|钥匙尖刚对准金属锁板的黑孔。|key 是钥匙，hole 是孔。图中匙尖朝向、只有对上才能进入的小孔就是 keyhole。|illustration
unite|uni · te|uni 是一，把分开的成员汇成一个整体。|两岸的人同时帮忙把两段木桥推向中间，桥下有水。|从分在两端到接成一条通路，记 unite the two sides。unit 提醒从多个部分看成一体。|illustration
interface|inter · face|inter 是之间，face 是面，想象两套东西在同一面碰头。|女子对着平板上的图标点选，边上的台灯已亮起。|图标是人与设备交流的接触面。通过屏幕的 interface 发出指令，就能控制物品。|illustration
embassy|embassy|把整词放在外国首都挂着本国国旗的办公楼上。|旅行者在有国旗的建筑入口，把证件递给工作人员。|假设他到本国在国外的外交代表处办证件，那里就是 an embassy。|illustration
meantime|mean · time|mean 联想中间，time 是时间，把前后两件事之间的空当圈出来。|女子把餐盘摆上桌，灶边还有锅具，可以等另一件事做完。|借同一时间里作准备练 The food is cooking. In the meantime, she sets the table。|illustration
creep|creep|用两个 e 联想两只脚轮流安静地挪。|人物弯身踮脚上楼，朝有灯的门小心迈步。|一阶一阶轻缓且不想被察觉，记 creep upstairs。|illustration
motivation|motiv · ation|motiv 提示动机，-ation 指使人开始并继续行动的动力。|骑车者顺山路上坡，远处坡顶有人举起胳膊。|把到坡顶和朋友会合作为让他继续踩车的理由，记 his motivation。motivate 是给予动力。|illustration
caution|caut · ion|caut 联想小心，-ion 把这种态度留在决定前。|有人在发亮的湿地上慢抬一脚，手伸向台面稳住身体。|从脚下容易滑的情形想到用谨慎的办法前行，walk with caution。|illustration
colorless|color · less|color 是颜色，-less 是没有。|有彩色液体的试管排在架上，手举着一支液体透明的试管。|color 是颜色，-less 表示没有。和下面的红蓝色相比，手上液体是 colorless。|illustration
distress|di · stress|stress 是压力，联想它压得更重，到了很难承受的程度。|女子在沙发上用双手遮住脸，身旁有人靠近安慰。|借难受到遮脸和需要人安慰的状态记 in distress。|illustration
riot|riot|把整词联想成公共秩序被人群中的暴力冲撞打乱。|街上人群骚动，破损物散在地上，两侧的人群互相对峙。|当公共场合的人群骚动变成破坏和失序，这类事件叫 riot。|illustration
spit|spit|联想嘴里突然「噗」地向外推出东西。|刷牙的人低头对准洗手盆，嘴前能看到溅下的水点。|把漱口水从嘴里吐到盆中，就是 spit the water out。|illustration
scale|scale|借 scale 的「刻度」记规模，用刻度看事情到底有多大。|人和施工设备在多层大矿坑里显得很小。|拿人车去对照挖掘场一层层的坡，记 the scale of the operation，指工程的规模。|illustration
plough|plough|把整词配给在田里拉开一道道沟的农具。|拖拉机后方的农具切入泥土，身后留成行的翻土槽。|沿金属件找被翻过来的土，图里这一组农具是 a plough，也就是犁。|illustration
snap|snap|把发音联想成细硬物突然断开的「啪」。|一只登山靴压向横在道上的细枝，枝已有断口。|想象一脚压下去发出「啪」声，The twig snaps。snap 是突然折断。|illustration
clumsy|clum · sy|clum 联想手忙脚乱，脑中画一只胳膊刚转身就碰到东西。|女子手向两边张开，桌上杯子倾倒，大片水正流开。|借动作没控制好就碰倒杯子记 a clumsy movement，动作笨拙。|illustration
loosen|loose · n|loose 是松，接 -en 时去掉原词末尾 e，意思是变松。|女子双手向外拉开贴着颈部的围巾。|loose 形容松，-en 表示使变松。让围巾和颈部留出距离就是 loosen the scarf。|illustration
hardware|hard · ware|hard 联想摸得到的实体，ware 是器件。|打开的电脑机箱里露着风扇、板卡和线材。|手能摸到并拆下的实际部件合称 computer hardware。图中风扇和电路板都是例子。|illustration
prohibited|prohibit · ed|prohibit 是禁止，-ed 表示受到限制。|看守抬手拦住准备把食物递给小鹿的人。|用管理者明示不许喂食的场景，Feeding the deer is prohibited。|illustration
scrape|scrape|联想硬边贴着表面走，把上面薄薄一层带下来。|手推硬塑刮片，车窗上厚霜被刮落，露出深色玻璃。|看刮边贴住硬面往前移动，记 scrape ice off the windscreen。|illustration
anger|anger|把怒气想成听到不公后胸口一下升高的温度。|女子立在砸碎的花盆边低头看，胳膊绷得直。|从原本好好的花盆到碎了一地，借气愤反应记 anger，即愤怒。|illustration
relief|relief|联想从肩膀上卸掉一袋沙，身体站直，心也放下来。|女子跪在门边抱住回来的猫，眼睛闭着笑。|假设找猫时很担忧，现在担心放下了，这种松一口气的感觉就是 relief。|illustration
pave|pave|把整词联想到工人用一排砖将泥路盖平。|园丁把扁石一块块放在土径上，后段已经铺好。|把原本的泥路盖成好走的石路，记 pave the path。|illustration
classify|class · ify|class 是类，-ify 是使成为，把物品按共同特征分成类。|手工桌上有许多小物，被女子按不同外形分放进几类。|class 可指类别，-ify 带出使归入。按共有特征分组，就是 classify the objects。|illustration
enquiry|en · quir · y|quir 提示寻求，把问题递过去求一条回答。|参观者到前台指向室内一处，工作人员抬手答复。|借到前台打听位置的场景记 make an enquiry，也就是询问。|illustration
masculine|mascul · ine|mascul 提示男性，-ine 表示带有相应特征。|模特架上挂有传统男式西装，旁边摆领带和皮鞋。|用这套传统上被认为偏男性化的设计，记 a masculine style。|illustration
tickle|tick · le|借 tick 的轻轻一下，想象几次短触碰累积成痒感。|大人拿东西轻轻挠到孩子脚边，孩子笑着缩起脚。|借脚缩开又忍不住笑的反应用 tickle someone’s foot。|illustration
kidney|kidney|把整词和腰背内侧的一对豆形过滤器连起来。|医生指向人体躯干模型里的两个红褐色豆形器官。|在腰背附近两侧找一对用来过滤血液的器官，记 kidney。|illustration
foresee|fore · see|fore 是在前，see 是看见，还没发生就先看出苗头。|人在晾衣绳边看到乌云已压过来，抬手望向那边。|fore- 表示之前，see 是看。真下雨前就提前看出可能性，记 foresee trouble。|illustration
registered|register · ed|register 是登记，-ed 表示已经完成。|接待人员把一张凭据递给来访者，柜台上有电脑。|若已核过姓名并录入名单，可以说 The visitor is registered。|illustration
ashore|a · shore|shore 是岸，a 联想朝那里，把脚步或船的方向指向岸。|船在浅水边，人提着行李把脚跨向近处沙滩。|shore 是岸。由船或水向岸走，go ashore 就是上岸。|illustration
analyze|ana · lyze|lyze 联想拆开，ana 联想逐层，把整体拆成几部分来理解。|观察者将材料分在几只小碟里，在放大镜下看其中一份。|把整体拆成几份分别研究其特征，记 analyze the samples。|illustration
excess|ex · cess|ex 是超出，cess 联想走，走过需求线后的那一部分。|水杯已经满，继续浇下来的水从杯沿漫到桌面。|看容器所需的量已经够了，剩下溢出来的一部分是 excess。|illustration
corporation|corpor · ation|corpor 是身体，-ation 联想让许多人和部门合成一个法律主体。|玻璃办公楼内一间会议室多人围桌，外边还有很多工作人员。|把不同部门和这间会议室都归到一个企业组织，记 a corporation。|illustration
considerate|consider · ate|consider 是考虑，-ate 在这里描述会提前为别人多想一步的人。|公交上，年轻乘客从座位站起，把空位指给拎重袋的老人。|consider 可指考虑别人。用主动让座这一体贴动作记 considerate。|illustration
footprint|foot · print|foot 是脚，print 是印记，脚一落地就印在上面。|沙滩上脚刚抬起，潮湿沙面留下明显的脚形。|foot 是脚，print 是印迹。脚离开沙面还看得见的就是 footprint。|illustration
livestock|live · stock|live 是活的，stock 联想农场饲养的那一批动物。|圈栏里有牛和羊，农人站在旁照料。|用农场中养来生产的牛羊合称 livestock。|illustration
unjust|un · just|just 是公正，un- 使公正的天平失衡。|两位农人各有货物，中间的人给他们的分量明显不同。|just 可表示公正，un- 否定。若两边本应得到相同待遇，这样分就是 unjust。|illustration
confess|con · fess|fess 提示承认，con 联想把遮藏的细节一并说出。|孩子捏着打破物品的一片站在大人面前，其他碎片在脚边。|假设他把自己之前想藏住的过错说出来，可说 confess to breaking the pot。|illustration
socialism|social · ism|social 是社会，-ism 是思想或制度，把生产资源如何为社会所用放进讨论。|工厂前许多工人并肩站着，共同托住一块长板。|图里共同托举象征集体合作。socialism 指重视生产资料的社会所有或控制的一组思想和制度。|illustration
span|span|借 span 的「跨度」联想双手撑开一段时间。|孩子拼图时旁边一个沙漏正漏沙，还有玩具等着继续玩。|从一粒沙开始掉到漏完，把中间这段当作 a span of time。|illustration
lung|lung|联想胸腔内两个随呼吸一起鼓缩的气囊。|医生手里托着左右一对肺的模型，旁边是整个人体躯干。|用深吸气时胸腔里的器官扩张来记 a lung。图中展示了两个肺。|illustration
existing|exist · ing|exist 是存在，-ing 表示眼下已经处在这个状态。|装修房间时有人处理墙边旧柜，桌椅仍盖着防尘布留在原位。|把装修开始之前已经在那里的一套家具称为 existing furniture。|illustration
overall|over · all|over 联想从上方俯看，all 是全部，许多细节一起纳入判断。|人俯身看完整的社区模型，路、建筑和绿地都在视野里。|让视线离开一座单独的房屋，看整个安排，记 the overall design。|illustration
partially|part · ial · ly|part 是部分，后面变成副词，动作只覆盖其中一些。|木篱左面已刷蓝，右边还有成排原木色，地上放着漆桶。|part 是部分。两段一蓝一木色可以说 The fence is partially painted。|illustration
assemble|as · semble|semble 联想相聚，把分散的零件叫到同一处。|人面对只有几块木板的架子，拿工具把层板固定到两边。|把各自分开的板一件件装成可用的架子，记 assemble the shelves。|illustration
undoubtedly|un · doubt · ed · ly|doubt 是疑问，un- 把疑问划掉，-ly 用来表明判断。|图里一棵向日葵比人物和周围的花高出许多。|doubt 是怀疑，un- 否定。直接比较高度就能说 It is undoubtedly the tallest plant。|illustration
norm|norm|把 norm 想成日常数据图上大家总落到的基准线。|几人在同一入口纷纷弯下脱鞋，地上摆着排好的鞋。|当进门脱鞋是这个地方大多数人照做的习惯，可说 It’s the norm here。|illustration
sting|sting|把尖尖的 i 想成蜂针，词尾带出被扎后持续的痛。|女孩扶着手臂皱眉，画面旁边有一只刚飞过的蜂。|借皮肤突然疼的一下记 A bee can sting。sting 指蜇。|illustration
reluctant|re · luct · ant|luct 联想挣扎，re 联想往回，身体在向前，心却往后拉。|成人站在门边摆出出门衣服，孩子却带着被子避开目光。|借不愿起床、迟疑要不要照做的样子记 reluctant to get up。|illustration
inspire|in · spire|in 是向内，spire 联想呼吸，像给人吹进一口新劲儿。|孩子目不转睛看成人把转盘上的泥塑成器皿。|如果看到对方做得好，自己也很想学，可说 Her work inspired him to try。|illustration
gang|gang|把整词记成总以同一个团伙身份出现的一群人。|夜里几个人一起在一家店门边搬包，另一人在附近留望。|借侦探故事中结伙进行非法活动的情境记 a criminal gang。|illustration
pregnancy|pregnan · cy|pregnan 提示 pregnant 怀孕，-cy 把状态展开为一段时期。|女子坐着抚摸明显隆起的腹部，旁边留着照料空间。|pregnant 是怀孕的，pregnancy 则指怀孕状态或持续的这段时间。|illustration
theory|theory|把零散观察想成图钉，theory 是把图钉连起来的解释。|观测者用望远镜看月亮，前方桌上还有天体排列的模型。|把观测和相关模型放一起，可以用一套 theory 解释为什么这些天体会这样运动。|illustration
seminar|semin · ar|semin 联想种子，一篇阅读材料像种子在小组讨论里发芽。|几个人带资料围同一桌坐着，轮流面向别人说话。|借小组先读材料、再讨论问题的形式记 attend a seminar。|illustration
adaptation|adapt · ation|adapt 是调整以适应，-ation 是调整过程或形成的变化。|湖面上涨的地方，房子建在高脚柱上，出入可以走长阶或坐船。|用抬高房屋应对涨水的做法记 an adaptation to flooding。adapt 是适应。|illustration
wax|wax|把它和燃着的蜡烛边缘软化后形成的小液池相连。|蜡烛燃着，浅色熔滴沿烛身流下并在台上冷住。|跟着火焰边的材料从硬变软，再成滴，记 candle wax。|illustration
moan|moan|把 oa 拉长，联想难受时喉咙里拖出来的一声。|医护人员扶起患者的脚踝，患者皱脸坐在诊桌边。|想象疼时发出较低的一声，He moaned in pain。moan 是呻吟。|illustration
renewal|re · new · al|re 是再，new 是新，-al 指旧期限结束后重新生效。|运动者提包来到健身房柜台，工作人员伸手接卡。|re- 是再，new 是新。到期后续办可再使用的会籍就是 membership renewal。|illustration
illustration|illustr · ation|illustr 联想到照亮，要说明的内容用一张图照清楚。|孩子指向书上铺满一页的鲸鱼图。|把文字里的鲸画出来供读者直接看，图上的鲸是 an illustration。|illustration
acquire|ac · quire|quire 提示寻求，联想找了一圈后终于拿到。|两人在门边接过一张桌子，正把它搬入屋内。|假设是刚买来的家具，可说 acquire a table。acquire 表示新获得并持有。|illustration
aerial|aer · ial|aer 提示空气，-ial 表示与空中有关。|从很高的位置朝下看，河弯和不同色块的田地尽收眼底。|用从空中才完整呈现的河谷来记 an aerial view。|illustration
factual|fact · ual|fact 是事实，-ual 把说法立在可核实的事实之上。|女子望着真实的一碗果，画板上的果形和摆放照实呈现。|fact 是事实，-ual 构成形容词。把可核对的观察准确写出，可以是 a factual description。|illustration
hub|hub|把 hub 想成车轮轮毂，每根辐条都汇到一点。|大型车站前有道路会合，后面多条铁路从两边汇进。|沿各种路线到同一个中心再换向外走，记 a transport hub。|illustration
specific|specif · ic|specif 提示 specify 指明，把模糊范围缩成明确的一项。|架上有一排不同颜色的杯子，女子只朝其中一只取。|用在许多选项中点出这一只来记 a specific cup，即特定的一只。|illustration
assume|as · sume|sume 联想取，把尚未证实的情况先拿来当真。|人物在窗前拿伞，头顶想的却是下雨，窗外仍有亮光。|在没核实会不会下雨之前先照这想法准备，可说 assume it will rain。|illustration
unfortunate|un · fortun · ate|fortunate 是幸运，un- 表示好运没有站在这边。|骑车者被雨淋湿，车在泥路边停下，他扶着额头。|fortunate 表示幸运，un- 否定。借遇雨又得停下的不巧记 an unfortunate situation。|illustration
bungalow|bungalow|用只画一层的房屋剖面记整词。|花草后面是一栋低房，屋顶下一排窗都在同一层。|把屋子的窗口沿地面同一高度扫一遍，记 bungalow，即平房。|illustration
adopt|ad · opt|opt 是选择，ad 是朝向，选过之后正式拿来用。|园丁刚把小苗按成行种入畦中，旁边已有几行用这种做法。|若他改用新的种植方法，可以说 adopt a planting method。adopt 在这里意为采用。|illustration
sole|sole|借 sole 的「鞋底」画一枚单独留下的鞋印来记。|公交座椅向前排到很远，只在一处坐着一名乘客。|把他的座位和其他全空的座椅对照，记 the sole passenger。|illustration
annoyance|annoy · ance|annoy 是惹烦，-ance 是被惹烦后积下的情绪。|读书者皱眉抬头，眼前小虫正沿弯线不停飞。|想象同一只虫反复打断阅读，记 It’s a constant annoyance。annoyance 指烦人的事物或心情。|illustration
concentration|con · centr · ation|con 是一起，centr 是中心，-ation 是聚到中心的过程。|孩子贴近桌面拼建筑模型，四周还有其他人在忙自己的事。|concentrate 是把心思收在一处。盯住要装的细部、不理会周边，说明有 concentration。|illustration
authority|author · ity|author 联想发号施令的人，-ity 指其职位赋予的权限。|工地上一名戴帽的人向吊装方向抬手，其余工人按位置等待。|有资格决定什么时候开动和怎样分工，就是有 authority。|illustration
headquarters|head · quarters|head 是头部，quarters 是驻地，总负责人和指挥工作都放在这里。|图里各处小办公室由线路汇到中央最高的楼。|head 提示主导，quarters 指活动的地方。各单位工作从中央协调，这座中心楼是 headquarters。|illustration
gasp|gasp|用短而急的声音记突然吸进一口气。|跑者停在坡上，双手扶膝，张口大喘。|借忽然大口吸气的动作记 gasp for breath。|illustration
irregular|ir · regular|regular 是规则的，ir- 否定，原本重复的节奏打乱了。|园丁铺的路用大小、宽窄和边缘都不一样的石头。|regular 有固定规整的样式，ir- 否定它。图里的石块可说 irregular in shape。|illustration
loose|loose|用绳圈从紧贴瓶口变成能晃动来记。|人的手推椅腿，图上小线显示它能在接口处摇动。|本来该固牢却能轻易晃，就是 loose。记 a loose chair leg。|illustration
curve|curve|把 c 当作弯过一半的线，继续画便是弯道。|道路绕山腰转出一段弧线，小车沿路转向。|用车轮必须渐渐改变方向的这一段记 a curve in the road。|illustration
union|uni · on|uni 是一，联想许多个体把声音汇成一个团体。|几个工人坐在会议桌一侧，有人面对另一方谈条件。|想象他们为了共同利益结成组织，再集体谈工作条件，记 a workers’ union。|illustration
stumble|stumble|把动作想成脚被挡住，上半身却还往前冲。|徒步者一只脚被石头绊偏，上身和手臂一并往前。|把脚步突然不稳、身体险些摔倒的样子记作 stumble。|illustration
spontaneous|spont · aneous|spont 联想自己发起，事情从现场自然冒出来。|有人突然在广场弹起吉他，路人举手加入跳舞。|假设这些人没有事先约好，而是听到音乐自然参与，可以说 spontaneous dancing。|illustration
ounce|ounce|把整词和食谱重量栏的 oz 记在同一行。|小块黄油和砝码并排放在秤盘，指针有读数。|借秤量一小块食材记 an ounce。常用重量单位 1 盎司约等于 28.35 克。|illustration
bait|bait|把它想成鱼先看见的那一小口食物。|鱼张嘴靠近悬在水中的一小块东西。|把鱼引过来的食物就是 bait。图用鱼眼与嘴朝向的位置告诉你饵在哪里。|illustration
smog|sm · og|sm 来自 smoke 的开头，og 借自 fog 的结尾，烟和雾揉成一个词。|骑车人穿过一片混浊灰雾，城市高楼只剩隐约轮廓。|smog 由 smoke 和 fog 缩合。烟尘等污染让城市空气像雾一样看不清，就是图里的记忆线索。|illustration
brutal|brut · al|brut 联想 brute 野蛮者，-al 表示有这种特点。|制服人很用力地把人推向铁栏，另一人在旁捂嘴。|用毫不留情的粗暴对待记 brutal treatment。brutal 形容残暴的举动。|illustration
durable|dur · able|dur 提示持久，-able 是能，能经受时间和反复使用。|一双厚底登山靴踏在碎石和湿地上，靴身与鞋带仍完好。|借走过磨脚的石路仍能继续用来记 durable boots。durable 表示耐用。|illustration
funeral|funeral|用亲友聚在一起郑重告别逝者的场景记。|几名穿深色衣服的人垂头围着盖花的木棺。|用家人和亲友围着花束与棺木作最后告别的场景，记 a funeral。|illustration
glare|glare|借 glare 的刺眼强光，想象怒意从目光里直射出去。|杯子倒在桌上，一人叉臂皱眉，直直盯着对面的人。|看目光里带着生气，记 glare at someone，意为怒视某人。|illustration
hospitality|hospital · ity|联系 hospitable 好客，记住旅人一进门就有人接待。|主人端一盘热饮和点心走向坐着的客人。|用招呼客人坐下、再送来茶和食物记 show hospitality。|illustration
regardless|regard · less|regard 是顾及，-less 是不带，决定时不让某项条件左右。|雨从树外斜着打下来，一位背包客仍拄杖走出树荫。|把继续走和下雨并列，He continued regardless of the weather。regardless of 表示不管。|illustration
skinny|skin · ny|skin 是皮肤，接 -y 时双写 n，联想瘦到皮肤贴着骨头。|一只身体小而细的猫蜷在厚厚毛毯边上。|从猫身和蓬松毯子的厚薄对照，记 a skinny cat，形容很瘦。|illustration
loyal|loy · al|把整词和一面一直举着、没有换过的队旗相连。|有人拄杖站着，小狗贴在腿旁，别的狗正向远处跑。|同伴都跑走时它仍陪在主人身边，记 a loyal dog。loyal 表示忠诚。|illustration
blockage|block · age|block 是堵住，-age 指堵起来的状况或堵物。|雨水管的弯处塞着枯叶，管上部可见水积在叶堆前。|跟着水走到叶子拦住的位置，记 clear a blockage。block 是挡住。|illustration
advisor|advis · or|advis 提示 advise 提建议，-or 指给建议的人。|两人围着几张旅行照片或路线卡商量，年长者指向其中一处。|advise 是建议，-or 指人。用指出可选路线、把具体意见给对方的角色记 advisor。|illustration
ultimately|ultimate · ly|ultimate 是最终的，-ly 把叙述跳到最后的结果。|人刚走到树篱迷宫将要通向外面的一段路，里头分岔很多。|在绕过一路岔口后最终走出来，可说 She ultimately found the exit。|illustration
commonly|common · ly|common 是常见，-ly 表示普遍出现或使用。|好几桌客人都坐在室外用餐，端盘者从桌间走过。|想象这家餐馆在晴天通常安排户外桌，People commonly eat outside here。commonly 表示常常或普遍。|illustration
rebellion|re · bell · ion|bell 联想到交战，re 联想到反抗，-ion 是反抗活动。|人群聚在城门前，有人举臂，关口的另一方在阻拦。|古代故事里，拒绝服从掌权者并公开起来反抗的事件可以叫 a rebellion。|illustration
extreme|extreme|把刻度想成一直往外拉，拉到两端。|太阳很大，土地裂开，人物只能坐在稀少的小块树荫下。|借热得根本不能在太阳下久待，记 extreme heat。extreme 表示达到极端的程度。|illustration
steward|steward|把整词和在旅程中照管乘客、维持流程的人连起来。|剧场工作人员在成排红椅旁，为新来的家庭伸手指出通道。|图里负责指路、安排来客入座的服务人员可以叫 a steward。|illustration
aid|aid|联想困境中及时伸来的一只手。|运输车旁有人卸下纸箱，居民在另一侧接物。|物品从运送方交给有需要的人，就是 deliver aid，即提供援助。|illustration
rag|rag|把整词记成旧衣服剪下来的一块布。|车间里的人用一块旧皱布擦拭手上的工具。|用随手拿来擦油污的旧布块记 a rag。|illustration
contrary|contr · ary|contr 提示相反，-ary 把两种看法摆成箭头相背。|两人站在分岔路中央，各自的手指向相反方向。|沿手指先看左再看右，借矛盾的指向记 contrary directions。|illustration
cabinet|cabinet|用一排带门、可以把东西藏起来的小格记整词。|女子打开高柜门，把碗往中间的一块层板上放。|在有门的架子里分类收碗盘，图里的就是 a kitchen cabinet。|illustration
perfection|per · fect · ion|per 是彻底，fect 联想做成，-ion 指完成到找不出缺点的状态。|陶艺人托脸细看转盘上一个平整的碗，碗沿匀齐。|perfect 是完美，-ion 表示状态。从找不到边缘瑕疵的感觉记 aim for perfection。|illustration
hitchhike|hitch · hike|hitch 联想搭上别人的车，hike 联想旅行。|背包者在没有公交站的路边伸拇指，一辆车开近。|看他请顺路的陌生车辆带一程，记 hitchhike along the road。|illustration
peak|peak|把 p 联想成折线抬头后抵达的最高点。|背包人站在一段尖雪脊最高处，别的山头都在附近或下方。|从雪坡一路上移到顶尖，记 the peak of the mountain。|illustration
aroma|aroma|把整词和一开盖就飘来的香气记在一起。|橱窗内炉子开着，面包冒汽，来客侧身向那边闻。|把香气从炉内追到鼻边，记 the aroma of fresh bread。|illustration
vaccinate|vaccin · ate|vaccin 提示 vaccine 疫苗，-ate 表示采取接种行动。|医护人员持针筒靠向男子的上臂。|借接种诊室的场景，记 vaccinate someone against a disease，指通过接种给予防护。|illustration
contribution|con · tribut · ion|con 是共同，tribut 联想缴出一份，-ion 把大家添上的份量记下来。|花园中有人拉来手推车，另外几人分别挖土、种苗。|每人完成的那一小项让共同花园更好，可称 a contribution to the project。|illustration
undersea|under · sea|under 是下方，sea 是海，把观察线移到海面下。|水面有船，水下另画出鱼、珊瑚和一处岩洞。|under 是下面，sea 是海。跨过水线去找图中洞穴，记 an undersea cave。|illustration
blizzard|blizzard|把整词记成雪被大风横着吹，远处全白了。|人向前弯身顶着风走，雪片几乎填满眼前，围巾飞向后面。|把猛烈风和密得看不清路的雪合一起，记 a blizzard。|illustration
household|house · hold|house 是房屋，hold 是容纳，联想住在一处的一户。|不同年龄的家人围坐一张餐桌，桌下还有家养的狗。|把同住一所房子的人共同算一户，记 a household。|illustration
correspond|cor · respond|cor 联想成对，respond 是回应，两边逐项能应得上。|桌上几件小木片都有几何轮廓，女子将它们移向相合的块。|一块圆片与圆孔相配，可说 The shapes correspond。correspond 在这里表示相符。|illustration
vast|vast|把整词配给镜头拉很远仍拍不完的景象。|人站在岩缘，前方是一直延伸到地平线的大片红色地貌。|用人的比例对照看不到边的大范围，记 a vast desert。|illustration
segment|seg · ment|seg 联想切开，-ment 是分下来的小段。|盘里有一只剥开的橙子，旁边单独摆一小瓣。|看这瓣独立但能放回原来那一圈，记 a segment of an orange，segment 指分出的一部分。|illustration
scout|scout|把 scout 想成被派出去先观察、再报告发现的人。|观察者在训练场边蹲着，看年轻球员如何带球。|若他负责找有潜力的球员推荐给队伍，就是 a talent scout。|illustration
substitute|sub · stit · ute|sub 是代替，stit 联想站立，先让另一位站到原来的位置上。|做饭者在原料之间挑选，手拿一只小碗，另一手在搅锅。|如果缺某种香料，拿另一种顶上，这个东西可以叫 a substitute。|illustration
sprinkle|sprinkle|想象水从许多小孔落下，每孔只出一点。|手指从汤上方撒下细小绿色颗粒，汤还在冒汽。|抓一小撮分散落到碗面，记 sprinkle herbs over the soup。|illustration
loneliness|lone · li · ness|lone 是独自，联想 lonely 的 -y 变 i，再接 -ness 把感受说出来。|多人在树下野餐聊天，远处长凳上独自坐着一人。|孤单的人想有人陪时感受到的是 loneliness。lonely 形容这份感受。|illustration
infectious|infect · ious|infect 是感染，-ious 提示容易传给别人的特征。|一个孩子咳嗽，画面把飞出的点画向旁边的人。|用可能从一个人传播给另一个人的病，记 an infectious illness。infectious 表示有传染性的。|illustration
hazard|hazard|把 hazard 想成事故没发生时就该圈出的隐患。|人抱着大篮子走近楼梯口，前方地面有下坡且难以看清。|想象抱物遮住脚下容易滑倒，楼梯口在这时就是 a hazard。|illustration
glow|glow|把 o 想成一圈暖光，亮度不刺眼。|壁炉柴堆在暗处发出温暖橘红光，附近的地板反着光。|看光自身在暗处持续透出来，记 The embers glow。|illustration
novelty|novel · ty|novel 是新颖的，-ty 把头一次见到的感觉变成名词。|小孩趴地盯着面前的悬浮地球仪，普通玩具散在另一侧。|新鲜的东西让他移不开眼，可说 It’s a novelty to him。novelty 是新奇感或新奇事物。|illustration
dip|dip|把 i 想成只往下点一下，短暂入液就提起。|手捏草莓柄，在深色巧克力碗里浸过一端再提起。|向液体里短短地一下又拿出来，记 dip a strawberry in chocolate。|illustration
archaeologist|archaeo · log · ist|archaeo 是古代，log 提示研究，-ist 是研究者。|人在发掘沟里用小工具拨土，露出一只旧陶罐。|借耐心找出过去人们留下的物品来记 an archaeologist，也就是考古学家。|illustration
republic|re · public|public 是公众，联想把国家事务放到公共一边。|发言者在公众面前讲话，王冠被放在一旁的展柜。|图里的王冠退到展柜里，可联想到 republic 的国家元首并非世袭君主。|illustration
chairman|chair · man|chair 是主持席，man 是人，坐在主持席上带会议流程。|会议桌一端坐着主持者，两侧参会者转向他听。|chair 可指主持席。坐在这里安排谁发言、组织会议的人是 chairman。|illustration
donation|don · ation|don 提示给予，-ation 是给出去的钱物或行为。|两人站在门口交接装着食物或用品的大纸箱。|物资自愿交给帮助别人的组织，记 make a donation。donate 是捐赠。|illustration
settlement|settle · ment|settle 是解决争议，-ment 是事情定下来后的结果。|两户人隔过木篱笆握手，中间的调解者微笑。|想象他们争过界线后终于达成处理办法，reach a settlement 就是达成和解。|illustration
bullying|bully · ing|bully 是欺凌，-ing 指持续或反复出现的行为。|走廊里较高的孩子弯身逼近被堵在柜边的孩子，另一人从后面来。|假设这种以大压小反复出现，就可称 bullying，即持续的霸凌。|illustration
exaggerated|exaggerat · ed|exaggerat 提示 exaggerate 夸大，-ed 指说法已被放大。|钓鱼人站在湖边把双臂张得很宽，鱼篓和竿在一侧。|假设他讲鱼的大小比实际夸张很多，记 an exaggerated story。|illustration
evenly|even · ly|even 是均匀，-ly 要求各处份量差不多。|做饭者把碎配料洒到长方食物上，边缘和中间都有一层。|让每处接受近似的量，记 spread the topping evenly。evenly 表示均匀。|illustration
invader|invad · er|invad 提示 invade 入侵，-er 指闯进来的一方。|画中城门有防守者，一些人正从城外爬上梯。|从城门外强行闯入的那一方可称 an invader。invade 是入侵。|illustration
interest-free|interest- · free|interest 是利息，free 是免除，账单上利息一栏为零。|上下两幅都画两人交接同样大小的一笔钱，方向相反。|把两幅当借出、归还，若还的数等于借的数、没有额外利息，就是 an interest-free loan。|illustration
specialty|special · ty|special 是特别，-ty 指特别擅长的方面。|烘焙师正把最拿手的花纹加在一整个派上，旁边的人注视。|若这家店最出名的就是这个派，可说 This pie is the baker’s specialty。|illustration
grand|grand|联想台阶、门厅和灯架都比平常大一号。|高廊连着一重重金色拱与吊灯，走在下面的人显得小。|跟着人走进开阔大厅，看到装饰、空间都宏大，记 a grand hall。|illustration
pamphlet|pamph · let|-let 提醒小，把完整主题压进薄薄几页。|医护人员递给患者一份很薄、配有食物图的小折页。|用折起来能拿走、打开有简明说明的样子记 an information pamphlet。|illustration
database|data · base|data 是数据，base 是存放和使用它的基地。|人在电脑上打开许多分格的资料，像从整柜中抽出一份。|data 是数据，base 提示集中存放的地方。整齐存起来又能检索数据的系统是 database。|illustration
lobby|lobby|把它记成进楼后先走到、再分流去各房间的空间。|宽阔玻璃门内有几把座椅，人们从门进来再去前台。|从门到接待柜台之前的公共等候区就是 lobby。|illustration
processing|process · ing|process 是逐步处理，-ing 展开由原料到成果的步骤。|果实沿传送带进入装置，下面排着已经装液体的瓶。|从苹果变果汁需要经过不同工序，记 fruit processing。processing 指把原料加工。|illustration
massive|mass · ive|mass 是大块或大量，-ive 描述有这种体量。|一个很小的人站在罩满枝叶的粗树干前。|拿人物身高作参照，这样粗大沉重的体量可以说 a massive tree。|illustration
stall|stall|用市集上一个可停步购买的小格记整词。|街上有遮棚的小台面摆满果子，店主在台后卖货。|用一张相对简易、能在市集卖东西的台面记 a market stall。|illustration
breeze|breeze|联想只吹动发梢、却不把伞掀翻的风。|窗户开着，白帘被轻轻掀开，椅子上的人仍放松。|看薄布慢慢扬起来但室内不乱，记 a light breeze，也就是微风。|illustration
appreciate|ap · preci · ate|preci 联想到价值，-ate 表示承认价值，转到对帮助心怀感谢。|来客拖箱站在门口，伸手感谢前来接待的人。|借受了帮助后说 I appreciate your help。appreciate 在这里意为感激。|illustration
formal|form · al|form 是形式，-al 表示按规定形式来。|穿西装的两人在桌上文件前握手，文件旁摆着钢笔。|用为签协议而准备的着装与手续记 a formal agreement，也就是正式协议。|illustration
mitten|mitten|把手套画成两个袋口，一个给拇指，其余四指共用一个。|孩子举着毛线手套，拇指单独伸出，其余四指在一个袋。|从图里的拇指隔间和四指共用的大口找 a mitten，连指手套。|illustration
meditation|meditat · ion|meditat 提示 meditate 静思，-ion 把练习变成名词。|人闭眼盘腿，两手自然搭在膝上，旁边连猫也趴得安稳。|用安静坐着和专注呼吸记 meditation。meditate 是冥想。|illustration
plaster|plaster|用抹刀带过墙面后留下一层浅色材料来记。|工人用抹刀把浅色浆料沿墙面抹平。|看糊状材料填掉墙面凹凸、干后形成平面，图中材料就是 plaster。|illustration
spotlight|spot · light|spot 是一点，light 是光，把光集中到一个地方。|黑舞台上只有一道强光打在中央舞者身上。|spot 是一点或小块区域，light 是光。集中照亮她的那盏灯就是 spotlight。|illustration
dusk|dusk|把整词记在日落与彻底天黑之间。|天际从橙色变深紫，营地刚点起灯，地景已暗下去。|把太阳落后、天还留一点光的过渡记 at dusk。|illustration
refreshing|re · fresh · ing|re 是重新，fresh 是新鲜有精神，-ing 描述能带来这种感觉。|骑车人歇在树下举水瓶喝，脚边是车，面向开阔的湖。|运动热了之后喝一口凉水觉得清爽，It’s refreshing after the ride。|illustration
uneasy|un · easy|easy 是轻松，un- 否定，心里没法轻松下来。|旅客站在空旷站台回头看，眉头抬着，手紧提行李。|easy 可以指自在，un- 表相反。借她担心车不来的神态记 feel uneasy。|illustration
advance|advance|把进步想成原来停在地图第一站，现在向前挪了一站。|研究者并排举着旧式器件和一项尺寸更小的改进品。|把旧工具发展到功能更好的新东西看作 an advance in technology。|illustration
scorching|scorch · ing|scorch 是烤焦，-ing 描述热得像会烤焦东西。|金色田地在大太阳下，人坐到树下一手挡着额头。|把晒在太阳里的感觉想成要被烤焦，记 scorching heat。|illustration
liquor|liquor|联想酒柜里少量倒入小杯的高度酒，和普通饮品分开。|服务员向带盖的酒柜伸手，取出盛琥珀色饮料的酒瓶。|借特意存放的酒瓶记 a bottle of liquor，liquor 在这里指烈酒。|illustration
outwards|out · wards|out 是外，-wards 指方向，箭头从中心指向四周。|女子双臂把两扇窗分别推向框外。|out 是外，-wards 表示方向。沿窗扇离开室内的路线，The windows open outwards。|illustration
estimation|estimat · ion|estimat 提示 estimate 估计，-ion 指根据已知数据算个大概。|工匠望着一摞没量过的木板，手指靠在下巴上。|如果不开量尺也先猜约有多少木料，就是 making an estimation。|illustration
tobacco|tobacco|把整词和成束晾干、用来加工烟制品的叶子连起来。|农人在棚内把成排大片叶子吊挂起来晾干。|用烟草叶在棚里成串晾制的样子认 tobacco，指烟草。|illustration
panel|panel|把专家组成的名单想成一块牌，每格写一个评审的姓名。|几位评议者在一张长桌后并排，来访者把资料交到台前。|负责共同听取并评议的一组人称 a panel。|illustration
ceramic|ceram · ic|ceram 联想陶土烧制，-ic 表示这种材质。|工坊中人托着蓝碗端详，身后有窑和其他杯碟。|从泥做成形、进窑烧硬的器物，可形容为 ceramic，比如 a ceramic bowl。|illustration
bless|bless|把它记成把良好的愿望送给人。|穿长袍的人抬手面向低头的一家人，似乎在为他们祈祷。|用为他人祈求平安与福祉的动作记 bless the family。|illustration
tragedy|tragedy|把故事从平静推到无法挽回的悲惨结局。|积水近旁一家人聚在一起相拥，后面救援人员搬运物资。|假设洪水造成严重损失，在讲述事件时可以称 a tragedy，也就是悲剧。|illustration
assembly|assembl · y|assembl 提示 assemble 聚集，-y 指大家被召到一起的活动。|许多学校学生按排入座，台上的人面对大家讲话。|assemble 是集合，assembly 是把人召来的一次集会。图中可叫 a school assembly。|illustration
resemblance|re · sembl · ance|sembl 联想相像，-ance 指对比时能看出的相似。|两人肩挨肩站着，从卷发到脸的轮廓都很像。|resemble 表示像，resemblance 是两者之间的相似。图中一眼能指给别人看的相貌特点就是线索。|illustration
spark|spark|联想火还没烧成一团，先跳出一点短亮。|柴火上方只跳出几个很小却发亮的火点。|从火焰上辨出一颗短暂亮点，记 a spark，就是一粒火花。|illustration
soar|soar|借鹰一下飞向高处的画面记上升。|一串金币离开篮子后像轨迹一样一直攀向高处，旁人仰看。|把硬币越升越高比作价格或支出猛涨，Prices soar。soar 在这里表示急升。|illustration
firewood|fire · wood|fire 是火，wood 是木头，合起来就是特地为生火准备的木头。|人抱着劈好的几根木头走向已有火的炉子，旁边还码着一堆。|fire 是火，wood 是木。专为烧火准备的木料就是 firewood。|illustration
congestion|con · gest · ion|con 是一起，gest 联想堆积，-ion 指太多东西挤在一起的状态。|公交车、轿车和自行车挤在同一段城市道路，前后很近。|车太密而大家都走不快，记 traffic congestion，即交通拥堵。|illustration
impulse|im · pulse|pulse 联想突然一下推力，im 联想心里，念头猛推自己一把。|带着菜篮的顾客经过伞架，突然伸手挑一把伞。|假如原本没计划买、当下突然想到就拿了，记 buy something on impulse。|illustration
handbook|hand · book|hand 是手，book 是书，遇到问题可随手翻。|园丁带着印有花叶说明的小册子，边看边检查玫瑰。|hand 提示随手可用，book 是书。用来现场查办法的简明书就是 handbook。|illustration
off-duty|off- · duty|off 是离开，duty 是值班职责，暂时从值班表上退下。|女子在沙发上喝饮料，旁边还放着工作制服或工作包。|off 指离开工作，duty 指值班职责。人员休息这段时间可以说 off-duty。|illustration
accurate|accur · ate|把拼写联想成两条线合到同一个点，读数和真实值对齐。|天平一端放食材，另一端用砝码，横梁停在接近平的位置。|靠平衡确定量比凭大概可靠，记 an accurate measurement。|illustration
considerable|consider · able|consider 是考虑，-able 是值得，分量大到不能忽略。|园林工站在一堆几乎比他还高的落叶旁，手里拿着耙子。|用落叶堆说明数量不小，记 a considerable amount of leaves，相当多。|illustration
respectful|respect · ful|respect 是尊重，-ful 表示带着这份尊重。|年轻人身体朝着长者，听对方抬手讲完，没有打断。|respect 是尊重，-ful 描写表现出尊重的姿态。图里专心听是 respectful 的一个举动。|illustration
nuclear|nucle · ar|nucle 提示 nucleus 原子核，-ar 表示与它有关。|画面用剖面画出发电设备的中心和往外连接的管线。|nucleus 是核心或原子核，nuclear 表示与原子核有关。借发电厂剖面记 nuclear energy。|illustration
regulation|regul · ation|regul 提示规则，-ation 联想正式定下来的规定。|进入工地前有工作人员递出安全帽，旁边是门禁和工程设备。|若人人必须戴安全帽才可进场，这条有约束力的规定就是 a safety regulation。|illustration
elegant|elegant|把整词记成设计线条简洁，细节也配得恰好。|女子提起长裙在弧形阶梯上转身，姿态舒展。|用简洁流畅的动作和一整片裙摆记 an elegant dress，形容优雅。|illustration
shield|shield|把整词与挡在身体和危险之间的一面硬板相连。|工匠操作车木机时，面前的透明板挡住飞出的木屑。|把木屑的路线沿到透明挡板，从它怎样保护面部来记 a face shield。|illustration
hint|hint|联想答案遮住了大半，只从边上露出一点。|大人指向沙发的一角，孩子顺手势靠近软垫寻找。|她只指出可能的位置，让孩子自行发现，give a hint 就是给一点提示。|illustration
alter|alter|联想 alter 的「另一个样子」，在原物上做改动。|园丁弯身挪动步道两旁的一盆花，其他花盆已重新排成一线。|同一条小路经重新排列变了样，记 alter the arrangement。|illustration
gambler|gambl · er|gambl 提示 gamble 赌博，-er 指下注的人。|穿西装的人在绿台面上伸手拿筹码，台上还有几只骰子。|把筹码押在无法确定的结果上，做这种赌博的人叫 a gambler。|illustration
anticlockwise|anti · clock · wise|anti 是相反，clock 是钟，-wise 是方向，绕圈方向与钟针相反。|两手握罐，盖子上方的箭头从右往上再向左划过。|anti- 是反向，clockwise 指钟针方向。沿图里的箭头反过来转盖，就是 turn anticlockwise。|illustration
congested|con · gest · ed|con 是一起，gest 联想挤积，-ed 表示已经挤住。|城市车道塞满汽车与公交，车辆首尾靠得很近。|用空隙越来越少、大家都走不快的状态记 congested roads。|illustration
ultimate|ultimate|把它记在多条路线全部走完后，只剩一站的位置。|徒步者站在最后一个突起的山尖上，手扶旗杆。|把一路攀登的各站排列到最后，举旗的峰顶可以是 the ultimate goal。|illustration
regulate|regul · ate|regul 联想规则，-ate 表示按规则约束和调整。|管理人员与工人在工厂核对设备，工人正向机械内部查看。|设想他们依据一套标准控制设备运行和安全，记 regulate factory operations。|illustration
seldom|seldom|把它记成月历上很久才出现一次的记号。|厨房里最顶层远高于常用锅，女子伸手够靠上的东西。|假设那件少用物品才放得那么高，可说 She seldom uses it。|illustration
default|default|联想你什么选项都没点时，系统替你保留已选的一项。|桌上的电脑刚被打开，屏幕呈现原先设定好的样式。|如果首次打开时不用亲自选择便已采用某项设置，该项就是 the default。|illustration
sparkling|sparkl · ing|sparkl 提示 sparkle 闪耀，-ing 描述亮点接连出现。|手腕的珠饰反出许多小亮点，四周的光向外散开。|spark 是火花，sparkling 让人想到光点亮了又隐。记 a sparkling bracelet。|illustration
reverse|re · verse|re 是回，verse 联想转，箭头彻底调头。|蓝车尾部朝屋外，正从开着的车库门往后移。|沿原先开进去的方向倒回来，记 reverse the car out of the garage。|illustration
grant|grant|借 grant「授予」来记名词，授出的是用来做事的一笔钱。|两人在停有秋千的场地前交接文件，一个人穿着正式西装。|假设文件同意给这块场地一笔项目款，便是 receive a grant。|illustration
deputy|deput · y|deput 联想委派，-y 在这里记成被派去顶班的人。|围桌的人看着一人把文件交给身边另一人。|若收件者可以在负责人不在时接手她的工作，他担任 deputy，即副职。|illustration
rash|rash|用「看到机会就像碰到热锅一样立刻反应」记轻率义。|门刚打开，有人在浓云和斜雨下迈步往外跑，雨衣仍挂在门内。|没多想就冲进暴雨，记 a rash decision。rash 形容轻率。|illustration
remains|remain · s|remain 是留下，-s 把留下的部分合起来看。|野餐毯上聚着空碗和吃完留下的碎屑，餐已结束。|用人都走了后仍在毯上的东西记 the remains of the picnic。|illustration
stump|stump|把整词画成树干被截断后留在地里的矮木柱。|松鼠蹲在树被砍断的位置，上面露出年轮，下面仍入土。|把原来整棵树留下的最底一截认出来，记 a tree stump。|illustration
vomit|vomit|联想胃里装的东西突然沿原路回来。|船上有人弯腰靠向桶，同伴扶住他的背。|借晕船后向桶里吐的情形记 vomit。vomit 是呕吐。|illustration
revolution|re · vol · ution|vol 联想旋转，re 联想转回，整个社会像翻过一面。|一群人走向有高座与旗帜的厅内，旧座位目前空着。|把空座理解为政权发生巨大改变的象征，可记 a political revolution。|illustration
consumption|con · sumpt · ion|sumpt 提示 consume 用掉，-ion 表示使用资源的过程或总量。|燃料罐用软管连向小发动机。|consume 是消耗，把发动机用了多少燃料说成 fuel consumption。|illustration
long-term|long- · term|long 是长，term 是期限，打算跨过许多个短时段。|园丁弯身栽种小苗，旁边想象画面里已长成一棵大树。|long 是长，term 是一段时期。把今天种下和多年后成树连起来记 a long-term plan。|illustration
restless|rest · less|rest 是休息，-less 是缺少，身心放松不下来。|大人坐着读书等候，孩子脚悬离地，在椅子上挪动。|rest 是休息，-less 提示缺少。等不住、不断动的孩子可以说 restless。|illustration
upon|up · on|up 是上，on 是接触，像把东西放到一个表面上。|猫把爪和头都放在鼓鼓的橙色垫上。|用稍正式的说法 A cat lay upon the cushion。upon 在图中标明猫在垫子上面。|illustration
mathematical|mathemat · ic · al|mathemat 提示 mathematics，-ical 表示与数学有关。|桌上有球、锥体、方块，还有圆规和尺。|mathematics 是数学，mathematical 可描写与数学有关的对象。图里各种形体可用于 a mathematical exercise。|illustration
injustice|in · justice|justice 是公正，in- 否定，天平的一端被压偏。|两名负重的工人分站一边，管理者给出去的钱看着不一样多。|若两人做了同样的工作却受不公平待遇，这件事就是 an injustice。|illustration
bestseller|best · sell · er|best 是最好，sell 是卖，-er 指这件东西，销量站到前排。|客人在一桌书前同时伸手或等着买，桌上成垛摆着同款。|best 提示卖得最多的一组，seller 在这里是商品。许多人都买的一本书叫 a bestseller。|illustration
renovation|re · nov · ation|re 是重新，nov 是新，-ation 指让旧物变新的过程。|工人把已用过的地板拆开，另有人给室内墙重新上漆。|re- 提示再做，nov 与新有关。旧房又变得好用、美观，这是 renovation。|illustration
acre|acre|把 acre 记在田地地图的面积栏，测的是一整块地。|图从空中看出有边界的一片方田，里面有人开小农机。|用一块有很明确边线的地来想测面积，acre 是英亩，1 英亩约 4,047 平方米。|illustration
intensive|intens · ive|intens 提示强度，-ive 描述把许多训练压进较短时间。|教练一直盯着泳道中的运动员，手上像拿着计时用品。|想象短时间内一组接一组练划水，记 intensive training，指训练集中、强度大。|illustration
frost|frost|联想寒夜后草叶边上悄悄长出一圈小冰晶。|浅白冰晶包在叶边和草尖，阳光已升到远处。|看薄冰晶附在表面，记 frost on the grass。frost 是霜。|illustration
precisely|precise · ly|precise 是精确，-ly 让描述对准指定刻度。|工匠靠近木件接口，低头把零件反复对准。|看接口要一点不偏地合上才行，记 fit the parts precisely。|illustration
diagnose|dia · gnose|dia 联想透过现象，gnose 是知道，由症状查到真正病因。|医生拿胸部影像向患者说明，患者在诊床边坐着。|从观察影像到判断究竟是什么问题，记 diagnose an illness。|illustration
combination|com · bin · ation|com 是一起，bin 联想成套，-ation 指合并后的搭配。|厨师用两只工具在碗里拌起不同颜色的蔬果。|combine 是组合，combination 是合在一起形成的搭配。借图里的多样原料记 a combination of vegetables。|illustration
immense|im · mense|mense 联想测量，im- 否定，尺度大得普通尺子难以量完。|深色大船停在码头，小拖船只有它船头下的一点大。|从小船抬眼到几层高的轮船，记 an immense ship。immense 强调巨大。|illustration
fade|fade|把词和颜色从深到浅的渐变条连在一起。|靠窗的同一组帘布，一边见到日光颜色较浅，另一边仍深红。|把颜色受日晒一点点变浅记作 fade。The curtains faded in the sun。|illustration
sharpen|sharp · en|sharp 是锋利，-en 是使变成，钝口重新磨尖。|手把铅笔插入卷笔刀，刨下来一圈圈薄木卷。|sharp 是尖，加 -en 表示使变尖。削掉外层直到露尖就是 sharpen a pencil。|illustration
ozone|ozone|把整词和大气课上标着 O₃ 的分子图记在一起。|地球周围画着一圈蓝色分子，阳光遇到这圈层后有射线示意。|用图上这层拦下一部分太阳紫外线的保护层记 the ozone layer，即臭氧层。|illustration
placement|place · ment|place 是安排位置，-ment 指把学习者安排进实践岗位。|一名还在训练的医护在资深同事指导下给患者包扎。|把课堂所学放到真实岗位试做一段时间，可以叫 a hospital placement。|illustration
soviet|soviet|把 Soviet 放在历史地图上的苏联栏里，与今天的地名分开记。|展品前悬挂一面印镰刀锤子图样的红旗，旁边还有地球仪。|以这一历史展品记 the Soviet flag。Soviet 在这里表示与苏联有关的。|illustration
urge|urge|把它想成讲话者向对方用力推一步，促他行动。|赛跑者伏身休息，旁边的人前倾指向跑道尽头。|想象他催同伴接着跑完最后一段，He urged the runner to finish。urge 表示敦促。|illustration
organizational|organiz · ation · al|organization 是组织，-al 表示与其分工或运转有关。|大厅里活动分在多处桌面，各组成员做不同任务。|organization 指组织，organizational 描述如何安排各组和职责。用不同工作桌记 organizational structure。|illustration
chunk|chunk|联想一掰就掉下厚厚一块，比碎屑大许多。|手从长面包上掰下一块较厚的面包，旁边落着碎屑。|这一块仍比碎屑大很多，记 a chunk of bread。chunk 指大块。|illustration
moderate|mod · erate|mod 联想尺度，想象把旋钮拧在中间那一档。|人物沿平直湖边步道快走，但没有摆出冲刺姿势。|用快走而不是冲刺的感觉记 moderate exercise，指强度适中。|illustration
cooperative|co · operat · ive|co 是一起，operat 提示工作，-ive 形容愿意跟别人一起做。|两人扶起架板两端，第三个人蹲下将架固定到墙。|co- 提示共同，operate 是做事。愿意配合完成同一个动作的人可说 cooperative。|illustration
voluntary|volunt · ary|volunt 联想个人意愿，-ary 描述由本人选择。|人物提着一盒物资走到分派处，后面还有其他人在分拣。|假设她自己选择来、没有强制要求，所做的就是 voluntary work。|illustration
interfere|inter · fere|inter 是在中间，fere 联想插进来，把本已进行的事搅乱。|孩子堆积木时，另一个人的手从侧面伸进来挪了上面的块。|本由她完成的搭建被外来动作改变，记 interfere with her work。|illustration
imprison|im · prison|prison 是监狱，im 联想使进入，门关上后失去自由。|一道牢门把穿橙衣的人与门外看守隔开。|prison 是监狱，im- 在这里可想作让人进到里边。imprison someone 表示将人监禁。|illustration
independently|in · depend · ent · ly|depend 是依赖，in- 否定，-ly 表示实际做事的方式。|孩子自己坐在走廊凳上系鞋，成人在远处没有伸手。|把「可以靠自己完成」接到系鞋的动作上，记 tie his shoes independently。|illustration
fluency|flu · ency|flu 是流动，-ency 指这种状态，说话像水流不断。|几个人聊天，其中一人放松连续讲，其他人望着她。|借说话不频频停顿、能顺着说完一段，记 fluency in speaking。|illustration
thirst|thirst|把它记成运动后嘴发干、眼睛先去找水的感觉。|烈日下徒步者蹲着向蓝水瓶伸手，周围是干热山径。|看她最想拿到的是水，记 quench your thirst，即解渴。|illustration
oar|oar|把 o 想成船边划过的一道水弧，长桨从弧里抬起。|人坐在船上，让长柄末端带扁叶的东西伸进水里。|看扁叶怎样向后推水，船便向前，手里的就是 an oar。|illustration
disguise|dis · guise|guise 是外表，dis 联想改变，把本来的样子换掉。|女子面向镜子戴卷发和大眼镜，镜中样貌与墙上照片不同。|借改变外表后不容易被原来的熟人认出，记 disguise yourself。|illustration
exceed|ex · ceed|ex 是外面，ceed 是走，跨出限定的那条线。|量杯装满后液体继续越过杯沿往下淌。|杯的容量是界限，流到外面说明量超过它，记 exceed the limit。|illustration
diplomatic|diplomat · ic|diplomat 是外交官，-ic 把事情连到国家间交涉。|两群人分坐桌的两端，彼此面朝对方正式交谈。|用代表不同地方的人跨桌处理相互关系的场景记 diplomatic talks，即外交会谈。|illustration
hairpin|hair · pin|hair 是头发，pin 是别针，用来把头发卡住。|手把细夹插到卷起来的发髻边，使散发贴住。|hair 是头发，pin 是细别针。夹住头发的就是 hairpin。|illustration
participant|part · icip · ant|part 是一份，icip 联想取得，-ant 是人，在活动里占一份。|陶艺室里每个人面前都分有工具和泥坯，正在动手。|participate 是参加，-ant 提示参与者。每个亲自做作品的人就是 participant。|illustration
audition|aud · ition|aud 是听，-ition 指选人前让评委听一听表演。|一位表演者在聚光灯下独自唱，前排只坐几名评选者。|把它当作决定能否入选角色前的试唱，记 a singing audition。|illustration
infant|in · fant|in- 是不，fant 联想说话，想象还不会讲话的小宝宝。|成人抱着包襁褓的孩子坐在摇椅上，旁边有婴儿床。|用完全由成人抱着、还不能独立走的年龄来记 an infant。|illustration
comparatively|comparat · ive · ly|comparat 提示比较，-ly 说明结论来自比较而不是绝对判断。|人物身边有一只手提小箱和一只很大的老式箱子。|先拿它们作比较，再说 The small bag is comparatively light。comparatively 表示相对而言。|illustration
factor|fact · or|fact 联想造成事实的成因，-or 联想起作用的一项。|来客站在两张尺寸和式样不同的沙发之间，看着手上的资料。|颜色、价格和大小都会改变最后的选择，其中每一个是 a factor。|illustration
expectation|expect · ation|expect 是预料，-ation 把提前想好的结果变成名词。|孩子趴在烤箱前，盯着隔玻璃能见到的食物。|expect 是预期，-ation 形成名词。用等待「一会儿能吃到」的念头记 expectation。|illustration
sensitive|sens · itive|sens 是感觉，-itive 描述很容易受刺激而有反应。|女子轻触手腕，旁边的洗手台放着一瓶护理用品。|假设她的皮肤碰到某些用品会很快发痒，叫 sensitive skin。|illustration
canvas|canvas|把它与画架上拉紧的一块粗纹结实布相连。|露营者把厚橙布拉紧铺在帐篷架上。|借耐用布面绷好以后能遮挡天气来记 a canvas tent。|illustration
trim|trim|想象把伸出整齐边线的那一点剪掉。|园丁用长柄剪沿树篱上沿剪，地上散着短枝。|从伸出去的枝叶剪到边缘齐整，记 trim the hedge。|illustration
barely|bare · ly|bare 是仅剩外壳，-ly 把程度压近什么都没有。|女子踮脚伸手够柜顶，手指只将将摸到壶。|用手几乎够不着、勉强碰到的距离记 She can barely reach it。|illustration
confession|confess · ion|confess 是坦白，-ion 是说出的承认或坦白这件事。|碎花瓶旁的小孩抬头与蹲下的大人说话，碎片还在地面。|若孩子终于承认是自己碰坏的，这段坦白就是 a confession。|illustration
publicly|public · ly|public 是公众，-ly 表示让公众能看到或听到。|台上一人交出礼物，台下有好几排抬头观看的人。|public 是公众，-ly 说明当着大家。recognize someone publicly 就是在众人面前公开表扬。|illustration
accessible|access · ible|access 是进入或使用，-ible 是能够，把挡在入口的障碍拿开。|轮椅沿坡道走向两扇开着的门，中间没有台阶阻挡。|access 是进入的机会，-ible 提示可以。坡道让入口便于使用，就是 an accessible entrance。|illustration
rust|rust|把铁锈记成铁表面冒出的红褐色粉衣。|手碰到铁门上橙褐色斑块，旁边也有氧化的痕。|从亮铁变成容易掉屑的褐色表面，记 rust。|illustration
overcast|over · cast|over 是在上方，cast 联想投下，云像往整片天空投上一张灰布。|人沿岸步行，头顶是连续几层灰云，没有见到阳光。|over 提示覆盖，cast 在此可联想到铺到上方。被云层盖满的天空可以说 overcast。|illustration
portion|port · ion|port 联想拿走一份，-ion 指分出来的那部分。|一个派被切走一块，那一块独自放在小碟上。|把从整派分出的这一人份记成 a portion of pie。|illustration
twig|twig|用枝头最细的末梢记 twig。|小鸟衔一根带小叶的细枝，巢里已经铺满类似枝条。|找到鸟嘴能轻松叼起的那一根细小树枝，记 a twig。|illustration
log|log|把 o 想成粗木头截面上圆圆的年轮。|一截砍下来的粗树干躺在林地，切面与旁边树桩一样有年轮。|看同一棵树从竖着的一段变为横放在地，砍下的段就是 log。|illustration
dresser|dress · er|dress 联想衣服，-er 在这里联想装衣服的东西。|女子在卧室拉开木柜抽屉，向里面叠放衣服。|用可以分层放上衣裤子的带抽屉柜子记 a dresser，美式英语里指五斗柜等卧室柜。|illustration
observation|observ · ation|observ 提示 observe 观察，-ation 指持续观察的过程。|人物把放大镜凑近叶片，仔细看叶上的毛虫。|observe 是观察，observation 是有目的地留意或看到的结果。图中正在逐项查看特征。|illustration
wealthy|wealth · y|wealth 是财富，-y 表示拥有。|人在宽大住宅和泳池旁走，后面还有停着的车辆。|若有许多金钱或资产，便可说 wealthy。用大宅的生活情境帮助记忆。|illustration
upgrade|up · grade|up 是向上，grade 是等级，把原来的级别往上提。|有人在打开的电脑机箱前，将新部件朝原机的位置靠。|up 给出升到更高等级的方向。换进更好的零件来改善性能就是 upgrade the computer。|illustration
hesitant|hesit · ant|hesit 提示 hesitate 迟疑，-ant 表示处在这种状态。|徒步者在绳桥前停着，一只脚还没有迈到桥上。|从站在边缘、想迈又反复犹豫的姿态记 be hesitant to cross。|illustration
incidentally|incidental · ly|incidental 是附带的，-ly 让另一个话题顺路插进来。|门打开后一人已要走，留下的人仍抬手补说一句。|假想她补一句 Incidentally, your scarf is here。incidentally 在交谈里用于顺便说。|illustration
bulb|bulb|借球茎的形状记灯泡，圆鼓的玻璃球下面有个短底座。|人手里拿一个圆形灯件，桌灯的罩下正能看到安装座。|旋进灯座以后会发光的东西是 bulb。记 change the bulb。|illustration
thicken|thick · en|thick 是厚或稠，-en 是变成。|勺子从锅中提起，酱汁以宽宽一股缓缓流回。|thick 是稠的，-en 形成变化。酱由稀变得可以挂在勺上，就是 thicken。|illustration
capacity|capac · ity|capac 联想容纳，-ity 指最多能装多少。|打开的电梯已挤满人，外面的人站着等下一趟。|看轿厢能容下多少位乘客，记 the lift’s capacity。|illustration
query|quer · y|quer 联想寻求答案，-y 把它变成一个待回答的问题。|带行李的客人站到柜台问事，接待员伸手说明远处的位置。|借「泳池怎么走」这种具体询问记 a query at reception。|illustration
gaze|gaze|把视线想成贴在目标上久久不动。|人托腮靠近窗口，目光一直望向夜空上的圆月。|把视线长时间停在同一处，记 gaze at the moon。|illustration
sin|sin|把整词放进宗教故事里，联想行为越过信仰中的道德界线。|人物跪在教堂长椅旁，垂头向十字架方向祈祷。|借宗教场景记 confess a sin，意为承认一项被信仰看作罪过的行为。|illustration
resist|re · sist|re 联想向后顶，sist 是站，面对推力仍站住。|人们在林边拉手站成一线，设备面向他们停住。|用靠站在原地反对前进的姿势想 resist。resist 在这里表示抵制。|illustration
deck|deck|联想船体里一块水平铺开的楼面。|人在船上的开放平台靠栏，看近处跃起的海豚。|从足下横铺的木板向栏边走，这个露天船面就是 deck。|illustration
drought|drought|借 dry 记久不下雨，水一点点被太阳带走。|农人在干裂的地里摸着垂下来的作物，周边都是裂缝。|用长期缺少降雨导致土地开裂、庄稼蔫下去的状态来记 drought。|illustration
engage|en · gage|en 联想让人进入，gage 借「钩住」的画面，先钩住目光，再让人投入。|木偶露在小舞台上，前面孩子探身抬头盯着看。|表演抓住孩子的注意力，记 engage the audience。|illustration
parliament|parlia · ment|parlia 联想说话议事，-ment 指承担集体议事的机构。|两排代表相对而坐，尽头讲台上的人正在发言。|借提出议案、辩论、投票都在这里安排的场景记 parliament。|illustration
ridiculous|ridicul · ous|ridicul 联想嘲笑，-ous 表示荒唐到让人想发笑。|雨下得很大，人物只撑一把几乎盖不住头的小伞。|用伞小到荒唐、和雨量完全不相配来记 That umbrella looks ridiculous。|illustration
lump|lump|把整词想成一团不规则的大颗粒。|工匠手边是一块尚未揉开的不规则黏土。|先认出这团凸凹而不是成形的器皿，记 a lump of clay。|illustration
discriminate|dis · crimin · ate|dis 联想分开，crimin 联想作区分，此处记把人不公平地分开对待。|入口工作人员张臂挡住轮椅使用者，其他人正从旁通过。|如果只因残障而拒绝同样的入场机会，可以说 discriminate against someone。|illustration
negotiation|negoti · ation|negoti 提示 negotiate 谈判，-ation 指来回商量的过程。|双方隔着桌握手，桌面还摆着各自带来的方案。|negotiate 是协商。想象先交换条件、谈到双方同意后握手，记 a negotiation。|illustration
coward|coward|联想面对需要承担的事却缩到别人背后，词语带责备。|远处地上有一只小虫，人物已经惊慌后退到他人身边。|借角色夸张地说自己因小虫就不敢停留，I felt like a coward。coward 表示胆小鬼。|illustration
miniature|mini · ature|mini 是小，把整体按同一比例缩小。|孩子把整座很小的城堡放在掌心，周围是做模型的木料。|用一只手能托住完整的城堡来记 a miniature castle，就是缩小的微型城堡。|illustration
ruling|rul · ing|rul 提示 rule 统治，-ing 表示目前正掌权。|一个小组围着会议桌处理文件，正中有人在主持。|若这组成员所在的政党正在执政，便是 the ruling party。ruling 这里是执政的。|illustration
expiry|expir · y|expir 提示 expire 失效，-y 指效力终止的时间。|护照和旅行箱放在沙漏旁，沙子已流到下面。|想象必须在沙漏走完前使用这份证件，记 the expiry date。|illustration
flee|flee|把 ee 想成两只立刻甩开的脚，重点是赶快远离危险。|山坡上的一家人正快速往高处爬，后面的房屋已经被水包围。|用洪水不断追近、全家必须赶紧离开的画面记 flee to higher ground。|illustration
freedom|free · dom|free 是自由，-dom 指拥有自由选择的状态。|鸟笼敞开，一只鸟伸展双翅飞向没有围栏的天空。|free 是自由的，-dom 形成状态名词。能飞往自己选择的方向，就是 freedom。|illustration
bore|bore|把它和让人眼皮越来越重的重复声连起来。|男子还在做手势讲话，坐着的女子托脸并转开视线。|假设内容拖得太长让人失去兴趣，His speech bored her。bore 表示使人厌烦。|illustration
veil|veil|联想一层薄纱垂在脸前，外形尚可隐约看见。|新娘的脸前垂着一层薄纱，她抬手撩起边角。|从模糊遮住到抬起后露出脸，手里这层薄纱就是 veil。|illustration
incomplete|in · complete|complete 是完整，in- 否定，拼好后仍能看到缺口。|桌上已有拼出大半的风景，中间仍缺几块，散件在边上。|complete 是完整的，in- 表示否定。图里的拼图还没装齐，可说 incomplete。|illustration
batch|batch|用一次推入烤箱的整盘面包记「一批」。|烤面包的人一趟把满烤盘的面包推进烤箱。|把同一回放进烤箱、同一回做好的几只面包合起来叫 a batch of bread。|illustration
ray|ray|把它画成从光源朝一个方向伸出的一道细线。|暗处的窗帘缝放进一线暖光，正照在椅子与地板上。|用可沿直线追溯到窗缝的这束光记 a ray of sunlight。|illustration
worthless|worth · less|worth 是价值，-less 是否定，价值刻度降到底。|雨中的伞已经折翻躺在地上，人站在旁边仍被淋湿。|worth 是价值，-less 意为没有。若伞坏到毫无使用价值，可说 It’s worthless。|illustration
vaccine|vaccine|把整词和免疫系统先认一遍「来客画像」的画面相连。|医护人员在诊室准备给坐着的人上臂接种。|用接种的动作联想能帮助预防特定感染的 vaccine。vaccine 是疫苗。|illustration
mainland|main · land|main 是主要，land 是陆地，和旁边岛屿相对。|船从附近的小岛向远处相连的大片陆地移动。|main 是主要，land 是陆地。相对于海中的岛，远方的大块陆地叫 the mainland。|illustration
disturbance|disturb · ance|disturb 是打扰，-ance 把打乱秩序的事变成名词。|墙一边有人钻孔，另一边躺在床上的人惊醒，图上有声响线。|disturb 是打扰，disturbance 是造成的干扰。这阵钻孔声打断休息。|illustration
pat|pat|把 pat 听成手掌轻碰表面的一下。|孩子在毯子上用手掌轻拍卧着的狗背。|想象手稍离开再轻轻落下，记 pat the dog，意为轻拍狗。|illustration
demonstration|demonstr · ation|demonstr 提示 demonstrate 展示，-ation 指演给人看的过程。|老师把揉面动作做给围着工作台的孩子看，几人跟着动手。|demonstrate 是示范，demonstration 是展示怎么做这一项过程。|illustration
hive|hive|把蜂群回家的小盒与词配在一起。|有防护帽的人举着蜂巢框，身下木箱敞开，蜜蜂在附近飞。|看巢框平时插回哪里，那个养蜂的箱就是 hive。|illustration
receiver|receiv · er|receiv 提示 receive 接收，-er 指接到信号的那件东西。|女子手伸到桌上可调台的收音机，天线向上斜伸。|receive 是接收，-er 可指器材。接到广播信号后发声的设备是一种 receiver。|illustration
inland|in · land|in 是往里，land 是陆地，从海岸向陆地深处看。|画面是远离海岸的村镇、山林和田地，地形一层层往中间延。|in 是向内，land 是陆地。从海边向大陆内部走，可以说 travel inland。|illustration
guardian|guard · ian|guard 是守护，-ian 指负责照护的人。|孩子在诊室里坐在成人身边，医生面向他们两人交谈。|如果成人负责照护并替孩子作决定，她就是 the child's guardian。|illustration
hardship|hard · ship|hard 是艰苦，-ship 指身处这类处境。|一家人围着只剩少量物品的餐桌，身后橱柜也稀稀落落。|假设是长期难以置办生活所需，便是 financial hardship。hardship 指生活中的困苦。|illustration
tactic|tact · ic|把 tactic 记成总体计划下面现在要用的一招。|一只手挪动一枚棋子，前方虚线标出了具体一步的走法。|用某一步达成局部目的，记 a chess tactic。tactic 指眼下采用的打法。|illustration
sensational|sensat · ion · al|sensation 可指轰动，-al 形容能激起强烈反应。|全家凑到电视前看一艘大船掀过巨浪，人人紧盯画面。|借容易引起全场关注的惊人电视画面，记 sensational news，轰动性的新闻。|illustration
computerize|computer · ize|computer 是计算机，-ize 是使采用。|柜台旁有一摞纸卡，工作人员逐份在电脑旁读入。|computer 是电脑，-ize 表示使转成这样的形式。把旧纸质记录转成电脑管理，就是 computerize the records。|illustration
nevertheless|never · the · less|never 与 less 联想「不减」，前面有阻碍，后面的决定仍不受削弱。|徒步者面对一路陡石，仍抬脚走向远处大山。|借有困难却仍往前练 The path was steep. Nevertheless, she kept climbing。nevertheless 表示尽管如此。|illustration
shipwreck|ship · wreck|ship 是船，wreck 是毁坏，记船在航行中失事。|浪把一艘旧帆船拍向石壁，船倾斜，一小艇远离碰撞处。|ship 是船，wreck 是毁坏。船损坏并搁在险处的事故叫 shipwreck。|illustration
lick|lick|把舌尖扫过表面的动作记成轻快的一划。|小狗伸舌头碰到了主人摊开的手。|用舌头轻扫而不是用牙的动作，记 lick someone’s hand。|illustration
sample|sample|把整词记成从大批东西中取出的一小份。|穿白衣的人把水样分进小管，桌边还有容器和显微镜。|从整罐水里取出供观察的少量，叫 a sample。|illustration
alternative|altern · ative|altern 联想轮换，换掉手上的一项，另一项顶上来。|去路一侧停公交，另一侧靠着一部自行车。|有两种走法，不坐车也能骑车。Cycling is an alternative to taking the bus。|illustration
sweeten|sweet · en|sweet 是甜，-en 使其变成。|女子将黏稠的蜂蜜从勺上滴进食物碗。|sweet 是甜，-en 表示使变甜。sweeten the porridge with honey 对应图里的加蜂蜜。|illustration
fuse|fuse|借 fuse 的「熔化」记保险丝，电流过大时熔断会切开回路。|工人手里夹着小件，面前的电箱里装着成排同类元件。|熔断时能切断电流的这一件叫 fuse，中文叫保险丝。|illustration
trail|trail|先想脚印连起来，再把脚印延长成可以跟着走的路。|两个背包客沿山间土路走，石坡两侧是成片松林。|沿人踏过的窄路线去到山谷，记 follow the trail。|illustration
budget|budget|把预算想成事先装进信封、开支不能随便超出的金额。|两人把硬币分装到对应房屋、交通等图案的几只罐里。|先确定每件事准备花多少，再按用途分开，这个预算就是 a budget。|illustration
fundamental|fundament · al|fundament 联想地基，-al 表示属于基础。|工人蹲在房屋墙体最下方，检查托住整体的整排底砖。|把上面的房子拿开，底部仍是建房的基本部分。fundamental 描写最根本的。|illustration
invalid|in · valid|valid 是有效，in- 否定，机器把原来的勾改成叉。|带行李的人把票对准入口闸机，屏上亮出叉号。|valid 表示有效，in- 否定。闸机无法接受的票叫 an invalid ticket。|illustration
skincare|skin · care|skin 是皮肤，care 是照顾，照顾对象换成皮肤。|女子照镜子揉脸，台面上有几瓶洗护产品。|skin 是皮肤，care 是护理，清洁、保湿之类的日常护理叫 skincare。|illustration
weep|weep|把 ee 想成眼里连续落下的两滴泪。|站台上两个人拥抱，一人将脸埋到同伴肩上，眼睛闭起。|借离别时伤心掉泪的场景记 weep quietly，weep 指哭泣。|illustration
eliminate|e · limin · ate|e 联想向外，limin 是门槛，-ate 是动作，将东西赶到门外。|泥水从上面倒进多层滤器，下面接出的水看起来清澈。|污物被滤层留住、在输出中去掉，记 eliminate impurities。|illustration
deadly|dead · ly|dead 是死亡，-ly 在这里构成形容词，危险可能导致死亡。|大人拉住正要摘鲜艳蘑菇的孩子，地面另画出危险标记。|假如误食会危及生命，这样的毒蘑菇可说 deadly。deadly 表示足以致命。|illustration
amateur|amat · eur|amat 联想喜爱，这件事做起来靠兴趣。|人物在山旁蹲着拍花，身边只有随身小相机和旅行帽。|若她以爱好而非职业身份拍这些花，可说 an amateur photographer。|illustration
grave|grave|把整词和墓碑下面安葬逝者的位置连起来。|人蹲在地面放下一束花，花旁是一块立着的墓碑。|把碑和下面安葬遗体的地点一起记 a grave，坟墓。|illustration
incident|incident|把它记成日常时间线上突然需要单独记录的一件事。|公交站旁自行车倒了，水果散落，有人伸手扶坐在地上的女子。|把倒车和路人赶来帮忙看作突然发生的一件事，记 an incident。|illustration
cod|cod|把 cod 放到菜单上那块常见的白色鱼排旁来记。|褐白色鱼在海床上方游过，嘴边延出一根短须。|用海中、浅褐斑纹和下颌小须识别 a cod，也就是鳕鱼。|illustration
cosmetic|cosmet · ic|cosmet 联想修饰外表，-ic 将用途限定在美容或化妆。|一人凑近给坐着的女子用粉扑或刷子修饰面部。|用为了改变看的效果这一点理解 cosmetic。cosmetic products 是化妆美容用品。|illustration
richness|rich · ness|rich 是丰富，-ness 把丰盛程度变成名词。|池边有不同颜色的花，水上浮叶和倒影，岸边也有植物。|从单一花种扩展到许多色彩和物种同处，记 the richness of the garden。|illustration
expedition|ex · pedit · ion|ex 是向外，pedit 联想脚步，-ion 把向远方走变成有目的的行程。|几位背重装备的人排队上雪坡，峰上还能看到往远处的路径。|假设这次行程要几天、要提前组织装备和队伍，可记 an expedition。|illustration
reliability|reli · abil · ity|reli 提示 rely 依靠，-ability 在这里表示可依靠的程度。|机械一次次做出的金属部件整齐排在盒里，规格相似。|rely 是依靠，reliability 是每次运行仍值得依靠的程度。图用连续出合格部件作线索。|illustration
relate|re · late|late 联想带过去，两件事用一条线接起来。|女子拿着红线把山景照片和城镇水灾照片连上。|想象寻找雨在山里下、洪水在城里出现的联系，就可说 relate the two events。|illustration
accompany|ac · company|company 是陪伴，ac 联想朝同一处，人在旁一路同行。|成人和拄手杖的年长者一起进医院大门，步伐配合。|跟着年长者从外走到里面看诊，可说 accompany him to the hospital。|illustration
bulk|bulk|联想一堆货里体量最大、占得最多的那部分。|打开的箱子大部分被叠好的衣物占了，旁边只有几件其他用品。|把最主要的量说成 the bulk of the luggage，这里的 bulk 表示大部分。|illustration
strictly|strict · ly|strict 是严格，-ly 让规则每条都照办。|泳池老师举掌阻止一个想先下水的人，后面还有排队者。|对顺序认真执行、不随意让人破例，记 enforce the rules strictly。|illustration
inspector|in · spect · or|in 是向里，spect 是看，-or 是负责逐项查看的人。|安全帽人员照着结构梁的裂缝察看，另一个工人站旁等。|inspect 是检查，-or 指从事者。负责仔细核对质量与安全的人叫 inspector。|illustration
threaten|threat · en|threat 是威胁，-en 表示让威胁发生。|一个孩子摆出要挥手吓人的姿势，另一个坐在地边往后缩。|用让对方相信自己可能伤害他的姿态记 threaten someone。|illustration
interval|inter · val|inter 是在之间，val 联想空档，两件事中间留出的距离。|小道边一棵棵树并列，彼此之间留着相近的空档。|从第一棵走到第二棵之间的距离叫 an interval。时间之间的空档也这么说。|illustration
non-refundable|non- · refund · able|refund 是退款，-able 是可以，non- 否定。|柜台前旅客递票想问，工作人员面向他并交谈。|refund 是退款，-able 表示可，non- 表示没有这项条件。若退不了，票就是 non-refundable。|illustration
shiver|shiver|把整词和冷风吹来后身体的一阵细颤相连。|雪路边等车的人双臂抱紧，肩缩着，嘴边有寒气。|用冷得肌肉轻抖的感觉记 shiver with cold。|illustration
fighter|fight · er|fight 是战斗或搏击，-er 指参与的人。|戴拳套的人在训练台上与陪练面对，双拳抬在胸前。|fight 是搏斗，-er 指做这事的人。图里可借拳击训练场认 a fighter。|illustration
graphics|graph · ic · s|graph 联想画出来的线，-ics 联想一组视觉内容。|屏幕用多张图和图形组合呈现主画面，人物拿工具调整。|把屏幕上由形状和画面构成、用于呈现信息的内容合称 graphics。|illustration
feather|feather|联想中间一根细轴，两侧长着轻薄片状绒枝。|水鸟旁有一根白色细长的羽片落在水面。|从鸟身体上同样的细羽找到漂来的一根，记 a feather。|illustration
pastime|pas · time|pas 提示 pass 度过，time 是时间，联想开心地度过空闲。|女子在窗边放松地拼风景图，边上摆了茶。|pass 和 time 帮你记用来打发空闲的活动。拼图可以是 a pastime。|illustration
province|province|把它想成全国地图内带独立名称的一块大区域。|一幅地图以颜色单独框出包含许多小镇的一个大区域。|用范围包含多个城镇的行政区记 a province，也就是一个省。|illustration
immune|im · mune|im 在这里联想免除，想象身体对某种病原已具备防御。|人站在透明的保护罩里，四周画着几种病原体。|借罩阻挡的比喻记 immune to an infection，指身体有免疫力。|illustration
collapse|col · lapse|col 联想一同，lapse 联想滑落，结构各处接连失去支撑。|暴风雨中木屋框架向内倾斜，许多板块已落到地上。|沿屋顶突然失去支撑向下垮的路线，记 The shed collapsed。|illustration
expressway|express · way|express 是快速的，way 是道路，路为快速通行而设。|多条车道同向行车，前面还有桥和分流匝道。|从能持续较快行车、可由匝道出入来记 an expressway。|illustration
dome|dome|把 o 想成半个球，扣在建筑上方。|观测台的顶像半球，旁边开了能伸出仪器的口。|沿屋顶曲线从这一边拱过中心到另一边，就是 a dome。|illustration
shuttle|shuttle|借织布梭子往返，记固定两点不断来回的交通车。|带行李的人走向机场小巴车门，远处能看到候机楼。|用小巴在固定的两处之间反复跑接送人，记 an airport shuttle。|illustration
radar|radar|把它与信号发出再返回、屏幕显示目标的画面一起记。|操作者眼前的圆屏有一圈圈以及几个光点，设备在窗外转动。|借屏幕显示附近目标的方向位置来记 radar。|illustration
overhead|over · head|over 是上方，head 是头，目光抬过头顶。|人抬头看着成群的鸟正飞过头顶。|over 是上方，head 是头。Birds are flying overhead 就是图中动作。|illustration
quietness|quiet · ness|quiet 是安静，-ness 把安静写成一种状态。|一个人坐在池岸远眺，近处动物也安静卧着，水面几乎平。|quiet 是安静，-ness 形成表示状态的名词。图中的静水与安静坐姿能帮记 quietness。|illustration
affair|affair|把它想成待处理清单里的一宗事情。|家人围着湖边小桌布置饭菜，有人正把盘端到桌面。|将这次聚餐当作一件事情或活动，It was a family affair。affair 在这里表示一次事务或活动。|illustration
chatty|chat · ty|chat 是聊天，接 -y 双写 t，表示爱聊天。|列车座椅上的两人面向彼此，一位多次摊手讲话。|chat 是闲聊，-ty 描写喜欢聊的特征。用落地窗边聊个不停来记 chatty。|illustration
antique|antiqu · e|antiqu 提示久远，把古老和可收藏的物件连起来。|人拿放大镜检查带花纹的旧瓷瓶，附近有老钟和雕像。|从年代久、有收藏价值的器物联想 an antique。|illustration
lasting|last · ing|last 是持续，-ing 表示效果长时间留着。|两人靠在大树旁，脚边的旧照里是较早相处的画面。|从照片过去的时刻连到此刻仍陪伴，记 a lasting friendship。lasting 表示可持续久的。|illustration
multiple|multi · ple|multi 是多，同一处可同时容纳几个选项。|手机、相机和耳机各有线，接到同一只多口装置。|看同时连上的不止一个设备，记 multiple devices。|illustration
spectacular|spect · acul · ar|spect 是看，联想场面大到值得停下来观看。|很高的瀑布从岩壁落下、激起白雾，横着显出彩虹。|借一眼就令人停下来看的景象记 a spectacular waterfall。|illustration
resident|re · sid · ent|sid 联想坐下安顿，-ent 指在那里住的人。|人物从住所的门内出来，弯腰在自己门垫前取箱子。|reside 是居住，-ent 指住在这里的人。图中长期住在该地的人是 resident。|illustration
gamble|gamble|把整词记成把钱押在还没翻开的结果上。|几人各拿牌，桌上放钱和筹码，一个人正下注。|把钱押在未知输赢上，记 gamble on a card game。|illustration
inhabit|in · habit|in 是里面，habit 联想日常生活，天天在这一带活动。|浅水石潭里可见蟹等动物，周围有多处岩缝和海草。|把这片水潭作为动物日常生活的地方，记 Crabs inhabit rock pools。|illustration
rehearse|re · hearse|re 提醒再来一遍，联想台词和动作在正式前反复跑过。|几位舞者站在空剧场舞台上练同一个动作，有人从旁指导。|re- 提示再做。正式演出前把走位和动作一次次练过，记 rehearse the dance。|illustration
fringe|fringe|借围巾上的流苏记，流苏都挂在面料最外侧。|小屋正好坐落在大片松林与开阔草地交接的边上。|沿树林密处走到最后一排树，边缘这一带是 the fringe of the forest。|illustration
craziness|crazi · ness|crazi 提示 crazy，-ness 把荒唐或混乱变成名词。|搬运者想从堆满纸箱的室内抬一张沙发，地面上还散着杂物。|借一边搬重家具一边到处被东西绊住的混乱记 the craziness of moving day。|illustration
portray|portray|联想 portrait 肖像，把一个人的形象或特点呈现出来。|画者面对修网人，在画布上画出他同样的帽和动作。|从身边真人到画中可辨认的人，记 portray the fisherman，描绘他。|illustration
teller|tell · er|tell 在这里联想清点，-er 指办事的人。|顾客拿着资料站在银行式柜台前，员工在内侧面向屏幕。|用办理存取款、核对金额并和顾客交接的工作记 a bank teller。|illustration
bankrupt|bank · rupt|bank 联想钱，rupt 是断裂，账上的钱无法接上到期债务。|店里许多货架空了，员工打开的钱屉没什么钱，门外在搬东西。|假设经营者无力偿还债务，The shop went bankrupt。bankrupt 指破产。|illustration
misfortune|mis · fortune|fortune 是运气，mis- 表示运气走错了方向。|旅人站在大雨的站台，箱子竟然散开，衣物落了一地。|坏天气里又遇到行李开裂，这类不幸遭遇是 a misfortune。|illustration
hollow|hollow|把两个圆形字母想成外形看着完整、里面却空。|倒下的木干内部空着，一只松鼠坐在圆形洞内。|从原本应是实木的中心看到被掏空的空间，记 a hollow log。|illustration
imperfect|im · perfect|perfect 是完美，im- 否定，成品上仍留一点缺陷。|蓝碗放在桌上，沿口略有起伏，形状不均。|perfect 是完美，im- 否定。即使能用，图里的碗仍可称 imperfect。|illustration
indirect|in · direct|direct 是直接，in- 否定，信息要绕经第三方。|一盆植物放在室内窗侧，光照亮附近的墙，叶不在直射光中。|先让光照亮别处，再有光散到植物周围，记 indirect light。|illustration
representative|re · present · ative|present 联想把立场呈现出来，合起来想成代别人到场表达意见的人。|同学在后排看着班里一人站出来，朝教师递交东西或说明。|represent 是代表，-ative 指担当的人。替全班表达意见的人就是 a class representative。|illustration
seemingly|seem · ing · ly|seem 是看起来，-ly 让话停在表面印象。|苹果上半看着鲜红完好，靠盘子的下面却有一块深色坏斑。|从外表看似没问题，可说 a seemingly perfect apple。seemingly 提醒外表如此。|illustration
wording|word · ing|word 是词，-ing 指具体用哪些词来表达。|谈话者上方一个话泡画成尖边，另一个画圆，暗示同件事可以不同说法。|word 是措词。换成更温和的词但意思仍一样，就是 changing the wording。|illustration
texture|text · ure|text 联想编织，-ure 联想编成一面后的触感。|一只手在白色绒物和旁边的粗织表面之间移动。|想象从又软又细密的毛转到粗织线的触感变化，记 a difference in texture。|illustration
initial|initi · al|initi 联想启动，-al 描述在最开始的一段。|陶工双手按着转盘上的湿泥，轮廓还没塑到像成品。|从这一团刚开始成形的坯子记 the initial stage。initial 描写起初的。|illustration
carbohydrates|carbo · hydr · ate · s|carbo 提示碳，hydr 联想到水，借词形把糖和淀粉记成一组。|台上同时有面包、马铃薯和另一碗主食。|把这些用来提供淀粉的食物放在一起，记 foods rich in carbohydrates，碳水化合物。|illustration
exterior|exter · ior|exter 是外，-ior 指那一侧，把目光留在门外。|工人站在屋外梯子上刷窗旁墙面。|沿窗玻璃区分室内和刷漆的一面，记 the exterior of the house。|illustration
imaginative|imagin · ative|imagin 提示 imagine 想象，-ative 表示善于发挥。|孩子的纸箱画着推进火焰，被想象成穿过行星的飞船。|imagine 是想象。用把普通箱子改作飞船的创意，记 an imaginative game。|illustration
recovery|re · cover · y|recover 是恢复，-y 指一点点回到原有状态的过程。|穿病号衣的人在走廊里由护理人员扶着练走，已离开病床。|recover 是恢复，recovery 是渐渐恢复体力的过程。图里的步行练习可作线索。|illustration
elsewhere|else · where|else 是另外，where 是哪里，把地图的点移到另一处。|街边一家露天餐厅坐满了人，两人一起朝别处走。|若想换一个地方坐，便可说 Let’s eat elsewhere。elsewhere 指在别处。|illustration
harm|harm|把它联想到受到冲击后留下的伤害。|花盆倒了，根和叶散在地上，花的枝条压在盆边。|看到摔倒后可能伤了植株，就可说 The fall did harm to the plant。|illustration
poultry|poultry|用饲养场里的鸡鸭鹅把整词记成一组。|农场里鸡、鸭和火鸡围着同一个食槽吃食。|把人饲养取肉或蛋的这些鸟一起记作 poultry，也就是家禽。|illustration
peculiar|peculi · ar|peculi 联想与周围不同的特殊之处。|女子靠近一把造型很奇特的椅子，弯身细看它向上卷的背。|用难以见到的外形记 a peculiar chair，意思是很奇特的椅子。|illustration
lean|lean|联想身体重心斜过去，并让支撑物接住一部分重量。|徒步者把肩后的重量交给树干，身体向树倾斜。|从原来直站到倚在树上，记 lean against a tree。|illustration
exhaustion|ex · haust · ion|ex 向外，haust 联想抽取，-ion 指精力抽到见底的状态。|背包客坐在山间凳上几乎瘫倒，卸下的包也在脚边。|exhaust 有耗尽感，-ion 构成状态名词。用体力已经见底、只想坐下的样子记 exhaustion。|illustration
bulletin|bulletin|把整词记成公共栏上短短的一条新消息。|一家人对着电视，主持人指向一张风暴示意图。|把这一段简短播出的最新消息记成 a news bulletin。|illustration
workload|work · load|work 是工作，load 是负载，像把任务放上同一个秤盘。|有人被书和文件夹围在桌前，同事又抱来一摞。|work 是工作，load 是负担。每多来一摞就多一份要处理的事，所有任务加起来就是 workload。|illustration
characteristic|character · ist · ic|character 是特性，-istic 指体现这种性质的特点。|几只猫靠在一起，有的长卷毛，有的脸和耳朵颜色深。|用同类动物之间可用来区分的一项特征记 a characteristic。|illustration
agency|agen · cy|agen 提示 agent 代理人，-cy 联想由代理人员经营的机构。|旅行者坐在桌边和工作人员比较不同目的地的照片。|如果中间人负责代办行程和住宿，所在单位可叫 a travel agency。|illustration
provided|provid · ed|从「事先供给」联想条件先满足，后面的安排才成立。|两人在自行车旁说话，一人指向还未落下去的太阳。|借他提出的条件练 We can ride on, provided we return before dark。provided 表示「只要」。|illustration
wholesaler|whole · sal · er|whole 是整批，sal 提示 sale 销售，-er 指做买卖的人。|一辆车敞着货厢，送货人把成箱蔬果交给摊主。|看交易是成箱交给会再零卖的店家，供货的一方就是 a wholesaler。|illustration
relatively|relat · ive · ly|relat 提示联系比较，-ly 把判断放到参照物旁边。|两人拿着旅行箱，一个小到能单手提，另一个重得要用两手。|把两箱相比，可以说 The first one is relatively light。relatively 指相对来说。|illustration
homestay|home · stay|home 是别人家里，stay 是暂住，旅行时住进当地家庭。|背包客提箱走进一户住宅，一家人已经在摆餐桌迎接。|home 是家庭，stay 是暂住。随当地人住在同一所屋子，可叫 a homestay。|illustration
flap|flap|把声音想成薄物一开一合时的拍打声。|水鸟正离开水面，两翅用力拍开，下面还有飞散的水。|看翅膀上下快速拍打，记 flap its wings。|illustration
directory|direct · ory|direct 联想指引，-ory 指供人查找的整份名录。|女子拿着电话，前面摊开的册子逐项配小头像和联系图标。|要查到该打给谁，就在按条目列人的目录找。图里的可以叫 a telephone directory。|illustration
pedal|ped · al|ped 是脚，-al 指和脚相关的东西。|车手的脚踩住自行车曲柄前端的一块小平板。|沿脚底看到它压下去就使链条转动，记 a bicycle pedal。|illustration
merely|mere · ly|mere 是不过，-ly 把描述限定到这一点。|巨大的秤盘上只有一粒很小的东西，旁边的人摊手。|拿很大的盘和极小的一粒对照说 It’s merely one grain。merely 在这里是仅仅。|illustration
cannon|cannon|把整词与博物馆中有粗长炮管的大型旧武器相连。|石堡展区的木轮托着一件古老的粗长炮管。|借海岸堡垒的历史展品记 a historic cannon。cannon 指大炮。|illustration
craft|craft|把它和手艺人手里细细打磨的作品相连。|人坐在水边，用细藤一根根编成篮，手旁放着大小不一的成品。|用手工把软藤交错做成能装东西的篮子，记 basket-weaving is a craft。|illustration
scent|scent|把它想成空气中一道看不见的味道线索。|女子闭眼贴近红玫瑰，花和鼻子间画出几缕线。|手没碰花却闻得到，记 the scent of a rose。scent 指闻到的气味。|illustration
noble|noble|把高尚想成做事时先把标准举高一点。|雨中一人把伞伸给没有伞的长者，让自己留在雨线下。|把方便让给更需要的人可称 a noble act，指高尚的举动。|illustration
discrimination|dis · crimin · ation|dis 联想分开，-ation 指不公平区分他人的行为。|门边一人被拦在外头，另一人正在顺利出门。|若两人符合相同条件却因身份被区别对待，就涉及 discrimination。|illustration
knight|knight|把 k 不发音与历史课里的甲胄骑士一起记。|一名戴盔披斗篷的骑士骑马走向有吊桥的古堡。|用城堡、盔甲和骑乘组合记 a medieval knight。|illustration
oceania|ocean · ia|ocean 是海洋，-ia 联想地区，整片大陆和岛屿散在海面上。|地球仪上将澳大利亚和太平洋上的多组岛屿涂成一色。|用被海洋隔开的多个陆地和岛群理解 Oceania，即大洋洲。|illustration
packaging|packag · ing|packag 提示 package 包装，-ing 也可指用来包商品的东西。|女子拆开纸箱，拿掉包住瓷器的缓冲材料。|pack 是打包。泡沫、箱纸等为了保护商品而加在外面的东西就是 packaging。|illustration
imply|im · ply|ply 联想折叠，意思折在句子里面等人展开。|服务员举着水壶，顾客望向面前几乎空的玻璃杯。|不直接说请倒水，只用动作暗示，Looking at the empty glass can imply that she would like more water。|illustration
yeast|yeast|用面团里不断撑起的小气泡记酵母。|做面包者往面粉里加材料，旁边透明碗中的面团已鼓起来。|用面团从低到鼓的变化记 yeast。酵母的发酵会使面团膨胀。|illustration
linguist|lingu · ist|lingu 提示舌头和语言，-ist 是专业人员。|带耳机者在录音设备旁倾听年长的人，记事本摊在前。|设想是在记录方言发音、词汇和用法，做这类语言研究的人叫 a linguist。|illustration
arctic|arct · ic|arct 联想北方星空的大熊，-ic 指向北极一带。|北极熊和幼熊站在浮冰上，四周是大片海冰。|用浮冰与北极熊记 Arctic wildlife。Arctic 描写北极地区的。|illustration
marked|mark · ed|mark 是做记号，-ed 联想明显到像用笔圈了出来。|两盆苗并排举起，一盆叶子茂盛，另一盆细小低垂。|不用仔细量就看出差异，记 a marked difference。例如，两盆苗长势差别很显著。|illustration
milestone|mile · stone|mile 是英里，stone 是石头，先记沿路标记路程的石碑。|穿学位礼服的人带着证书进门，家人笑着迎接。|把毕业当成一段成长路上可指出的重要节点，记 an important milestone。|illustration
approximate|ap · proxim · ate|proxim 是接近，-ate 表示处在附近，离确切值差一点。|人双手分在一张桌的两边，比出桌子的宽度，没用尺。|只靠两手估的尺寸不是精确数值，可说 the approximate width。|illustration
truly|tru · ly|tru 提示 true，接 -ly 去掉 e，把说法落实到真的如此。|女子裹毯靠在炉前，手捧热饮，看起来十分放松。|借真实感受到温暖和放松，She feels truly comfortable。truly 强调确实如此。|illustration
barn|barn|把它想成农田旁有大门的仓棚。|双扇木门内堆着成垛的干草，一个人用手推车推草。|看用来存草或农具的大棚屋，记 a barn。|illustration
vapour|vapour|联想液体进入空气后的气态，冷下来又能凝成水滴。|热水壶冒出白雾，靠近的窗上有小水滴。|把水受热后的气态记 water vapour。图中的白雾和玻璃水滴是水汽冷凝后可见的线索。|illustration
worship|wor · ship|wor 联想 worth 的尊崇，-ship 联想表达这种敬意的行为。|一群人面对教堂十字架，站在座位间低头。|借礼拜中表达对神的敬意来记 worship。|illustration
superstition|super · stit · ion|super 是在上，stit 联想站立，想象把两件无关的事硬放在一起，再让一个超自然解释站在上面。|一人绕开架起的高梯，另一人站在旁边看他从侧面过。|如果绕路只因为相信走梯下会倒霉，这种信念叫 superstition。|illustration
evaluation|e · valu · ation|valu 是价值，-ation 指按标准查验表现。|工匠举起陶碗查看边缘，另一人坐着也观察成品。|量一量平不平、看一看有没有裂纹，再对成品作评价，这就是 evaluation。|illustration
violation|viol · ation|viol 联想侵犯，-ation 指跨过规则界线的行为。|车停在斑马线上，执勤者正低头写记录。|车挡住行人过路，可用 a traffic violation，表示违反交通规定的行为。|illustration
leadership|leader · ship|leader 是带头者，-ship 是能力或状态，带着团队向同一方向工作。|一组人抬独木舟，走在前面的人指向下水的方向。|lead 是带领，-ship 指承担的角色或能力。看他们怎样因明确的指令一起移动，记 leadership。|illustration
prominent|pro · min · ent|pro 是向前，min 联想突出，-ent 描述从众多对象里凸出来。|会场众人面朝高台，发言人处在台中央的醒目位置。|用最容易被看见、也可能最有影响的人来记 a prominent speaker。|illustration
earnings|earn · ing · s|earn 是挣到，-ings 指工作得来的款项之和。|工坊工人从另一人手上接过报酬，旁边是工作台。|earn 是凭工作挣得，earnings 指挣到的收入。|illustration
waving|wav · ing|wav 提示 wave 摇动，-ing 描述还在来回摆。|水边长枝在同一方向随风垂摆，水面也有细纹。|让目光跟着叶尖来回动，记 waving branches。|illustration
replacement|replace · ment|replace 是替换，-ment 指顶上的东西或人。|店员拿一只完好的新壶给顾客，台上还有旧壶。|replace 是替换，replacement 是换来顶替旧物的东西。图里的新壶可称 replacement。|illustration
conscience|con · science|science 联想知道，con 联想与自己一起，记心里知道什么该做。|有人从湖边拾起物件，伸手递还给另一人。|假设明知无人看到也愿意归还，因为分得清是非，便是 act according to your conscience。|illustration
suspicious|suspici · ous|suspici 提示 suspicion 怀疑，-ous 形容让人起疑的。|窗内人只从侧边朝外看，院中另一个人显得行踪可疑。|借这个尚要确认的情况练 a suspicious person。suspicious 可以形容看起来可疑。|illustration
calorie|calor · ie|calor 提示热，把食物能量想成身体能收到的热量单位。|苹果和装饰蛋糕同桌，小光点提示食物提供能量。|比较食物所含能量时常用 calories。图中可以想哪一整份热量更高。|illustration
sequence|sequ · ence|sequ 是跟随，-ence 指事情一个接一个的排列。|三个盆按顺序放好，植株由土里刚开始到开一朵花。|从先播种到后来开花，按先后联成的顺序就是 sequence。|illustration
extinct|ex · tinct|ex 联想消尽，tinct 联想熄灭，物种的最后一盏灯也熄灭。|展厅中的渡渡鸟只有模型和骨架，访客隔玻璃观看。|如果一个物种已没有活着的个体，就说 It is extinct。|illustration
inferior|infer · ior|infer 联想更下方，-ior 提示相较之下在低档。|两只包并排，一只挺括完好，另一只松塌且边缘略乱。|假设在同样负重时布袋更容易坏，可说 it is inferior in durability。|illustration
anyhow|any · how|any 是任何，how 是怎样，不论具体怎样都继续说或做。|女子在大雨中撑伞迈出门，脚下已积水。|即使下雨，她还是决定出去，It was raining, but she went out anyhow。|illustration
guideline|guide · line|guide 是引导，line 是线，画一条供判断方向的参考线。|两人搬箱时一人屈膝抓低处，另一人朝他比画该怎么做。|把「屈膝而不是弯腰抬」当成给大家的行动建议，记 a lifting guideline。|illustration
walnut|wal · nut|nut 是坚果，联想皱皱的硬壳里，藏着像小脑的果仁。|胡桃夹旁有圆硬壳和掰出来的皱纹果仁。|顺着裂开的壳看到里头像小脑子的仁，记 a walnut。|illustration
airy|air · y|air 是空气，-y 表示空气充足，风能顺利通过。|卧室有可大开两边的窗，薄帘吹起，阳光照到床边。|air 是空气，-y 描写充分通风。记 an airy bedroom。|illustration
recruit|recruit|把整词想成队伍里空着的位置正在找新人补上。|桌后人和候选人握手，身后还有几人拿文件来看。|当组织找到并请合适的人加入团队，可说 recruit new staff。|illustration
luxurious|luxur · ious|luxur 提示 luxury 奢华，-ious 表示带这种享受。|室内有厚实沙发、视野很大的落地窗和精致灯饰。|luxury 是奢华享受，luxurious 形容安排得很奢华。a luxurious room 对应图中的布置。|illustration
ease|ease|借 easy 记把绷紧的东西放松一点。|有人双手按揉女子肩部，女子坐着逐渐闭眼放松。|把肩部紧张逐渐减轻的感受和动作接起来，记 ease the tension。|illustration
tackle|tackle|借运动里上前拦截的画面，记主动迎上难题。|水管漏水，修理工蹲在旁边用扳手处理，工具箱已经打开。|发现困难后动手把它处理掉，就是 tackle the problem。|illustration
compartment|com · part · ment|part 是部分，-ment 把分隔出来的地方变成一个个小空间。|行李箱里面分出鞋区、衣服区和零散用品区。|看每一格把自己的物品和别的隔开，一个区叫 compartment。|illustration
villain|villain|把它和故事中主动制造麻烦、阻挠主角的人连起来。|舞台上披斗篷的可疑角色在一旁靠近宝箱，另一人面对他。|借故事里制造麻烦、与主角对立的角色记 a villain。|illustration
invade|in · vade|in 是进入，vade 提示行进，未经允许进入别人的领地。|关口栏杆仍在，一队装甲车辆沿路向另一侧进入。|用历史叙述里的跨入他国领地记 invade another country。invade 表示入侵。|illustration
classification|class · ific · ation|class 是类别，-ification 指归类过程。|女子把不同形状的贝壳分组放在两张有图样的盘上。|classify 是分类，classification 是分完之后的系统或分类过程。|illustration
imitation|imit · ation|imit 提示 imitate 仿效，-ation 指学别人样子的动作或结果。|成人单腿站、手举过头，旁边的孩子也做相同姿势。|imitate 是模仿，imitation 是这种照着对方做的动作。|illustration
barrel|barrel|把它想成两头较窄、肚子鼓起的大桶。|屋檐落水管下面是一只大圆木桶，外侧有环箍。|用木条和环箍围成盛雨水的桶，记 a rain barrel。|illustration
prevention|pre · vent · ion|pre 是在之前，vent 联想到来，把行动做在问题到来之前。|骑车人站在车旁把头盔下巴带扣紧，尚未动身。|prevent 是预防，prevention 用图中还未骑行就做好保护的顺序来记。|illustration
wagon|wagon|把它想成没有发动机、由牲畜拉着走的大货车。|一匹马拉着有四个木轮的车，车上装了很多箱。|从马匹沿套索看到用来运货的四轮车，就是 a wagon。|illustration
broaden|broad · en|broad 是宽，-en 让范围从一小块变宽。|从室内打开宽门就能看见湖与远山，两扇门向外打开。|broad 是宽的，-en 表使变宽。借门打开后视野扩大记 broaden your view。|illustration
descent|de · scent|de 是向下，scent 关联 descend 的词干，方向朝低处。|飞机机轮放下，跑道在下方迅速靠近。|descend 是下降，descent 指飞行高度降低的这一段。|illustration
core|core|联想切开果肉后最中心保留的一块。|两半苹果露出中央紧围种子的一小块浅色部位。|把目光放在果片最中间容纳籽的部分，记 the core of an apple。|illustration
signpost|sign · post|sign 是标志，post 是柱子，把方向牌立在路口。|徒步者停在岔路口，立柱上的箭头分别指向几条路。|sign 是标示，post 是柱。图里装上方向牌的柱子就是 signpost。|illustration
pump|pump|联想把手上下运动，把原来在低处的东西推到高处。|人双手握住工具竖柄向下压，气管接到自行车轮。|来回压柄把空气送入车胎，记 a bicycle pump。|illustration
vague|vague|把话语想成隔着一层雾，只知道大概方向。|两个人停在分岔处，一人朝好几条小路之间笼统伸手。|如果指示没有说究竟该走哪条，可称 vague directions。|illustration
withdraw|with · draw|draw 是拉，with 联想往回，把存进去的东西取回来。|女子在自动取款机前接从槽口送出的钞票。|跟着钱离开机器到手里，记 withdraw cash，也就是提取现金。|illustration
prey|prey|把它放在追逐场景中，记成被追捕的一方。|张开翅膀的猫头鹰向草边飞去，下面有小动物。|从捕猎者向下看它盯住的小动物，就是它的 prey。|illustration
sincere|sincere|把整词画成心直通嘴的一条线，心里怎样想，口中就怎样说。|男孩把物品交给对面的女孩，女孩接时郑重望向他。|想象她真心说谢谢而不是敷衍，可记 sincere thanks。|illustration
overwhelm|over · whelm|over 是盖过，whelm 联想淹没，事情如浪盖过头顶。|办公的人面前像浪一样涌出文件、钟和电话等任务物件。|如果来的事情远超能处理的量，The workload overwhelms her。overwhelm 是使不堪承受。|illustration
cane|cane|把整词配给走路人手里一根落地的支撑杆。|老人沿不平的石路走，握着弯柄长杖探稳下一步。|途中让一部分重量落到手握的杖上，记 a walking cane。|illustration
enrol|en · rol|en 是使进入，rol 联想 roll 名册，把名字写进去。|一列人排到办公台逐个交资料，后面的人背着书包。|将自己的姓名和资料加入上课名单，可以说 enrol in a course。|illustration
reunion|re · union|re 是再次，union 是合在一起。|带行李的人刚走进院，身边的人就伸手拥抱，其他家人在看。|re- 是又，union 是相聚。许久不见再抱在一起，就是 a family reunion。|illustration
severely|severe · ly|severe 是严重，-ly 把影响的程度推高。|大树倒在房顶上，瓦被压碎，整个顶开了大口。|用远超过小裂缝的损坏程度记 The roof was severely damaged。|illustration
rectangular|rect · angul · ar|rect 提示直，angul 是角，-ar 指形状，想四个直角。|俯视一张摆好盘子的长桌，四角分明、两长边比短边长。|rectangle 是长方形，-ar 表示有这形状。记 a rectangular table。|illustration
agriculture|agri · culture|agri 是田地，culture 联想培育。|田里有人挖作物收进木箱，远处还有在放养的牲畜。|把栽种与养殖共同算进来，记 agriculture 是农业。|illustration
mass|mass|把散开的许多东西想成压在一起的一大团。|书桌上方纠缠的各色电线堆得很大、无法逐根看清。|把许多线当作一大团说 a mass of cables。|illustration
rental|rent · al|rent 是租，-al 指租用安排或为此付的钱。|来客在车店里和持头盔的店员交谈，自行车准备交接。|假设只借来骑一天、以后归还，a bike rental 指这种租赁。|illustration
privacy|priv · acy|priv 联想个人，-acy 指私人空间受到保护。|女子在自家桌边合拢电脑，手还放在私人的照片上。|在有自己的空间与资料时，可以决定让别人看到多少，这就是 personal privacy。|illustration
undergraduate|under · graduate|under 联想尚未达到，graduate 联想毕业取得学位。|有不少学生坐阶梯椅上看讲台，手边放笔记和课程资料。|graduate 指毕业，under- 提示尚在完成第一个大学学位的阶段。图中的此类学生是 undergraduate。|illustration
consequently|consequent · ly|consequent 是随之而来的，-ly 把结果接在前因之后。|浇水壶倒在桌边，水沿桌角流下，地面上已积大片水。|先壶倒，随后地湿。The can fell over. Consequently, the floor got wet。|illustration
gulp|gulp|把词念得短促，联想一大口水咕咚咽下去。|骑完车的人在湖边抬头，将水瓶倾得很高。|想象口渴时一下喝很大一口，记 gulp down some water。|illustration
primitive|prim · itive|prim 是最初，-itive 描述保留原始阶段的简单样子。|露营者在简陋棚旁把锅架到火上，器材只有简单支杆。|用缺少后来改进设施、只靠简单工具的场景记 a primitive shelter。|illustration
despair|de · spair|spair 联想到希望，de 联想失去，把仅剩的希望取走。|人独自抱膝坐在暗走廊，四周很多门关着。|借觉得哪一扇都不会开、没有出路的形象记 despair，也就是绝望。|illustration
monitor|monitor|借监视器画面记动词，屏幕上的变化要持续盯着看。|护士守床，屏幕上几条生命体征线不断变化。|她不是只看一次，而是持续看着数值怎样变，记 monitor the patient。|illustration
treadmill|tread · mill|tread 是踩踏，mill 联想持续转的机器。|人物在有扶手的跑步设备上往前跑，身下皮带向后移动。|tread 有踩踏的意思，运动带让步子原地重复，记 a treadmill。|illustration
conserve|con · serve|serve 借「守住」，con 联想集中保护，把能留的留住。|屋檐水管流入雨桶，园丁从桶边准备拿水浇花。|把可用雨水存起来代替另开水龙头，就是 conserve water。|illustration
correspondent|correspond · ent|correspond 有通信义，-ent 指把消息发回来的人。|港边女子向摄像机拿着话筒，身后是码头实时场景。|借身处事发地点向新闻机构发回报道的人记 a correspondent。|illustration
widow|widow|用丧偶之后只留下一个名字的纪念画面记整词。|女子在墓碑旁摆花，手里还拿着一张旧照片。|若照片上的已故者是她的丈夫，便可称她为 a widow。|illustration
hilarious|hilari · ous|hilari 联想欢笑，-ous 形容好笑到忍不住。|台上人甩起几个软方块做滑稽动作，周围观众开口大笑。|用整排人一起笑开的反应记 a hilarious performance，非常好笑的演出。|illustration
itch|itch|用「总想抓那一点」的感觉记整词。|戴围巾的人皱眉，用指头抓脖子靠围巾边的地方。|皮肤有一种使你忍不住挠的感觉，My scarf makes my neck itch。itch 也可作名词指瘙痒。|illustration
sponsorship|sponsor · ship|sponsor 是赞助者，-ship 指建立起的赞助关系。|成人将一箱比赛用品交给队员，孩子们在草地上等着接。|sponsor 是赞助，-ship 形成名词。组织为队伍提供财物支持可称 sponsorship。|illustration
elastic|elast · ic|elast 联想弹回，-ic 描述拉伸后还能恢复。|两手把橡皮圈拉长，桌上同样的圈仍是短圆形。|松手后能缩回原形，记 an elastic band。elastic 形容有弹性的。|illustration
lifeboat|life · boat|life 是生命，boat 是船，用小艇把人送到安全处。|有救援人员的小艇靠近遇险帆船，海面上仍有大浪。|life 是生命，boat 是船。为把遇险者接走保住性命用的船就是 lifeboat。|illustration
mercy|mercy|把它想成有权罚得更重的一方选择减轻处罚。|碎花盆在脚下，大人没有抬手训斥，而是俯身抱住孩子。|借本可责罚却选择宽容的举动，记 show mercy。|illustration
restriction|re · strict · ion|strict 联想收紧，-ion 把收紧的边界落实成规则。|公园路旁绳子把行人和花地隔开，来客沿绳外通过。|restrict 是限制，restriction 是规定不能跨越的界限。记 a restriction on access。|illustration
exclaim|ex · claim|ex 是向外，claim 联想说，话因情绪强烈而一下冲出来。|孩子把礼盒掀开，看到里面的望远镜后张嘴举手。|想象他突然叫出一句 Wow!，可记 exclaim in surprise。|illustration
modified|modif · ied|modif 提示 modify 修改，-ied 表示已经改过。|自行车的后方多装了一只小辅助轮，修车人正低头调整。|modify 是改变部分结构，已经改装过的车是 a modified bicycle。|illustration
clockwise|clock · wise|clock 是钟，-wise 指方向，照着钟针绕。|一手扶罐，一手握盖，箭头由左经上方向右绕。|clock 是钟，-wise 表示方向或方式。照着钟针走的方向转罐盖是 turn it clockwise。|illustration
practically|practical · ly|practical 是实际的，联想从实际结果看几乎已经等同。|冰箱门打开，亮着的几层板上只有一个小果子。|虽有一只果，看上去已跟空的差不多，The fridge is practically empty。|illustration
airliner|air · lin · er|air 是空中，lin 提示 airline 航线，-er 是执行运送的飞机。|一架两侧有成排舷窗的大飞机在跑道上滑行。|air 提示空中，liner 可指走固定线路的客运工具。a passenger airliner 是图中大型客机。|illustration
fluid|flu · id|flu 是流动，-id 联想能流过通道的东西。|水从玻璃壶嘴出来后弯下，落进圆碗又铺开。|能随容器的形状流动，让你记 fluid 是流体，图中水是液态的例子。|illustration
stab|stab|把词配给尖端戳进表面的一下。|厨师拿叉子直对盘上的食物，叉尖正要往下扎。|用尖端一下刺进食物的动作记 stab a potato with a fork。|illustration
autobiography|auto · bio · graph · y|auto 是自己，bio 是人生，graph 是写。|年长者在写一册书，桌面放着自己的童年到成年照片。|auto- 是自己，bio- 是生命，-graphy 是书写。自己写自己的一生，就是 an autobiography。|illustration
moist|moist|记成捏起来有潮气，却挤不出成股的水。|园丁用手托一点深色土，身下的泥土显得潮而不积水。|想象土捏时能聚在一起又不滴水，记 moist soil。|illustration
grasp|grasp|借用手抓牢，想成脑子把关键意思抓住。|拼图画面对照同一人先托头想，后来找到块并拼好。|grasp 有握住的意味，借手终于抓到合适的一块来记 grasp an idea，理解一个想法。|illustration
spite|spite|把恶意想成心里有根刺，故意往别人那边扎。|孩子把物品抱在沙发上转身藏起，另一孩子在地上找。|假设他为让对方难过才故意藏东西，He did it out of spite。|illustration
incentive|incent · ive|incent 联想点燃动力，-ive 指能让人行动的因素。|骑车者沿曲路上坡，坡上终点附近的目标吸引他继续。|假设到顶能领一份奖，奖品就是鼓励他继续骑的 incentive。|illustration
voter|vot · er|vot 提示 vote，去掉 e 接 -er，指作出投票选择的人。|人们排队拿票，最前面一位将票递入投票箱。|vote 是投票，-er 指做事的人。正在交票的是 a voter。|illustration
ditch|ditch|把它想成地面沿边挖下去的一道线。|田地与土路间挖出一条窄窄的深沟，里面有水。|顺路旁低下去的排水槽向前看，记 a roadside ditch。|illustration
rival|rival|联想奖杯只有一个，两边都朝它伸手。|两名跑者几乎同一步冲向红线，各自想先碰到。|另一条跑道上的人是她争第一的 rival，也就是竞争对手。|illustration
rural|rur · al|rur 是乡村，-al 表示相关。|羊在各处草坡上吃草，一条小路连着几处散布的农屋。|借乡间道路、牧场和较少住宅的景色记 a rural area。|illustration
knowledgeable|knowledge · able|knowledge 是知识，-able 描述懂得多、讲得清。|馆员对着大陶罐指一点向来客讲，听者都注视罐身。|knowledge 是知识，-able 在这里表示有。a knowledgeable guide 是懂得很多的讲解员。|illustration
mansion|mansion|联想大住宅里房间多到要用地图找路。|铁门后是一栋有多层、多扇窗和宽台阶的大住宅。|从铁门沿庭园到门前大廊柱，图中的整间豪宅就是 a mansion。|illustration
pastry|pastr · y|pastr 联想 paste 面团，专记能烤出酥皮的一类。|厨师用擀面杖压一层薄面团，旁边的派上铺有同色的皮。|把可擀开并烘烤成酥皮的这类面团记为 pastry。|illustration
short-term|short- · term|short 是短，term 是期限。|管道漏水，工人先拿工具处理接头，还有其他零件未装。|假设先堵住漏点以便短时间内恢复用水，可称 a short-term fix。|illustration
copper|copper|把末尾的圆肚联想成电线截面里红棕色的金属芯。|黑色电线端头剥开，里面露出成束红褐色金属线。|用这种常见的红褐色导电材料记 copper wire，即铜线。|illustration
vein|vein|把手背上隐约看见的蓝线想成血液回去的路。|手臂皮肤下面有几根蓝色弯线，沿手腕向手掌分叉。|顺着这些在体内让血液流回心脏的路径，认 a vein 是静脉。|illustration
coral|coral|把珊瑚想成海底看似石枝、实际由小动物构成的群体。|海床上橙粉色的枝从中心分出去，旁边还有成片水生物。|用潜水时能认出的树枝形外观记 coral，也就是珊瑚。|illustration
detailed|detail · ed|detail 是细节，-ed 描述已经加进许多细节的版本。|人物看一大页有小碟、单个材料和摆法的食谱插图。|detail 是细节，-ed 表示带有。将每一项原料和放法都画出来，可说 a detailed recipe。|illustration
executive|execut · ive|execut 提示 execute 执行，-ive 指负责落实重大决定的人。|长桌正中有人主持听报告，屏幕有财务图，其他人围坐。|借负责作公司决策的管理岗位去记 an executive。|illustration
domestic|domest · ic|domest 提示家，国家像家，范围留在本国。|地图上画出飞机在同一国家的城市之间飞，没有越境。|沿那条在国界内的航空路线看，a domestic flight 就是国内航班。|illustration
comet|comet|把它画成一团亮核带着拖长的尾巴。|星空里一处亮头后拖着长长的发光尾。|记住亮点带尾经过行星附近的形象，记 a comet。|illustration
sacred|sacr · ed|sacr 是神圣，-ed 联想被奉为神圣。|信徒停在金色神像面前，旁边点着烛灯，殿内肃静。|人们把神像和祭坛当作有神圣意义的地方，记 a sacred place。|illustration
darken|dark · en|dark 是暗，-en 使其变成。|花地上方的云从浅转成深灰，远山失去阳光。|dark 是暗，-en 发生变暗。云盖住阳光时 The sky darkens。|illustration
tease|tease|把整词记成故意拿某人的特点出来逗他。|两个孩子戴着不同帽子，其中一个把姿势夸张作给另一个看。|假若是故意学她刚才的样子逗她，可说 tease someone。|illustration
ambassador|ambassad · or|ambassad 联想被派出传话，-or 指代表国家的人。|建筑外两方代表在各自国旗下问候，旁边有工作人员。|把长期在国外正式代表本国的人想作 an ambassador，也就是大使。|illustration
shorten|short · en|short 是短，-en 是使变成。|裁缝蹲着把裤脚向上折，裤腿原先拖到鞋面。|short 是短，-en 表示使变短。把余量折起来再裁，就是 shorten the trousers。|illustration
herb|herb|把它和用一小撮叶子就能调味的香草相连。|女子从盆里的绿叶捏下一点加到碗里，台边还有几束叶。|少量叶片就能为食物增加香味，图中可称 a fresh herb。|illustration
qualify|qual · ify|qual 联想条件标准，-ify 是使达到。|计时者在泳池边看抵达池壁的人，后面还有几位选手。|如果她的成绩满足下一轮要求，可说 qualify for the final。|illustration
reptile|rept · ile|rept 提示爬行，记为一类常见有鳞动物。|细长蜥蜴腹部贴近晒热的石头，身上能看出鳞纹。|把图中有鳞的蜥蜴和蛇、龟等一起归到 reptile，即爬行动物。|illustration
congressman|congress · man|congress 是国会，man 指在其中履行职责的人。|有人站在议席中央发言，周围代表按下座位分区。|在美国国会语境里，这样参与立法、代表选区的人可称 congressman。|illustration
wicked|wicked|把整词配给童话里明知有害仍故意作恶的角色。|两个孩子在门外望着一位穿长斗篷、形象阴险的故事人物。|把童话里有意作恶的人记成 a wicked character。wicked 可指邪恶的。|illustration
downpour|down · pour|down 向下，pour 是倒，雨像一整桶水往下倒。|一阵很密的雨打在路上，行人都挤到雨棚下面。|down 指向下，pour 是倾倒。雨像从上往下泼，记 a sudden downpour。|illustration
insult|insult|联想把伤人的话直接丢到别人面前。|餐桌一侧的人皱眉抬手说话，对面的女子低头避开。|如果所说的话在贬低别人，就是 insult someone。insult 指侮辱。|illustration
generate|gener · ate|gener 是产生，-ate 表示使其发生。|店员卖出一只面包，收银台旁还有顾客和待售商品。|假设售面包使商店获得收入，The bakery generates income。generate 表示产生。|illustration
adequately|adequate · ly|adequate 是够用，-ly 表示按需求完成。|暗室里小灯朝打开的课本照，孩子能在灯下继续做作业。|若这点光足以读清书页，就说 The page is adequately lit。adequately 表示充分到够用。|illustration
tame|tame|把驯服记成动物见人靠近仍能安心停着。|女孩手里托着食物，兔子安静接近她，没有往后躲。|用习惯亲近人的兔子来记 a tame rabbit。tame 可形容驯服、不怕人的。|illustration
assistance|assist · ance|assist 是帮助，-ance 是提供的帮助。|女子提着大箱上火车，车门处工作人员接住箱的另一端。|assist 是帮助，assistance 是一起承担重量给的帮助。|illustration
grease|grease|把它想成设备零件上摸着又滑又黏的一层。|工人在修车后举起手，掌心有一层黑油，旁边是车轮。|用附在手上、原来抹在活动零件上的黏油记 grease。|illustration
carousel|carousel|画几个木马围成圈，整座装置反复转回起点。|许多小木马在彩灯下排成圆圈，乘客面朝同方向转。|记住绕着中心反复转的游乐设备叫 carousel，也就是旋转木马。|illustration
qualified|qualif · ied|qualif 提示 qualify，-ied 表示已达到规定条件。|穿安全帽的专业人员低头处理墙上部件，一人旁观。|如果他完成训练、达到安全操作所需的认证，可以称 qualified。|illustration
rank|rank|联想一排台阶，每个人按地位站到相应一级。|队列最前的人穿不同制服、佩戴更多肩章，其他人列队后随。|用肩章与职责说明的各级位置记 military rank。|illustration
greatly|great · ly|great 是很大，-ly 描写变化幅度。|巨大的分裂叶植物几乎顶到天花板，一人站在盆旁显得很小。|假设植物长得比去年大很多，It has grown greatly。greatly 表示变化很大。|illustration
dictate|dict · ate|dict 是说，-ate 表示行动，一方说、一方记。|男子按顺序说话，旁边女子低头用笔逐句记下。|一方口头念出、另一方照着记录，就是 dictate a message。|illustration
combat|com · bat|com 联想面对，bat 联想打击，用行动遏制问题。|种菜的人罩起薄网，飞虫在菜畦周围的空中。|用防护网和其他措施对付虫害，记 combat crop pests。combat 在这里是抗击。|illustration
ownership|owner · ship|owner 是所有者，-ship 指拥有东西的权利关系。|两人站在住宅入口交接钥匙，一人手里有正式材料。|own 是拥有，-ship 指这种关系。法定房权转交后，转移的是 ownership。|illustration
calculation|calcul · ation|calcul 提示 calculate 计算，-ation 指算出的过程或结果。|人把钱分类摆成几组，旁边有算盘与物品。|数出每组金额、再合成总数，就是做一项 calculation。|illustration
carriage|carri · age|carri 提示 carry 运载，-age 联想列车上载人的一节。|从车厢中间通道往里看，两排座位都在同一节列车里。|把装有这几排汽车座式座位的整节火车记为 a railway carriage。|illustration
ecosystem|eco · system|eco 提示生态环境，system 是系统，生物和环境彼此作用。|剖面图把岸边、浅水和水下画在一起，有蛙、草、虫和鱼。|把池里互相影响的生物和维持它们生长的环境一起算进来，记 a pond ecosystem。|illustration
declare|de · clare|clare 联想清楚，de 加强，把话明白而正式地说出来。|主持人把运动员的一只手举高，另一人把奖杯递到她面前。|在观众看着时正式叫出优胜者，可说 declare the winner。|illustration
fraud|fraud|把它想成把虚假的东西冒充真的来拿到好处。|首饰摊主举起项链，桌布下另藏着货物，买家从一侧询价。|假设卖者故意把仿制品当正品骗取钱，可记 jewellery fraud。|illustration
faulty|fault · y|fault 是故障，-y 形容带有缺陷。|工匠拆开风扇盖，低头检查转轴处的部件。|如果某一处失灵使它不能正常转动，It’s a faulty fan。|illustration
burrow|burrow|把它想成动物在土里挖出的弯曲小通道。|兔子从土坡上的圆洞口探头，洞前堆着新土。|用动物自己在地下挖出作住处的洞记 a burrow。|illustration
protective|protect · ive|protect 是保护，-ive 表示有防护作用。|砂轮碰金属时火星向外飞，工人戴手套和护目用品。|protect 是保护，-ive 形容可起保护作用。记 protective equipment。|illustration
thickness|thick · ness|thick 是厚，-ness 指这项可量的属性。|卡尺的两爪贴着一块立起木板的两面，工人正在读数。|thick 是厚，-ness 形成名词。两爪之间量的正是木板的 thickness。|illustration
data|data|把它记为调查后手里的一条条可处理记录。|观察者对着图和屏幕整理成排记录，纸上有可读的测量结果。|把可以收集、比较和分析的记录合在一起，记 temperature data 一类数据。|illustration
essentially|essential · ly|essential 是核心的，-ly 把枝节先拿掉，从本质来看。|两盏灯外罩花纹不同，里面的灯泡和基座结构相仿。|抓住核心结构看，可以说 They are essentially the same，即本质上相同。|illustration
beverage|beverage|把词放在餐单上，寻找可以倒入杯中喝的那栏。|服务员端着玻璃果汁和一杯热饮从桌旁经过。|把托盘上的冷饮、热饮都叫 beverages。beverage 是可饮用的饮品。|illustration
verbal|verb · al|verb 联想词语，-al 在此记直接用嘴说的。|两人花园边说话并握手，手上都没有合同纸张。|只用说话达成约定时，可以用 a verbal agreement，口头协议。|illustration
finance|finance|把钱想成进入、分配、再花出去的一整套路线。|两人围着房屋模型数钱并核算，桌上摆着计算器。|想清盖房所需的款从哪里来、怎样付，记 property finance，即和筹资有关的金融事务。|illustration
destruction|de · struct · ion|struct 是建起，de 联想拆毁，-ion 指结构被破坏后的结果。|木屋倒塌，树干和房屋碎块横在积水中。|destroy 是破坏，destruction 是倒塌破碎的结果或过程。图用满地断料给出线索。|illustration
emotion|e · mot · ion|mot 是动，e 联想向外，心里的感受被事情带动起来。|女子闭眼紧抱对方，脸靠肩边，双手放在背上。|把拥抱传达的喜悦或感动当作 emotion。emotion 指人的情感反应。|illustration
evolution|e · vol · ution|vol 联想滚卷，e 联想展开，像长卷随世代慢慢打开。|展厅中用分叉的架子呈现多种鸟的骨骼形状。|把类似结构对应到共同祖先、分出的不同方向对应到长期的变化，可以用 evolution。|illustration
supervise|super · vise|super 是在上方，vise 联想看，在旁照看整个过程。|年长木工站在学员身边指着设备，学员正在操作。|看他的工作是监督别人做对并保持安全，记 supervise the work。|illustration
grin|grin|联想嘴角向两边拉开，把牙露出来。|男孩张开嘴露出牙齿，笑着向叼球回来的狗伸手。|眼睛看着牙齿露出、嘴角拉开的大笑容，记 grin at the dog。|illustration
insert|in · sert|in 是里面，sert 联想接上，把东西塞进原已留好的口。|手捏小存储卡，对准相机旁一个窄槽推进。|顺卡片进入槽口的方向看，记 insert a memory card。|illustration
marketing|market · ing|market 是市场，-ing 指把产品带到目标顾客面前的工作。|摊主把商品摆在中心给顾客试吃，旁边有人来拍摄。|从展示、让人体验到引来买家，这些推广做法就是 marketing。|illustration
resume|re · sume|re 是再次，sume 联想拿起，把停下的事重新接上。|两位背包客再次走上有水迹的山径，天上刚放晴。|临时停下避雨后接着行走，记 resume the hike。resume 表示重新开始先前的事。|illustration
aluminum|alumin · um|alumin 提示铝，-um 联想元素尾巴，是 aluminium 的另一拼写。|台旁摆着银色折梯、金属罐和薄箔。|用轻便的折梯与易折的金属箔联想到 aluminum，也就是美式拼写的铝。|illustration
teamwork|team · work|team 是团队，work 是工作，几人的任务互相接上。|几个人共同把长木梁举高，最上方还有人负责定位。|只由一个人搬不稳，互相配合才能抬起并装到位，记 teamwork。|illustration
static|stat · ic|stat 是站住，-ic 描述一直停在同一点。|橱窗中模特保持同一姿势，人群却模糊地从旁走过。|通过移动与停住的对比记 a static display。static 指静止的。|illustration
oxygen|oxy · gen|gen 提示生成，把整词与化学符号 O 和呼吸用的氧相连。|护士在病床边给人戴面罩，床旁站着接管的医用气瓶。|用装置帮助患者呼吸的场景记 medical oxygen。oxygen 是氧气。|illustration
trader|trad · er|trad 提示 trade 买卖，-er 指从事的人。|市集里男子站在自己的柑橘摊后，把袋子递到来客手上。|trade 是交易，-er 指做的人。卖买水果的商家可以是 trader。|illustration
readily|read · ily|read 提示 ready 就绪，变成副词，联想毫不费力就办到。|锅碗挂在高度正合适的架上，做饭时伸手就能拿到。|借工具放在容易取到的位置，记 The pans are readily available。|illustration
legend|legend|把整词和口耳相传、越讲越有传奇色彩的故事相连。|营火边有听众，讲述的想象中远方城堡和巨龙出现。|如果这个奇幻故事在当地流传几代人，可以叫 a legend。|illustration
circumstance|circum · stance|circum 是周围，stance 是站立，想象做决定时周围站着一圈条件。|暴雨中骑车人暂停在被水淹的道路边看前方。|道路积水让原来的行程变得不一样，可说 under these circumstances。circumstance 指当下的情况。|illustration
random|random|联想从不透明的盒里随手取一张，事先不知哪张。|一个人蒙眼把手伸进装彩球的碗，没对准某一种颜色。|让选择不依颜色或位置而定，记 pick a ball at random。|illustration
pickle|pickle|记住开罐就闻到酸香、还能夹出泡脆的菜。|绿色小黄瓜从泡在腌汁的罐中被手取出一根。|用带酸味、长期泡过的瓜认识 a pickle。|illustration
willingly|will · ing · ly|will 是意愿，-ly 表示出于这种心情行动。|一位来客拎东西时快要不便，门边的人伸手帮她拿另一件。|willing 是愿意，-ly 写行为方式。对方主动帮忙，可以说 He willingly helped。|illustration
gorilla|gorilla|把词和宽肩、长臂的大型类人猿配在一起。|丛林边的黑色灵长类坐在地上，肩背厚实，臂很长。|把宽肩、长臂和结实身形一起记 a gorilla，大猩猩。|illustration
comprehensive|com · prehens · ive|com 是一起，prehens 是抓，-ive 表示把各块都抓进同一范围。|野外指南打开后同时有动物、器材、地形和植物图例。|如果一本书把需要的各方面都讲到了，可以叫 a comprehensive guide。|illustration
increasingly|increas · ing · ly|increas 提示 increase 增加，-ly 让程度顺时间越变越大。|雪坡画着雪团滚下的多个位置，每到一处就比上一处更大。|increase 表示增长，increasingly 表示越来越。The snowball grows increasingly large。|illustration
drag|drag|联想扯住一端，让另一端贴着地面跟过来。|人抓住毯角用力往后走，毯子仍贴着木地板。|物体不离地，手给它力让它沿面移动，就是 drag it across the floor。|illustration
stale|stale|把食物记成放久后香气散了、口感变差。|女子试图掰开一块面包，皱眉看着掉下来的碎屑。|假设是放久后已干硬，可以说 stale bread。stale 在这里指不新鲜。|illustration
statistical|statist · ic · al|statist 提示 statistics，后面的尾巴将方法归到统计。|桌上分组排数据纸，屏幕上还画着各组数字比例与柱形。|statistics 是统计资料，statistical 是有关统计的。用成组数据作比较可叫 statistical analysis。|illustration
capable|cap · able|cap 联想拿住，-able 是能够，手上接得住任务。|修车人独自在工位装好轮子，顾客站一旁等。|能够按需要把轮子修好，可以说 He is capable of repairing it。|illustration
corresponding|cor · respond · ing|cor 联想成对，respond 是回应，两边逐项应得上。|几个蓝色容器大小不同，女子把一只盖移到尺寸配合的盒子上。|每只盖对应同样大小的盒，记 match each lid to its corresponding container。|illustration
commentary|comment · ary|comment 是评论，-ary 联想随着事情展开的一串讲解。|戴耳机的人手握话筒，一边看跑道上的运动员。|comment 是发表评论。比赛一边进行、一边把眼前的动作讲给听众，就是 live commentary。|illustration
eager|eager|把急切想做的心情画成脚尖已经朝向门口。|狗站在门边望着人手上的牵绳，身体已急着往前凑。|从看见牵绳就想出门的姿势记 eager to go out。|illustration
garment|garment|把衣柜里的整组衣服数成一件一件，取其中一件。|工坊里有人把一件缝好的外套举离缝纫桌。|架上那件单独拿得走、穿得上的衣物就是 a garment。|illustration
delicate|delicat · e|delicat 联想细致娇嫩，动作一重就可能弄坏。|两手从碗底和两边托住一只薄玻璃碗。|图中托得很轻是担心玻璃磕碎。用这份小心记 a delicate bowl。|illustration
hell|hell|用宗教故事里死后受惩罚的地方记整词。|洞窟深处有火光、岩浆和黑岩，地面好似燃烧。|用火焰遍地的传统想象画面记 hell，即宗教或传说中的地狱。|illustration
modernize|modern · ize|modern 是现代，-ize 是使变成。|旧式机器与橙色机械臂同时出现在工厂，人员在调设备。|modern 是现代，-ize 表示使变成。换引新设备使车间跟上现代技术，就是 modernize the factory。|illustration
declaration|declar · ation|declar 提示 declare 声明，-ation 指正式宣布的内容。|一人站在有数支话筒的讲台前，对面有记者和观众。|用向公众正式宣布一件要事的场景记 a declaration。|illustration
diversity|divers · ity|divers 提示多种不同，-ity 是状态。|池边同时有蛙、鸟、蝴蝶、水草和不同的花。|用同一地点能找到许多种生物记 biological diversity，也就是生物多样性。|illustration
innovation|in · nov · ation|nov 是新，in 是引入，-ation 指把新做法带进去。|人踩踏板带动旁边一只圆桶转动，其他人在旁看这套装置。|把脚踏传动接到原本要手转的桶上，用新方法办旧事，就是 an innovation。|illustration
bid|bid|把它记成在竞争中主动报出自己的价。|拍卖人指向台上椅子，观众中有人举手出价。|用举手报自己愿出多少钱的动作记 bid for the chair。|illustration
doubtful|doubt · ful|doubt 是怀疑，-ful 表示满是疑问。|顾客拿起桃子仔细打量，眉头没有舒展开。|假设还不能确定它熟没熟，She is doubtful about its ripeness。doubtful 表示有疑问。|illustration
distinguish|dis · tinguish|dis 是分开，tinguish 联想做记号，把相近的东西标开。|女子举着两种叶片并排看，叶形和边缘不一样。|观察哪些形态不同后能说出哪片是哪种，记 distinguish one leaf from another。|illustration
saturn|saturn|把 Saturn 和望远镜里一圈明显的宽环配起来记。|深色星空中有黄色行星，周围一圈亮环很明显。|用一眼能见到的环和球形天体一起记 Saturn，也就是土星。|illustration
medication|medic · ation|medic 提示医治，-ation 联想为医治开出的药或用药过程。|药房柜台上一方递出小药瓶，另一方拿水杯等候。|借药瓶里的内容物和预备用水服药的场景记 take medication。|illustration
weed|weed|把词记在菜苗旁冒出的那株意外植物上。|园丁拔起夹在胡萝卜中间的叶丛，露出拖着泥的根。|本来要种的是胡萝卜，夹进来的野草就是 weed。|illustration
swallow|swallow|把它记成食物跨过喉咙这个门槛，进入体内。|女子抬杯往嘴里喝水，颈部向后仰起。|跟着水从嘴经过咽喉向下，记 swallow a mouthful of water。|illustration
specifically|specific · al · ly|specific 是具体，-ally 让一句话明确指向特定对象。|女子拿长刷伸进窄水瓶，普通刷子在台上。|看细长刷形状能深入瓶底，记 designed specifically for bottles，表示专为瓶子设计。|illustration
cuisine|cuisine|用地方菜的典型食材和做法作为整词线索。|厨师把寿司和配菜摆在各式餐碟，桌上有小酱碟。|不只指其中一道菜，而是这一地典型的做法与口味，记 Japanese cuisine。|illustration
butt|butt|借 butt 的「尾端」，记香烟用过后剩的短段。|地上簸箕旁有一截烟，滤嘴旁散着一点灰屑。|用被吸完后剩在地上的一小截记 a cigarette butt。|illustration
idol|idol|把它记成被许多人贴在墙上、追随效仿的人。|孩子与有经验的网球手并肩站，动作和拿球拍的方式都在学他。|把孩子想在球场上模仿、崇拜的榜样记作 her tennis idol。|illustration
governor|govern · or|govern 是治理，-or 是负责的人。|会议桌尽头有人主持会议，身后挂着旗帜。|若是美国某州的行政首长主持地方事务，可称 the state governor。|illustration
bead|bead|把整词记成带孔的小圆粒，可被一根线串过。|双手将细线穿入蓝色小珠，碗中还有同样带孔的珠。|用能让线穿过去的孔来认 a bead，也就是串饰用的小珠。|illustration
spin|spin|把 p 的竖笔想成轴，圆肚围着它一圈圈转。|孩子趴看旋转的彩色陀螺，底边只靠一点支撑。|从一个支点向四周转得快，记 spin a top。|illustration
versus|vers · us|vers 联想到转向，把两边面对面排在赛程上。|两个网球选手各在球网一边，朝着对方回球。|把球网两侧的对手写成 Player A versus Player B。versus 表示对阵。|illustration
antonym|ant · onym|ant 提示 anti 相反，onym 联想名称，把两个方向相反的词配对。|讲解者对照两张图片，一张冒热气，另一张装冰。|说 hot 和 cold 就是在给出一对反义词，每个都是另一个的 antonym。|illustration
noticeable|notice · able|notice 是留意，-able 是能够，差异大到能留意到。|手指点向浅色桌面上一条长痕，划痕从远处也较醒目。|notice 是看见并注意到，-able 表示能。图上明显伤痕可叫 a noticeable scratch。|illustration
humidity|humid · ity|humid 是空气潮湿，-ity 表示这种程度。|温室里热带叶密集，人一手拿扇，棚内潮而闷。|从温室空气里的水分联想到 high humidity，即空气湿度高。|illustration
pillar|pillar|借两个 l 想象屋顶下竖起的柱子。|屋檐下竖着一根石柱，横梁压在它上方。|沿横梁找到从地面支撑上去的柱体，记 a pillar。|illustration
probability|probabil · ity|probabil 提示 probable 可能，-ity 描述可能发生的大小。|手伸向一袋以蓝球为主、夹少量黄球的小球。|数黄球再除以总数，得到抽一个是黄色的 probability。图用颜色比例来记概率。|illustration
halve|halve|把它和 half 一半相连，记切开或减掉一半的动作。|女子把若干苹果放回篮里，地上还剩另一组。|假如从相同总数里移开正好一半，记 halve the number。half 是一半。|illustration
therapy|therapy|把它记成针对问题持续进行的一套治疗。|治疗人员支持患者抬手，另一只手拉着辅助练习带。|借反复练一种动作来恢复身体功能，记 physical therapy。|illustration
sparrow|sparrow|把整词配给街角一蹦一跳啄食的小灰褐鸟。|小棕鸟站在细木桩上，浅色胸部配条纹翅膀。|把小巧体型、褐色翅背与常在屋旁见到的鸟连起来，记 a sparrow。|illustration
nursing|nurs · ing|nurs 提示 nurse 护理，-ing 指照护活动或职业。|白衣人员在病床边碰患者的额头，另一手扶住他的手。|把检查、安抚和日常照料排在一起，记 nursing care。|illustration
persuasion|persuas · ion|persuas 提示 persuade，-ion 指用话和理由逐步劝动的过程。|站在自行车旁的孩子将头盔伸向另一名孩子，认真面对她说话。|若靠解释风险让对方最终接受头盔，这个用话说服的过程叫 persuasion。|illustration
mechanism|mechan · ism|mechan 提示机械，-ism 指组成部分如何彼此带动。|温室雨水沿管进入罐，再从接出的管路通到植物旁。|跟着部件怎样一起使灌溉发生，记 the watering mechanism。|illustration
ongoing|on · going|on 继续，going 是在走，事情还没走到终点。|木架和砖墙仍未到屋顶，工人在各层继续施工。|on 和 going 提醒事情还在往前进行，记 an ongoing construction project。|illustration
blur|blur|联想墨线被水抹开，原来的边缘辨不清了。|透过沾雨水的窗看骑车人，轮廓被水珠弄得看不清。|由清楚的街景变成模糊的轮廓，Rain blurs the view。blur 意为使模糊。|illustration
philosopher|philo · soph · er|philo 是爱，soph 是智慧，-er 指研究者。|长者在一群人面前讲解，身旁天平可让人联想公平。|借他同大家探讨什么是公正、怎样生活，记 a philosopher。|illustration
whoever|who · ever|who 是谁，ever 把范围放开到任何人。|图书室门洞开着，成人朝任意走来的家庭招手邀请。|用这扇欢迎来客的门练 Whoever wants to read can come in。whoever 表示无论谁。|illustration
authentic|authent · ic|authent 提示真品，-ic 形容东西确实来自所称来源。|陶艺人手举风格相近的两只碗，在灯下仔细对照。|假如比对纹样后确认有一件确是原作，an authentic piece。authentic 表示真实、非仿造的。|illustration
perspective|per · spect · ive|spect 是看，per 联想透过，-ive 指从某个位置看出的理解。|两位画者在雕像相对两侧，各自画到装置不同的一面。|站的位置一变，能看到的细节也变，记 a different perspective，可指视角或看法。|illustration
irritate|irrit · ate|irrit 联想刺激，-ate 让情绪或感觉起反应。|读书人皱眉转脸，另一人在旁仍出声或说话。|假设那声音反复让他不能集中，可说 Repeated noise can irritate him。|illustration
vacuum|vacu · um|vacu 是空，-um 提示状态，把容器里的气体抽离。|橙气球被放在透明罩里，旁边设备用气管相连。|想象用泵抽走罩内空气，里面接近没有气体的空间，就是 vacuum。|illustration
concerned|concern · ed|concern 是关心和忧虑，-ed 描述已经受其影响。|床边大人把手放在孩子额头，孩子闭眼盖着被。|借大人想知道孩子是不是发烧，记 She’s concerned about her child。|illustration
sincerely|sincere · ly|sincere 是真诚，-ly 把做法和真实心意接上。|男子面对碎掉的瓷物，一手按胸与对方说话。|假如他诚恳地承认错误并道歉，记 apologize sincerely。|illustration
scope|scope|借镜头能看到的范围来记任务能涉及多宽。|大人的光束聚到模型小镇，把远处山和近处土地留在圈外。|把照亮的镇子视为这次研究所覆盖的部分，the scope of the study 就是研究范围。|illustration
physicist|physic · ist|physic 提示 physics，-ist 是研究者。|白衣实验者让一束光穿过棱镜，另一侧分开成彩色光带。|physics 是物理学，-ist 指从事者。研究光等物理现象的人叫 physicist。|illustration
sponsor|sponsor|记为在活动背后拿出经费或资源的一方。|成年人把泳具送到一群孩子旁，孩子们正穿着泳装准备练习。|假如这个人出钱向队伍提供装备，便是 the team’s sponsor。|illustration
prejudice|pre · judice|pre 是提前，judice 联想判断，事实没到就先把评价贴上。|球场上有人只拦住其中一位来者，身边另一位已被放行。|若是在没看对方能力前就因身份保持成见，可说 prejudice against that group。|illustration
disgraceful|dis · grace · ful|grace 联想体面，dis 使其失去，-ful 表示满是这种耻感。|游园者扔开包，里面的垃圾散到长凳旁，后面还有游客。|借做了别人都觉得丢脸的事记 disgraceful behaviour。disgrace 是耻辱。|illustration
tragic|trag · ic|trag 提示 tragedy，-ic 描述带来重大悲痛。|洪水留下破损的屋子，一家人在废墟旁抱在一起。|若灾害造成痛苦和严重损失，可称 a tragic flood。|illustration
drawback|draw · back|draw 是拉，back 是后，有一个条件把人往后拉。|买椅的人蹲下比对椅子的一处，整体样子还不错。|假设发现坐垫漂亮却很硬，The main drawback is the hard seat。drawback 是不利的一点。|illustration
specialize|special · ize|special 是特定的，-ize 把投入收束到一个领域。|修表者戴放大镜处理微小的机器零件，台上摆满同类工具。|special 提示专门领域。长时间专做修表，可说 specialize in watch repair。|illustration
rip|rip|把它听成布在两手之间一下被撕开的响声。|两手向相反方向扯一块布，中间织线突然断开。|看拉裂的毛边从中间一直扩大，记 rip the fabric。|illustration
flexible|flex · ible|flex 是弯，-ible 是能够，能随要求改变而适应。|上班者一边收起工作物品，敞门之外还有其他活动空间。|若工作可在不同时间或地点完成，记 a flexible schedule。flexible 表示可灵活调整。|illustration
bud|bud|把 b 的圆肚想成枝头还没有展开的小花球。|茎顶的玫瑰花瓣仍合在一起，外面被小绿叶包着。|把长成花前、将开未开的这一点叫 a bud。|illustration
underestimate|under · estimate|under 是在下面，estimate 是估算，估值落在事实下方。|女子面前蔬菜堆得很高，远超过手中一个小袋能装。|若原以为一个袋就够，便是 underestimate how much there is。under- 带出估得偏低。|illustration
rotation|rot · ation|rot 联想转轮，-ation 是围着轴转的过程。|孩子用手推动地球仪，球表面的色块因转动有拖影。|rotate 是旋转，rotation 是绕固定轴转一圈或这个转动过程。|illustration
satisfaction|satis · fact · ion|satis 是足够，fact 联想做到，-ion 是做到让人觉得够好的感受。|园丁干完活扶铲子站在开花的花圃前，表情很平静。|从忙着栽种到满意花圃的结果，记 a sense of satisfaction。|illustration
acrobat|acro · bat|acro 联想高处，bat 联想步子，想象高处演员精准移动。|人物在窄平衡架上用单手撑住倒立，两条腿伸向两边。|用依靠平衡、力量完成的高难度动作记 an acrobat，即杂技演员。|illustration
anxiety|anxi · ety|anxi 提示 anxious，-ety 指心里持续绷紧的状态。|带包的人在候诊区坐着攥手，向半开的门张望。|借没等到结果前心里紧张、反复担忧来记 anxiety。|illustration
chairwoman|chair · woman|chair 是主持席，woman 是女性，想象由她坐在主持席。|女子坐在会议主位发言，两侧的人都转头面向她。|chair 可表示主持，woman 指女性。负责组织这场讨论的是 chairwoman。|illustration
reasonably|reason · ably|reason 是理由，联想评到说得过去、还不错的程度。|女子查看擦过的台面，台面大体干净，只剩少数小点。|在合理范围内算得上干净，记 reasonably clean。reasonably 表示相当或还算。|illustration
navigation|navig · ation|navig 联想驾船，-ation 指确定路线、沿路线行进。|背包客在岔路前拿指南针，前后地形分开。|用位置、地图和方向来选择从哪个岔口走，这是 navigation。|illustration
preferable|prefer · able|prefer 是更喜欢，-able 指这种选择更值得采用。|同样的大雨中，有一把伞撑得稳，另一把已经翻倒。|如果要在两把里选一把，The sturdier umbrella is preferable。preferable 表示更可取。|illustration
associate|as · soci · ate|soci 联想同伴，想象把两个念头牵到一起。|女子闻着刚烤的卷饼，头顶图出现以往吃同款点心的时候。|一个气味让另一段记忆出现，记 associate the smell with home。|illustration
excessive|excess · ive|excess 是过量，-ive 描述已经越过合理界线。|人倒调味料时已有一大股落在食物上，旁边的人抬手示意。|excess 是过量，excessive 形容多到超出合理需要。记 an excessive amount of salt。|illustration
specify|spec · ify|spec 联想具体看清，-ify 使要求从模糊变精确。|女子在不同色布样前指向自己选中的一块。|把想要的颜色说准确，让对方可以照着做，记 specify the colour。|illustration
deceive|de · ceive|ceive 联想接收，想象让人接收到一个被故意改过的说法。|一人向买家介绍自行车，但用布盖住它的一些位置。|假设他遮着缺陷让买家认为车很好，便是 deceive the buyer。|illustration
limitation|limit · ation|limit 是界限，-ation 指有一条跨不过的边。|徒步客拍远山，手机或相机的方框只能选进画面的一小块。|能拍到的范围有限，The limited field of view is a limitation。|illustration
conflict|con · flict|con 是一起，flict 联想碰撞，两股主张撞在同一处。|篱笆两侧的人各按自己的方向拉，中间的人伸手劝。|两方为了同一条边界意见相撞，就是 a conflict。|illustration
punctual|punct · ual|punct 是点，-ual 描述每次都准准落到时间点上。|墙上时钟在开会时间，来客站在刚进会议室的门边。|假设他准确按约定时刻到场，He’s punctual。punctual 描写准时。|illustration
peg|peg|把它想成一枚钉住后还能在外面挂东西的短桩。|孩子把一件雨衣领挂到墙上突出的小钩。|看凸起部件支住衣领方便挂取，这个是 a coat peg。|illustration
concrete|con · crete|con 是一起，crete 联想长成，砂石等合在一起变硬。|搅拌机向模板内倒带石粒的灰色湿浆。|这种浆硬化后形成坚硬的铺面或基座，记 pour concrete。|illustration
joyful|joy · ful|joy 是喜悦，-ful 是充满。|门一开孩子举起双臂跑向来人，狗也追在身边。|joy 是喜悦，-ful 表示充满。这个见面时的动作可以叫 a joyful greeting。|illustration
virtual|virtual|把线索放在能参与活动、却身处网络另一端的体验上。|室内的人戴着头显伸手，而眼前显示出像真山谷一样的图景。|用设备呈现数字山谷的体验记 a virtual landscape。|illustration
handling|handl · ing|handl 提示 handle，把事情拿在手里处理，-ing 指这个过程。|酒店柜台前有拖箱旅客问事，接待者一边回答一边指路。|handle 是处理，handling 是处理的方式或过程。用接待旅客要求来记。|illustration
hence|hence|把它记成从前面的事实直接画向结果的一支箭。|水龙头处水漫到地，人物只得拿拖把站在水边。|借因果练 The tap leaked, hence the water on the floor。hence 表示因此。|illustration
adore|a · dore|dore 联想喜爱到想捧起来，把程度拉高。|老人紧抱闭眼笑着的孩子，孩子也贴到他的胸前。|用十分亲昵的拥抱来记 I adore my grandchild。adore 强调很爱。|illustration
frustrate|frustr · ate|frustr 联想受阻，-ate 是使其发生，想做成的事不断被挡住。|人拉着卡住的抽屉皱眉，身体努力往外扯。|想拿东西却几次打不开，A jammed drawer can frustrate you。|illustration
infection|in · fect · ion|infect 是感染，-ion 指感染状态或所患的感染性疾病。|医生用放大镜检查患者手背一块泛红处。|infect 是感染，infection 是感染造成的情况。图可用来想 check for signs of infection。|illustration
strike|strike|借罢工时工作突然「打住」来记 strike。|工人聚集在关着的厂门外，一排人没有进去上工。|借用停止工作表达共同诉求的情形，记 go on strike，也就是罢工。|illustration
gender|gender|把 gender 放进人物介绍，联想到一个人的性别认同或社会性别。|图中多位不同年龄的人照镜子或交谈，衣着各异。|借不同人的自我表达讨论 gender，指社会语境下的性别及相关身份。|illustration
bungee|bungee|联想会拉长又弹回的专用粗绳。|骑车者将一根可伸长的带子扣在装行李的后架两头。|用会拉长又能拉紧行李的绳来记 a bungee cord，也就是弹力绳。|illustration
shrink|shrink|想象边缘向中心缩进去。|洗衣机旁的人举起一件变得很小的针织衣服。|想象洗前原本合身、洗后尺寸变小，Wool can shrink in the wash。|illustration
spacecraft|space · craft|space 是太空，craft 是载具。|地球上方一台舱体张着太阳能板，舷窗里可见人员。|space 是太空，craft 是运载工具。图中在太空里执行任务的是 spacecraft。|illustration
shady|shad · y|shad 提示 shade 阴凉，-y 描述有遮挡。|一家人坐在大树下，树影外的田地照得很亮。|shade 是阴影，shady 指有阴凉。坐到图中遮住直射阳光的地方，记 a shady spot。|illustration
bachelor|bachelor|把这个词放在学位证上，联想完成本科后取得的学位。|戴学位帽的学生从老师手里领一卷毕业文书。|用完成大学第一个学位的典礼记 a bachelor’s degree，也就是学士学位。|illustration
vaccination|vaccin · ation|vaccin 提示 vaccine 疫苗，-ation 指接种的过程。|护士把针靠近坐着男子的上臂，男子把袖口卷起来。|vaccinate 是给人接种，vaccination 是这次接种本身。|illustration
self-defence|self- · defence|self 是自己，defence 是防护，目的在保护自己。|穿练功服的老师带孩子练挡住来手的姿势，孩子戴着护具。|self 是自己，defence 是防护。用课堂上练的防护姿势记 self-defence。|illustration
cruise|cruise|把整词连到慢慢驶过景点的邮轮。|游客在船上泳池和躺椅旁休息，海湾正从远处经过。|以放松、游览沿途不同地方为目的的乘船旅行叫 a cruise。|illustration
apiece|a · piece|a 是一，piece 是一份，让每个对象各得一份。|几名孩子各拿着一份食物围桌坐好。|给每人相同份数可以说 one snack apiece。apiece 相当于每人或每个。|illustration
considerably|consider · ably|consider 是考虑，联想变化大到值得单独列出来。|大碗堆满米饭，小碗只盛一小份，两只并摆。|借明显的份量差练 The large bowl holds considerably more。considerably 表示多出相当大一截。|illustration
note-taking|note- · tak · ing|note 是笔记，tak 提示 take，-ing 是记录过程。|教师站在讲台说话，前排学生边听边提笔写。|note 是简短笔记。把听课要点挑出来记下的活动就是 note-taking。|illustration
democracy|demo · cracy|demo 是民众，cracy 是治理，把公共决定与人民参与连接起来。|不同的选民围在票箱旁，有人正把票投进去。|让公众用投票参与共同决定，可以用 democracy 表示民主。|illustration
chaos|chaos|联想本来各有位置的东西一下全乱了。|厨房有人碰翻装面粉的东西，器物倒了一片，三四人同时抢着收拾。|把没人控制得住、物件与人乱成一片的状况叫 chaos。|illustration
magnet|magnet|用隔着桌面也能拉动回形针的磁体记整词。|孩子把马蹄状物体一举，下面铁夹跟着挂成一串。|没有绳子却能吸住铁夹，手里的就是 magnet。|illustration
stack|stack|把它记成物品一层层对齐往上放。|有人把又一只碟子压在几只同样大小的碟子上方。|几只盘沿整齐地从上到下排开，记 a stack of plates。|illustration
sophisticated|sophisticat · ed|sophisticat 联想复杂高级，-ed 描述精细加工后形成的状态。|机械臂在照灯与工具架之间操作，前面有多件精细部件。|把很多精细部件配合起来完成复杂动作，可称 a sophisticated machine。|illustration
herbal|herb · al|herb 是药草或香草，-al 表示相关或由它制成。|透明壶里泡着绿叶，台面还摆了一枝芳香植物。|herb 是香草，-al 形容用香草制成的，例如 herbal tea。|illustration
tenant|ten · ant|ten 联想持有，-ant 指按租约暂时持有使用权的人。|一位带箱的人站在房门前，接过里面那个人递出的钥匙。|如果自己并不拥有这套房，是交租才搬进来，就是 tenant。|illustration
expertise|expert · ise|expert 是专家，-ise 指专家拥有的那套本领。|修表师用放大镜和细工具操作，旁边有人观察他的技术。|expert 是专家，expertise 是熟练处理专门问题所需的知识和技能。|illustration
competitive|compet · itive|compet 提示 compete，-itive 表示环境里争同一目标的人很多。|许多跑者并排冲过红线，前后距离非常小。|compet(e) 是竞争。大家为同一终点互相追赶，可以说 a highly competitive race。|illustration
summit|summ · it|summ 联想最高处，把路线一节节往上数到顶。|两人站在一座尖雪峰最高的一小块岩面上。|沿登山的雪脊到再也没有更高一步的地方，那里就是 summit。|illustration
spirit|spirit|把精神联想成累了仍能把人推向终点的内在劲头。|一名跑者蹲在地上，身后几个人朝她拍手加油。|把遇挫还能得到鼓励并愿意继续的劲头记作 team spirit。|illustration
wealth|wealth|把它想成账本清点完后累积的一大笔资源。|打开的库房大门旁有成堆金币、宝石和装财物的箱。|把许多有价值的资产看成整体，记 wealth，即财富。|illustration
vary|vary|记成同一刻度的指针不停摆到不同位置。|摊位里不同南瓜的颜色、大小和外表纹路都不一样。|让眼睛沿一筐筐南瓜比较，Pumpkins vary in size and colour。|illustration
mid-term|mid- · term|mid 是中间，term 是一段期限。|教师站在写试卷的学生旁，墙上有学期日程。|mid- 是中间，term 是学期。图中的测验若在学期中间，即 a mid-term exam。|illustration
obligation|ob · lig · ation|lig 是绑，ob 联想朝向，想象承诺把自己和责任拴在一起。|女子陪着需要扶手的老人缓缓下台阶，手扶在她臂旁。|若承担了照顾她的责任，扶她安全下楼是 an obligation。这表示义务。|illustration
regard|regard|联想把对象放进一个评价框，框上写「我把它看作……」。|人物坐在椅子里，头顶想象的是炉边舒适的同一把椅子。|可以说 She regards this chair as ideal for reading。regard A as B 表示把 A 看作 B。|illustration
moisture|moist · ure|moist 是潮湿，-ure 联想材料里带着的那部分水。|盖好的菜盒内壁上分布着许多水珠，绿叶还在里面。|moist 是潮湿，moisture 是留在叶面或盒壁上的水分。|illustration
variable|vari · able|vari 提示变化，-able 是能够。|画中山地一边见太阳，另一边下雨，人物同时备了伞。|vary 是变化，-able 提示会或能变。用同一路途天气忽晴忽雨记 variable weather。|illustration
statistic|statist · ic|statist 提示 statistics，从一组统计表中单独摘出一个数。|报告者指着柱形图中一列数据，旁边人看各组资料。|图里其中一条可用来说明情况的数字是 a statistic。整组统计资料常用 statistics。|illustration
thoughtful|thought · ful|thought 是考虑，-ful 表示想得多、想得周到。|孩子帮老人把毯子拉到膝上，老人舒服地坐着。|由想到他可能腿冷到主动盖上毯子，记 a thoughtful gesture。|illustration
terrify|terr · ify|terr 提示恐惧，-ify 是使产生。|窗外有雷电，小狗躲在扶手椅下，主人弯腰靠近。|用 The thunder can terrify the dog 记「使非常害怕」，图里的躲藏是反应。|illustration
mediterranean|medi · terr · anean|medi 是中间，terr 是陆地，联想夹在几块大陆之间的海。|地球仪描出欧洲南部和非洲北部之间的一片蓝海。|medi- 提示中间，terr- 与陆地有关。夹在欧、亚、非的海是 the Mediterranean。|illustration
prefix|pre · fix|pre 是前面，fix 是固定，联想贴在词前。|孩子把一块红积木接在已经排好的几块积木最左端。|pre- 是在前，fix 有固定的意思。像这一块放在词最前面来改词义，就是 prefix。|illustration
likelihood|likeli · hood|likeli 提示 likely 可能，y 变 i，再接 -hood 构成名词。|袋里塞着很多蓝球，只夹几只黄色球，手伸进去抽。|不看颜色时更有机会抽到蓝球，这个发生某结果的可能性就是 likelihood。|illustration
broadcast|broad · cast|broad 是广，cast 是投送，把消息播到远处。|收音装置旁的一家人听着节目，图的上方还有对话筒的人。|声音从电台传到许多家庭，记 broadcast a radio programme。|illustration
slang|slang|把它记成朋友群聊里一听就懂、正式信件里较少出现的说法。|几代人坐在沙发上轻松谈天，年轻人的表情和动作尤其随意。|如果有人用只在朋友间流行、正式写作少用的词，可称 slang。|illustration
emission|e · miss · ion|e 是向外，miss 提示送，-ion 指排出去的东西或量。|厂房的烟囱向天空排出数道深灰色烟柱。|emit 是排出，emission 是所排出的物质或排出量，图中可说 smoke emissions。|illustration
outstanding|out · stand · ing|out 是外，stand 是站，-ing 描述从一排里站了出来。|一名演出者独立站在聚光下谢幕，观众从座位起身鼓掌。|out 和 standing 带出从人群中突出的感觉，记 an outstanding performance。|illustration
evil|evil|把它放在童话里故意伤害其他人的一方。|故事中的魔法师冷着脸，提着一只上锁的笼子。|借故意伤害和关住弱小的反派记 an evil character。|illustration
poker|poker|把它记成手牌暂时不亮、玩家要按牌局规则下注或退出的游戏。|四个人围桌拿着牌，桌面有几张亮牌和筹码。|借手牌、桌上公共牌和筹码构成的桌游场景记 play poker。|illustration
suicide|sui · cide|sui 指自己，cide 指杀，词义用于严肃的健康与社会语境。|图里是坐着的暗色人影，胸前有一道透出烛光的小窗。|把人影当成抽象表现，用 suicide 记报道中「自杀」的词义，不从插图推断事件细节。|illustration
investigation|investig · ation|investig 提示追查，-ation 指顺线索查清经过。|一人爬到梯上看天花板管道，一人在下面指着漏水处。|从漏水现象追查到到底哪一段管出了问题，这项过程就是 investigation。|illustration
agreeable|agree · able|agree 联想合得来，-able 表示能让人接受、感到舒服。|三人在花园小桌边喝茶，面朝湖岸轻松交谈。|用安静合宜的环境和有说有笑的相处记 an agreeable afternoon。|illustration
encyclopaedia|en · cyclo · paed · ia|cyclo 是一圈，paed 关联教育，想把知识围成一圈收进书里。|孩子翻阅大图册，跨页画有星球、动物和建筑。|把各领域知识合编成一册，记 encyclopaedia 是百科全书，这里采用英式拼写。|illustration
paraphrase|para · phrase|para 联想并排，phrase 是说法，写一条意思相同的新句放旁边。|两人用对话气泡表示同一盘水果，摆放顺序和说法可以不同。|同一个意思用自己的话重新说，而不是逐字重复，记 paraphrase the sentence。|illustration
alliance|alli · ance|alli 提示 ally 盟友，-ance 指合作约定。|许多人在不同旗帜下隔圆桌握手，桌面画着世界。|ally 是盟友。多方为了共同目标正式合作，形成一个 alliance。|illustration
fin|fin|把 i 联想成水面上竖出来的三角尖。|鱼侧身游，背上、侧边与尾部露出几处薄而平的展开部位。|用能控制游动和转向的鱼鳍记 a fin，图里鱼背鳍最容易看到。|illustration
postal|post · al|post 是邮政，-al 表示相关。|制服人员挎着包、推着载信小车到住家门前投递。|post 指邮递，-al 形容与此有关。图中的送信和运送路线属于 postal services。|illustration
aside|a · side|side 是侧边，把当前挡路的东西移到旁边。|女子挪到小道外侧，一位骑车人沿原路线经过。|从脚下的主路让到一边，可说 She stepped aside。|illustration
unsatisfactory|un · satisfact · ory|satisfactory 是令人满意的，un- 否定。|女子试坐新椅，扶着座边皱眉，店员站旁看着。|satisfactory 是足够好、可令人满意，un- 否定。若椅子达不到她需求，就是 unsatisfactory。|illustration
equip|equip|把整词和出发前把需要的工具一件件配齐相连。|骑行者把小包等用具装上车把，头盔和工具在附近。|从原来只有一辆车到加上所需用具，记 equip the bike for the trip。|illustration
slum|slum|把它想成住房拥挤、基本设施长期不足的城区。|窄街两侧许多简陋的木板和铁皮房，人从积水间走过。|借住房拥挤、供水排水等设施不足的地区记 an urban slum，即贫民住区。|illustration
outdated|out · date · d|out 是超出，date 是日期，时效已经落在今天后面。|人拿着一张旧软盘，面前摆着现代笔记本电脑。|假设新电脑已无法直接读它，soft disks are outdated。outdated 表示已过时。|illustration
blossom|blossom|把整词和树梢一片绽开的花相连。|窗旁伸进一段枝，枝条上密密开着粉色花朵。|用春天树枝上的桃花或樱花记 blossom，指树上开出的花。|illustration
ambitious|ambit · ious|ambit 提示 ambition 抱负，-ious 表示有强烈愿望。|烘焙者捧着成品，看向画得很大的面包店模型。|ambition 是抱负。若她想从做一个面包发展到经营大店，可说 an ambitious plan。|illustration
fulfil|ful · fil|ful 与 fil 联想 full 和 fill，把承诺里约好的部分填满。|一人把修好的自行车交给另一人，双方都露出满意表情。|假设她此前答应在今天交车，现在做到，记 fulfil a promise。|illustration
specialist|special · ist|special 是特定的，-ist 指专做那个领域的人。|工匠在放大镜下用细工具修表，小零件按类分放。|special 指专门，-ist 指从事者。对一小类问题特别有经验的人是 specialist。|illustration
fatal|fat · al|fat 提示 fate 命运，联想严重到结束生命。|有物质从岸上漏进水里，鱼已经在水面翻白。|若泄漏使鱼死亡，可说 The spill proved fatal to the fish。fatal 形容致命的。|illustration
novelist|novel · ist|novel 是长篇小说，-ist 指创作这类作品的人。|写作者坐在桌前，头顶浮现森林、飞龙和故事人物。|novel 是小说，-ist 指人。把想象出的角色、场景写成长篇的人就是 novelist。|illustration
fossil|foss · il|foss 联想挖掘，记从地层找到的古生物遗迹。|一双手捧着对开的石块，两面印有相接的螺旋轮廓。|用古生物在岩石里留下形状的细节记 fossil。|illustration
eyesight|eye · sight|eye 是眼，sight 是看见的能力。|手把一副眼镜举起，对着模糊的远山，镜片里清楚不少。|eye 是眼睛，sight 是视力。能否看清远处的细节，可用 good eyesight 描述。|illustration
flaw|flaw|把它想成整体看着不错，却有一道细细的缺口。|陶艺人把碗举到窗前，从光照处仔细查看一圈边沿。|如果她发现那一处有裂线或不平，可以叫 a small flaw，也就是瑕疵。|illustration
overdue|over · due|over 是越过，due 是应当结清的日子。|读者抱着一摞书急着往图书馆柜台走。|due 是到期，over 表示超过。借超过借书时限才还的一摞书记 overdue library books。|illustration
urban|urb · an|urb 是城市，-an 表示属于。|行人在斑马线上过街，两边密布高楼、店铺和车。|把这里与田野疏屋对照，记 an urban area，就是城市地区。|illustration
announcer|announc · er|announc 提示 announce，-er 指播报的人。|戴耳机的人在设备前对着话筒开口，手还在调台面旋钮。|announce 是宣布消息，-er 指做事的人。图里的电台播音人员叫 announcer。|illustration
flatten|flat · ten|flat 是平，接 -en 时双写 t，让凸凹压平。|手掌按住桌上圆面团，旁边还放着擀面杖。|flat 是平，-en 使其变平。把厚团压到均匀较薄，就是 flatten the dough。|illustration
invoice|invoice|把它记成收款方发来的一张逐项付款清单。|修理人拿出一张写价钱的单据，客户在水槽旁接着看。|服务做完后先用一张单列出应付费用，那个文件是 invoice。|illustration
scholarship|scholar · ship|scholar 联想求学者，-ship 指资助学习的资格与款项。|穿学位礼服的人低头接受校方奖项，背后是校园。|借优秀学生受表彰的场景记 win a scholarship，即取得用来支持学业的奖学金。|illustration
media|media|把它想成将消息从现场带给大众的各种渠道。|几名记者向一人伸去话筒和摄影机，站位环成一圈。|把能记录消息、向许多人报道的这些新闻渠道合称 the media。|illustration
commander|command · er|command 是指挥，-er 指作出指令的人。|直升机旁的救援人员围过来听一人指着山谷安排。|负责判断路线、分配任务的人可记 a rescue commander。|illustration
fury|fury|把怒气想象成冲上最高档的火。|女子在翻倒的盆栽前紧攥拳头，身旁有猫，地面全是土。|用攥住拳头都压不下的怒火记 fury，指猛烈的愤怒。|illustration
reign|reign|用历史年表上某位君主名字覆盖的一整段记忆。|戴冠的人在王座上，旁人向她致意，背景有城镇。|把她在位治理这些地方的整个时期称为 her reign。|illustration
bruise|bruise|把它记成皮肤没破但下面撞出了青紫色痕迹。|孩子在长凳上卷高裤脚，盯着膝部或腿上发紫的一处。|从撞过的位置看到皮肤下青紫，记 a bruise。|illustration
complication|com · plic · ation|com 是一起，plic 是折，问题又多折出一层。|旅客提箱面对一段楼梯，上面还拦着倒下的自行车。|爬楼梯本来就费力，再多一个障碍，a complication 使事情更复杂。|illustration
paw|paw|用猫脚下的一团肉垫和小爪来记。|花狗坐着抬起前脚，粉色肉垫面向观众。|从抬起的前腿看到带肉垫的脚，记 a dog’s paw。|illustration
poke|poke|把它记成用指尖点进去一下。|食指向面团中央戳下，圆面上留了小凹口。|跟着指尖直到压出一个洞，记 poke a hole in the dough。|illustration
detach|de · tach|tach 联想接合，de 反向把接合去掉。|双手将帽兜从外套领上拉起，连接两部分的位置已分开。|attach 是连接，detach 是解除连接。图里的动作就是 detach the hood。|illustration
relay|relay|把整词配给接力棒从前一位队员交给下一位的场面。|两名跑者都在跑，一人把手里的棒正递进下一人手中。|队员轮流完成自己的赛段，以递棒衔接，记 a relay race。|illustration
gene|gene|gen 联想产生后代，把基因想成可传递的信息片段。|教师指向 DNA 双螺旋里一小段颜色不同的横条。|用局部片段表示带有遗传信息的一段 DNA，记 gene。|illustration
stare|stare|把目光记成钉在某处，久久不移开。|孩子站在大水族窗正前方，抬头盯着游过的鲨鱼。|把目光久久停在同一个对象上，记 stare at the shark。|illustration
mankind|man · kind|man 在此指人，kind 是一类，合起来是全人类。|不同年龄、相貌的人围在同一只地球仪周围。|把地球上的人合在一起谈，可以记 mankind，指人类。|illustration
graceful|grace · ful|grace 是优雅，-ful 表示充满。|舞者一脚着地旋转，双手的彩布跟着手臂弯出流畅曲线。|grace 是优雅，-ful 带出这种特征。记 a graceful movement。|illustration
closely|close · ly|close 是近，-ly 联想凑近认真看。|人物凑近叶子，把放大镜对到细小叶脉处。|借眼和镜靠近才能看到细节，记 look closely at the leaf。|illustration
formula|form · ula|form 是形式，把变化规律写成一个固定表达。|同样的小方块排成不同规则阵列，旁边放着尺。|如果要从行列数算出总块数，可用固定关系「行数乘每行数」。这种关系写出来叫 formula。|illustration
unreasonable|un · reason · able|reasonable 是讲得通，un- 否定，找不到合理依据。|小孩搬很多篮子，成人却又把一只篮向上添，旁边的人伸手阻止。|reason 是理由，reasonable 是合理，un- 否定。要求孩子一次全搬完，可以说 unreasonable。|illustration
mill|mill|把整词记成磨盘转动，把硬谷粒磨成粉。|石轮旋转磨下黄色颗粒，磨好的粉从下面流进袋口。|过去用来把粮食碾成粉的设备或场所可以叫 a mill。|illustration
overwhelming|over · whelm · ing|over 是盖过，whelm 联想淹没，-ing 描述力量大到盖住其他。|会议桌旁几乎所有人共同举手，坐在中间的一人放着手。|用多数人同时站在同一选项的一边记 overwhelming support，压倒性的支持。|illustration
minister|minist · er|ministr 联想管理公共事务，记成承担特定政务的人。|几名工作人员向居中官员展示城市建筑模型和规划图。|假定主持者是负责某个政府部门的人，这个人是 a minister。|illustration
valid|valid|把它记成机器核验后仍会亮绿灯的凭证。|乘客把车票递给入口工作人员，前方闸门等待核对。|在有效时间、正确路线都吻合的票是 a valid ticket。|illustration
prohibit|pro · hibit|hibit 联想握住，pro 联想在前拦，规定把行动挡下来。|游泳池旁的看守抬手，在孩子跑到湿边前把他停下。|可借图说 Pool rules prohibit running。prohibit 表示以规则明令禁止。|illustration
jellyfish|jelly · fish|jelly 是果冻，fish 联想水中生物，记透明软身。|水下半透明的伞状身体向下垂着很多细长触手。|用软软的伞帽和漂着的触手来认 jellyfish。|illustration
miracle|mir · acle|mir 联想惊奇，想象几乎无法想象的好事却出现。|山岩之间只有一点泥，一株红花仍从石缝开出来。|假设旁人都以为这么缺土的地方长不出花，看到就可能惊叹 It’s a miracle。|illustration
establish|establ · ish|establ 联想立稳，-ish 联想把一件事从零建立起来。|两扇店门第一次向新客打开，里面的人已准备迎候。|把创办工作做成可以正式对外运营，记 establish a business。|illustration
criteria|criteria|记 criterion 的复数，想象评审表上列着几条标准。|制陶者把不同碗逐一拿到眼前比较，桌边还排着成品。|用碗沿齐不齐、容量合不合适等若干条作判断，这些是 criteria。单数是 criterion。|illustration
interact|inter · act|inter 是彼此之间，act 是行动，一方动了另一方会回应。|几个人在同一桌一起搭积木，手上的部件来回交接。|一人做的事会引出另一人的回应，记 interact with each other。|illustration
superstitious|super · stit · ious|联想 superstition 迷信，-ious 形容倾向相信这种说法。|路人往旁边绕，不肯穿过立在路上的梯子。|若绕行源于「走梯下会倒霉」的迷信，就可以说 superstitious。|illustration
panic|panic|想象一瞬间害怕得顾不上按步骤行动。|人在长椅前慌忙翻开包，东西撒出来，眼睛急着在找。|用突遇麻烦后急得无法冷静的感觉记 panic。|illustration
cement|cement|把它与加水之后能把砂石黏结在一起的灰粉相连。|砌墙的人把袋中灰粉倒入桶，旁边有砂土、砖和泥刀。|用粉和水形成能黏结材料的浆，图中的灰粉可记 cement，也就是水泥。|illustration
severe|severe|想象仪表指针已进入红色危险区。|暴雨把树压弯，屋顶有瓦被掀翻吹出。|从普通降雨到出现明显的房屋损坏，记 a severe storm。|illustration
function|funct · ion|funct 提示执行，-ion 指在整体里负责完成的作用。|桌上电扇吹出的风把红布带伸直。|把这台设备的用途说出来，The main function is to move air。function 指功能。|illustration
presumably|pre · sum · ably|pre 是先，sum 联想拿来用，先依据线索暂认一种可能。|室内的人面对关着的门听动静，门窗外的轮廓并不清楚。|若她按预期猜门外是访客，可说 Presumably, that’s our guest。presumably 表示据情况推测。|illustration
coordination|co · ordin · ation|co 是共同，ordin 联想按顺序，大家把行动排到同一节拍上。|几个人分在沙发两边，抬着它配合转向门口。|一边抬高时另一边得一起转，否则过不了门。图里的配合就是 coordination。|illustration
infect|in · fect|in 是进入，fect 联想产生作用，病原进入后引起感染。|并排而坐的男子抬手遮住咳嗽，身边女子转过脸。|图可以联想到会传给别人的感染。infect 是使感染，infection 是感染的结果。|illustration
thread|thread|把它记在针眼后面一路拖过来的细线。|手把细蓝线送过针眼，衬衫和线团在桌上。|用既细到穿过针眼、又能缝住衣料的这一根记 thread。|illustration
beloved|be · love · d|love 是爱，-d 联想受到这种爱。|老人把小熊玩偶紧搂在身前，闭眼让脸贴着它。|用舍不得放开的拥抱联想到 a beloved toy，即深受喜爱的玩偶。|illustration
carpentry|carpent · ry|carpent 提示 carpenter 木匠，-ry 指这一门手艺。|工人站在布满木屑的台前加工板材，旁边有木椅。|从刨板到把木件做成椅子，图中这种木工活就是 carpentry。|illustration
impractical|im · practical|practical 是能实际使用的，im- 否定。|有人单独往门里推沙发，沙发的长边卡在门框中。|practical 是实际管用，im- 表示否定。沙发横着塞不进去，拿它来记 an impractical method。|illustration
mechanical|mechan · ic · al|mechan 提示机械，后缀表示相关。|维修者打开机壳，里面露出成组相接的齿轮和皮带。|看齿轮把动力传到别处，记 mechanical parts，也就是机械零件。|illustration
compound|com · pound|com 是一起，pound 联想放到一起，在化学里指元素结合后形成的物质。|图里一个大球与两个小球相连，旁边是一滴水。|用氢和氧原子按一定比例结合成水来记 compound，意思是化合物。|illustration
kidnap|kid · nap|kid 联想孩子，nap 的词形借来记被强行带走。|故事画面中有人被拦在门边，伸手想向外逃开。|借侦探故事里非法强行带走人的情节记 kidnap。意思是绑架。|illustration
courtyard|court · yard|court 联想围合空间，yard 是院地。|建筑三面围着一片铺砖地，中间有喷泉和绿植。|yard 是院子，图中从几处房门都能进入的露天内院叫 courtyard。|illustration
grammatical|grammat · ic · al|grammat 提示 grammar，后缀表示与语法有关。|大人和孩子把形状不同的积木摆成一排。|把积木当成词，按合适顺序连起来，可记 a grammatical sentence，即符合语法规则的句子。|illustration
collide|col · lide|col 联想一起，lide 借 slide 滑，想象两个东西滑到同一点撞上。|推车从两头过来，在中间撞在一起后有水果滚落。|看移动方向在接触点汇合、东西被震落，记 The carts collide。|illustration
merchandise|merchand · ise|merchand 提示商贩与贸易，把它记成货架上待卖的东西。|店铺的搁架满是准备出售的袋、碗和手工品。|把已经摆出来等顾客来选的物品合称 merchandise。|illustration
edible|ed · ible|ed 提示吃，-ible 表示能够。|女子把一个有水果配料的小点心送到嘴边，前面还有一盘。|看见装饰也能一同吃下，记 edible decorations。edible 意为可食用。|illustration
instance|instance|把整词想成从一类现象里圈出一个具体案例。|人蹲在有霜的菜地边举起一片叶，给同伴看具体的变化。|若他要说明霜能弄坏叶片，手里这片就是一个 instance。for instance 用来引出例子。|illustration
threatened|threaten · ed|threaten 是威胁，-ed 表示已经面临风险。|鸟守着剩下的一棵树，四周林地已露出许多树桩。|树少意味着栖身处越来越少，可以说 a threatened species。|illustration
howl|howl|把声音拖长，联想冷风穿过窗隙或狼群长叫。|狼在石坡顶仰头张嘴，月亮挂在它正前方。|通过仰头拉长声音的样子记 howl at the moon。|illustration
satisfactory|satisfact · ory|satisfact 提示 satisfaction，-ory 表示达到可接受的水平。|修车人调整好自行车，车主站在旁边等着检查。|如果车能达到原先要求，可以说 The repair was satisfactory。它表示令人满意或符合要求。|illustration
chief|chief|把它贴在清单第一格，记为影响最大的那一项。|一人查看不断流出水的粗管，下方已经积水。|借找出造成积水的首要原因练 the chief cause。chief 作形容词是主要的。|illustration
indirectly|in · direct · ly|direct 是直接，in- 否定，-ly 表示经中间环节。|门里的孩子帮着接住送来的包，大人站在另一侧。|若给大人的物品经过孩子之手才到，可说 it reached her indirectly。|illustration
halt|halt|把它想成停车指令一出，原来的动作停在当下。|羊正从公路中间穿过，面包车在它身后停住。|从持续行驶到一动不动，The van came to a halt。|illustration
man-made|man- · made|man 指人，made 是制造，形状由人安排。|挖机整理岸线，后面水域靠混凝土挡水坝蓄起来。|man-made 由人为和做成连起来。图中水体若因筑坝才形成，可叫 a man-made lake。|illustration
absurd|ab · surd|ab 联想偏离，surd 记成听不出道理，离合理判断太远。|女子拿着家用长扫帚，在无遮无际的沙滩上扫沙。|用怎么扫都扫不完的做法想 It is absurd to sweep the beach。|illustration
boom|boom|借 boom 的轰响，联想业务一下子猛涨。|市集摊位拥挤，每个摊前都有顾客，还排着一条人流。|假如一段时间里买卖明显兴旺起来，可记 a boom in trade。|illustration
volcanic|volcan · ic|volcan 提示 volcano，-ic 表示来源或关联。|熔岩从山口四侧向下淌，火山灰正往上冒。|volcano 是火山，-ic 形容与火山有关。图中可以认 volcanic rock 和 volcanic ash。|illustration
metric|metr · ic|metr 是测量，-ic 表示有关，记在米和千克这套单位上。|实验员用有刻度的量筒取液，桌后还有刻度尺与天平。|把米、千克、升一组单位联想到 metric system，也就是公制。|illustration
obese|obese|把整词放到健康指标和身体脂肪的讨论里。|兽医在诊疗台边检查一只有明显过重体态的猫。|借专业评估身体现状的场合记 obese 指肥胖。不用图片的外观代替医学判断。|illustration
hedgehog|hedge · hog|hedge 是树篱，hog 联想拱鼻的兽，想象带刺的小动物在树篱下拱。|围栏边一只低矮小动物蜷着走，身上密密长刺。|hedge 提醒可在树篱边找到，尖刺是外貌线索。图里的小动物是 hedgehog。|illustration
memo|memo|联想 memory，把要记住的事缩成短短一页。|办公室中，站着的人向办公桌后的人递一张简短文书。|把内部用于传达或提醒事项的简短书面内容记成 a memo。|illustration
concern|concern|记为心里一直记挂、不能就此放下的事。|小孩戴帽骑车，大人跟在旁边，手放在随时能扶的位置。|从怕他控制不好方向、不敢离太远的神情记 concern for the child’s safety。|illustration
analyse|ana · lyse|lyse 联想拆，ana 联想逐层，是 analyze 的另一拼写。|研究人员将泥土分成几份装在浅碟中，用镜子查看一点。|把分开的样本分别查到有何特点，记 analyse the soil。|illustration
technological|techn · olog · ic · al|techn 提示技艺，后面的尾巴把对象连到技术的研究应用。|研究员旁边有可编程机械臂，正操作台上的小部件。|technology 是技术，-al 表示有关。图里的机械臂可示意 technological change。|illustration
usage|us · age|us 提示 use，-age 指如何使用或用了多少。|水表装在通往厨房的管子上，水已经从满槽往外流。|用水表的读数去了解到底用了多少，记 water usage。usage 在图里指使用量。|illustration
compulsory|compuls · ory|compuls 提示被要求做，-ory 描述不能自选退出。|攀岩入口有人递头盔，已进去的人都戴着装备。|若不戴便不获准进入，可说 Helmets are compulsory。|illustration
mass media|mass media|mass 是大众，media 是传播渠道，消息不止传给熟人。|分隔画面中几户人分别从电视等途径接收消息。|mass 指大批人，media 是媒介。许多人通过同类广播渠道收听观看，图意就是 mass media。|illustration
chip|chip|借 chip 的小薄片意象，联想指尖大小的电路片。|人物用细工具把一个薄小方件装到铺满线路的板上。|在多个大零件之间找处理电子信号的微小方块，记 a computer chip。|illustration
holy|holy|把它放在信众认为格外神圣的一天或一处。|教堂中人们跪向中央十字架和点着烛火的祭坛。|把礼拜者视为神圣的空间记 a holy place。|illustration
embarrassment|embarrass · ment|embarrass 是使尴尬，-ment 指那份无措的感觉。|有人把餐桌上的饮料洒了，低头遮脸，周围人都看过来。|embarrass 是使尴尬，embarrassment 是被旁人注意到失手时的难堪。|illustration
distribution|dis · tribut · ion|dis 是分向各处，tribut 联想分发，-ion 指过程。|物资点一端摆成叠的毯子，有人把一条条交给排队的人。|distribute 是分发，distribution 是把一批东西送到不同领取者手里的过程。|illustration
rapidly|rapid · ly|rapid 是快速，-ly 表示动作马上推进。|骑车人前倾飞快经过另一行人，围巾朝后拉直。|rapid 是迅速，-ly 描写动作方式。借围巾后扬的速度感记 cycle rapidly。|illustration
fatty|fat · ty|fat 是脂肪，接 -y 时双写 t，表示有较多脂肪。|切肉人用刀处理一大块红肉，边上露出很宽的白脂肪。|fat 是脂肪，-ty 描写含得多。图里的肉可称 fatty meat。|illustration
jury|jury|把它记成坐在法庭一侧听证据并讨论的成员组。|法庭中有人在台上讲话，成组听众从席上看向他。|若那组人负责听取证据并裁断案情，可称 the jury，即陪审团。|illustration
challenging|challeng · ing|challeng 提示 challenge，-ing 形容迫使你多花本领的。|女子俯身处理一副有许多啮合块的木拼图，手上举着一块待拼件。|challenge 是挑战，-ing 描写会考验人的。这样的木拼图可以说 challenging。|illustration
sparkle|sparkl · e|sparkl 联想 spark 小火花，光点不断冒一下。|光经过悬着的晶饰，在墙和地板上点出许多彩斑。|spark 提示火花一样的小亮点。让彩光不断闪动，记 sparkle。|illustration
beware|be · ware|ware 联想 aware 察觉，be 表示保持，把警觉及时打开。|背包客拉住同伴，指向渡溪必经的湿滑露石。|借跨步之前的提醒练 Beware of slippery rocks。beware 意为当心。|illustration
venus|venus|把 Venus 与日出前或日落后很亮的「星」配起来记。|图中靠近太阳的一颗浅黄云纹行星，前方有观察用设备。|用厚云覆盖的行星图认 Venus，即金星。|illustration
embrace|em · brace|brace 联想双臂，借拥抱记欢迎新做法。|女子朝打开箱中的新电脑张开双手，后边还放着较旧的设备。|embrace 可指拥抱，也可指欣然接纳。用主动欢迎这种工具的姿势记 embrace technology。|illustration
furthermore|further · more|further 是再进一步，more 是更多，给论证再添一点。|女子还往已叠得很高的一列石块最上方加一块。|用顶上再加的石头联想到再加一个理由。furthermore 是「此外，而且」。|illustration
briefing|brief · ing|brief 是简短介绍，-ing 指把关键情况先讲一遍。|出发山路前，向导把线路图举给带包的人看。|brief 是简短的。出发前简短交代路线、危险和时间可称 a briefing。|illustration
dense|dense|把它想成点挨着点，几乎没有空隙。|徒步者身前后都是挨得很近的大树干和树枝。|让视线穿过树木仍只能看见很少空地，记 dense woodland。|illustration
desirable|desir · able|desir 提示 desire 渴望，-able 表示值得选择。|一侧房间敞亮有景，另一边的房门后又暗又小。|比较想入住哪一边，阳光和景色是 desirable features，即令人想要的特点。|illustration
helpless|help · less|help 是帮助，-less 表示眼下没有办法或援手。|电梯门关着，人独自里面举着电话，视线向求助按钮。|help 是帮助，-less 表示没有。自己不能让门开、只能等救援时觉得 helpless。|illustration
inevitable|in · evit · able|evit 联想避开，-able 是能，in- 否定。|玻璃杯已经从松开的手滑出，和地面之间只差一点。|看杯已来不及接，The impact is inevitable。inevitable 表示不可避免。|illustration
brighten|bright · en|bright 是亮，-en 表示变成。|人把两侧厚帘拉开，大片日光从窗落到地面。|bright 是亮，-en 表示使变亮。开帘让屋里亮起来，可以说 brighten the room。|illustration
tribe|tribe|把它与共同身份、亲属联系和组织传统连在一起。|几代人围着织布器具做同一种手工，物件有相近花纹。|借共同的传统和社区生活想象 a tribe，指有共同联系的部落或族群。|illustration
highlight|high · light|high 是高，light 是光，把最该注意的一点照亮。|桥上参观者用一束光照到桥拱的一个位置。|high 加 light 让你想到将一处特别照亮。highlight 在这里是突出，让人重点看到。|illustration
bold|bold|借 bold 粗体字一眼突出的样子，记敢于走到前面。|一个人站在很大的礼堂台上打开胳膊，下面有许多听众。|独自面对人群还敢开口，可以记 a bold speaker。bold 在这里表示大胆。|illustration
odds|odds|把词放在赢面和输面两栏之间，比较哪边机会更大。|女子蒙眼把手探进碗里，蓝球多、别种颜色较少。|由碗中各色数量判断抽到哪种机会大，记 the odds of drawing a blue ball。|illustration
fraction|fract · ion|fract 是裂开，-ion 是裂下来的那一份。|圆蛋糕只切走一小片，剩下的仍摆成近乎一整圆。|把小片与整个蛋糕相比，它是 a fraction of the cake。|illustration
flexibility|flex · ibil · ity|flex 是弯，-ibility 指能调整的特性，像弯得动又不断。|人利用同一个室内工作台上班，孩子随时从另一侧进来。|假设她可按家庭需要调整工作时段，记 flexibility at work。flexible 是灵活的。|illustration
whip|whip|把整词联想成长带末端在空中甩出一声脆响。|开着门的马厩旁，墙上挂着有柄的盘绕长鞭。|借马厩中有把手和细长可盘绕尾部的物件记 a whip，鞭子。|illustration
criticize|critic · ize|critic 联想作评价的人，-ize 是做，指出具体哪里不好。|客人皱眉朝端上来的食物指出一处，拿盘的人在听。|如果他指出菜烧得不合要求，就是 criticize the dish。|illustration
completion|complet · ion|complet 提示 complete，-ion 指各项都做完后的状态。|两人拼好一幅风景，最后一部分合上时同伴举起双手。|complete 是完成，-ion 使之成为名词。用放好最后一块的时刻记 the completion of the puzzle。|illustration
nonsense|non · sense|non- 是没有，sense 是道理，话连不成合理意思。|孩子比画自觉说得很兴奋，想象图中自行车长了蝴蝶翅飞行。|假如当作真实经历来讲，This is nonsense。non- 是否定，sense 是道理。|illustration
academy|academy|把它记成集中训练一种专门技能的学校。|年轻学员并排在扶杆边伸手和抬腿，老师在近处指导。|把专门长期教一种技能的学校叫 academy。图中可说 a ballet academy。|illustration
estimate|estim · ate|estim 联想评定，-ate 先按已知量算个大概。|女子面对还未刷的高墙托着下巴，旁边摆好几只油漆桶。|没刷之前先算大概需要多少漆，就是 estimate the amount。|illustration
critic|crit · ic|crit 联想评判，-ic 在这里指做评价的人。|一人站在展画前面仔细看，并向拿着资料的同伴讲意见。|做分析、评价艺术作品的人可叫 an art critic。|illustration
notable|not · able|not 提示 note 记下，-able 是值得，突出到应当记一笔。|俯看几块普通园地，中间的花圃以大片向日葵格外醒目。|note 有注意到的意思，-able 提醒可以。图中显眼到值得记下的花圃是 a notable feature。|illustration
sulphur|sulphur|把词和矿物展台黄色样品上的元素符号 S 对照。|蒸气从火山地带喷出，附近石面堆了鲜黄晶块。|用地热处常出现的黄色硫沉积来记 sulphur，元素硫。|illustration
undertake|under · take|under 联想自己支撑，take 是接过来，把任务接到肩上。|两人跪在花圃边着手栽苗，工具和未栽的苗在旁。|他们接下要把这一片打理好的责任，可以说 undertake a garden project。|illustration
hatch|hatch|把它记成小生命顶开壳、从里面出来。|母鸡守在草窝里，雏鸡从裂开的蛋壳中伸出来。|从壳内破壳出现就是 hatch。The chicks hatch from eggs。|illustration
lime|lime|把它和饮料杯沿那瓣青绿色、挤出酸汁的果子连起来。|手挤开一只鲜绿色小果，浅绿汁水往碗里滴。|用绿色果皮和榨汁后的酸香联想 a lime，酸橙。|illustration
overseas|over · seas|over 是越过，seas 是海，从海的这一边到另一边。|旅客上飞机的舷梯，画面箭头从这边陆地跨过大片海。|over 带出越过，seas 是海。到海的另一边生活或旅行叫 go overseas。|illustration
immigrate|im · migr · ate|migr 是迁移，im 联想进入，-ate 表示行动。|一家人各提一个带轮箱，走过新住宅打开的正门。|im- 带入内，migrate 是迁移。若他们迁入他国定居，就是 immigrate。|illustration
bark|bark|把短促发音联想成狗听见门铃时的一声汪。|狗站在栏门里，朝骑走的人张开嘴，头部有发声线。|看狗目送远处时发出的短响，记 bark at the cyclist。|illustration
deforestation|de · forest · ation|forest 是森林，de- 表示去掉，-ation 是过程。|大片坡地布满低树桩，旁边还有运原木的车。|de- 表去掉，forest 是森林。大片连续的树林被砍除就叫 deforestation。|illustration
attendant|attend · ant|attend 是照料，-ant 指到场服务的人。|穿机组制服的人在过道上将东西递给坐着的旅客。|用负责照料乘客的工作记 a flight attendant。|illustration
sorrow|sorrow|把沉重难过记成胸口压着一块石头。|女子靠坐着低头看一张旧照片，身边座位空着。|借想起失去的人时的深伤心，记 feel sorrow。|illustration
excursion|ex · curs · ion|ex 是出去，curs 联想走，-ion 是出门走一段的行程。|小巴停在景点边，背包旅客刚下车沿湖边集合。|借团体离开住处去一个景点、很快返回的行程记 an excursion。|illustration
disable|dis · able|able 是能用，dis- 使功能失去可用状态。|靠近门的人举起遥控器，按向墙上的有提示灯的设备。|假设这动作让警报器暂时不再工作，就是 disable the alarm。|illustration
recall|re · call|re 是重新或回来，call 是叫，把旧记忆叫回来。|女子闻碗中食物，想象泡里浮现长者在厨房做同样的一碗。|气味把原先记过的事带回眼前，记 recall a memory。|illustration
magnificent|magn · ific · ent|magn 是大，-ificent 联想宏大的作品呈现眼前。|水池旁建筑有多重白拱和金色大圆顶，远处一个人显得小。|用庄严体量和装饰带来的赞叹记 a magnificent building。|illustration
appreciation|ap · preci · ation|preci 联想到价值，-ation 指认出价值并表达谢意。|年轻人从长者手中的篮里接过果蔬，笑着看对方。|用接到善意后真心想谢她的神情，记 show appreciation。|illustration
burden|burden|把它想成压在肩上还必须继续背的重物。|一人弓背顶着大袋往前，另一人在后面扶住袋子分力。|从肩上压得难走的重量理解 a heavy burden，比喻沉重负担。|illustration
sufficiently|sufficient · ly|sufficient 是足够，-ly 表示达到必要程度。|孩子踩在凳上踮脚，伸手刚能碰到架上的玩具。|高度到能拿到的要求，可说 The stool is sufficiently high。|illustration
vibrate|vibr · ate|vibr 联想快速微颤，-ate 是行动。|手指刚拨吉他弦，弦附近有表示细小往返的浅线。|用弦的快速来回动、带来声音的动作记 The strings vibrate。|illustration
almond|almond|把词和扁椭圆、常带薄褐皮的果仁相连。|碗里成堆是浅棕长仁，旁边有几只开口的硬壳和粉花。|剥开硬壳看到尖长的一粒，记 an almond。|illustration
lad|lad|把短词想成当地街坊随口称呼的小伙子。|年轻男孩沿石板路手拎两袋东西，前方是家门与花窗。|用这个年轻男孩的日常场景记 a lad。lad 是较口语的「小伙子、男孩」。|illustration
disorder|dis · order|order 是正常秩序，dis- 打乱，健康上的意思是某项功能失调。|夜里有人清醒躺在床上，另一间房的家人已睡。|如果睡不着长期影响日常生活，可能属于 a sleep disorder。图只是给出失眠情境。|illustration
socialist|social · ist|social 提示社会，-ist 在这里关联 socialism。|工厂模型前的工人共同商量手边资源的用途。|借图联想到把社会或集体利益与所有权作为重点的 socialist ideas。|illustration
lobster|lobster|把词和海鲜缸里一对显眼的大钳、厚壳和长触须配在一起。|海底岩石上有一只长触须、两只大螯的深色动物。|从前面的两只大螯找到分节尾部，记 a lobster，龙虾。|illustration
sector|sect · or|sect 是切分，联想把整个经济切成各领域。|总地图上有田地、工厂、医院等几个明显的活动区。|用经济分成各块活动来记 an industrial sector，即经济中的工业部门。|illustration
burial|buri · al|buri 提示 bury 埋葬，-al 指安葬的行为。|户外有人带花站在墓旁，木棺正置入地下。|bury 是掩埋，burial 指将逝者安葬的一次过程。|illustration
warmth|warm · th|warm 是暖，-th 把温度带来的感受变成名词。|女子裹毯坐在燃烧的壁炉边，窗外见大片雪。|warm 表示温暖，-th 形成名词。用炉火照到脸的热感记 warmth。|illustration
watt|watt|把整词记在电器的 W 标签旁，W 表示功率。|户外两套电源分别供给小灯和大照明灯。|用大小灯亮度差做功率的记忆线索，watt 是表示功率的单位。|illustration
restricted|restrict · ed|restrict 是限制，-ed 表示边界已经设定。|女子浇的是一盆很小的苗，整个根团包得紧，空间有限。|restrict 是限制，restricted 表示处在限制下。图中盆的空间会限制根部伸展。|illustration
distraction|dis · tract · ion|dis 是离开，tract 是拉，-ion 指把注意力拽走的东西。|女子看着课本提笔，身边手机亮起，目光转向屏幕。|让注意力从原先的任务转开的那样东西 A buzzing phone is a distraction。|illustration
adjustment|adjust · ment|adjust 是调节，-ment 指调过的一处变化。|骑车人弯身一手扶车座，一手在座管位置调整。|adjust 是调到合用，-ment 把动作变成名词。把车座升降一点以合身，就是 an adjustment。|illustration
robbery|rob · bery|rob 是抢，接尾巴时双写 b，变为一次抢劫事件。|路上有人突然把手提包带走，原来提包的人伸手追，旁人惊讶。|用新闻语境里的抢走他人财物来记 a robbery。|illustration
reef|reef|把 reef 想成水面下突出来的一排硬骨。|浅海中一长片岩状结构从水下伸向明亮水面，珊瑚覆盖在上面。|沿珊瑚隆起看长下来的大片结构，记 a coral reef。|illustration
giggle|giggle|用断断续续的咯咯声记全词。|孩子们坐在小狗旁，彼此看着，用手捂住笑开的嘴。|用想笑又压着声音的样子记 giggle，也就是咯咯笑。|illustration
dispute|dis · pute|dis 是分开，pute 联想考虑，双方的判断分开了。|篱笆两边的人分别指向靠各自一侧的边线。|两户都对边界有自己的说法，便有 a boundary dispute。|illustration
confusion|con · fus · ion|con 是一起，fus 联想融化，信息像几种颜色混成一团。|人站在新机器的几枚旋钮前，一手抓头，不知按哪一个。|confuse 是把人弄糊涂，confusion 是图中拿不准的状态。|illustration
lightly|light · ly|light 是轻，-ly 表示以这种方式动作。|指尖几乎只是碰到叶上鼓起的小水泡。|力稍大就会弄破，轻得只触一下，可以说 touch it lightly。|illustration
secure|secure|把它记成用支架固定后，东西放在那里不会摇动。|人在梯子上靠近平台，梯上端和护栏有固定处。|当梯子绑紧并稳定不滑，就可以说 The ladder is secure。|illustration
industrial|industr · i · al|industr 提示 industry 工业，-al 表示有关。|宽大厂房里有成排机械臂，正在移动金属件。|industry 是工业，-al 形容与工业有关的。记 industrial machinery。|illustration
procedure|pro · ced · ure|pro 向前，ced 联想行进，-ure 指按顺序走的步骤。|第一位工人先洗手，别的人在旁准备装备，然后进入工作区。|按照规定顺序做完一系列动作，就是 follow a procedure。|illustration
cope|cope|把整词放在难题来了仍能处理下去的场面。|风雨里园丁用绳把一株幼树固定在支架旁。|虽然风大，仍找到办法让树苗撑得住，记 cope with strong winds。|illustration
recommendation|recommend · ation|recommend 是推荐，-ation 指具体提出的办法。|泳池边提装备的人停下，让工作人员指引合适的泳道。|recommend 是建议，-ation 把建议说成名词。哪一条泳道适合他，就是 a recommendation。|illustration
cleverness|clever · ness|clever 是机灵，-ness 把想得巧的特点变成名词。|孩子趴到沙发下察看，身边同伴和狗在等着，玩具卡在下方。|借找到别人没想到的取物办法，记 cleverness。clever 是聪明，-ness 形成品质名词。|illustration
gear|gear|把它记成出门完成特定任务的一套装备。|背包客打开大包整理，脚边放着卷起的睡具。|把露营要用的背包、睡具和其他器材合称 camping gear。|illustration
continuous|continu · ous|continu 提示 continue 继续，-ous 描述中间没有断处。|龙头下有一根从管嘴一直连到池里的水柱，孩子看它流。|没有一滴滴分开、总有水向下流，记 a continuous flow。|illustration
tangle|tangle|把整词画成几根线拧在一起的乱结。|女子从抽屉举起一团互相缠绕的线，插头垂在下方。|从一个插头追着线走，却被别的线绕住。这样的一团是 a tangle of cables。|illustration
trace|trace|借名词痕迹记动词，沿留过的痕迹倒着找。|修理工蹲在地上，从积水向橱柜下的水源一路寻找。|不用凭空猜，沿湿痕追到起点，记 trace the leak。|illustration
locate|loc · ate|loc 是地方，-ate 是确定，把红点放到正确位置上。|人用手电照沙发底，光束里出现正在找的小物。|从还不知道位置到在光里找到它，记 locate the missing item。|illustration
carbohydrate|carbo · hydr · ate|carbo 提示碳，hydr 联想到水，把它与糖、淀粉这类物质连起来。|餐台上摆着面包、土豆和谷物，旁边还有其他食物。|在几类食物里找提供淀粉的主食，记 a carbohydrate source。|illustration
skilled|skill · ed|skill 是技能，-ed 表示已经掌握。|木工细调椅子连接处，旁边工具按不同用途码放。|skill 是技能，-ed 提示具备。做得熟练且能控制精细接缝的就是 a skilled carpenter。|illustration
yarn|yarn|把它记成能一圈圈绕成团、可继续编织的长纱。|彩色线团连着两根针和已编成一段的围巾。|顺着未织的长线到针下的新线圈，原料就是 yarn。|illustration
scarce|scarce|想象许多人找同一件东西，货架却只剩零星几个。|几乎空的超市架上只散着几把菜，好几个人伸手想买。|需要的人多，而货架货只剩一点，记 Food is scarce。|illustration
applaud|ap · plaud|plaud 联想到拍掌，ap 联想朝台上，把掌声送过去。|观众抬起手拍着，台上舞者刚鞠躬。|看观众怎样用拍手回应表演，记 applaud the dancer。|illustration
hectic|hectic|把它想成几项安排同时响起，脚步和钟表一起加快。|餐厅员工端东西穿过桌间，好几桌客人同时等候。|想象几件事同时催着做、几乎停不下来，记 a hectic evening。|illustration
mist|mist|记成景物前面隔着一层轻薄的白纱。|浅雾沿湖面浮着，近处小船较清楚，远处的树变模糊。|比较还看得到轮廓的远树和清晰的近船，记 morning mist。|illustration
longitude|long · itude|long 联想地球仪上南北拉长的线，数值用来辨东西位置。|地球仪上许多弧线由北向南会聚两极，圈出不同东西位置。|把它们当作测东西位置的经线，longitude 就是位置的经度。|illustration
objective|ob · ject · ive|ject 联想投，ob 联想朝向，先在眼前放一个要投中的靶。|跑者已经冲过目的地的红色终点带。|把前后步伐都指向同一条线，记 The objective is to reach the finish。|illustration
shrug|shrug|把它记为双肩短短往上提的一下。|女子耸起两侧肩膀，同时手掌朝上，表情无奈。|用肩先抬起、然后放下的动作记 shrug，可表示不确定。|illustration
slap|slap|用短促响声联想张开的手掌「啪」地拍下。|一人笑得弯身，用张开的手掌拍在自己腿上。|让整个手掌打到腿、发出清脆声，记 slap his knee。|illustration
showroom|show · room|show 是展示，room 是房间。|宽大的灯厅里摆了几组不同沙发，顾客边坐边试。|show 是展示，room 是房间。样品陈列供顾客比较的地方就是 showroom。|illustration
landslide|land · slide|land 是地面，slide 是滑，坡上的土地往下滑。|一大片石土从公路上方的山坡滚下来，堵住路的一边。|land 是土地，slide 是向下滑。沿坡看土石整体移位，就是 landslide。|illustration
firm|firm|把 firm 放在商业门牌上，记成组织起来做业务的一家公司。|几个人围着项目模型讨论，桌上有图纸，各自有工作分工。|若他们在一个为客户设计建筑的公司工作，可说 an architecture firm。|illustration
descend|de · scend|de 是向下，scend 联想攀行，把动作朝高度更低处。|背包客从较高的山石向前走，步道渐渐通向低处湖边。|用沿高度向下移动的方向记 descend the mountain。|illustration
purchase|purchase|把它想成购物清单最后盖了「已买」的章。|顾客在面包店柜台付钱，店员同时递出一袋面包。|把面包从出售方用钱买到自己手里，记 purchase bread。|illustration
volume|volum · e|把它和立体容器撑出的空间联系起来。|一大一小透明方盒并排，分别装入不同分量的水。|比较内部占据的空间，而非盒的外观颜色，记 the volume of water。|illustration
toss|toss|联想手腕向上一挑，东西短短飞一下。|客厅里一人把抱枕轻抛过去，另一人抬起胳膊等接。|从沙发一头顺弧过到另一头，动作随意、用力小，记 toss a cushion。|illustration
absence|ab · sence|ab 联想离开，sence 提示 absent，位置空着没人。|教室里同学埋头写东西，中央留着空桌椅。|人数齐的时候这里也应坐一个人，空位可提示 a student’s absence。|illustration
costly|cost · ly|cost 是成本，-ly 在这构成形容，花费沉甸甸。|维修员在残损屋顶上工作，瓦片旁还画着高高的硬币堆。|看修一大片屋顶既要料又要人工，记 a costly repair。|illustration
identical|ident · ic · al|ident 提示同一，后缀表示具有完全一致的属性。|台面立着两个同色同样花纹的杯子，大小也匹配。|从形状、颜色、图案逐个比较，两杯完全一样，可说 The mugs are identical。|illustration
hospitable|hospit · able|hospit 联想客人，-able 表示能让客人受到照顾。|女子站在打开的大门里，端着茶和点心朝来访者微笑。|用客人一到便请进屋、端吃喝的态度来记 hospitable。|illustration
uninterested|un · interest · ed|interested 是感兴趣，un- 否定。|几人围桌看游戏，一人却转头望着别处。|interested 是有兴趣，un- 是否定。目光离开游戏的人可以说 uninterested。|illustration
wag|wag|联想尾尖从左扫到右，又从右扫回来。|狗向回家的来客抬头，身后的尾端摆向一侧。|让尾巴再来回动，记 Dogs wag their tails to greet people。|illustration
equivalent|equi · val · ent|equi 是相等，val 是价值，-ent 描述两边分量一样。|天平两边一侧是大块，另一侧放好几块小块，横梁平着。|数目和样子不同，合计重量相同，Two weights are equivalent。|illustration
distinction|dis · tinct · ion|dis 联想分开，tinct 联想给一边染色，区别变得清楚。|孩子分别把不同形状的石头放进两个碗。|按规则把它们分开之前，先知道哪里有差别。make a distinction between the groups。|illustration
stabilize|stabil · ize|stabil 提示 stable，-ize 表示使进入稳固状态。|人蹲着把垫片推到桌腿下，桌上摆着杯子。|stable 是稳，-ize 表使变成。垫平一条桌腿让整桌不摇，就是 stabilize the table。|illustration
internship|intern · ship|intern 是实习生，-ship 表示这一身份或经历。|较年轻的人在馆里与专家一起端详陶器，并拿本子看。|假设这是学员在正式工作前先到馆里练习和观察的一段岗位经历，就是 an internship。|illustration
ox|ox|把短词配给古画里肩挂木轭拉犁的壮牛。|一头长角的牛套着横木往前拉农具，人沿着犁沟走。|用在田里给人拉犁耕作的牛记 ox，也就是役牛。|illustration
bathe|bath · e|bath 是浴，末尾加 e 变成洗浴的动作。|成人把孩子放在小浴盆中，一手扶住、一手接触水面。|用温水清洁孩子的身体，记 bathe the baby。|illustration
downward|down · ward|down 是下，-ward 是方向。|小鸟由枝头俯身，喙朝水面，整个身体冲下。|down 是下，-ward 提示朝向。记 a downward dive。|illustration
bundle|bundle|想象零散枝条中间被绳子一勒，成了可以提的一把。|人把许多枝捧在臂弯，枝子被一处捆在一起。|从原本零散的枝变成一捆可一次拿走的东西，记 a bundle of sticks。|illustration
tomb|tomb|用建来安放逝者的陵室记整词，末尾 b 不发音。|拱形石室里有一具刻纹石棺，设在门后深处。|用整个用来安放逝者的石室记 a tomb。|illustration
civil|civil|联想城市里普通公民及其日常事务。|旅客拖行李到普通客机前，机舱梯已经摆好。|这种为民众日常出行服务的航空活动可称 civil aviation，也就是民用航空。|illustration
probable|prob · able|prob 联想可证实，-able 描述根据线索很可能。|窗外近处还干着，远处厚黑云已经移到房屋上方。|根据眼前迹象可以说 Rain is probable this afternoon。probable 表示很可能。|illustration
flannel|flannel|把它配给表面有细绒、摸着暖软的衬衫料。|女子在桌上叠厚软的格子布，侧面看着有绒感。|用格布看起来暖和、摸起来柔软的质感记 flannel。|illustration
rehearsal|rehears · al|rehears 提示 rehearse，-al 指正式前练习的活动。|台上的演员摆动作，座椅还是空的，台下有人抬手指点。|rehearse 是排练，rehearsal 是在正式演出前实际走一遍的排练。|illustration
setting|set · ting|set 是布置，接 -ing 双写 t，想象故事先布好场。|树荫下有餐桌和小径，远景是湖面与山。|把故事、会面或进餐发生的整个周围环境叫 the setting。|illustration
strand|strand|联想从一根绳里抽出一股细线。|女子把头发绕向耳后，脸前留下一小缕。|从整头发里抽出的一股，可以说 a strand of hair。|illustration
cautious|caut · ious|caut 提示小心，-ious 描述总在行动前留意风险。|徒步者在冰窄道上扶石、一脚一脚慢慢试落点。|脚没有踩稳就暂不跨出下一步，借这一动作记 cautious。|illustration
famine|famine|把它想成整个地区的粮仓都空了，买不到足够食品。|干地里作物稀薄，有人向车辆排队领取袋装粮食。|若大范围缺粮持续并危及人的生存，就叫 famine。|illustration
attentively|attentive · ly|attentive 是留意，-ly 指把注意力全放在所听所看的对象。|两名孩子坐地看向边说边比画的长者，没有转开视线。|attention 是注意力，把持续认真听写作 listen attentively。|illustration
wisdom|wis · dom|wis 提示 wise 明智，-dom 指长期积成的判断力。|两人在容易落石的山路边停住，谨慎指向可走的溪石。|借经验帮助他们判断安全走法来记 wisdom，而不仅是知道方向。|illustration
installment|install · ment|把一笔大款想成按期装进多个小信封，-ment 记其中一期。|顾客把钱交给自行车店员，车旁已有记录用的账物。|假设车价分数次付，每次缴的一笔就是 an installment。|illustration
exhibit|ex · hibit|ex 是向外，hibit 联想拿着，把原本藏着的东西拿出来供人看。|展厅人员把大花瓶安放到白台上，几位来客已经围近看。|从收存到摆在公众可以看的台上，记 exhibit the vase。|illustration
kingdom|king · dom|king 是君王，-dom 指所辖领域。|君主站在城堡栏边向远处的城镇和田野俯瞰。|king 是国王，-dom 可表示管辖范围。用他所统治的地方记 kingdom。|illustration
crisp|crisp|把声音记成一咬下去清脆地裂开。|人在阳光下朝着手里新鲜的红苹果咬了一口。|想象咬下有脆响、果肉不软，记 a crisp apple。|illustration
nitrogen|nitro · gen|把它和元素符号 N 相连，gen 提示形成物质的线索。|实验人员用夹具从起雾的低温容器移出小样品。|借常见低温实验场景记 liquid nitrogen，即液氮。图用白雾提示低温。|illustration
constant|con · stant|stant 是站，con 联想一直，始终站在同一位置。|窗外工地持续干活，屋内的人一直捂着耳朵。|若噪声几乎没有停过，便可称 constant noise。|illustration
twist|twist|联想两手朝相反方向转，原来直的东西便扭了。|两手分别握着湿布往相反方向转，水从中挤出。|让两端朝反方向转，布中央拧紧，记 twist the towel。|illustration
spoonful|spoon · ful|spoon 是勺，-ful 表示装满的一份。|勺在红茶上方，里面的蜂蜜垂下一条细流。|spoon 是勺，-ful 提示装一勺的量，记 a spoonful of honey。|illustration
brightness|bright · ness|bright 是明亮，-ness 指可以比较的程度。|屋内大半昏暗，桌灯附近的书页和叶片很亮。|bright 是明亮的，-ness 把灯周围的明亮程度写成 brightness。|illustration
remainder|remain · der|remain 是留下，-der 联想扣除后还在的一部分。|有人把已经缺了一块的蛋糕放回冰箱，盘里还保留好几份。|先减去已经拿走的，剩下这一部分就是 the remainder of the cake。|illustration
sow|sow|把整词记为种子从手里落进整好的土里。|园丁蹲在划好的土地旁，把小籽有间隔地撒下。|想象从掌里的籽到土面的浅沟，记 sow seeds。|illustration
artificial|art · ific · ial|art 联想技艺，ific 联想做成，用人的技艺制造的。|女子把一片花瓣或枝部组装到花杆上，桌边有做好的一束花。|花由零件接起来，不是从根上长出，叫 artificial flowers。|illustration
appealing|appeal · ing|appeal 是吸引，-ing 形容能持续把人的兴趣拉过来。|路人弯身留在橱窗外，看架上摆着的各类面点。|appeal 有吸引的意思。用引得路人停下多看一眼的面点记 appealing。|illustration
optical|opt · ic · al|opt 联想眼睛看与光，后缀表示相关。|白光穿进透明三棱镜后变成彩色光带。|用光经过棱镜的实验记 an optical effect。optical 与光或视觉有关。|illustration
distribute|dis · tribute|dis 是分开，tribute 联想交出，把堆在一起的东西交往各处。|摊主把橙子递给一位来客，另外还有人等着接。|从一堆集中货物里分给多个接受者，就是 distribute the fruit。|illustration
courtesy|court · esy|court 联想正式场合的礼节，延伸到普通往来中的礼貌。|车门边旅客提着重包，另一人特意让开并扶住车门。|把替旁人留门的体贴动作看作 a courtesy，即一项礼貌举动。|illustration
parachute|para · chute|chute 联想下落，para 联想防护，想象伞把快落减成慢落。|空中人由多条细索吊在展开的大伞下，离地不太远。|看宽大伞面怎样让下落慢下来，记 a parachute。|illustration
gross|gross|把它记在收入表最上面，尚未扣任何费用。|店主抬来一整盘烤点，另一人准备在台边接。|假如先数一整盘销售额，未扣成本，这个总额是 gross sales。|illustration
contribute|con · tribute|con 是一起，tribute 联想交出，各人交的一份汇总成成果。|几个人各带一种食物走到共用桌边，摆成同一餐。|每个人带的一份都补到全桌里，可以说 contribute food to the meal。|illustration
eyelid|eye · lid|eye 是眼睛，lid 是盖，眨眼时盖合又打开。|睡着的孩子闭眼，睫毛贴在盖住眼睛的薄皮上。|eye 是眼，lid 是盖。合上时完整遮住眼睛的那一片叫 eyelid。|illustration
oak|oak|把它与长橡子的厚重乔木相连。|大树枝叶铺开，树下孩子捡起落下的小圆果。|用橡实和叶片一起做线索，记 an oak tree。|illustration
fluffy|fluff · y|fluff 是松软绒毛，-y 表示满是或像它。|孩子把脸贴在毛绒厚毯上，毯面散着蓬起来的一层软毛。|用压下去又蓬开的柔毛样子记 a fluffy blanket。|illustration
conquer|con · quer|quer 联想寻求取得，con 加强，把难以逾越的目标拿下来。|历史插图里城门打开，队伍从门口进入要塞。|在古代故事中，外来一方夺取这座城可称 conquer a city。conquer 意为征服。|illustration
electron|electr · on|electr 提示电，-on 提示粒子，带负电。|原子示意图的中心是一团密集颗粒，外部轨道标有小蓝点。|模型用外侧小蓝点提示带负电的 electron，即电子。|illustration
refreshment|re · fresh · ment|re 是重新，fresh 是清爽，-ment 在此指歇息时补充的吃喝。|聚会桌上摆有小食和一杯杯果汁，来客各自拿取。|用活动间歇吃喝一点补状态的东西记 refreshments，也就是茶点。|illustration
tracking|track · ing|track 是踪迹，-ing 指沿踪迹持续跟进。|观察者在山道上举起带天线的设备，看向前方离开的鹿。|从动物上一处出现的地方继续掌握去向，叫 wildlife tracking。|illustration
universal|uni · vers · al|uni 联想一体，vers 联想转遍各处，-al 指同一规则转到哪儿都能用。|公园游乐区有不同年龄的人和轮椅使用者一起活动。|用让各种人都可以接近设施的目标记 universal access。|illustration
joint|joint|借 joint 的接头来记，两边在同一处接起来做事。|两人弯腰分别握着大盆的一头，共同搬向台阶。|任何一方松手都不好搬，说明这是 a joint effort，共同付出。|illustration
hold-up|hold- · up|hold 是按住，up 联想把队伍拦停在某处。|窄桥两端汽车排成长列，一辆货车占着前方。|用车辆只能停等、不能照原计划过桥的场景记 a traffic hold-up。|illustration
spokesman|spokes · man|spokes 提示 speak 说话，man 指男性，代团体向外说。|一名男子面对话筒讲话，身后站着其他代表。|把他看作替画中组织说明情况的人，记 their spokesman，即男发言人。|illustration
orbit|orbit|用 o 想象环绕天体的闭合路径。|太空中一台卫星在地球外，发亮椭圆线绕过整个地球。|顺这条线绕一圈，正好是卫星运行的 orbit。|illustration
bacterium|bacteri · um|bacteri 提示细菌，-um 配合单数，bacteria 则是复数。|显微镜式圆形视野里有一枚细长、带细尾的微小结构。|用图的中心只突出一个来记 a bacterium 是一个细菌，复数是 bacteria。|illustration
outbreak|out · break|out 是向外，break 是突破，原本平稳的局面突然破开。|同一处房间有多人抱病裹毯，旁边有人拿材料查看。|若短时间里同一地点出现了很多相关病例，就叫 an outbreak。|illustration
prosperous|prosper · ous|prosper 是兴旺，-ous 描述具备这种状态。|热闹市集摊位满是鲜花和果蔬，不少人走过或购买。|把长时间买卖兴旺的情景记成 a prosperous town。prosperous 表示繁荣。|illustration
shift|shift|把它想成把原本放在左边的东西挪到右边。|两人从橙色沙发两端用手抬，把它挪向另一边。|用从原位置移开一段距离来记 shift the sofa。|illustration
slavery|slav · ery|slav 提示 slave，-ery 指将人奴役的制度或状态。|历史插图中有人在棉田劳动，骑马的监工在旁看守。|用历史上劳动者被剥夺自由、受人占有和强迫的场景记 slavery。|illustration
explosive|ex · plos · ive|ex 是向外，plos 联想爆响，-ive 表示有爆炸风险。|采石场里粉尘和碎石突然向上散成一大团。|explode 是爆开，-ive 表示有这种性质。用碎石在一瞬间朝外飞散的力量感记 explosive。|illustration
root|root|把 oo 想成泥土里藏着的两截根。|树下的剖面露出主干向深处散开的根须。|沿主干向下看伸入土里、吸水并固定树身的部分，记 a root。|illustration
rapid|rapid|用时间线上挨得很近的起点和终点记短时变化。|路旁人物站着没动，自行车飞快掠过、轮和围巾出现拖影。|用走过同一段路所花时间很短来记 rapid movement。|illustration
goddess|god · dess|god 是神，接 -ess 时双写 d，表示女性神祇。|古典神庙前画着手捧谷穗的女性神灵，民众望向她。|god 指神，-ess 在这里提示女性。图里手执丰收象征的是 a goddess。|illustration
siren|siren|用一声拉长、不断起伏的响声记警报。|急救车驶到路口，车头警示灯附近有红色的发声线。|车辆要提醒附近行人让路时会响起警报声，发出它的装置叫 siren。|illustration
recite|re · cite|re 是再次，cite 联想把话说出，沿记忆再说一遍。|孩子手没拿书，在几位听众面前开口演说。|若是把背熟的诗在大家面前念出来，可说 recite a poem。|illustration
pessimistic|pessim · ist · ic|pessim 联想最差，-istic 表示总倾向那一面。|女子看着实际的好苗，却在心里想到三盆会变蔫的植物。|明明还没发生就先想到坏结果，记 be pessimistic about what will happen。|illustration
coursework|course · work|course 是课程，work 是作业，记为课程内逐次完成的任务。|学员在桌边根据图纸做一座小桥模型，旁边放着课业材料。|course 是课程，work 是要做的任务。为这门课完成的模型作业属于 coursework。|illustration
crucial|cruc · ial|cruc 联想到十字路口，-ial 指决定下一步往哪儿走的关口。|机器一组大齿轮正在检修，旁边流水线工人停下等。|如果没有这一只关键齿轮，其他工位就无法干活，它就是 crucial to the operation。|illustration
demolish|de · molish|de 联想向下拆，molish 联想笨重结构，把旧楼从地上拆掉。|挖机伸向楼房一角，墙体碎块正往地上落。|沿墙从原先竖立到拆成一地砖块，记 demolish a building。|illustration
consultant|consult · ant|consult 是咨询，-ant 指提供专业意见的人。|工厂里一人拿资料指向设备，同其他工人商量。|consult 是咨询。借到现场给专业建议的角色记 a consultant。|illustration
operate|oper · ate|oper 联想工作，-ate 表示让设备执行相应动作。|操作者站在机器侧面按控制台，机械臂把箱子吊起。|看手不用去搬箱，而是用按钮使它运作，记 operate the machine。|illustration
companion|com · pan · ion|com 是一起，pan 联想面包，想象路上一起分干粮的人。|两个人并肩坐在湖畔长凳上，面对同一片水景。|有人在旅程或歇脚时与你同行，便是 a companion。|illustration
furious|furi · ous|furi 提示 fury，-ous 表示带着强烈怒气。|骑车人看到路旁链条或零件出了问题，紧紧握拳。|用生气到身体都绷住的样子记 be furious。|illustration
pierce|pierce|想象尖端穿过表面，并在另一面露头。|餐叉的尖端压进土豆，皮上出现几个很小的孔。|从碰到表面到尖端穿进去，记 pierce the skin。|illustration
footstep|foot · step|foot 是脚，step 是一步，联系每一步落下的声音。|楼上人的鞋一步落到木地板，下面的人抬头听。|用楼上一步传到楼下的一下响动记 a footstep。|illustration
clay|clay|用湿软、能捏出形状的泥来记整词。|陶艺人双手扶着转盘上的湿泥，旁边还有一团未做成品的料。|这种湿时能捏出形状、干或烧后能保持形状的黏土就是 clay。|illustration
friction|frict · ion|frict 是擦，-ion 是作用，接触面互相抵住移动。|工匠手握砂纸一类工具贴着板面来回打磨，台上有木屑。|工具贴住木板移动会受到阻力，也让表面磨损，这个作用是 friction。|illustration
recession|re · cess · ion|re 是往回，cess 是行进，-ion 描述经济往后退。|街上卷帘门关着，店外少见顾客，店主一个人坐在旁边。|用店少卖、街冷清联想到经济普遍萎缩的一段时期，记 a recession。|illustration
pest|pest|用损坏作物的那一只小虫记整词。|园丁蹲在叶子有许多洞的菜地，观察损伤周围。|如果是虫子反复咬叶危害庄稼，便是 a garden pest。|illustration
insure|in · sure|sure 是有保障，联想付保费换来合同约定的保护。|大伞盖在房子上方，外面落下冰雹，有人站在两侧。|把伞想成遇到规定损失时能获赔偿的保障，记 insure the house。|illustration
wreck|wreck|把它想成事故过去后，还躺在原处的残骸。|潜水者在海底看到一艘旧船的船架，木板已经残缺。|由原来能开动的船到只剩损坏的船身，记 a wreck。|illustration
determine|de · termin · e|termin 是界限，de 联想定下，沿线索走到确定答案的终点。|男子拿小工具靠近车轮，目光追着轮圈位置。|检查后能查明哪里有问题，可以说 determine the cause。|illustration
herd|herd|用同一片草地上一起移动的牲畜群来记。|几头大象与较小的象走在同一片草地，彼此靠得很近。|把共同迁走或活动的一群大兽称 a herd of elephants。|illustration
gadget|gadget|记为专门解决一项小麻烦的精巧东西。|一只手把小工具按进苹果，旁边已有一根完整果核。|拿一次按压就能去核的专用小用具记 a kitchen gadget。|illustration
consciousness|conscious · ness|conscious 是有意识，-ness 指能感知自己和周围的状态。|患者躺在床上已经睁眼同医护对视，手也有所回应。|借从没有反应到知道身边人在说话，记 regain consciousness。|illustration
etiquette|etiquette|联想看不见的场合说明卡，告诉来客该如何举止。|餐桌摆好成套刀叉，一位大人正端餐盘给旁边的人。|用先等齐人、正确使用餐具等双方都认同的习惯记 table etiquette。|illustration
roar|roar|把发音和持续的响吼连起来。|雄狮在高岩上仰头张开大口，下面小狮子抬头。|用响到很远的粗重叫声记 A lion can roar。|illustration
fibre|fibre|用一根细丝想到整块布由许多细丝组成。|放大镜下面能看见布边的一根根细线。|沿从布面伸出的细材料看，单根可以叫 a fibre。|illustration
comparative|compar · ative|compar 提示 compare，-ative 表示通过比较来做。|女子面对两盆用透明容器种的苗，两株根部可并排看。|compare 是比较，以两个条件下的根来作同项比较，就是 a comparative study。|illustration
restore|re · store|re 是重新，store 联想放回，把功能放回原来的状态。|维修者来到配电箱旁操作，客厅的灯亮着，一家人在看。|假设本来停电，修好后重新供电，记 restore power。|illustration
latter|latter|借 late 靠后，从列好的两项里指向第二项。|买水果的人先拿一只红果，又转向另一只黄果。|若先说 an apple 再说 an orange，the latter 就指后说的那一个。|illustration
cargo|cargo|把词与船舱中由工具统一装卸的整批货箱相连。|一艘货轮停靠，港机把大箱吊向已经排满货物的甲板。|沿箱子离岸上船的路线，记 cargo 是船等运输工具运载的货物。|illustration
intense|in · tense|tense 是绷紧，in 联想更深，力量大到绷得极紧。|大太阳照亮田边路，行人用手遮眼，急着走向荫处。|若光照强得难以直视，就是 intense sunlight。|illustration
innocent|in · noc · ent|noc 提示伤害，in- 否定，联想没有作出被指的伤害。|女孩站在掉碎的花盆前，真正碰倒东西的猫还在上层架抬脚。|用她虽站近却没有造成损坏的处境记 The girl is innocent。|illustration
rot|rot|把它配给组织慢慢烂掉、散发坏味的画面。|一只水果长出大片褐菌斑，旁边的同类还是干净的。|用放久后逐渐坏掉的外貌变化记 Fruit starts to rot。|illustration
debit|debit|把这词放在银行卡支出一侧，账户少掉一笔。|银行职员在柜台上操办一叠凭据，顾客坐对面。|假如从顾客存款总额扣去一笔，记 a debit to the account。|illustration
outskirt|out · skirt|out 是外，skirt 借裙边，城市的外沿像裙摆最后一圈。|从近处疏散的农舍和田野可以望见远处密密的高楼。|沿城里的楼群向外走到靠近乡野的边带，图里对应 outskirt。实际常用复数 outskirts。|illustration
patio|patio|想成屋后铺好砖、桌椅能直接放稳的一角。|屋边室外铺着硬地，遮阳伞下的人们围桌吃饭。|从门出来有和屋相连的露天硬质地面，可记 have lunch on the patio。|illustration
bookkeeper|book · keep · er|book 是账簿，keep 是保存记录，-er 指负责人。|桌边人物用计算器核对账册、单据和几叠硬币。|book 是账簿，keeper 是保管记录的人。把每笔收支录入的人叫 bookkeeper。|illustration
unlimited|un · limit · ed|limit 是上限，un- 把终点线擦去。|客人自己倒饮料，旁边的服务员还提着新满的一壶。|limit 是界限，un- 否定。若可以反复续杯不限次数，可记 unlimited refills。|illustration
assist|as · sist|sist 联想站立，as 联想靠过去，站到别人身边帮一把。|有人在机器旁向旁观者指着按钮，另一人手上拿着待复印的纸。|提供需要的一点操作帮助，可说 assist a customer with the copier。|illustration
stem|stem|把它当作植物的主通道，上连叶花，下接根。|手握向日葵花头下面的细长绿色部分，附近有两片叶。|顺花往下找到负责支撑并连根的长柄，记 the stem of the plant。|illustration
simplify|simpl · ify|simpl 提示 simple 简单，-ify 是使变成。|图中一段绳先打成乱结，下面变成可顺着看的一条直线。|simple 是简单，-ify 表使变成。借把纠结理顺，记 simplify a problem。|illustration
installation|install · ation|install 是安装，-ation 指装到位并设置好的过程。|修理人在新放好的洗衣机旁接管和工具，外侧已靠到柜边。|install 是装好让它可使用，installation 是设备安装这件事。|illustration
bias|bias|把它画成天平先往一边斜，比较已经不公平。|法官面前的天平歪向一边，一手靠在较低的盘旁。|借天平没有公正地平衡两边来理解 bias，即影响判断的偏向。|illustration
reproduce|re · produce|re 是再次，produce 是产生，让同样结果再出现。|打印机旁边有两幅相同的植物彩图，刚印的一份在出口。|re- 是再一次，produce 是做出，图里做出同样的一幅就是 reproduce the image。|illustration
thigh|thigh|用从髋到膝这一段画在人体轮廓上。|跑者停在石上，用一只袋子敷靠近髋和膝之间的腿。|从膝往上找这段结实的腿部，就是 thigh，大腿。|illustration
slave|slave|用历史语境记被剥夺自由、受他人控制的人。|历史插图中劳工负重走过田地，骑马或站岗的人监督。|若劳动者被剥夺自由且不能离开，历史记述中称 a slave，即被奴役的人。|illustration
stimulate|stimul · ate|stimul 联想刺激，-ate 表示让反应被激发。|教师打开展示盒，孩子们凑过来看各种贝壳。|一打开便让孩子有兴趣去观察，The display stimulates curiosity。stimulate 是促进反应。|illustration
corporate|corpor · ate|corpor 联想结合成整体，-ate 描述公司层面的事务。|玻璃楼里的会议桌边有人商讨，后面有同公司多个办公区。|corporation 是公司，corporate 形容与公司有关。例如 a corporate meeting。|illustration
supplier|suppli · er|suppli 提示 supply，y 变 i 接 -er，指持续供货的一方。|送货人从卡车搬下一袋原料，递给店门边的面包师。|supply 是供应，-er 指供应的一方。定期给店里送面粉的人是 supplier。|illustration
finding|find · ing|find 是找到，-ing 在此指查找后得到的一项结果。|研究员在一批较矮苗和一批较高苗之间指着观察。|对比两批后得到的一项研究结论叫 a finding，比如某个条件下植株平均更高。|illustration
respective|respect · ive|respect 联想逐一对照，-ive 让每个对象分别对应自己的东西。|更衣室里每名游泳者都站在自己的一格门前。|把每个人去的柜子逐个配对，They went to their respective lockers。|illustration
fund|fund|把它想成贴了用途标签、只为一件事留着的钱。|社区的人把硬币放进罐，附近是需要添设施的游乐场。|假设钱共同用来改善场地，把为这个目的积起来的一笔款记 a fund。|illustration
latin|latin|把 Latin 和古罗马碑文上的语言配在一起。|图里古罗马式人物穿长袍，在石柱前向几人讲话。|用古罗马公共讲话的情境记 Latin，即拉丁语。|illustration
modify|mod · ify|mod 联想调整尺寸或形式，-ify 表示动手改变。|木工把已有木板的边锯掉一截，好让它配合一处结构。|保留板的大部，只调整它的一个尺寸，记 modify the design。|illustration
speculation|specul · ation|specul 提示 speculate 推想，-ation 指证据不足时提出的想法。|两人望着未开门的店，想象泡分别画面包店和花店。|没有看到招牌前各自猜将来会开什么，就是 speculation。|illustration
asthma|asthma|把整词同喘息、气道变窄的课堂示意图相连。|孩子坐在公园长椅上，手拿吸入器靠近口鼻，大人陪着。|用图中的常见医疗装置联想到 asthma，即哮喘。|illustration
regarding|regard · ing|regard 联想把目光放向某事，-ing 在此引出话题。|一人指着桌中央的花瓶向另一人解释，双方目光都落上去。|指定这番话谈的就是花瓶，记 regarding the vase，也就是关于这只花瓶。|illustration
automobile|auto · mobile|auto 是自己，mobile 是能动，车靠自己的动力能跑。|黑色四轮车停在房前，有人在车门外和车内的人交谈。|auto- 表示自己，mobile 与移动有关。用有动力自己行驶的这辆汽车记 automobile。|illustration
weave|weave|联想一条线在另一排线上下穿行。|手把细藤沿篮边一根根交错穿过，篮体已做半截。|跟着一条材料先走上面再进下面，来回交织，记 weave a basket。|illustration
measurement|measure · ment|measure 是测量，-ment 指量的动作或结果。|两人把卷尺拉开贴着窗框，沿尺条看窗的尺寸。|measure 是测量，-ment 可表示过程或结果。图里读出来的宽就是 a measurement。|illustration
superb|super · b|super 提示在上面，联想质量高到站上最高一格。|海边餐桌坐满客人，厨师端来主菜，灯和风景也布置得很好。|假设吃的人高度称赞，可以说 The meal was superb。|illustration
supposing|suppos · ing|suppos 提示 suppose 假定，把没发生的条件先摆出来。|晴光下的徒步者撑起黄伞，想象里却出现一团雨云。|先想一个可能的条件，Supposing it rains, what shall we do? supposing 表示假如。|illustration
guarantee|guarantee|把它和合同里能明确写下并承担的承诺相连。|店员把小家电及一张文书递给柜外的顾客。|假设承诺在规定时间能正常使用或可修，可说 guarantee the appliance for a year。|illustration
coincidence|co · incid · ence|co 是共同，incid 联想落下，两件事偶然落在同一格。|一个人走到餐馆外，抬手招呼碰巧从另一边出现的熟人。|两人没约却在相同时地遇上，记 What a coincidence!。|illustration
timber|timber|把整词配给已锯出边、等着盖房子的厚木料。|工人扛着一块长木料向房屋框架送去，旁边还有切好的板。|把用来盖房的加工木材合称 timber。|illustration
unfit|un · fit|fit 是合适，un- 否定。|自行车少了一只轮，另一人抬手让想骑的人停住。|fit 是适合，un- 否定。这辆车当前不能安全上路，可以说 unfit to ride。|illustration
flush|flush|联想水一下涌出，把东西卷走。|手压马桶水箱的把手，碗里的水随即卷成一圈。|顺着水由水箱到马桶盘的流动来记 flush the toilet。|illustration
altitude|alt · itude|alt 提示高，-itude 指用刻度表示的位置高度。|登山者已经站到云层之上的雪峰，地势远高于湖谷。|标出脚下山顶相对海平面的高度，记 high altitude。|illustration
feminine|femin · ine|femin 提示女性，-ine 描述与女性气质关联。|女子试穿有薄纱、长裙摆的礼服，在镜里看式样。|用传统上常被看成有女性风格的廓形记 a feminine design。|illustration
debt|debt|把它想成借来的钱还未划掉，b 不发音。|小动物捧着纸张面对坐在大空罐旁的猫头鹰。|设想向对方借过东西、还有约好的量没还，那一份欠款就是 a debt。|illustration
diplomat|diplomat|把它配给代表本国与他国正式沟通的人。|两国旗帜前，两位代表隔着桌握手，身后各有人陪同。|用代表本国同别国商谈的人记 a diplomat，就是外交官。|illustration
lever|lev · er|lev 联想抬升，-er 是工具，用长杆绕支点省力。|有人压木条的一端，木条横跨支点，另一端翘着重石。|用长杆一端的力来带起另一端的重物，图中这根就是 lever。|illustration
crust|crust|把整词画在面包最外面硬脆的一圈。|面包切出一片，外边深褐坚硬，里面柔软有孔。|比较手按到的两层，靠外的硬皮叫 the crust。|illustration
outline|out · line|out 是外，line 是线，先描外轮廓再补内部。|一边房子先搭出了木条轮廓，另一边才是全部建好的成品。|用外形先搭、细部后加来记 outline，也可指正文写前的提纲。|illustration
caption|capt · ion|capt 联想抓住，-ion 指用一行字抓住图的要点。|书上鸟的图片下面还有一小块示意，帮助识别鸟和巢。|把图下为读者解释所见的简短文字想成 a caption。|illustration
plunge|plunge|把动作想成从边缘猛地往下投入。|跳水者头朝下进入水面，双腿尖还露在外，四周溅水。|从在空中直落到水里，记 plunge into the pool。|illustration
systematic|system · atic|system 是系统，-atic 指按有组织的步骤做。|人物把每款餐具按种类和方向一格格排好。|system 是有组织的办法。按同一套类别逐件处理，就是 systematic。|illustration
archery|arch · ery|arch 联想弧形弓，-ery 联想这项运动。|有学员拉弓对着圆靶，另一人后退察看站姿。|把拉弦、瞄靶和放箭合起来记 archery，射箭运动。|illustration
fortune|fortune|借好运引来的收获记「大笔财产」。|保险库打开，金币和珍宝多到溢到门外。|借大把财物从柜内堆到柜外来记 a fortune，指大笔财富。|illustration
archaeology|archaeo · logy|archaeo 是古代，-logy 表示学科，用旧物还原过去。|在石砌遗址旁，有人小心扫净半埋在土里的陶器。|通过旧陶器与地层等遗存了解过去人的生活，记 archaeology。|illustration
tension|tens · ion|tens 是绷紧，-ion 指两边像被一条绳拉住。|两人分立在两辆车旁，手臂抱紧，面朝彼此沉默。|即使没有开口，站姿也让人感觉双方之间很紧绷，记 tension between the drivers。|illustration
tremendous|tremend · ous|tremend 联想震动，-ous 想成力量大到能让人震动。|几个人一齐抬大沙发上长梯，身体都很用力。|借巨大的体积和重量造成的难度记 tremendous effort。|illustration
trap|trap|把它想成进得去却很难出来的一处。|一只鼠坐在合上的小网笼里，四面网格封住出路。|看到原本可走的方向被关住，记 a trap。trap 可指捕捉用的装置。|illustration
destiny|destin · y|destin 联想终点，把一生可能走到的终点画在路图上。|旅者在崖间弯路上，前方高处画着遥远明亮的目的地。|把那条不断引向前方的路看成命运的比喻，记 destiny。|illustration
stability|stabil · ity|stabil 提示 stable，-ity 指受到扰动也能保持平稳的特性。|孩子推一张圆桌，桌底粗大，碗仍留在原位。|stable 是稳定的，-ity 表状态。桌子受推不易倒说明它有 stability。|illustration
grip|grip|用指节用力弯起、把物体抓牢的姿势记。|船栏外浪很大，近处的人用五指牢牢握住木扶手。|看手指怎样扣着栏杆抵抗船的起伏，记 grip the rail。|illustration
vacancy|vac · ancy|vac 是空，-ancy 联想到职位表上留着空格。|办公室有人将来访者引到一张空工作椅旁。|把这张没人占的工作椅看成空缺的岗位，记 a job vacancy。|illustration
mode|mode|把它记成同一设备可切换的几种工作方式。|湖一侧有人步行，有人骑自行车，水上还有一艘船。|走路、骑行、乘船都是把自己送往别处的不同办法，每一种是 a mode of transport。|illustration
summarize|summar · ize|summar 提示 summary，-ize 表示将内容整理成要点。|桌上散着许多照片，女子只挑几张排进同一页。|用把许多细节压缩为几个要点的做法记 summarize a story。|illustration
neutral|neutr · al|neutr 联想两个都不选，-al 表示不偏向。|两个人隔开争论，中间一人两手分朝两边。|借中间人听双方而不选边的姿态记 remain neutral。|illustration
primarily|primar · i · ly|primar 提示 primary，-ly 把话放在占主要分量的一项上。|购物篮里大部分是绿色蔬菜和胡萝卜，只混着少量其他东西。|强调占主要部分的成分，可以说 The basket contains primarily vegetables。|illustration
anthem|anthem|把词放进庄重仪式上大家起立齐唱的歌。|人们在几面国旗前端正站立，另一侧乐队开始演奏。|用国旗升起同时听到代表国家的曲子记 the national anthem。|illustration
crow|crow|用黑色翅羽、树上嘎嘎叫的大鸟来记。|黑色粗嘴鸟在木桩上张口叫，翅膀收在背后。|把通身黑羽、硬直鸟喙和沙哑叫声放在一起认 a crow。|illustration
appendix|append · ix|append 是附加，-ix 指加在正文后的一部分。|人物翻到书后的一组额外页面，上面是图表、叶片和地形图。|把放到正文后提供参考的补充材料记作 an appendix。|illustration
counselor|counsel · or|counsel 是咨询指导，-or 指提供此服务的人。|两人面对面坐，一方拿着本子，向前倾听来访者。|用负责倾听、帮助对方梳理难处的人员记 a counselor。|illustration
being|be · ing|be 是存在，-ing 在这里指一个存在着的生命个体。|小孩蹲在池边看鱼和蜻蜓，周围也有水草。|从不同外形看到它们共有的活着这一点，记 a living being。|illustration
westward|west · ward|west 是西，-ward 指方向。|汽车沿直路朝贴近地平线的落日开。|west 是西，-ward 提示朝向。用车头朝日落方向记 drive westward。|illustration
preserve|pre · serve|pre 联想预先，serve 联想保存，变坏之前已经保护起来。|戴手套的人把古器放到透明罩里，不让来客直接碰。|把东西小心护住，让将来还能见到原来的样子，记 preserve the artefact。|illustration
assess|assess|把它想成逐条检查，再给出整体判断。|维修工手举车轮细看，听等待中的顾客说问题。|先检查磨不磨、稳不稳，再判断要怎么修，记 assess the damage。|illustration
cork|cork|用能压进瓶口又自己弹紧的轻木记。|树干露出剥过的一带，旁边堆着从树皮上取下的厚板。|用从栓皮栎外层取得、质地轻而稍可压缩的材料记 cork。|illustration
extensive|ex · tens · ive|ex 是向外，tens 是伸展，-ive 描述铺得开。|温室多个玻璃格破掉，架子和花盆也翻在很大一片地上。|exten(d) 提示延展。用损坏散到好几处、范围很广来记 extensive damage。|illustration
tempt|tempt|把诱惑想成伸到手边的一只香喷喷的蛋糕。|女子拿书路过食物，手却已伸向桌上的点心。|引得她改变原来打算想吃一口，The pastries tempt her。|illustration
cable|cable|把词放到墙里外那条负责传输电力或信号的粗线上。|手把带蓝头的一根线插进电脑背面，旁边还有几捆线。|看线从插口连向另一端设备，记 connect a cable。|illustration
time-consuming|time- · consum · ing|time 是时间，consum 提示 consume 消耗，-ing 形容时间被不断吃掉。|女子在傍晚窗前逐粒串珠，桌上仍有许多没串的珠子。|time 是时间，consuming 是消耗。每粒都得穿过线孔，这项活儿是 time-consuming。|illustration
heroine|hero · ine|hero 是主人公，-ine 提示女性角色。|舞台中央穿探险服的女子独占聚光灯，其他演员立在侧面。|把她想成故事里承担关键行动的女主人公，记 the heroine of the play。|illustration
predator|predat · or|predat 联想捕食，-or 指实施行动的一方。|夜空下猫头鹰张翅朝草边的小动物俯冲。|站在猎物一方看，主动捕食它的一方就是 predator。|illustration
necessity|necess · ity|necess 联想必须，-ity 把不可缺变成名词。|烈日下背包者伸手取水，身旁是干燥裸岩。|在高温中水缺不得，Water is a necessity。necessary 是必需的。|illustration
endless|end · less|end 是终点，-less 表示没有。|等入池的人排成很长的队，弯着延伸到很远处。|end 是终点，-less 表示没有。看队伍仿佛看不到末尾，可说 an endless queue。|illustration
investment|invest · ment|invest 是投入，-ment 是投入本身或那笔钱。|面包店主付钱请人装新烤炉，店里还有一摞面包。|把新炉的钱看作现在付出、以后能多做生意的投资，记 an investment。|illustration
prime|prime|联想第一位，把影响最大的因素排在清单顶部。|成人蹲下帮孩子固定安全帽，车停在旁边等出发。|比往前骑更重要的是先保障安全，Safety is the prime concern。prime 这里指首要。|illustration
unwilling|un · will · ing|will 是意愿，willing 是愿意，un- 否定。|骑车人身体向一边偏，另一人正伸手请他配合。|willing 是愿意，un- 否定。若他不愿把车借给来人，He is unwilling to lend it。|illustration
elderly|elder · ly|elder 是年长者，-ly 在此构成形容词。|银发的人坐矮凳伸手整理盆花，旁边放手杖。|借花园中仍在照料植物的年长者记 an elderly gardener。|illustration
isolate|isol · ate|isol 联想 island 岛，-ate 是使变成，像把对象与外界隔开。|积雪把村庄唯一画出的公路堵住，屋子与远处被隔开。|道路来往被切断后，可以说 Heavy snow can isolate the village。|illustration
retreat|re · treat|re 联想往回，treat 借「退」来记整词。|两位徒步者来到水流猛烈的溪边，其中一人转向较安全的岸上。|看到再进有风险就沿原方向退回，可记 retreat from the stream。|illustration
swell|swell|联想小气球逐渐鼓起，表面越来越绷。|背包者脱下一只靴，扶住脚踝，那一处看起来鼓起。|从原本正常的轮廓变大鼓起，记 An injured ankle can swell。|illustration
photographic|photo · graph · ic|photo 是光，graph 是记录，-ic 表示有关。|徒步者在湖边打开装相机用具的箱，旁边支好了三脚架。|由图中的专业拍摄工具联想到 photographic equipment，即摄影器材。|illustration
fantasy|fantasy|把它记成脑中能到达而现实里没有的地方。|孩子在沙发上，头顶想象出飘在云层中的城堡和人物。|图里的城堡只存在脑海，记 a fantasy world。|illustration
context|con · text|con 是一起，text 是文字，把前后情况和一句话放一起看。|女孩伸手够飞离头的帽子，周围草弯、树枝和带子也显示有风。|只看举手不清楚原因，跟着风和帽子才能理解动作。能说明这件事的环境就是 context。|illustration
golden|gold · en|gold 是金，-en 形容像金一样。|炉旁面包外皮烤成亮黄褐色，像有金光。|gold 是金，-en 形成颜色形容词。记 golden brown bread。|illustration
majority|major · ity|major 是较大一方，-ity 指人数占比超过一半。|会场前许多人举手，只有少数人把手放低。|把举手的人与总人数比较，若超过一半，这侧就是 the majority。|illustration
narrator|narrat · or|narrat 提示 narrate 讲述，-or 指说故事的人。|戴耳机的人对话筒说话，眼前的屏幕放着徒步故事画面。|把发生在画面里的故事说给观众听的人是 narrator。|illustration
suffix|suf · fix|fix 是固定，suf 联想接在后边，把词尾件固定上去。|图中小孩子把一枚积木接到一条已排好积木的右端。|把整条看作词干，后来加在末端的一块就像 suffix，比如 kindness 里的 -ness。|illustration
united|unit · ed|unit 联想合为一个单位，-ed 表示已经合到一起。|村民肩并肩站成一排，一起面对外来的施工争议。|unite 是把分开的部分聚在一起。大家仍肩并肩，可说 They remained united。|illustration
linguistics|lingu · ist · ics|lingu 提示语言，-ics 指学科，观察声音、词句如何运作。|有人戴耳机看屏幕上的声音波形，旁边还有对话人员。|借记录发声、分析语言规律的研究方式记 linguistics，就是语言学。|illustration
riddle|riddle|把它记成答案藏在几个俏皮线索里。|几名孩子听一个人说谜，头上画有钢琴和一把钥匙。|谜面用 key 同时指钥匙和琴键让人猜，记 solve a riddle。|illustration
workaholic|work · a · holic|work 是工作，-aholic 借用成瘾词尾，联想对工作停不下来。|整间办公室夜里很暗，只有一人在亮着的屏幕前继续做事。|若经常停不下工作而不是今天偶尔忙，口语里可称 a workaholic。|illustration
military|milit · ary|milit 提示军人，-ary 表示与其活动有关。|救援现场有军用直升机和穿同样制服的人员。|图中的飞机和人员属于军方，可以说 military personnel。|illustration
complicate|com · plic · ate|com 是一起，plic 是折，-ate 表示把事多折几层。|两人越向两边拉，很多不同颜色的线越缠在一个大结里。|把多添一根线便让结更难解的过程记 complicate the problem。|illustration
best-seller|best- · sell · er|best 是最好，sell 是卖，-er 指销量靠前的商品。|书店前一张桌上摆了许多同款，一个接一个的顾客拿起。|best 是最，seller 在这里指卖得如何的商品。一阵子里卖得很多的那本书是 a best-seller。|illustration
sleepiness|sleep · i · ness|sleep 是睡，sleepy 的 y 变 i 接 -ness，形成想睡的状态。|早餐尚未动，女子闭眼张嘴打哈欠。|sleepy 是困倦的，-ness 形成名词。借想睡时止不住的哈欠记 sleepiness。|illustration
thrill|thrill|用心跳突然加快、又紧张又兴奋的感觉记。|孩子在过山车的座位中举双臂，车沿红轨快速前进。|把速度让人又惊又兴奋的那一下记作 a thrill。|illustration
blush|blush|想象脸颊像被刷上一层红色。|舞台上的女子低头，台下鼓掌，脸颊带浅红。|借被夸得不好意思时脸泛红，记 blush at the applause。|illustration
contestant|contest · ant|contest 是比赛，-ant 指投入其中的人。|一名做点心的人端出蛋糕给一排评审，其他人也在后面准备。|contest 是竞赛，-ant 提示人。交出作品参加比赛的一位就是 contestant。|illustration
restrict|re · strict|strict 是收紧，re 联想往回束住。|街头入口有白色立柱和横杆，行人能过但车被挡在外。|用障碍控制谁或什么能走这条街，记 restrict vehicle access。|illustration
decorator|decor · at · or|decor 是装饰，-or 指从事这一工作的人。|人物站长梯上把旧墙刷成绿颜色，家具都盖好防尘布。|decorate 是装饰，-or 指做事的人。图中给室内刷墙的人可以叫 decorator。|illustration
inhabitant|in · habit · ant|inhabit 是栖居，-ant 指住在那个地方的成员。|村广场有人在喷泉处活动，也有人在各家门前往来。|inhabit 是住在，-ant 指人。长期住在这一村里的人就是 inhabitant。|illustration
liking|lik · ing|lik 提示 like，去 e 接 -ing，记为已经产生的一种偏好。|孩子从几碟食物里主动伸手选择红色水果，脸上很开心。|可以说 She has a liking for strawberries。这表示她对草莓有喜爱。|illustration
artistic|art · ist · ic|art 是艺术，-ist 联想创作者，-ic 表示相关。|有人在画室的画架前创作，架上和桌旁还有雕塑与线稿。|art 是艺术，-istic 表示带有这一特点。绘画和雕塑是 artistic activities。|illustration
paradise|paradise|把整词记成想象中一切都很美好的乐园。|清澈海水下面能看见近岸沙纹，棕榈树靠着安静沙滩。|用让游人觉得美好、几乎什么都好的海滩记 a tropical paradise。|illustration
heap|heap|把它与倾倒后不讲整齐的一座小山连起来。|洗衣篮旁乱叠着许多衣物，边上还有几件散开的袜子。|用衣物零乱叠成的一堆记 a heap of clothes。|illustration
glimpse|glimpse|联想门隙一开一合，眼睛只接到半秒画面。|乘客从走动的车窗看见林中一只鹿，接着就要被树挡住。|只趁短短一瞬看见，记 catch a glimpse of a deer。|illustration
conscious|con · sci · ous|sci 是知道，-ous 是状态，人的意识能察知发生了什么。|女子坐着本朝前，察觉有人走来就侧头看向后方。|借开始注意有人靠近的这一刻练 She is conscious of someone approaching。|illustration
homeless|home · less|home 是住处，-less 是没有。|洪水过后小屋损坏，一家人拎包站在临时接待人员面前。|home 是家，-less 意为没有。丧失住所后需要找住处，可以说 become homeless。|illustration
feedback|feed · back|feed 联想传入，back 是回来，把使用后的感受送还给制作者。|教师指着孩子画作的一处明暗，说可以怎么调整。|孩子先完成画，老师再把意见反馈给他。图中这样的具体指点是 feedback。|illustration
startle|start · le|start 借突然跳起的动作，把人一下惊动。|厨房里锅突然掉在地上，人一下抬手跳开。|用响声猛然发出、身体来不及思考就做出反应记 startle someone。|illustration
repay|re · pay|re 是回去，pay 是付，把欠的钱付还原主。|桌边一人把钱递回到对方手里，两人表情放松。|re- 表示还回去，pay 是付。把之前借到的钱付回给人就是 repay a loan。|illustration
grief|grief|用失去亲近的人之后仍沉重的心情记。|女子低头看相片，身旁同伴揽住她的肩膀。|假设照片使她想起去世的亲人，记 feel grief。grief 指因重大失去或悲伤事件而来的哀痛。|illustration
literal|liter · al|liter 是文字，-al 表示跟着字面走。|人物两脚真的放在一块冰上，搓着肩觉得冷。|若把 get cold feet 按字面当成脚发冷，就是 literal meaning。这个短语的惯用义是临阵退缩。|illustration
clarify|clar · ify|clar 是清楚，-ify 是使变成。|两人面对一团绕线，一人找到一头开始分离。|借把缠在一起的线慢慢理清的比喻，记 clarify the explanation，即把讲法说明白。|illustration
collaboration|col · labor · ation|col 是一起，labor 是做工，-ation 指共同工作的过程。|一群人在小院的花圃附近分着挖土和扶苗。|把需要几个人共同完成的种植工作记成 a collaboration。|illustration
rifle|rifle|把整词与博物馆里有长枪管的步枪相连。|展厅里横向陈列一件长枪，周围来客在玻璃外看。|借展品标签 an antique rifle 记 rifle 指步枪。|illustration
outsider|out · side · r|outside 是外面，-r 指不在圈内的人。|大家已经围桌交谈，有个人拿着托盘站一旁。|如果她没参加他们的团体，可说 She feels like an outsider。|illustration
kitesurfing|kite · surf · ing|kite 是风筝，surf 是冲浪，-ing 指这种运动。|水面上的人站在短板上，手里牵着高处大风筝的线。|kite 是风筝，surfing 是冲浪。借风筝的拉力在水上滑的运动就是 kitesurfing。|illustration
freely|free · ly|free 是自由，-ly 表示行动不受限制。|家禽从敞开的大门去到院里，周围没有围着走的小笼。|free 是自由，-ly 写动作。它们在院中可随便走，The chickens roam freely。|illustration
curse|curse|把它与人物盛怒时嘴里冒出的粗话相连。|大风把伞翻转，女子皱着脸，不得不用力拉住伞。|若她对着风抱怨甚至骂出声，可以说 curse the wind。|illustration
serving|serv · ing|serv 提示 serve 上菜，-ing 指端给一个人的用量。|人用勺从大锅舀出一碟，递到餐桌上的客人手边。|把供一个人吃的量和这一碟关联起来，记 a serving of stew。|illustration
in-store|in- · store|in 是在里面，store 是店，活动限于实体店里。|台面上现场演示一台搅拌工具，有几名来买东西的客人围在店里看。|in 是在内，store 是商店。图里的演示叫 an in-store demonstration。|illustration
mature|mature|联想果实长熟，人的判断也会随经验而成熟。|大人把玩具递给两个孩子，又照看他们等对方轮流拿。|若一个人能照顾别人感受并冷静作决定，可说 mature behaviour。|illustration
citizenship|citizen · ship|citizen 是公民，-ship 指公民身份及相关资格。|有国旗的典礼上，人接过证件，亲友站在旁边拍手。|citizen 是公民，-ship 表示身份。若典礼认可其成为该国公民，就是 grant citizenship。|illustration
anchor|anchor|把它想成抛到水下、令船停在原位的重钩。|船在水面，铁链伸到海底，连着有爪的重物。|沿链从船找到压住并勾住海底的物件，记 an anchor。|illustration
antibiotics|anti · bio · tic · s|anti 是对抗，bio 是生命，记专门抑制或杀灭细菌的一类药。|药房有人递药，旁边放大图示意了细菌的形状。|anti- 是抵抗，图示用抗菌药物这个方向帮助记 antibiotics，也就是抗生素。|illustration
greed|greed|把手想成已经抓满还想再抓。|人物的盘子已经有几大块蛋糕，却仍把手伸向公用蛋糕。|即使已有很多还想占更多，这份贪求就是 greed。|illustration
renew|re · new|re 是重新，new 是新，把到期项目接到新一期。|读者带自己借过的书又回图书馆，工作人员看着记录。|若当前借阅期限快结束，她可请柜台延长一次，记 renew the loan。|illustration
yield|yield|把它接在投入之后，记土地或实验交出的产出。|园丁在靠近自己肩高的番茄藤旁摘果，脚下两个筐快满。|把收得的番茄数量看作地里产出的东西，记 The crop yields plenty of fruit。|illustration
commission|com · miss · ion|miss 联想派出，com 是一起，几人受委派办同一件事。|规划人员围坐桌边，由一人指着放好的建筑模型讲解。|若他们是受委派来审查规划的一组人，可以叫 a planning commission。|illustration
refusal|refus · al|refus 提示 refuse 拒绝，-al 把摇头的结果说成名词。|一人端来蛋糕，另一人抬起手掌，示意自己不拿。|refuse 是拒绝，refusal 是这个不接受的答复。|illustration
daring|dar · ing|dar 提示 dare 敢，-ing 描述肯冒险去试。|两个空中秋千表演者悬在安全网上方，向对方伸手。|用敢做常人会怕的跨空动作记 a daring performance。|illustration
framework|frame · work|frame 是框，work 是工作，先搭框再在里面安排内容。|几个人在地基状的积木框上搭建筑模型，周围准备了方块。|frame 是框架，work 提示搭起的组织。支撑后来各部分的结构是 framework。|illustration
brag|brag|把夸耀想成给自己的成就装上扩音器。|运动员站在成排奖杯旁，抬着下巴朝其他人指奖杯。|若她反复说比别人赢得更多，就可以说 brag about her trophies。|illustration
optimistic|optim · ist · ic|optim 提示最好，-istic 指倾向相信会有好结果。|园丁刚在土里种下小苗，想象已经长成高大树冠。|用还在做第一步时已经期待好结果的想法记 optimistic。|illustration
financing|financ · ing|financ 提示 finance，-ing 是为项目想办法筹到钱。|穿西服的人在尚待布置的新店里和未来店主谈手续。|finance 指资金安排，financing 指为启动或扩大项目筹到的钱或过程。|illustration
heritage|herit · age|herit 联想继承，-age 指上一代传下来的共同财富。|年长陶工用双手引着孩子塑一只泥碗，四周是老式罐器。|一代人把手艺交到下一代手里，像图里的陶艺，属于 cultural heritage。|illustration
laborer|labor · er|labor 是劳动，-er 指用体力干活的人。|戴安全帽的人抱着几块砖，朝刚砌到半高的墙走去。|labor 是劳动，-er 指从事的人。图中靠体力搬砖的人可以说 a laborer。|illustration
objection|ob · ject · ion|ob 联想面对面，ject 是投出，-ion 指当面提出不同意见。|听规划的人举手打断，向讲解者正在展示的布置图提问题。|如果他指出不同意的理由，便是 raise an objection。|illustration
distinctly|distinct · ly|distinct 是分明，-ly 使感知或说法清清楚楚。|女子把手拢在耳朵旁听树上鸟叫，波纹从枝上持续传来。|不必再猜是哪里发出的，可以说 She hears the bird distinctly。|illustration
gem|gem|把整词配给展柜里能反射亮光的一粒珍贵石头。|女子夹着一枚会反光的蓝石，面前铺了专门的软垫。|把这一颗要小心夹持的珍贵矿石叫 a gem。|illustration
unpaid|un · paid|paid 表示有付钱，un- 否定。|有几个人在公用餐台帮忙，把汤递到别人手里。|假设他们是自愿来帮忙，不领报酬，可称 unpaid work。|illustration
splendid|splendid|联想台灯一亮，原来美好的细节都被照出来。|一家人在明亮草坡野餐，旁边有湖和雪山，大家表情放松。|借美景和愉快的一餐来记 a splendid day，指好极了的一天。|illustration
appropriate|ap · propri · ate|propri 联想合适或所属，把做法放到属于它的那个场合。|上碎石高坡的徒步者穿了结实登山鞋，并背着适合的包。|在这样的地形选合用的鞋和装备，可说 appropriate hiking gear。|illustration
hardness|hard · ness|hard 是硬，-ness 把硬的程度变成名词。|同样粗细的尖物对着岩块和软泥，软泥现出深痕。|hard 是硬，-ness 表程度。比较材料抵抗刮划的能力，就是 hardness。|illustration
expectancy|expect · ancy|expect 是期待，-ancy 指等待时对结果的期盼。|观众已经坐齐，红帘刚抬起一点，台上的画面要露出来。|expect 是期待，expectancy 是对尚未发生的事怀着的期待感。|illustration
convenience|conveni · ence|conveni 提示 convenient，-ence 记少绕路省事的好处。|乘客拖着行李从平整站台踏进向他敞开的列车门。|用不必费力抬箱就能进入车门的情形记 convenience，指方便。|illustration
editing|edit · ing|edit 是编辑调整，-ing 指梳理内容这一步。|桌前的人拿着胶片，台面摊着剪开的片段，旁边还有片盘。|把胶片剪掉多余镜头，再挑选片段接回去，这个 edit 的过程就是 editing。|illustration
fleet|fleet|用一批船同从港口出发来记。|几艘船迎着落日停在同一片港湾里。|顺着水面一艘艘数过去，把同属一队的船合起来记作 a fleet。|illustration
functional|function · al|function 是功能，-al 写着主要服务于实际用途。|厨房里的人伸手从敞开的搁架上取东西，水槽和灶台就在手边。|问这个厨房能不能顺手做饭，能发挥 function（功能）的布局就是 functional。|illustration
feast|feast|把词放到摆了满桌食物的庆祝餐会上。|一群人围着摆满大盘菜和水果的长桌，桌旁还站着端菜的人。|一桌菜多到够大家共享，拿这场丰盛的聚餐记住 a feast。|illustration
plump|plump|联想气球装满气，形状圆满鼓起。|有人捏起一颗圆鼓鼓的桃子，碗里还堆着几颗一样饱满的。|看指尖那颗桃子鼓起来的轮廓，把这种圆润饱满记成 plump。|illustration
applicant|applic · ant|applic 提示 apply，-ant 指提出申请的人。|一个人拿着纸坐在桌前，对面的人坐在办公桌后。|把拿纸的人想成前来 apply 的求职者，从申请这个动作找到申请人 applicant。|illustration
disagreement|dis · agree · ment|agree 是同意，dis- 否定，-ment 是谈不拢的状态。|两人隔着一张黄色扶手椅，各自指向不同的方向。|拿两根方向相反的手指记 dis- + agreement：原本要谈到一起，意见却分开了，就是 disagreement。|illustration
productive|pro · duct · ive|pro 是向前，duct 是引出，-ive 描述能实实在在带出成果。|做陶器的人坐在工作台旁，身后几层架子已经放着成品。|从她手边的一件看到满架的成果，能持续 produce 成品的工作就很 productive。|illustration
misery|miser · y|miser 联想 miserable，-y 指十分难受的处境。|屋里的人坐在床沿捂脸，天花板的水正往桶里滴。|把一次次漏水和捂脸的姿势连起来，记住这种让人苦不堪言的 misery。|illustration
elder|elder|与 old 联系，比较同一组人中的长幼。|骑车前，个子高的女孩俯身帮小女孩扶住头盔。|把帮忙的想成家里年纪较大的姐姐，用 elder sister 记住 elder 在家人间的用法。|illustration
consequence|con · sequ · ence|sequ 是跟随，-ence 指事件后面跟来的结果。|杯子倒在桌上，水已经流到打开的电脑边。|按“杯倒了，水流过去，电脑可能坏了”的顺序想，最后跟着发生的就是 consequence。|illustration
ornament|orn · a · ment|orn 联想装点，-ment 指安上去使外表更美的东西。|木柜上摆着一只彩色玻璃小鸟，阳光透过它打在台面上。|小鸟摆在那里添一点颜色和光，用这个装饰用的小物件记住 ornament。|illustration
fabulous|fabul · ous|fabul 提示 fable 故事，-ous 形容好到像故事中才有。|山湖边一群朋友坐在树下野餐，毯子上摆着食物。|把朋友、山景和一桌好吃的合进一句 That was fabulous，记住夸一次体验棒极了。|illustration
warrior|war · rior|war 是战斗，后部联想担任战士的人。|城门前的人穿着甲，拎剑并举着一面有星形图案的盾。|从盾和剑联想到 war（战争），拿它们迎战的人就是 warrior。|illustration
literally|literal · ly|literal 是字面的，-ly 表示按原字词的意思。|端着果盆的大人回头看，孩子的手上是只黄色手套。|把黄手套想成孩子对 Give me a hand 的字面回应，这就叫 take it literally，按字面理解。|illustration
detection|detect · ion|detect 是查出，-ion 指发现原本不显眼的信号。|有人跪在墙脚前，举起一台手持仪器朝墙面测量。|先用仪器 detect 看不见的异常，再把这个发现过程叫作 detection。|illustration
shipment|ship · ment|ship 是运输，-ment 指作为一次安排发出的货。|货车门敞开，搬运工推着好几箱货朝店门去。|想象这堆箱子一起从发货地 ship 过来，一起运到的一批就是 shipment。|illustration
survivor|surviv · or|surviv 提示 survive，-or 指经历危险后活下来的人。|洪水漫过屋子，一名救援者在橙色小艇上扶住一名被困的人。|水淹到房边，这个人仍活着上了艇，从 survive（活下来）记到 survivor（幸存者）。|illustration
foam|foam|把它记成一大片小气泡抱成一团。|水槽里堆着细密的白泡，两只手正冲洗盘子。|盯着盘子边连成一片的白泡，把成团的泡沫记成 foam。|illustration
enormously|enormous · ly|enormous 是巨大，-ly 让变化幅度放得很大。|小女孩旁边堆着一座礼物塔，盒子叠得比她还高。|用礼物塔夸张的高度记 enormous（巨大的），再用 enormously excited 表达“高兴得不得了”。|illustration
viewpoint|view · point|view 是看，point 是位置，站哪一个点就看见哪一面。|两个人站在双面石像的两侧，各看见一张朝向自己的脸。|同一座像换一个 point 看就换一个 view，从站立的位置联想到看问题的 viewpoint。|illustration
damp|damp|把它想成水擦掉后，还留在布里的微湿感。|有人拉起浴室墙上挂着的一条橙色毛巾。|想象摸到毛巾还有点潮，湿意未干的手感就是 damp。|illustration
colony|colon · y|colon 联想移居者，-y 记成长期被外部势力统治的地方。|海港边有帆船，一位穿制服的人站在摆满水果的摊位旁。|从港口贸易场景设想海外领地仍受远方国家管辖，用这种历史情境记住 colony（殖民地）。|illustration
concise|con · cise|cise 是切，con 联想集中，把多余的话剪去。|桌上散着许多拼块，女孩把一小块补进一幅已经成形的风景。|讲解时也像拼出主景一样挑出要用的线索，把话缩短又讲全重点就是 concise。|illustration
attendance|attend · ance|attend 是到场，-ance 指实际来的人或出席情况。|老师拿着本子站在教室前，有个学生在座位上举手。|想象老师点名，下边一个个举手答到，从 attend（到场）记到 attendance（出席）。|illustration
diverse|di · verse|di 联想分开，verse 联想转向，各种对象朝不同方向长出特点。|鸟食盘旁有红鸟、蓝鸟和带斑纹的鸟，树枝上还有别的鸟。|数一数颜色和形态都不同的来客，用这一盘聚来的多种鸟记 diverse。|illustration
repetition|re · petit · ion|re 是再，petit 联想 repeat 的词形变化，-ion 指同一件事再现。|大人带孩子折蓝纸，桌上已排了一列样子相似的纸鹤。|每多一只纸鹤，就再 repeat 一遍折法，这种反复做叫 repetition。|illustration
importer|im · port · er|im 是向里，port 是运，-er 指把货从外国运进来的一方。|码头上摆着一箱箱水果，戴帽子的人站在货物和大船之间。|沿着水果从外地经港口进来的路线记 import，再把经营这桩生意的人叫 importer。|illustration
presence|pres · ence|pres 提示 present 在场，-ence 指人在场的状况。|台上有人拉小提琴，台下能看见一排排观众的背影。|让画面里的观众坐进 your presence at the concert 这句话，记住 presence 是人在现场。|illustration
recreation|re · creat · ion|re 是再次，creat 联想创造，游玩后仿佛把精力重新造出来。|草坪上有人玩飞盘，树下还有人铺毯野餐。|把忙完正事后腾出来玩飞盘、野餐的时间记成 recreation。|illustration
insight|in · sight|in 是向内，sight 是看见，目光从表面看到里面。|女孩用放大镜看钟脸下露出的齿轮。|能看到指针背后怎样传动，就像对事情有 insight，透过表面看懂它怎么运转。|illustration
cite|cite|把它记成论证时指给别人看证据来自哪里。|桌边的人举着一张带插画的页面，指给周围的人看。|想象她在讲到一个观点时指出依据来自哪页，这个给出来源的动作就是 cite。|illustration
riverside|river · side|river 是河，side 是旁边。|两个人坐在草坡边，脚下就是流过石头的河水。|顺着 river 看它的 side（边），画里他们坐的地方正是 riverside。|illustration
crumb|crumb|用咬下面包时落到衣襟上的小碎屑记，b 不发音。|有人举起一片面包，桌上已经掉下很多碎屑，猫在旁边盯着。|从整片面包只捡起一粒细碎的屑，那一小粒就是 a crumb。|illustration
steep|steep|把它想成坡的高度在很短距离内蹿升。|骑车人弯腰推车，车头斜指向山坡上方。|车在这段斜坡上得靠人往上推，用这个费力的坡度记 steep。|illustration
deprive|de · prive|de 是去掉，prive 联想私人拥有，把原先应有的拿走。|床上的人捂住耳朵，窗外还有施工的人和路障。|假想施工声夺走了本来该有的睡眠，用 deprive someone of sleep 记住“使人失去”。|illustration
deed|deed|把它放在照片背后写着「他做过什么」的一栏。|几个橙子散在路上，小孩蹲下来帮老人一起捡。|把帮忙落实到捡橙子的手上，记 a good deed 是做出来的一件好事。|illustration
disturb|dis · turb|dis 联想打散，turb 联想搅动，把原先平静搅乱。|床边的人推着吸尘器，床上的人朝她看过来。|设想吸尘器声打破床上的安静，用 disturb someone’s rest 记“打扰休息”。|illustration
launch|launch|借发射船的动作，记把项目推离准备阶段。|柜台下摆着成排点心，一群人围到柜台前看。|把柜台前聚拢的人想成新点心第一次对外亮相的客人，用 launch 记正式推出。|illustration
awkward|awk · ward|awk 联想别扭，-ward 提示方向，动作或话题歪到不自然的位置。|门口两个人都伸出手，女人的两臂张开，男人身体向前。|想象一个要握手、一个要拥抱，姿势一下对不上，这一刻就很 awkward。|illustration
ward|ward|把它记在医院标牌上，指一组相连病床所属的区域。|穿护士服的人俯身照看病人，后面还有病床和隔帘。|沿着病床和隔帘看这一整片照护区域，这就是医院里的一间 ward。|illustration
boost|boost|把双 o 想成同伴在下方用双手托你向上。|园丁蹲在一株较大的苗旁，周围一圈小苗刚露头。|设想给小苗补上水肥，把生长往上推一把，用 boost growth 记住 boost 的提升作用。|illustration
exceptional|exception · al|exception 是例外，-al 描述好得超出一般范围。|小提琴手独自站在舞台中央，观众面朝着她。|设想这场演奏好到在众多表演里脱颖而出，用 exceptional 形容这次出色发挥。|illustration
depth|dep · th|dep 提示 deep，-th 把深浅变成可量的程度。|泳池画出了水下剖面，一根带刻度的标杆从水面伸到池底。|从水面沿标尺量到底，用 deep 提醒自己那段垂直距离叫 depth。|illustration
icon|icon|把它想成小图代替长文字的那块符号。|手机屏幕排着彩色小图，有人的手指正指向其中一个。|手机用一幅小图代表一个应用，手指要点的这个小符号就是 icon。|illustration
risky|risk · y|risk 是风险，-y 表示带有这种可能。|有人踩在椅子上伸手够高处的书，旁边就放着一架蓝梯子。|踩椅子踮着够书可能跌倒，从 risk（风险）记到 risky（有风险的）。|illustration
preservation|pre · serv · ation|serv 联想守住，pre 联想预先，-ation 指防止损坏的保护工作。|戴手套的人把彩绘古陶罐放进玻璃展柜。|展柜隔开随手触碰，想办法让陶罐保持完好的过程叫 preservation。|illustration
steer|steer|把目光放到方向盘一动、车头随之转的瞬间。|船上的人握着舵轮，前方的水道紧靠礁石。|看手怎么转舵来让船避开礁石，用 steer 记控制行进方向。|illustration
commercial|commerc · ial|commerc 提示 commerce 商业，-ial 表示以交易为目的。|店里有人在木柜台前递东西，货架摆满陶器。|设想这些陶器摆出来是为了卖给顾客，从 commerce（买卖）记到 commercial（商业的）。|illustration
casualty|casualt · y|把它放在事故通报的人员结果栏，指受伤或遇难的人。|自行车倒在路边，急救人员正在给一名骑手检查，旁边停着救护车。|把摔车事件中需要被救治的那个人记作 a casualty，记住这个词指伤亡人员。|illustration
curiosity|curios · ity|curios 提示 curious，-ity 指想弄明白的欲望。|小孩蹲下去掀看倒木，脸凑得很近。|“木头底下有什么？”让这个问题推动她弯腰，就记住驱使人探看的 curiosity。|illustration
steel|steel|联想能焊成高楼骨架的坚固合金。|戴安全帽的工人扶着工厂工作台上的工字形梁。|盯着这根结构用的金属工字梁，把它的材料记成 steel。|illustration
emperor|emper · or|emper 联想帝国统治，-or 指坐在统治位的人。|戴冠的人坐在高处的宝座上，两边的人弯腰行礼。|想象宝座上的人统治一个 empire，从帝国记到统治它的皇帝 emperor。|illustration
sibling|sib · ling|sib 联想有亲属关系，-ling 指人，记与自己同辈的兄弟姐妹。|两个孩子并排挤在沙发上，大人分别坐在两边。|拿这对同一家里的孩子记一个统称：他们彼此都是 sibling。|illustration
alien|alien|联想进入一个完全陌生的生活环境，处处找不到熟悉的感觉。|一位背包客在未来城市的大街中央抬手望着四周，身边是陌生的建筑和行人。|设身处地想刚到这里的感觉，用 an alien environment 记处处陌生的环境。|illustration
blend|blend|把两个颜色慢慢搅匀至看不出原界线。|搅拌杯里装着草莓，有人把牛奶往杯里倒。|想象开机后粉色慢慢变均匀，用 blend 记让不同原料混成一体。|illustration
shortage|short · age|short 是少，-age 指未达到需求的情况。|几个人拎桶来到蓄水池边，上方的水龙头没有流水。|一群人等水，供给却跟不上，用 short（不足）记 a water shortage。|illustration
wasp|wasp|把词和细腰、黄黑相间的有翅昆虫一起记。|一只黄黑相间的昆虫停在野餐布上的梨子上。|从梨上那只腰细、身带黄黑条纹的访客记住 wasp（黄蜂）。|illustration
stroke|stroke|借「突然打击」联想脑部血管意外。|老人歪坐在椅子上，身旁的人扶着他并拿电话。|把这一幕记成“怀疑老人突发中风，旁边的人赶紧求助”，用 have a stroke 记医学义。|illustration
bow|bow|把它画成拉弯的木条和拉直的一根弦。|射手拉紧弦，弯木条朝着前方的圆靶。|手一松弦就把箭送出去，从这件弯曲的器具记住 bow（弓）。|illustration
unwelcome|un · welcome|welcome 是受欢迎的，un- 否定。|一只狗在摆着食物的野餐毯上甩水，旁边的人往后躲。|狗可以 welcome，它甩来的水却让大家躲开，用 unwelcome 记这种不受欢迎的打扰。|illustration
oyster|oyster|用粗硬双壳里的柔软贝肉记整词。|海边礁石上放着一个打开的不规则硬壳，里面露出软肉。|先认粗糙硬壳，再看打开后的软肉，这一整只就是 oyster。|illustration
facility|facil · ity|facil 联想使事情容易，-ity 指为此准备的东西或地点。|室内泳池分了好几道泳道，有几个人正在游泳。|用专门为游泳提供的泳道、池子和场地记住 a swimming facility。|illustration
pedestrian|ped · estr · ian|ped 是脚，-ian 指人，用脚步行的人。|有人徒步走过斑马线，汽车停在她身后。|抓住行人用脚过街的画面，从表示脚的 ped 联想到 pedestrian。|illustration
maximize|maxim · ize|maxim 提示 maximum，-ize 让某个量变到可达到的最大。|有人跪在敞开的柜子前，把收纳箱往高处的空位推。|每格都尽量用上，把收纳量推到 maximum，就是 maximize storage space。|illustration
tuition|tuition|把词记成学校账单里专为上课支付的那笔费用。|背书包的人在柜台前把一张小卡片递给工作人员。|把卡片当作学生办理缴费时递出的凭证，用 pay tuition 记交学费。|illustration
tile|tile|画成可以一片贴一片铺满地的小方板。|有人把一块蓝色方片对准水槽上方的墙面，台面还叠着几块。|从整面方格里只拿出手里这一片，它就是一块 tile。|illustration
pinch|pinch|把拇指和食指想成一把小夹子。|做派的人用指尖沿着派皮边缘一下下捏。|跟着拇指和食指合拢的一下，记住 pinch 是用指尖捏住。|illustration
satisfactorily|satisfactor · i · ly|satisfactor 提示 satisfactory，y 变 i 后接 -ly，表示做到了验收线。|修理工蹲在洗衣机前，滚筒在转，顾客高兴地把手合在一起。|机器修后恢复运转，结果让顾客满意，就可以说 it works satisfactorily。|illustration
catching|catch · ing|catch 是接到，-ing 形容容易被别人接上。|几个人坐在野餐毯上，有人仰头笑，旁边的人也跟着笑。|把笑声想成从一个人传给下一个，说 laughter is catching 就是“笑会传染”。|illustration
undergo|under · go|under 联想承受，go 是经过，自己经过变化或考验。|病人躺在检查床上，床正对着圆形扫描仪。|从躺上床到进机器完成扫描，用 undergo a scan 记亲身接受或经历一项检查。|illustration
tanker|tank · er|tank 是储液罐，-er 指装大型液罐的运输船。|一艘大船靠着储罐码头，甲板排着管线，软管接到岸边。|想象油经管子在岸上储罐与船之间转移，用 tank（大罐）记运油的 tanker。|illustration
cramp|cramp|把肌肉想成突然缩成一个打不开的结。|游泳者坐在池沿，弯腰抱着小腿。|游到一半小腿猛地绷紧，只好上岸按住它，这种抽筋就是 cramp。|illustration
motive|mot · ive|mot 是推动，-ive 联想行动背后推了一把的理由。|孩子踩着凳子，仰脸看高处架上的罐子。|问他为什么爬上凳子，想够到罐子就是推动这件事的 motive。|illustration
satisfy|satis · fy|satis 是足够，-fy 是使成为，把意见或需要填到够。|桌上的盘子已经吃空，男人靠在椅背上摸着肚子笑。|从饿着到吃够了，用 satisfy your hunger 记“让饥饿得到满足”。|illustration
correction|correct · ion|correct 是改正，-ion 指把出错处纠回正确位置的动作。|大人和孩子看着拼图中间的缺口，手边还有待放入的拼块。|设想发现有一块放错后把它放回正确位置，从 correct 记到 correction。|illustration
navigate|navig · ate|navig 提示航行，-ate 指选路并沿路前进。|徒步者站在山路上摊开地图，前面的小径向远处弯。|对照地图上的路线和脚下的岔路来选方向，用 navigate 记辨路前行。|illustration
assessed|assess · ed|assess 是按资料评估，-ed 表示已做评定。|工作台旁的人把拆下的自行车轮举到眼前，另一个人在旁边看。|想象他检查轮圈后得出损伤程度，用 assessed the damage 说“评估了损坏情况”。|illustration
capture|capt · ure|capt 联想抓住，-ure 联想将对象留在自己控制中。|湖边的人托着一只张开翅膀的鸟，鸟已经在她手里。|从鸟还能飞开到被握在手中，用 capture 记“捕获”这一变化。|illustration
module|mod · ule|mod 联想尺度和分组，-ule 记一块小单位。|实验台上放着几套独立的器材盘，每盘都配有瓶子和小工具。|想象每盘对应课程的一个独立实验单元，学完一组再接下一组，每组都是一个 module。|illustration
temper|temper|把它记成点火快慢不同的脾气。|男人握紧拳头，皱眉看着柜子伸出来的抽屉。|把拳头攥紧的一刻想成快要发火，套进 lose your temper 记“发脾气”。|illustration
bilingual|bi · lingu · al|bi 是二，lingu 是语言，-al 表示处于这种状态。|两个老人坐在孩子两侧，头顶有两种颜色的对话气泡。|让两种颜色各代表一种语言，孩子能在两种对话间切换，从 bi-（两）记到 bilingual。|illustration
interference|interfer · ence|interfer 提示 interfere 插手，-ence 指给原进程带来的打断。|女人拿起一件外套，旁边的人又伸手指向衣架上的别件。|想象她要自己决定，别人却插手干预，用 interference 记这种插进来的影响。|illustration
weaken|weak · en|weak 是弱，-en 是使变成。|小河上的木桥向下弯，背包压在桥面中央。|设想木桥承重能力变差才会下沉，从 weak（弱）记到 weaken（使变弱）。|illustration
avenue|avenue|用一条宽路向前延伸，两侧常有树木的街景来记。|宽宽的路向远处延伸，行道树沿两边排开，旁边还有店铺。|沿画面中间的宽路走过去，用这条两边成排的城市大街记 avenue。|illustration
typically|typical · ly|typical 是典型，-ly 指常见情形下的做法。|一群人围着餐桌聊天，桌上放着饮品和食物。|想象这家人平常就是这样聚餐，用 they typically eat together 记通常的做法。|illustration
grace|grace|把它画成轻盈不生硬的一条动作线。|舞者踮脚转身，一边抬起手臂一边带动长裙展开。|目光跟着转身时舒展的手和裙摆移动，把轻盈顺畅的优雅记作 grace。|illustration
unstable|un · stable|stable 是稳，un- 否定。|女人起身时抓着椅背，木椅歪向一侧。|看椅脚失去平稳的支撑，从 stable（稳的）加 un- 记成 unstable。|illustration
influential|in · flu · ential|flu 是流，in 是流入，想法进入许多地方并改变别人。|一群人围着建筑模型，几个人顺着讲解者手指的方向看过去。|设想这些意见能改变整张规划图，从 influence（影响）记有影响力的 influential。|illustration
generosity|generos · ity|generos 提示 generous 慷慨，-ity 是品质。|有人从一堆衣物里拿出一件厚外套要递给围来的人。|把自己的资源分出来帮别人，从 generous（慷慨的）记到 generosity。|illustration
lily|lily|用长茎顶上张开的喇叭形花朵记整词。|小路边一朵白花朝外张开，橙色花药伸出花心。|抓住白色大花和伸出来的橙色花药，用这个轮廓认 lily。|illustration
muscular|muscul · ar|muscul 提示 muscle，-ar 描述肌肉相关的样子。|泳池边的男人俯身抓着箱子，手臂和肩背的肌肉轮廓明显。|从肩背和手臂清晰的 muscle（肌肉）记形容词 muscular。|illustration
youngster|young · ster|young 是年轻，-ster 指某类人。|几个小孩在滑梯和秋千旁玩，一个背包的小孩正跑过去。|借跑向滑梯的那个孩子，从 young（年幼的）记“一个小孩子” youngster。|illustration
fascination|fascin · ation|fascin 提示 fascinate，-ation 是被吸引住的感觉。|孩子凑近水族箱的玻璃，仰头盯着发亮的水母。|水母吸引她到舍不得移开视线，从 fascinate（强烈吸引）记到 fascination。|illustration
kindergarten|kinder · garten|kinder 是儿童，garten 是花园，把幼儿园想成孩子成长的花园。|老师蹲在矮桌旁，几个小孩正拿彩色积木搭东西。|把积木和一群学龄前小朋友放在同一张桌边，记这类学习场所叫 kindergarten。|illustration
phase|phase|借月相变化记时间上的一段，按阶段换样子。|园丁旁排列三盆植物，有的是小苗，有的已经开花。|沿着小苗、长叶、开花依次看，同一生长过程中的每个阶段都叫 phase。|illustration
marvel|marvel|把整词和看到不寻常景象后忍不住惊叹相连。|观众围着玻璃柜，里面是一座满是小尖塔和穹顶的模型。|设想你绕着柜子看一圈，越看越惊叹，用 a marvel 记这件让人惊叹的作品。|illustration
swear|swear|把脏话义放到气急时嘴里蹦出的粗话上。|沙发上一人冲电视大喊，另一人捂耳朵，两人上方画着锯齿般的黑线。|把黑线当作冲口而出的粗话，用 swear 记激动时开口骂脏话。|illustration
overview|over · view|over 是在上方，view 是看，位置放高就能先看全局。|人们站在一张城市模型的不同侧面，讲解者抬手指向整片模型。|站高些先把全片收进 view，像讲解者那样先交代全貌，就是给人 an overview。|illustration
recruitment|recruit · ment|recruit 是招人，-ment 指招集新人这件事。|拿公文包的人和桌后的工作人员握手，门外还有人排队。|把排队、面谈和握手串起来，从招募一个人 recruit 记到整套 recruitment。|illustration
minor|minor|联想在大小和轻重的比较里落在较小的一档。|有人蹲在单车旁，手伸到前轮附近检查。|设想检查后发现只需拧紧一处，用 a minor repair 记这个规模较小的修理。|illustration
investigate|investig · ate|investig 联想循着足迹追，-ate 动手追查。|维修工跪在管道旁，用手电照着滴水的弯头。|沿着水滴照过去，一步步找出漏点和原因，用 investigate 记深入调查。|illustration
illustrate|illustr · ate|illustr 联想照亮，-ate 用图或例子把意思照清。|老师往几个装有不同材料的瓶子里倒水，孩子们围着看下面的接水瓶。|用这组瓶子把水经过不同材料的结果演给大家看，就是用实例 illustrate 一个原理。|illustration
glorious|glori · ous|glori 提示 glory，-ous 表示带着灿烂或荣耀。|穿同色队服的人高举奖杯，彩纸在空中飞，观众也举起手。|从最高处的奖杯和欢呼声想到 glory（荣耀），用 glorious 形容这个辉煌时刻。|illustration
checklist|check · list|check 是核对，list 是清单，完成一项勾一项。|打开的箱子里放着衣物，旁边的人正对照一张印着物品图样的纸。|每放进一件就 check 一项，帮你确认东西带齐的这张 list 就叫 checklist。|illustration
straightforward|straight · forward|straight 是直，forward 是向前，过程一路通顺。|孩子拿着木锤装小凳子，大人在旁看着，地上还摆着几根凳腿。|设想装法一看就懂：对准孔，把腿敲进去，用 straightforward 记简单易懂、好执行。|illustration
scratch|scratch|联想用指甲在发痒的位置短短划动。|男孩一只手伸到另一条胳膊上，用指尖在皮肤上挠。|把痒处和指甲来回划的动作连起来，用 scratch 记“挠”。|illustration
efficiency|effici · ency|effici 提示 efficient，-ency 记在投入与实际产出之间比较。|两张包装台并排，一边纸箱叠得整齐，另一边的人弯腰在散放的箱子里找东西。|设想相同时间里，手边备好纸箱的一侧能打包更多件，用产出与耗时的对比记 efficiency。|illustration
cohesive|co · hes · ive|co 是在一起，hes 联想黏附，-ive 描述能黏成一体。|长赛艇上的人朝同一个方向，有节奏地一起划桨。|把每个人的力量合成船的一股推力，用 a cohesive team 记各部分能合成一体。|illustration
hull|hull|把它想成接触海水、围出船内空间的外层。|船被架在岸上，水下原本看不到的红色船底露了出来。|沿着船底到两侧描一圈，这个接触水、托起整条船的外壳就是 hull。|illustration
prospectus|prospect · us|prospect 联想未来，这册资料给尚未入学的人看前景与安排。|校园门前，背包的人摊开一本印着多幅校园照片的小册子。|设想她还没入学，先靠这册子了解学校和课程，用 prospectus 记给未来学生看的招生简章。|illustration
sonnet|sonn · et|sonn 联想声音，-et 联想短小，记篇幅有固定行数的诗。|树下的人拿着打开的书抬手朗读，旁边的人坐着听。|想象书页上这首诗正好十四行，从第一行数到第十四行，记住这种诗体叫 sonnet。|illustration
coeducation|co · education|co 是一起，education 是教育，两种学生一起上学。|同一张课桌上，几个男孩和女孩一起搭木桥模型。|画面里的孩子一起接受 education，用 co-（一起）记男女同校教育 coeducation。|illustration
consul|consul|联想在国外为本国公民办证并提供领事协助的官员。|旅行箱旁站着一位访客，她把证件递给世界地图前办公桌后的人。|把这一幕想成在国外碰到证件问题后求助领事，用 consul 记这个官职。|illustration
manipulation|mani · pul · ation|mani 是手，pul 联想牵动，-ation 指像用手牵线控制。|坐着的人把手伸向一堆硬币，背后另有人用细线牵着他的手。|看清手上的线来自谁，就能记住 manipulation 是让对方按自己的意思行动。|illustration
concurrent|con · curr · ent|con 是一起，curr 是跑，-ent 描述在同一时间段并行。|一排玻璃隔开两间会议室，左右两边的人都围坐在各自的桌前。|从同一个位置看到两场会议同时进行，用 concurrent meetings 记并行发生。|illustration
flatter|flatter|用刻意把别人捧高的夸奖记整词。|一人拿着花盆，另一人在旁笑着拍手，花盆上画着强调线。|设想拍手的人想讨对方喜欢，就把普通的盆夸成最妙的作品，用 flatter 记这种恭维。|illustration
meddle|meddle|把它想成别人正在配菜，你未经邀请伸勺进去搅。|两个人弯腰抬沙发，中间的人站在靠背后看着他们。|设想两人已经商量好怎么搬，旁边的人却硬来指挥，用 meddle 记插手别人的事。|illustration
contemplation|contempl · ation|contempl 提示 contemplate 凝神思考，-ation 指持续思索的过程。|一个人独坐在湖边岩石上，朝着映有山影的水面。|在湖边坐下来，把一个问题静静想上很久，从 contemplate 记沉思 contemplation。|illustration
threshold|thresh · old|先记门槛，再把跨过门槛想成达到触发条件。|一杯水满到杯沿，杯沿外侧已经有几滴水珠。|把水位到杯沿这条线当作 threshold，越过它就从“装得下”变成溢出。|illustration
constitute|con · stit · ute|con 是一起，stit 联想立起来，各部分一起立成整体。|玩具船的船底、船身和桅杆已拼好，一只手还拿着最后一片蓝帆。|把这些零件放在一起才有完整的船，用 the parts constitute the boat 记“各部分组成整体”。|illustration
preoperative|pre · operat · ive|pre 是事先，operative 关联手术。|手术室外的病床边，医护人员正给躺着的人做检查。|还在检查和准备，operation 尚未开始，用 pre-（之前）记 preoperative。|illustration
inherent|in · her · ent|in 是在内部，her 联想黏附，特性始终跟着事物。|一只手托着一枝玫瑰，花茎上的小刺清楚可见。|把花茎上的刺看成随玫瑰一起长出的特点，用 inherent property 记“固有的特性”。|illustration
empirical|empir · ic · al|empir 联想经验观察，后缀把它变成描述证据的词。|三盆植物分别放在灯下，有人拿放大镜观察植株。|比较几盆植物在实际观察中的变化后才得出结果，用 empirical evidence 记来自观测或实验的证据。|illustration
waterfront|water · front|water 是水，front 是正面，指面向水岸的一带。|商铺和露天桌椅沿着水边排开，岸旁停着几艘船。|把城市面向 water 的那一面叫作 waterfront，顺着画里的步道走就记住了。|illustration
redistribute|re · dis · tribute|re 是重新，distribute 是分配，把已分好的份量再调整。|提着一大篮橙子的人站在中间，周围的人把各自的小篮举过来。|设想把原先集中在一篮的橙子 distribute 到几人手上，再分一遍就是 redistribute。|illustration
compliance|compli · ance|compli 提示 comply 遵从，-ance 是照要求行事的状态。|工厂里，拿着纸板的人在几台机器之间查看工人的操作。|假想他对照纸上的安全要求检查操作，从 comply with safety rules 记到 compliance。|illustration
phony|phony|记成外观贴着真品标签、里面却是仿制品。|她把一串金色珠宝举到眼前，旁边还有陈列珠宝的柜台。|想象认真验过才发现这串金色首饰是假货，用 phony jewelry 记以假充真。|illustration
meticulously|meticulous · ly|meticulous 是细致，-ly 把讲究落在每个动作上。|修表的人透过放大镜对着零件，细小的螺丝和齿轮逐一排在台面上。|连最小的螺丝都要看清、摆对、装好，从 meticulous 记做事一丝不苟的 meticulously。|illustration
spherical|spher · ic · al|spher 提示 sphere 球体，后缀把它变成形状描述。|桌上并排摆着透明圆球和木方块。|想象拿起圆球转一圈，每面看去还是圆的，从 sphere（球体）记 spherical。|illustration
specification|spec · ific · ation|specific 是具体明确，-ation 把具体标准落到纸上。|工人正在用卡尺量金属零件，桌上还有几个相似的金属件。|设想他把测出的直径对上技术文件要求的数字，每项明确的规格就是 specification。|illustration
acute|acute|借「尖锐」来记严重义，疼痛或困难像一下刺到要紧处。|干裂的土地围着一口井，有人拿着桶聚在井旁。|裂地和等水的人让缺水的严重程度一眼可见，用 an acute water shortage 记“严重的”。|illustration
ventilate|vent · il · ate|vent 提示通气口，-ate 是使空气通过。|厨房里的人把两扇窗往外撑开，窗帘向室内扬起。|把窗口打开让新鲜空气进来、厨房里的空气出去，这个动作就是 ventilate。|illustration
microcosm|micro · cosm|micro 是小，cosm 是世界，把大社会缩进小场景。|透明圆球里能看见一片微缩城镇，球外沿山坡也铺着街道和房子。|把大城的样子收进一个小世界，从 micro-（小）＋ cosmos（世界）记 microcosm（缩影）。|illustration
facilitate|facil · it · ate|facil 联想容易，-ate 是使变得容易。|轮椅使用者来到门前，短坡道接起台阶上下。|坡道让轮椅进门更容易，用 facilitate access 记帮助某件事顺利发生。|illustration
recur|re · cur|re 是再次，cur 联想跑，事情又跑回到眼前。|管接头正在往桶里滴水，旁边的人撑着头看。|设想修好后同一个接头又开始滴，同样的问题再一次出现，叫作 recur。|illustration
overthrow|over · throw|over 是翻过去，throw 是扔，联想将现有权位掀倒。|高台上的王座空了，穿红披风的人背向王座往外走。|把空王座想成原统治者已被人赶下台，用 overthrow 记推翻掌权者。|illustration
incense|incense|把名词配给点燃后飘着淡香的一缕烟。|桌上的浅钵插着一根点燃的细香，烟向上弯成一条线。|顺着烟找到那根用来散发香气的细棒，记住画中的线香就是 incense。|illustration
freak|freak|把异常想成平稳曲线里突然跳出的一大格。|花园中下着密集的冰雹，有人蹲到户外桌子下面。|想象原本好端端的花园天气突然变成一场反常冰雹，用 a freak hailstorm 记“不寻常的”。|illustration
forgery|forg · ery|forg 提示 forge 伪造，-ery 指行为或做出的假货。|画架上的人像与旁边金框中的人像很像，有人还在画架前动笔。|设想把这张仿画当原作卖出去，这种冒充真品的假作就是 a forgery。|illustration
brim|brim|把词记在杯口绕成一圈的边上。|杯子装得很满，左边一滴液体正从杯口滑下。|把视线停在水刚越过的那条杯口边上，记 brim 是容器的上缘。|illustration
liable|li · able|联想 liable to 后面跟一个容易遇到的坏结果。|旧水管正在往下滴水，有人蹲着把桶放在正下方。|设想接头继续锈蚀，很可能漏得更厉害，用 liable to leak 记“容易发生某种坏事”。|illustration
dispatch|dispatch|想成一件事接到指令后，东西立即离开起点。|装货区里，一人把箱子交给站在货车尾门前的送货员。|设想箱子交接后马上随车发往目的地，用 dispatch a parcel 记发出货物。|illustration
alignment|a · lign · ment|lign 联想 line 直线，-ment 指各部分排成一线。|有人蹲在汽车前轮旁，仔细看轮子朝向。|用车的中心 line 当参照，把轮子的方向调到合适的位置，这个对正状态就是 alignment。|illustration
democrat|demo · crat|demo 是民众，crat 联想治理，指支持民主治理的人。|有人把纸投进透明票箱，后面的人正排队。|看每个人都能递出自己的一票，从 democracy（民主）想到支持这种制度的人 a democrat。|illustration
malice|mal · ice|mal 是坏，ice 借冷意来记带有害人意图。|一名孩子抬脚踢向沙堡，旁边捏沙堡的孩子张着嘴看。|如果他是故意踢坏沙堡来惹对方难过，推动这一脚的恶意就是 malice。|illustration
certification|cert · ific · ation|cert 是确定，后面表示把核验结果正式确定下来。|挖掘机前有两名戴安全帽的人，他们拿着一张纸。|把这张纸想成操作能力通过考核的凭证，从 certify 记正式认证 certification。|illustration
requisite|re · quis · ite|quis 联想寻求要求，联想工作开始前必须备齐的那份。|骑车人停在路边，拆下来的轮子放在地上，旁边还摆着打气筒。|轮子需要补气时，能装好继续骑所必需的装备是打气筒，用 the requisite equipment 记这个形容词。|illustration
deceit|deceit|联系 deceive 欺骗，记成故意用假说法遮住事实。|水果摊边，卖家把一只篮子斜举起来给顾客看，下面还有别的果子。|设想他只给顾客看篮里的好果，买到手却发现下面藏着坏果，这种故意误导就是 deceit。|illustration
overrun|over · run|over 是越过，run 是跑，大批对象越过边界涌进来。|小径两侧长满藤叶，枝蔓伸到路中央并攀上栏杆。|想象藤蔓越过原来的边界，挤满了整条小径，用 weeds overrun the path 记侵占。|illustration
instrumental|instrument · al|instrument 是工具，-al 引申为对成果像关键工具一样有用。|一个人扶住梯脚，另一个人登梯伸进树枝摘果。|少了扶梯的人就很难安全摘果，用 instrumental in getting the fruit 记“起关键作用”。|illustration
exploitation|exploit · ation|exploit 在此是剥削，-ation 指利用他人处境谋利的行为。|搬运工背着高过头顶的箱子，旁边的人翘腿坐着向他抬手。|假想坐着的人靠搬运赚了钱，却只给背箱者很少工钱，这种占劳动者便宜的做法是 exploitation。|illustration
tranquilizer|tranquil · iz · er|tranquil 是平静，-izer 指使其平静的东西。|一名白衣人员把手伸向马的身侧，另一人牵住它的缰绳。|想象兽医要先让紧张的马镇定下来，从 tranquil（平静的）记镇静药 tranquilizer。|illustration
prevailing|prevail · ing|prevail 有占优势义，-ing 描述目前占上风的。|开会的人大多拿着颜色相同的蓝卡，有人把卡举在身前。|假定卡色代表所选意见，桌边大多数人的选择就是 the prevailing view。|illustration
lull|lull|把它想成两阵大风中间的短暂安静。|摊主靠坐在摊边，一只狗趴在地上，集市在远处还有行人。|把这一刻放在两阵忙碌之间，客流短暂安静下来的空当就是 a lull。|illustration
obnoxious|ob · nox · ious|nox 联想有害，ob 联想迎面而来，让人强烈反感。|车厢里有人把腿伸出去，还把音响举到肩上，其他乘客往旁边躲。|用扰人的大声音乐和占座姿势记 obnoxious，形容让周围人非常讨厌的举止。|illustration
droop|droop|联想原先竖起的枝叶没力气撑住，尖端垂下来。|盆栽的花头和叶片垂下，茎弯到了花盆边。|顺着茎往下看，花头从挺立变成低垂的动作就是 droop。|illustration
haste|haste|联想钟响将近，来不及慢慢核对。|有人穿着外套奔向门外，餐桌上的杯碟还没收。|想象来不及收桌就跑出门，套进 leave in haste，记匆忙离开。|illustration
perspire|per · spire|per 联想穿过，spire 联想由身体逸出，汗透过皮肤。|骑车人在山路边停下，脸上和颈侧有点点汗珠。|骑上一段坡后身体开始出汗，用 perspire 记“出汗”这个动作。|illustration
irrigation|irrig · ation|irrig 提示 irrigate，-ation 指把水引到作物需要的地方。|一条水渠沿绿油油的作物流过，另一边是干裂的土。|沿着渠水走到田里，从 irrigate（给农田供水）记到整套灌溉 irrigation。|illustration
diminish|dimin · ish|dimin 提示变小，-ish 把它变成行动。|大壁炉里火焰只剩下中间一小簇，底下还留着余烬。|想象木柴烧完时火焰逐渐变小，用 diminish 记强度或数量慢慢减少。|illustration
midst|mid · st|mid 是中间，想象站在人群最中央。|一名穿橙色上衣的人在画面中央，四周都是往不同方向走的人。|在脑中把人群围成一圈，从 mid（中间）记 in the midst of a crowd。|illustration
cosmos|cosmos|记成夜空远望后还无限展开的整体世界。|亮得最明显的是一团螺旋星系，周围还有许多星系和星云。|把眼光从一个星系放大到包容所有星系的宇宙，用 the cosmos 记这个整体。|illustration
lurk|lurk|想象一个身影一直留在看不清的角落。|一只黑猫藏在橙色椅背后，只露出耳朵和眼睛。|记住“看得到别人、别人很难注意到它”的位置，用 lurk 记悄悄躲着。|illustration
enforce|en · force|en 表示使成为，force 是力量，让规定有力量执行。|池边有人伸手挡住正跑过来的孩子，其他孩子也在附近。|假想池边有禁止奔跑的规则，让孩子停下才算实际 enforce the rule。|illustration
implicit|im · plic · it|im 联想向里，plic 是折，把没说出口的意思折进话里。|餐桌旁的人都坐着，有个人抬手朝刚过来的女人示意。|想象对方没直接说“坐下”，她从这个手势领会到邀请，用 an implicit invitation 记含蓄传达。|illustration
mediator|medi · at · or|medi 是中间，-or 指人，站在双方之间帮他们谈。|两个人隔桌握手，中间的人同时把两臂伸向双方。|让站在争执中间的人帮两边谈拢，从 mediate 记到扮演调解角色的 mediator。|illustration
middleman|middle · man|middle 是中间，man 指人，在买卖两端之间牵线。|市场里穿围裙的人站在两人中间，一边是提菜篮的人，一边是顾客。|把菜从种植者经中间这人再卖给顾客，站在 middle 撮合买卖的人就是 middleman。|illustration
sanction|sanct · ion|sanct 联想正式约束，-ion 在这里指为违规设置的后果。|港口的栏杆横过码头入口，后面有集装箱船与起重机。|想象这道栏杆是贸易制裁在现场的结果，用 a trade sanction 记通过限制往来施加压力。|illustration
dagger|dagger|把词配给展柜里带鞘、刃身短而尖的古代器具。|玻璃展柜里陈列着一把短尖刀，下边还放着刀鞘。|从短而尖的刀身认出匕首，用展柜里这把武器记 dagger。|illustration
hydroelectric|hydro · electric|hydro 是水，electric 是电，水的运动被转成电能。|水坝的剖面画出水流穿过管道冲向涡轮，然后从低处流出。|沿着水流跟到被它带动的设备，从 hydro（水）＋ electric（电的）记 hydroelectric。|illustration
persistence|per · sist · ence|per 联想贯穿到底，sist 是站，-ence 是状态，遇到阻力也不撤。|孩子在散落一地的积木中，正往细塔顶上再放一块。|设想倒了也捡起来继续搭，从 persist（坚持）记这种坚持下去的 persistence。|illustration
ordinarily|ordinar · i · ly|ordinar 提示 ordinary 普通，y 换成 i，再接 -ly。|桌边的人面前摆着一碗食物，旁边还有面包和一壶饮品。|把这一餐想成每天普通的一顿早餐，从 ordinary 记 ordinarily（通常）。|illustration
instantaneous|instant · aneous|instant 是一瞬间，-aneous 描述在那一刻便发生。|手指碰着墙上的开关，旁边的台灯已经发光。|把按下开关和台灯亮起想成同一瞬间发生，从 instant 记 instantaneous。|illustration
reclaim|re · claim|re 是回来，claim 是主张拥有，按权利把东西领回来。|一位旅客把手伸向柜台上的箱子，穿制服的人正把箱子送向她。|想象她说明箱子是自己的，办完手续把它拿回来，从 claim 到重新领回 reclaim。|illustration
pertinent|pertin · ent|pertin 联想有关联，-ent 描述能接上眼下的话题。|几个人围着拆装中的单车，旁边铺着工具，还有人举起一个轮子。|眼下要修轮子，就先找和轮圈、车轴相干的资料，用 pertinent to the repair 记切合当前问题。|illustration
snout|snout|用 out 向外突出来联想动物脸前的一截。|小猪几乎把脸凑到面前，带泥的鼻孔就在突出的一截上。|从泥土追到猪脸最前面突出的鼻口部位，它就叫 snout。|illustration
gullible|gull · ible|gull 联想轻信受骗，-ible 表示容易这样。|摊贩举着项链展示，顾客笑着伸手，桌上铺着一堆类似的饰品。|设想顾客没查看材质就信了“这是真金”，用 gullible 记轻易相信别人的人。|illustration
scalpel|scalpel|把整词记在手术室里很小很精细的刀片上。|蓝手套握住细柄小刀，刀尖对着一块练习材料，旁边是器械盘。|想象用那片小而尖的刀刃做精细切口，这把手术刀就是 scalpel。|illustration
sermon|sermon|记在礼拜时讲坛上那段带教导意味的讲话。|有人站在有十字架的讲台后，面向一排排坐着的听众。|把这一排听众和讲台上的宗教讲道连在一起，记 a sermon。|illustration
whereby|where · by|by 是通过，whereby 把前面那套办法与后面效果接起来。|一根绳子绕过上方滑轮，人向下拉，另一端的篮子被举了起来。|用 a pulley system whereby the basket is lifted 记 whereby，后面说借助这个办法实现什么。|illustration
curb|curb|借路缘石挡住车轮来记限制。|一位顾客推着车经过摆满食物的货架，手还扶着推车。|设想她把想买的东西放回架上，让消费停在预算里，用 curb spending 记控制支出。|illustration
infinity|in · fin · ity|fin 是边界，in- 否定有边界，-ity 使它成为概念。|台灯两边的镜子里反复出现更小、更远的镜中灯。|沿着镜像继续往里数，在想象中还会有下一层，用 infinity 记无穷无尽。|illustration
infer|in · fer|fer 是带，in 联想带入脑中，把证据带进来得出没明说的结论。|女人站在门口望向外面，门边的桶里插着几把雨伞，门外像有雨丝。|抓住雨伞和门外景象这些线索，再得出“外面在下雨”的判断，用 infer 记从线索推出结论。|illustration
elated|elat · ed|elat 联想被举高，-ed 形容因喜悦心情高高扬起。|最前的运动员冲到终点，跳起来把双手高高举起。|把冲线后忍不住跳起来的开心记作 elated，形容欣喜到了极点。|illustration
solvency|solv · ency|solv 提示 solvent 有偿付能力，-ency 指负债能否按时清偿的状态。|桌上打开的箱子里排着金色硬币，一人把手伸向排队来办事的人。|设想账单陆续到期，箱中资金足够支付，用 solvency 记偿付能力。|illustration
alpine|alp · ine|Alp 联想到 Alps 阿尔卑斯山，-ine 表示属于这一类高山环境。|前景开着野花，后面是陡峭的雪峰和高山坡地。|沿着野花往上看高山和雪线，用 alpine flowers 记生长于高山地区的花。|illustration
primate|prim · ate|prim 联想分类中的灵长，把人和多种猴猿记在一起。|树枝上并坐着一大一小两只长着前向眼睛的猴类动物。|想象它们用手抓握树枝，从画里两只动物记住 primate 指猴、猿等所属的灵长类。|illustration
reminiscent|re · min · iscent|re 是回去，min 联想记忆，气味把记忆带回从前。|面包店窗前的女人抬起脸，头上出现与家人做点心的回忆画面。|让橱窗里的面包唤回过去做点心的情景，用 reminiscent of home 记“使人想起家”。|illustration
profound|profound|联想感觉深入表层以下，留下很深的印记。|一圈圈水纹从湖面一个小点往远处展开，周围漂着秋叶。|借水纹从小小起点一路荡向远处的样子，联想 profound influence 这种深远的影响。|illustration
delinquent|de · linqu · ent|de 联想离开，linqu 联想留下职责，结果偏离该遵守的规则。|少年弯腰在公园长椅上涂画，后面有一名穿制服的人赶过来。|把损坏公共设施的行为放进 delinquent behavior，记这种违规甚至违法的行为。|illustration
stride|stride|看到 str，可以借 stretch 想起「伸开」。古英语 strīdan 有「跨上马」的用法，同源的 bestride 保留了双腿分在两侧的「跨骑」义。|看站台上提着手提箱的人。她一只脚向前伸出，另一只脚还在身后，两脚拉开很远。图上这一大步就是 a stride。|两脚前后拉开 → 迈出一大步 → stride（迈大步；一大步）|illustration
exclusivity|ex · clus · iv · ity|ex 是在外，clus 是关，-ity 指把资格只留给某方的安排。|市集的摊主与桌前一人交接物件，旁边另外几个人还在等。|设想双方约定整批货只由这一家销售，排除其他卖家而保留的独家权就是 exclusivity。|illustration
zoology|zoo · logy|zoo 提示动物，-logy 指研究学科。|研究人员在动物骨架旁用放大镜观察标本，桌上还有成排的昆虫。|从一只昆虫看到一具动物骨架，沿着这些标本记研究动物的学科 zoology。|illustration
variant|vari · ant|vari 是变化，-ant 指同一事物变化出的另一型。|菜园里一排萝卜多是橙色，园丁却拔起了一根紫色的。|同样是胡萝卜，颜色却 vary（不同），拿举起的紫萝卜记 a purple variant。|illustration
commune|commune|联想 common 共同，把财物与日常劳动放进共用的家。|田地和长桌就在房子外，许多人一起摘菜、备饭和吃饭。|设想大家共同劳作、分享收成和起居，把这样的共同生活社群记成 a commune。|illustration
fume|fume|借烟气的意象，想象生气时头顶冒烟，嘴却不说。|脚印一路穿过地毯，站在尽头的女人攥拳瞪着它们。|想象她盯着泥印越看越气，像快要冒烟一样，用 fume at the mess 记气得发火。|illustration
henceforth|hence · forth|hence 联想从这里，forth 是往前，时间从今天继续向前。|一个人刚跨出深色门口，外面有一条阳光下的路。|把门槛当成“今”，从跨过去这一刻起往后走，就是 henceforth。|illustration
laden|lad · en|lad 联想 lade 装载，-en 表示已装满。|驴子两边各挂一个大筐，筐里装满果子和枝叶。|想象驴一迈步，沉甸甸的两筐一起晃，用 a donkey laden with fruit 记满载。|illustration
utmost|ut · most|most 是最，ut 联想外缘，把程度推到最远边。|戴手套的人用两手托着一只陶碗，下面放着厚垫子。|想象陶碗很易碎，从垫子到双手都尽量稳妥，用 with the utmost care 记最大程度的小心。|illustration
auxiliary|auxili · ary|auxili 联想援助，-ary 表示辅助，记主设备旁边的小帮手。|船尾有一大一小两台发动机，人正在小的那台旁俯身操作。|想象大马达停机时小马达帮船继续走，用 an auxiliary engine 记辅助用的发动机。|illustration
orientate|orient · ate|orient 联想方向，-ate 使自己知道所处位置。|徒步的人在高处展开地图，面前是蜿蜒的河和远处雪山。|用图上的河湾、山峰对上眼前的地形，确定自己在哪里和朝哪边走，用 orientate yourself 记辨明方向。|illustration
craftsmanship|crafts · man · ship|crafts 是手艺，man 是人，-ship 指体现出来的功夫。|木匠坐着细修木件，成形的椅子在旁，脚边落满刨花。|从反复削修到椅脚打磨合适，用 craftsmanship 记成品里看得见的工艺和手艺。|illustration
chisel|chisel|把它记成长柄前带窄硬刃、敲一下切少许的工具。|木工握着一件带平形金属刃的木柄工具，正推过木料卷下木屑。|跟着工具的刃看它切进木头，用这件木工凿记 chisel。|illustration
slack|slack|想象两端还连着，中间却弯弯垂下来。|营地里的绳子拴在两根柱间，中间低低垂下。|绳中间往下弯说明两端还没有绷紧，用 a slack rope 记松弛的绳。|illustration
occupant|occup · ant|occup 提示 occupy 占用，-ant 是占在里面的人。|从门外往里看，有个人靠在客厅沙发上看书，椅边是她的起居用品。|假想这个常在屋里生活的人占用这处住所，从 occupy 联想到 occupant。|illustration
descendant|de · scend · ant|de 是向下，scend 联想行进，-ant 是沿家谱往下出现的人。|沙发上坐着老中青三代，头顶挂着几幅老照片。|从祖辈照片一路往下一代看到坐在中间的孩子，每个沿家系传下来的后辈都是 descendant。|illustration
contend|con · tend|tend 联想朝某个方向，记争论时坚持把观点推到桌面上。|几个人围着城市模型讨论，站着的人举起一件模型发言。|把她的话想成“这栋楼应该放这里”，用 contend that 记在讨论里提出自己的主张。|illustration
custodian|custod · ian|custod 联想看守保管，-ian 指负责的人。|有人戴着手套从玻璃展柜中托起彩绘器皿，旁边都是展品。|每天负责安全拿取和保管这件器物的人，就是它的 custodian。|illustration
subtle|sub · tle|sub 是在下面，联想变化压在表面下不易看出。|裁缝把两块很相近的蓝布举到眼前细看。|需要挨在一起才能看出一点色差，用 a subtle difference 记不易察觉的差别。|illustration
plummet|plumm · et|plumm 联想铅坠落下，读数像重物失去支撑直坠。|红箭头从一大叠硬币斜直指向地面的一枚硬币。|跟着箭头从高处急落到底部，用 prices plummet 记价格一下跌得很猛。|illustration
stereotype|stereo · type|stereo 联想固定模具，type 是类型，用同一模具套到每个人身上。|有人把眼镜举到眼前，两片镜片中的人影近似，前面实际人来人往。|把镜片想成一副固定滤镜，遇到不同的人也硬套同一看法，这种成见就是 stereotype。|illustration
persistent|per · sist · ent|sist 是站，per 联想始终，-ent 是状态，问题一直站在那里不走。|雨一直落在户外的桶里，一人站在门廊望着院子。|设想这一阵雨始终没有停，从 persist（持续）记 persistent rain。|illustration
groove|groove|把两个 o 想成滑轮沿窄凹沟滚动。|木工沿木板长边推进工具，板上留下一道向前延伸的凹痕。|顺着低于板面的窄线划过去，这条凹槽就是 groove。|illustration
plank|plank|把整词记成架在两块砖上还能承重的厚长木片。|田里一块长木板横跨小沟，有人踩着它走到另一侧。|想象窄木板要够厚才能托住人的重量，用这座临时木桥记住 a plank。|illustration
commonwealth|common · wealth|common 是共同，wealth 是福祉财富，联想共同治理的政治整体。|不同装束的人围着海边一张圆桌，手伸向桌中央。|假想他们代表几个政治实体因共同利益合坐一桌，用 common（共同）和 wealth（福祉）记 commonwealth。|illustration
erect|e · rect|rect 提示直，e 联想提出来，让原先平放的物体站直。|两个人在湖边举起帐篷杆和布，整顶帐篷已经向上立起。|从帆布摊在地上想起，挑起支杆把它立起来就是 erect a tent。|illustration
relish|relish|借调味酱的滋味记享受，像看到好菜一样期待。|有人坐在扶手椅里读书，端着杯子，猫蜷在椅边。|把茶、书和安静午后慢慢享受的感觉记进 relish the quiet moment。|illustration
inhibit|in · hibit|in 联想在里面，hibit 联想握住，把原本扩展的过程按住。|玻璃罩里的苗矮而蔫，旁边没被罩住的苗高而绿。|在这个对照里，设想玻璃罩限制了苗继续长大，用 inhibit growth 记“抑制生长”。|illustration
pawn|pawn|把词与棋盘前排多枚小小的兵相连。|棋盘前排有几枚矮圆棋，一只手正捏住其中一枚。|从比后排棋子矮一截的圆头认出国际象棋的兵，手里那枚就是 pawn。|illustration
imperialism|imperi · al · ism|imperi 提示帝国，-ism 指思想或政策，想象帝国把控制边界往外推。|一位戴冠的人把手伸向地球仪，下面有船和远方各地的人。|把伸过来的手想成一个 empire 将权力伸到别处、控制别地，用 imperialism 记帝国主义。|illustration
essayist|essay · ist|essay 是随笔，-ist 指从事写作的人。|有人坐在窗边的桌前想事情，纸和写作用具摊在手边。|设想她把看到和想到的事写成一篇篇 essay，专写这种文章的人叫 essayist。|illustration
dwarf|dwarf|借「矮小」来记动词，在大物旁把小物衬得更小。|一座带红屋顶的小屋挨着一栋直入天空的高楼。|把两座楼放在同一尺度看，用 the tower dwarfs the house 体会“使显得很小”，词形是 dwarf。|illustration
commissioner|commission · er|commission 联想到委派办事，-er 指被委派的人。|一个人坐在会议桌中央，周围的人拿着文件面朝他。|设想他受委派负责一个公共部门的事务，用这场会议记专员 commissioner。|illustration
holocaust|holo · caust|holo 是全部，caust 联想烧毁，帮你记住规模巨大的毁灭。|一片城镇只剩成排残墙，烟从多个地方升起。|用从近处废墟直到天际的破坏记住小写 holocaust 可指毁灭性灾难。|illustration
inauguration|inaugur · ation|inaugur 提示 inaugurate 正式开启，-ation 指举行的仪式。|旗帜之间的台上，两个人面对着彼此，其中一人举起手，观众在台下。|把宣誓和正式开始履职连起来，从 inaugurate 记一次就职典礼 inauguration。|illustration
citrus|citrus|把它和切开有香气、里面分瓣的橙柚柠檬连起来。|树上挂了圆果和椭圆果，篮旁摆着切开的橙子和葡萄柚。|看几种不同的果子都能切出辐射状汁瓣，把这组柑橘类水果统称 citrus。|illustration
ovation|ovat · ion|把它记成观众掌声从零星变成全场齐响。|钢琴旁的演奏者在台上鞠躬，前排观众纷纷把双手举起来。|把鞠躬时全场连成一片的掌声记成 an ovation。|illustration
vulnerability|vulner · abil · ity|vulner 提示受伤，-ability 指容易遭受损害的性质。|大雨中一棵细苗弯了下来，泥地几乎没有别的遮挡。|想象它还能被风雨轻易打坏，从 vulnerable（易受损的）记到 vulnerability（脆弱性）。|illustration
instructive|instruct · ive|instruct 是指导，-ive 表示能教会人。|大人和小孩各坐一台陶轮前，大人示范着摆放双手，小孩侧头看。|光看师傅双手怎么稳住泥就能学到一招，从 instruct（教）记 instructive（有启发的）。|illustration
dwelling|dwell · ing|dwell 是居住，-ing 在这里指居住的地方。|湖边的小屋开着门，烟囱冒着烟，两个人在小屋门前。|把那里想成每天住、做饭、回家的地方，从 dwell（居住）记到 dwelling（住所）。|illustration
asterisk|aster · isk|aster 是星，-isk 联想小符号，把小星画在文字旁。|钢笔的尖端对着一个从中心向外伸出短线的小符号。|把它看成纸上一颗小星星，记住标注文字的星号叫 asterisk。|illustration
merge|merge|把两条在附近走着的线画到同一条线路上。|两处溪流绕过石岸，在画面下方变成一条宽水道。|从两股水各自流到颜色混成一道，用 merge 记分开的东西合到一起。|illustration
notoriety|notor · iety|notor 提示广为人知，-iety 记成因坏事而出名的状态。|相机和围观者都对着满身污渍的厨师，灶台一片狼藉。|假设他因一次厨房事故上了新闻，人人记住的是坏事带来的名气，这就是 notoriety。|illustration
glimmer|glimm · er|glimm 联想到微亮，像暗处反复亮一下又淡下去。|深色窗帘只开了一条缝，中间透出一线微弱的橙光。|把目光从黑处移到那窄窄的一线，用 a glimmer of light 记微光。|illustration
bureaucracy|bureau · cracy|bureau 是办事部门，cracy 提示治理，想象多级机构按表单管理。|一排排办公桌上摞着纸，每张桌子后都坐着处理文件的人。|想象一份申请要逐桌审签才能办下来，用 bureaucracy 记这种层层办事的行政体系。|illustration
reconcile|re · concil · e|re 是重新，concil 联想撮合，把抵触双方重新接上。|两个人一起摆一座模型，建筑和绿地都得挤进同一个底座。|设想两人本来各有不同的规划，调整到楼和绿地能同时放下，就是 reconcile two plans。|illustration
plasma|plasma|把整词与血液离心后上层浅黄色的液体相连。|研究人员举起一管分层的血样，上层浅黄，下层深红。|把视线放到红细胞上方的浅黄液体，记血液的液体部分叫 plasma。|illustration
needless|need · less|need 是需求，-less 是没有，清单上没有这一步也能办成。|雨中有人已经撑起一把伞，怀里还塞满一捆没打开的伞。|一人撑一把就够了，从 need（需要）＋ -less（缺少）记多带这捆伞属 needless。|illustration
skyrocket|sky · rocket|sky 是天空，rocket 是火箭，数值像火箭冲上去。|购物车边一长串硬币垂直冲上天，底下画着喷出的烟云。|把硬币看成价格，像火箭一样从地面急冲到天空就是 prices skyrocket。|illustration
atmospheric|atmo · spher · ic|atmo 提示气，spher 提示包围地球的一层，-ic 表示相关。|地球外沿有一圈很薄的蓝色亮带，球面上还有飘动的云。|把贴着地球的空气层记作 atmosphere，从而记住与这层大气有关的 atmospheric。|illustration
establishment|establish · ment|establish 是建立，-ment 指让一个组织或制度正式立住的过程。|有人在众人面前站在新建筑入口，门前拉着红丝带。|把剪彩设成这处场所正式建立的那天，从 establish 记 establishment。|illustration
memorandum|memor · andum|memor 提示记忆，-andum 联想到应该记下传达的事项。|会议桌边的人站起来，把一张纸分给围坐同事。|想象这张纸简要确认内部决定和安排，用 memorandum 记供组织内传阅的书面通知。|illustration
contractual|contract · ual|contract 是合同，-ual 表示由它规定。|三个人站在门外，两人握手，另一人捧着一卷系红带的文件。|假想他们答应履行的工作已经写进 contract，把按合同承担的义务叫 contractual obligations。|illustration
commend|com · mend|联想站出来把对方的好表现郑重说给大家听。|球员在场上伸手扶起倒地的队员，边上穿西服的人鼓掌。|设想那人称赞球员主动扶人的举动，用 commend someone for helping 记正式表扬。|illustration
indifference|in · differ · ence|differ 联想在意区别，in- 否定，仿佛怎样都不影响自己。|沙发上一人捧着小球讲话，另一人转脸朝外，一手撑住下巴。|用说话声没换来一次转身的画面，记住漠不关心叫 indifference。|illustration
narrate|narr · ate|narr 是讲述，-ate 表示做，把先后的事讲给人听。|火炉边的老人朝孩子们比划，头顶画出山湖和徒步者。|把画中的山湖想成老人用话一幕幕讲出来的场景，用 narrate a story 记讲述。|illustration
glassware|glass · ware|glass 是玻璃，ware 是器具，将同一材质的瓶杯收成一组。|柜子上层排着透明的玻璃碗、玻璃杯和玻璃壶。|把玻璃制成、能用来盛东西的这些器物放成一类，就是 glassware。|illustration
provincial|provinci · al|provinci 提示 province，-al 表示归属于省这一级。|墙挂地图上标亮了一个区域，讲解者还指着旁边放大的同一块。|把标亮的区域想成一个 province，从这一级行政区联想到 provincial planning。|illustration
envisage|en · visage|visage 是面容，en 联想让它出现，把未来摆出一幅能看见的样子。|女人站在空院里望着前方，画出的想象气泡里却有绿树、花坛和人。|把空地日后会是什么样先在脑中看一遍，用 envisage a garden 记设想。|illustration
esteem|esteem|把它想成评价刻度给人打在很高的位置。|女孩踮脚把花递给老人，周围有好几个人鼓掌和微笑。|假想大家敬重老人长年做的好事，从送花和掌声记人们对她的 esteem。|illustration
judicial|judic · ial|judic 提示 judge，-ial 把事情限定到法院审判方面。|穿法袍的人坐在高台上，两边的人面对着他陈述。|目光回到高台上听案的 judge，记住法院及审判有关的事情叫 judicial。|illustration
confine|con · fine|fine 联想边线，con 联想合拢，把对象关在边线以内。|园丁蹲在花圃边，一圈矮围栏把花隔在里面。|用围栏把植物的范围划到园里，记 confine A to B＝把 A 限制在 B 里。|illustration
semiconductor|semi · conduct · or|semi 是半，conduct 是传导，-or 指具有这种作用的材料。|穿防护服的人举着一张反光的圆晶圆，工作台上还有成列的芯片。|让圆晶圆带你想到电子芯片用的半导体材料，从 semi-（半）加 conductor（导体）记 semiconductor。|illustration
deficiency|de · fic · iency|de 联想欠缺，fic 联想做足，-iency 表示没满足要求的情况。|两只盆并排，一株叶片又大又绿，另一株却发黄耷拉。|设想黄叶缺少生长所需的养分，用 a nutrient deficiency 记“供给不足”。|illustration
scorch|scorch|联想物体被过强的热烫过，表面很快变焦。|熨斗压在白衣服上，正下方留出一块棕色印迹。|想象热熨斗在同一处停太久，把白布烫焦，用 scorch 记这个动作。|illustration
symmetry|sym · metry|sym 是共同，metry 是量，两侧按同一尺度配齐。|蝴蝶摊开翅膀，两侧的形状和斑纹以身体为轴相互呼应。|沿蝴蝶身体画一条中线，想象把两边折到一起，用 symmetry 记对称。|illustration
illiteracy|il · liter · acy|il- 否定，liter 是文字，-acy 指相关能力状态。|桌前的人对着摊开的书抱头皱眉，旁边另一人凑过来帮忙。|把他想成还没有学会读写的成年人，从 literacy（读写能力）记其缺失 illiteracy。|illustration
calamity|calamity|把它配给严重打乱许多人生活的大灾。|洪水淹到小镇的房子旁，小艇上坐着好几个撤离的人。|当水不只淹一间屋，而是迫使街坊乘船撤离时，用 calamity 记这样的严重灾难。|illustration
diplomacy|diplom · acy|diplom 提示 diplomat，-acy 联想各国之间用交涉处理关系。|长桌两边的两组人隔桌相对，前排代表伸手握在一起。|设想他们代表不同国家，经过交涉后用握手确认共识，用 diplomacy 记外交交涉。|illustration
transit|trans · it|trans 是跨过，it 联想走，处于从一处运到另一处的途中。|一辆装着纸箱的货车从装货仓驶上弯路。|从离开仓库到送到买家，中间这段行程就是 in transit（在运输途中）。|illustration
resistant|re · sist · ant|sist 是站，re 联想迎着外力站住，-ant 描述扛得住。|雨落在黄色连帽外套上，外套表面挂着一粒粒水珠。|看水停留在外面而没有迅速渗进去，用 water-resistant 记耐水的性质，核心是 resistant。|illustration
reimbursement|re · imburse · ment|re 是返还，imburse 联想把钱放回钱袋，-ment 是这笔偿付。|背公文包的人在柜台交出一摞单据，柜台后的人伸手接。|设想旅行花的钱先由他垫付，交单据后退还给他，这笔返款就是 reimbursement。|illustration
aristocracy|aristo · cracy|aristo 联想古人自称最优的一层，cracy 是统治，指历史上掌权的贵族群体。|高厅挂着成排肖像，男女穿礼服沿红色地毯聚在一起。|假想墙上先辈的身份和地位由这些家族继承，用 aristocracy 记世袭贵族阶层。|illustration
array|array|记成许多不同东西有序排开供人比较。|柜台上摆开一排排不同形状的糕点，后排还有几座大蛋糕。|从近处点心一路看到后排蛋糕，用 an array of pastries 记品种很多、铺开来的一组。|illustration
prelude|pre · lude|pre 是在前，lude 联想演奏，先响的一段把观众带进正篇。|红幕前只有一位小提琴手，幕侧还看得到等着的乐团。|假想独奏先响、整场音乐随后开始，从 pre-（先）记演出前的序曲 prelude。|illustration
perplex|per · plex|per 联想彻底，plex 联想交织，线绕太多圈便理不清。|维修者蹲在许多弯管之间，一手拿着拆下的短管，皱眉看接口。|设想她想不通短管该接到哪儿，用 the tangled pipes perplex her 记“难住、使困惑”。|illustration
tonnage|tonn · age|tonn 提示 ton 吨，-age 表示累计量。|一根根大钢梁叠在大型载货平台上，远处还有货车。|设想发货单要填的不是钢梁的根数，而是这些钢梁总共多少 ton，从 ton 记到 tonnage。|illustration
inward|in · ward|in 是在内，-ward 指朝向，箭头由表面指向里。|有人从院外迈步进门，手边的铁门朝院子里面转开。|跟着铁门的转向，由外往院里，用 an inward swing 记向内的动作。|illustration
hinder|hinder|借 hind 身后记住被从身后拖住，进展慢下来。|单车轮陷在深泥里，骑手弓着背费力往前推。|看轮子每转一点都被泥拖住，用 mud can hinder progress 记“阻碍前进”。|illustration
quest|quest|把它和持续寻找某个答案的漫长旅程连起来。|背包客提灯走在洞里，远处的水边透出蓝光。|设想他为了找洞底发光的东西一路探索，把这趟有目标的寻找记成 quest。|illustration
stagger|stagger|把脚步画成左右偏摆的锯齿形。|背大包的徒步者踩下碎石，双手大幅张开保持平衡。|想象脚下石头一滑、他踉跄好几步，用 stagger 记失稳地走。|illustration
sheepish|sheep · ish|sheep 是羊，-ish 像，联想闯祸的小羊收住头。|孩子身前打翻了杯子，地上积了一摊液体，他垂着眼摸后脑勺。|拿闯祸后难为情的眼神和摸头动作记 a sheepish look。|illustration
mythical|myth · ic · al|myth 是神话故事，后缀表示存在于这一类故事里。|带翅膀的龙盘在山峰上，尾巴绕着岩石。|把这条只在传说世界中登场的龙从 myth（神话）记成 a mythical creature。|illustration
nucleus|nucle · us|nucle 联想核心，在细胞里是存放大部分遗传信息的部位。|细胞剖面里，其他结构围着一个很醒目的大紫圆。|把视线停在细胞内部这个核心结构上，它就是 cell nucleus。|illustration
regularity|regular · ity|regular 是有规律的，-ity 指有多遵循这一规律。|水龙头下面有几滴水排开，滴进同一只碗。|想象每隔相同的时间落一滴，从 regular（有规律的）记这种时间间隔一致的 regularity。|illustration
glide|glide|联想没有顿挫地从这一头滑到另一头。|白天鹅贴着湖面向前，身后只留出几条细水纹。|眼睛跟着它平顺移动，用 glide 记几乎看不到用力的滑行。|illustration
vow|vow|把它当成说出来后像用绳系住自己的承诺。|穿婚服的两人面对面牵着手，手停在两人中间。|想象两人看着对方郑重说出愿意相守的承诺，婚礼上的这一句就是 a vow。|illustration
indifferent|in · differ · ent|in- 否定，differ 联想区别，心里对结果怎样都不在意。|三个人围着奖杯高兴，一人却侧身朝别处看。|让奖杯放在最热闹的地方，她仍提不起兴趣，用 indifferent to the win 记对胜利漠不关心。|illustration
remnant|remn · ant|remn 联想 remain 留下，-ant 提示留下的东西。|野地里只立着半截开着窗洞的石墙，四周剩矮墙和乱石。|想象原先完整的屋子一点点坍塌，最后还留着的这一截就是 a remnant。|illustration
eradication|e · radic · ation|e 是向外，radic 是根，-ation 指连根除掉的行动结果。|园丁举着一株刚拔出的杂草，根须和泥还连在下面。|从只摘叶子改成连根拔起，借这一下记住彻底根除叫 eradication。|illustration
temperament|temper · a · ment|temper 是性情，-ment 指较稳定的表现方式。|一只狗趴在草地上，小孩把球滚到它前面。|假想它对孩子一向温和，从平常遇事的反应记 a gentle temperament（温和的性情）。|illustration
dub|dub|把它想成保留画面，给声音轨换上一条新对白。|戴耳机的人对着话筒讲话，隔音窗内的屏幕上是动画角色。|让她读出的台词对上角色的口型，用 dub a cartoon 记给动画重新配音。|illustration
amends|amend · s|amend 是改正，-s 记以实际行动弥补自己造成的损失。|地上倒着碎花盆，小孩正把一盆完好的花送给老人。|假想盆是自己打碎的，带来一盆花弥补过失，这就叫 make amends。|illustration
ignite|ign · ite|ign 提示火，-ite 表示让火开始。|壁炉里火焰从木柴中间窜起来，两边的柴还保持原形。|把目光落在第一簇火碰上木柴的地方，用 ignite the wood 记使木柴燃起来。|illustration
witty|wit · ty|wit 是机智，接 -y 双写 t，表示讲话机敏有趣。|餐桌上一人带着笑看旁边，另一人仰头大笑，众人朝他们转过来。|设想她刚好接了一句聪明又逗人的话，用 a witty remark 记有机智的幽默。|illustration
veto|veto|把它记成有权的人在提案上盖下阻止通过的章。|会议桌旁几个人举手，中间的人伸出手掌朝前作停止状。|假想举手的人都赞成，只有有权拦下提案的人这一掌能叫停，这项权力就是 veto。|illustration
wail|wail|用拉得很长的哭声记，声音里有强烈悲痛。|一个孩子张大嘴哭，面前的木头小狗玩具已经散开。|把玩具坏掉后拖长又响亮的哭声记成 wail。|illustration
adverbial|ad · verb · ial|adverb 是副词，-ial 表示具备副词一类的修饰作用。|桌前的人指着模型中的跑步者，旁边放着时钟，画里还画着一根羽毛。|让表补上 when、让羽毛提醒你想到 lightly 说明 how，用 adverbial 记这种说明时间或方式的成分。|illustration
bust|bust|把它与展台上只塑到肩胸的肖像雕塑相连。|展厅里的白色人物雕像只到肩胸，下方接着石座。|沿着雕像的头看到胸口就停住，用这段尺度记 a bust（半身像）。|illustration
syndrome|syn · drome|syn 是一起，drome 联想跑来，几种症状经常一同出现。|病人坐在医生旁，上面三个小画面分别画出不同的不适。|把同时出现的几种相关症状圈成一组，用 syndrome 记这组症状共同构成的综合征。|illustration
platypus|platy · pus|platy 是扁平，pus 联想足；再配上鸭嘴似的宽嘴。|一只棕色动物在水下游，前面伸出鸭嘴形的喙，后面是扁尾巴。|把鸭嘴、扁尾和会游水的棕色身子合起来，就认得出 platypus。|illustration
converse|con · verse|con 是共同，verse 联想轮转，你一句我一句地轮流说。|站台上两个人并排坐着，各自带着行李，面对面伸手说话。|把你一句、我一句在等车时来回接的话记成 converse。|illustration
execution|execut · ion|execut 提示 execute 执行，-ion 指把安排落实到行动。|操场里两个人带着工具装滑梯和秋千，地上摆着木料。|把纸上的游乐场方案一步步装成能用的滑梯和秋千，就是 execution of the plan。|illustration
doubtless|doubt · less|doubt 是疑问，-less 指几乎不留疑问。|湖边野餐时一人举起食物递给同伴，旁边还放着打开的野餐篮。|看他伸手靠过去，想象“他多半也要来一口”，从 doubt（怀疑）＋ -less 记 doubtless。|illustration
inference|in · fer · ence|in 联想带进，fer 是带，-ence 指用线索带出的结论。|有人蹲在门口看泥脚印，靴子就放在脚印尽头。|沿着印子推想“刚有人穿着沾泥的靴子进来”，得到的判断就是 an inference。|illustration
alleviate|al · levi · ate|levi 是轻，-ate 是使变成，想象卸下一部分担子。|有人坐在软椅上捧着热饮，双脚放松地伸在前面，猫在椅边躺着。|把热饮和休息想成能减轻一天劳累的办法，用 alleviate fatigue 记“减轻”。|illustration
textual|text · ual|text 是文本，-ual 把分析对象锁定在文字本身。|读者拿放大镜细看一本摊开的图文书，书页上有植物图样。|想象查的是图旁文字写了什么，从 text（文字）找到“与文本有关的” textual。|illustration
semblance|sembl · ance|sembl 联想到像，-ance 是样子，看起来像原先的一点。|女人在摆正沙发靠垫，沙发背后却还堆着不少杂物。|从前面看整齐，换个位置就看见杂乱，用 a semblance of order 记表面上的秩序。|illustration
indicative|indic · ative|indic 提示 indicate 指出，-ative 描述能给出指向的。|山路上的人看着大片乌云，手里已经拿出黄色外套。|用乌云提前提示下雨，从 indicate 记到 be indicative of rain，表示有下雨的迹象。|illustration
barometer|baro · meter|baro 是压力，meter 是测量仪，量空气施加的压力。|窗外乌云压着海面，舱里的人低头观察一只圆形指针仪表。|设想他通过仪表读出气压正在下降，把这只测气压的表记作 barometer。|illustration
authorize|author · ize|author 联想 authority 权力，-ize 是给予，使对方正式拥有权限。|一人把钥匙交过来，另一人站在锁着的门边伸手接。|把给钥匙想成给进门许可，从 authority（权限）联想到 authorize access。|illustration
prudent|prudent|联想先沿路探一眼，再稳妥地迈脚。|窗外压着深色的云，屋里的人正在把黄色雨衣放进背包。|出门前看到坏天气就先备雨衣，用 prudent 记懂得预防麻烦的谨慎。|illustration
treble|tre · ble|tre 提示三，把一份数量扩成三个等份。|桌上箭头从一叠硬币指向三叠差不多高的硬币。|把原来一叠复制成一样大的三叠，用 treble the amount 记增至原来的三倍。|illustration
cunning|cunn · ing|把聪明用在拐弯设套上，便显得狡猾。|狐狸藏在树后，只有尖耳嘴脸探出来，狗在不远处趴着。|假想狐狸等守着的狗睡着才探头，用 a cunning fox 记善于使巧计的狡猾。|illustration
inlet|in · let|in 是里面，let 联想放进来，海岸开个口让水进入。|两侧岩岸向水中伸出，夹着一道伸入陆地的蓝水，还有一只小艇。|沿着小艇的位置看海水从开阔处钻进两岸间，用 inlet 记这类狭小水湾。|illustration
flourish|flour · ish|flour 联想花盛开，-ish 把旺盛状态变成动作。|窗前一盆植物叶片旺盛，茎叶已经垂出盆沿，照看的人弯腰看它。|从小苗想象到它长出满盆新叶，用 flourish 记长得旺、发展得好。|illustration
coarse|coarse|用手摸过粗布时明显的细小凸点记整词。|手指按在一块织纹很粗的麻布上，旁边是光滑的蓝布。|先顺滑布滑一下，再摩擦麻布的凸纹，用这种毛糙手感记 coarse。|illustration
inverse|in · verse|verse 联想转，把比较的方向翻到反面。|天平一端放重石沉下去，另一端空盘升起来。|用一端下去、另一端上来的相反走势，帮助记住 inverse。|illustration
brink|brink|把脚尖停在边缘，再前一步就进入另一状态。|花盆正从桌边倾出去，有人伸手去接，桌面另一边有猫。|让视线停在花盆将要掉下去的那道边，用 on the brink of falling 记“眼看就要掉下去”。|illustration
solely|sole · ly|sole 是唯一，-ly 把原因或用途限定在这一条。|黑暗中只有一束台灯光照着桌上的一只碗。|想象灯的光只为照亮这只碗，从 sole（唯一的）记 solely（仅仅）。|illustration
shun|shun|把它想成远远看到某事，主动调头避开。|亮着灯的屋里人群欢聚，一位来客背向门口，沿外面的路走开。|把她的走向想成有意避开屋里的聚会，用 shun 记刻意躲开。|illustration
nomination|nomin · ation|nomin 是名字，-ation 指把候选人的名字正式报上去。|桌边有人举手发言，另外几个人也举起手，桌上散着文件。|把发言者想成正在报出候选人的 name，先提名再表决，前一步是 nomination。|illustration
insofar|in · so · far|far 是远，so 是这么，in 把判断放在到此为止的范围里。|拿软管的人只把水喷向身边的几盆花，远处几盆没在水柱下。|借水只喷到一小片记“适用到某个范围”，如 insofar as the hose reaches（仅就水管够得着的地方而言）。|illustration
molest|molest|把它放在保护与举报的语境中，记侵犯他人性边界的行为。|安保人员伸臂隔开一男一女，女人向后退去。|把隔开想成制止一场身体侵犯，用 molest 记对他人实施猥亵。|illustration
subdivide|sub · divide|divide 是分开，sub 是更下一级，把已经分好的块再切。|大抽屉里装了多条隔板，把餐具分到不同小格。|完整抽屉仍嫌太大，就继续 divide 成小格，用 sub-（下一级）记 subdivide。|illustration
mutation|mut · ation|mut 是改变，-ation 指发生的变化，联想遗传文字里某处改了。|紫色花簇之间开了一球白花，有人凑近比较。|若相同条件下颜色变化来自遗传材料改变，造成这个差异的就是 mutation。|illustration
regretful|regret · ful|regret 是后悔，-ful 表示心里充满那份遗憾。|孩子拿着球低头看地上碎成几块的花盆。|假想他后悔在屋里玩球，从 regret（后悔）记 a regretful look。|illustration
tenancy|ten · ancy|ten 联想持有，-ancy 指按租约暂时持有使用权。|空屋里摆着搬入的纸箱，一人正把钥匙交给另一人。|假设钥匙随租房协议交到租户手上，从 tenant（租户）记租住的权利或期间 tenancy。|illustration
holding|hold · ing|hold 是持有，-ing 在这里指握在名下的东西。|女人一手托着建筑模型，一手托着几根金条。|把她手上 hold 的两样东西想成投资资产，例如 a property holding 中的 holding。|illustration
convict|con · vict|vict 联想定罪，记这个名词指判决已经生效的人。|一个人坐在有铁栏的房间内，走廊里有人经过。|把画面中的人想成经法院判定有罪、正在服刑的人，用 a convict 记已决犯。|illustration
drunkard|drunk · ard|drunk 是喝醉，-ard 指总呈现这种行为的人，称呼带贬义。|桌边的人趴在胳膊上，周围立着许多空瓶。|若一次又一次喝到醉倒，便从 drunk（醉的）记到称呼嗜酒者的名词 drunkard。|illustration
hound|hound|把它记成紧跟气味踪迹的狗。|一只垂耳犬在林间低头走，鼻尖几乎擦着小径。|顺着贴地的鼻子想它在沿气味追踪，用这种工作中的猎犬记 hound。|illustration
formulation|formul · ation|formul 提示 formulate 制定，-ation 指把想法整理成明确形式。|几个人围着规划模型，把房屋、道路和绿地摆在底盘上。|把讨论的意见整理成一套能看清的方案，从 formulate（制定）记到 formulation。|illustration
capitalism|capital · ism|capital 是资本，-ism 是制度或思想，关注生产资本怎样运转。|露天市场里各家摊位陈列着自己的货，顾客在不同摊间来往。|以摊主自行投入 capital、经营并寻求利润作小例子，记这种以私有资本和市场活动为基础的制度 capitalism。|illustration
predominance|pre · domin · ance|pre 联想在前，domin 是主导，-ance 指稳居前列的状态。|透明碗里大多是蓝果，只夹着少数橙红色和黄色的果子。|不用细数也看得出蓝果占大多数，用 the predominance of blue 记数量上的优势。|illustration
thrift|thrift|联想购物时把能省的花费一笔笔留下来。|有人在桌边缝补旧衣，针线旁还有一个存着硬币的玻璃罐。|补一补继续穿，把省下的钱存进罐，用 thrift 记节俭的生活习惯。|illustration
quiver|quiver|把它配给绷紧后小幅抖动的薄叶。|小狗站在地板上，腿部旁画着几处短短的动线。|想象它紧张得四条腿细细发抖，用 quiver 记轻微颤动。|illustration
perpetual|perpet · ual|perpet 提示不间断延续，-ual 描述这项状态。|喷泉剖面里水流下来，经下方的泵和管子又送回喷口。|让这同一股水一圈圈不停走，借看似无止境的循环记 perpetual。|illustration
refute|re · fute|re 联想打回去，用证据把对方的论断挡回去。|对着不平衡的天平，观察者托着下巴查看两边的砝码。|若有人说两端一样重，就指给他看已经倾斜的横杆，用证据 refute 那个判断。|illustration
innumerable|in · numer · able|numer 是计数，-able 是可以，in- 是否定。|露营地上空密密麻麻都是星，亮点从树梢一直铺到远山上方。|试着数星却数不完，用 innumerable stars 记多到数不清。|illustration
divine|divin · e|divin 提示 divinity 神性，把对象放到与神有关的语境。|云上人物周围放出光芒，光束向下照着湖谷。|借从云上照来的圣光，想到画里的力量被表现成来自神灵，用 divine 记神圣的、神的。|illustration
permissive|permiss · ive|permiss 提示 permit 允许，-ive 形容倾向放开限制。|两个孩子在沙发上跳起来，坐旁边的大人仍靠在椅子里。|假想家里的规矩是只要孩子想做就 permit，用 permissive 记管束宽松。|illustration
thesis|thesis|联想把一年研究集中到最后提交的一部论文。|学生把一叠纸交给书架前的老师，书桌上还摊着资料。|把经过研究后交给导师的整份学位论文记成 thesis。|illustration
rejoice|re · joice|joice 联想 joy 喜悦，re 加强，快乐一下涌出来。|狗刚进门，门两侧的人都抬起双臂，另外两人蹲下迎它。|想象他们一见宠物回来便一起欢呼，从 joy（喜悦）想到 rejoice。|illustration
onset|on · set|on 联想到来，set 是放下，事件从这一点开始。|桌边的人拿着纸巾捂鼻，旁边还放着茶杯。|把第一次连打喷嚏当作感冒刚开始的那会儿，用 the onset of a cold 记发作的起点。|illustration
fission|fiss · ion|fiss 联想裂成几块，-ion 指分裂的过程。|中心的一团球状粒子正分成两团，周围有几颗小粒子飞出去。|顺着一个核分成较小的核来记 nuclear fission（核裂变）。|illustration
illuminate|il · lumin · ate|lumin 是光，-ate 是使成为，il 联想往需要的地方投去。|夜里帐篷内放着一盏提灯，灯光照见人、毯子和狗。|想象没开灯时这一角一片黑，用 illuminate the tent 记把它照亮。|illustration
brood|brood|把两个 o 想成窝里紧挨着的雏鸟张嘴等食。|母鸭在湖面游，后面挨着一群还很小的鸭雏。|沿着母鸭往后数，把一只母鸭带的这一窝幼鸟叫 a brood。|illustration
relinquish|re · linqu · ish|linqu 联想留下，re 联想往后退，松手不再占着。|两人对着一串钥匙伸手，一人正把钥匙交过去。|从原来掌握钥匙到把它让出，用 relinquish control 记放弃或交出控制权。|illustration
muster|muster|用散开的勇气被召到同一处来记。|课堂里一个学生把手举得很高，近旁同学都回过头看。|想象她起初犹豫，终于攒足勇气把手举起来，用 muster the courage 记鼓起勇气。|illustration
petty|pett · y|pett 联想小，-y 形容只涉及一点小事。|桌上有厚厚一摞文件，两个人却比划着桌面中央很小的物件。|设想正事还没做，两人却争一件桌上的小事，用 a petty dispute 记为琐事起争执。|illustration
justification|just · ific · ation|just 是正当，-ification 指让选择站得住的理由。|工人给门框加了木条，站在旁边的一家人看着他解释。|想象他指出门框开裂来说明加固确有必要，这个能使做法站得住的理由就是 justification。|illustration
limestone|lime · stone|lime 联想到石灰，stone 是岩石。|海边露着白色高崖，近处淡灰色石头里画着贝壳状印痕。|用白崖和石中贝壳印记提醒自己，图里的白灰色岩石是 limestone（石灰岩）。|illustration
hemisphere|hemi · sphere|hemi 是一半，sphere 是球体，地球被切成两半。|地球仪被分开，上面的半球抬起，下面半球仍在支架上。|从 hemi-（半）＋ sphere（球体）认图中地球被分开的一半叫 hemisphere。|illustration
pester|pest · er|pest 是害虫，联想一只小虫不住地绕着同一人飞。|孩子扯着大人的手，身体朝陈列玩具的货架倾过去。|想象她一遍遍说“买那个吧”，用 pester someone for a toy 记反复纠缠。|illustration
venture|venture|联想新项目像走进一条未知路线，有机会也有风险。|两个戴围裙的人在烘焙店门边握手，门里摆着原料袋和烤架。|把合开面包店想成先投入钱和力气、成败尚未确定的项目，用 a business venture 记有风险的事业。|illustration
compile|com · pile|com 是一起，pile 是堆，把散开的资料整理成一叠。|桌上照片散成好几摞，有人把选中的照片放进打开的相册。|从分头收照片到把它们编在一本册子里，用 compile an album 记汇集编成。|illustration
vulnerable|vulner · able|vulner 提示受伤，-able 描述易受影响。|矮墙外的小苗被风雪压弯，墙内的植物还有遮挡。|把墙外缺少保护、容易被风雪打坏的小苗记成 vulnerable。|illustration
hectare|hect · are|hect 提示百，are 是面积单位「公亩」，一公顷等于一百公亩。|俯视图里一方农田由树围住，田中央有一辆很小的车。|把田的四周想成每边一百米，围出的这一万平方米就是一公顷 a hectare。|illustration
cram|cram|把它记成随手把最后一件衣服硬挤进满箱。|有人两手往装得鼓鼓的箱子上压，衣物还从缝里伸出来。|箱子快合不上了，仍使劲把衣服往里塞，用 cram clothes into a suitcase 记硬塞。|illustration
lofty|loft · y|loft 联想到高处，-y 形容目标比一般愿望高得多。|徒步者站在较低的山脊上，远处的雪峰高出云海。|从高耸入云的 lofty peak 记“高的”，再迁移到 lofty ideals（崇高的理想）。|illustration
render|render|将它放入「做了这件事，把它变成那样」的句型。|一个人低头看手机，眉心皱起，手停在屏幕边。|假想刚读到的消息让她一下说不出话，用 it can render her speechless 记“使变得”。|illustration
ragged|rag · ged|rag 是破布，-ed 前双写 g，联想衣边破成布条。|挂钩上的旧外套袖口破了几个洞，下摆还垂着线头。|顺着破洞和参差不齐的下摆摸过去，用 a ragged coat 记破烂的衣物。|illustration
notorious|notori · ous|notori 提示广为人知，-ous 记为因坏事而著名。|几名骑手站在被深坑和水洼占满的路段边，不敢往前骑。|假想大家早知道这段路坑多、容易摔车，用 a road notorious for potholes 记因坏处出名。|illustration
aimless|aim · less|aim 是目标，-less 是缺少，路线没有终点。|背包客站在几条小路的交会处，四周的路各朝一边。|若随便选一条也说不出要去哪儿，从 aim（目标）＋ -less 记 aimless wandering。|illustration
lethal|leth · al|leth 联想死亡，-al 描述可能带来的后果。|实验人员站在密封舱外，绿色气体笼着里面已经垂下的植物。|假想舱里气体能杀死活物，所以必须阻隔，用 lethal gas 记致命的气体。|illustration
counterpart|counter · part|counter 是对面，part 是角色或部分，两套结构的相同位置彼此对应。|两位穿厨师服、戴高帽的人在厨房交接处握手，两侧各有人工作。|把两位想成各自带队的厨房负责人，另一组和自己担任同等角色的就是 counterpart。|illustration
impede|im · pede|im 联想挡住，pede 联想脚，像拖住前进的脚步。|徒步者抬腿跨过横倒在小径上的树干，后面还有人等着过。|把连续倒木想成让脚步停停走走的障碍，用 fallen trees impede progress 记阻碍前进。|illustration
pompous|pomp · ous|pomp 是排场，-ous 描述言行到处摆出排场。|有人在餐桌边站起、仰着下巴比划，几位客人坐在旁边看他。|设想他讲话刻意摆出高人一等的架子，用 a pompous speech 记自负又做派十足的发言。|illustration
proposition|pro · posit · ion|pro 是向前，posit 联想放，-ion 指摆到大家面前商量的一项。|大家围着模型看，中央的人俯身指出桌上的建筑方案。|把他摆到大家面前供讨论的做法叫 a proposition，记提出的建议。|illustration
quartz|quartz|用岩石中常见的坚硬晶体和它的平整晶面记词。|一只手捧着一簇透明晶体，几根晶柱带尖端。|用伸出的几根透明尖柱辨认这簇石英，把对应的英文记成 quartz。|illustration
wharf|wharf|把词记在岸边可系船、能装卸货物的平台上。|渔船贴着木制长台停靠，岸上的人搬着装货的篮筐。|顺着货物从船上搬到长台的路线记 wharf，那是船靠岸装卸的码头。|illustration
uncalled-for|un · called- · for|called for 是情况所需，un- 否定，眼前根本用不上。|几个人在餐桌旁表情僵住，近处的人朝对面俯身张嘴。|假想一句没必要的指责让大家都不舒服，用 an uncalled-for remark 记无理且多余的话。|illustration
preoccupy|pre · occupy|pre 是预先，occupy 是占据，一件事先把脑里的空位坐满。|餐盘还放在眼前，女人托腮出神，脑中却画着一张办公桌。|人已上了餐桌，注意力还被工作占着，用 work continues to preoccupy her 记占据心思。|illustration
vouch|vouch|把它想成在人前为某个承诺或事实签名背书。|一人在面谈桌旁开口说话，还把拇指朝身旁的人抬起。|假想他说“我能保证她靠谱”，用 vouch for her 记替她的人品或能力担保。|illustration
jingle|jingle|把词音联想到几枚钥匙互碰的叮当声。|门边的人提着一串金属钥匙，钥匙互相靠在一起。|轻晃手腕后钥匙相互碰撞的清脆声，就可用 jingle 表示。|illustration
unify|uni · fy|uni 是一，-fy 是使成为，把几套合成一套。|草地上许多人手拉手围成一个闭合的大圆。|把各自分开的人连成一个整体，从 uni-（一）记 unify。|illustration
periodic|period · ic|period 是周期，-ic 描述隔一定阶段重复的。|喷头在花地旁喷出成扇形的水珠，园子的一片正在被浇。|想象定时器每隔同样长一段时间开启一次，从 period（间隔）记 periodic watering。|illustration
commonplace|common · place|common 是常见，place 是地方，想象走到许多地方都看得到。|车厢里有人扶着吊环、有人坐着读书，还有人低头看手机。|取每天通勤都可能见到的这几幕，用 commonplace 记平常、随处常见。|illustration
advantageous|advantage · ous|advantage 是优势，-ous 表示能带来这种好处。|摘果人借高木架够到高处的果子，地面的人伸手接。|同一棵树，站高一截就能多够到一些果实，从 advantage（优势）记 advantageous。|illustration
merciful|merci · ful|merci 提示 mercy，y 变 i，-ful 形容愿意宽恕。|草地上的小兔向远处跑，打开笼子的人还伸着手。|设想人选择放它回草地，从 mercy（怜悯）记这个宽仁的举动 merciful。|illustration
orthodox|ortho · dox|ortho 联想正，dox 联想信仰，首字母大写时把词和东正教相连。|一位披着金红色长袍的人站在圆顶教堂里，墙上有成列的圣像。|从金色圣像和教堂礼袍记大写 Orthodox（东正教的），卡片词形是 orthodox。|illustration
preacher|preach · er|preach 是布道，-er 指进行布道的人。|有人站在教堂木讲台上抬手讲话，台下是面朝他的听众。|把站台上 preach（讲道）的人记作 preacher。|illustration
stationary|station · ary|station 是站点，-ary 描述待在原位置没有移动。|自行车在路上经过，一旁绿色汽车停着，车轮前还放了止轮块。|汽车停在同一点没有移动，用 a stationary car 记静止不动。|illustration
inclined|in · clin · ed|clin 提示倾斜，-ed 联想想法已朝一边倾。|一桌食物中有水果和蛋糕，拿盘子的人把手伸向水果。|面对两种选择时，手先朝水果去，用 be inclined to choose fruit 记更倾向某个选项。|illustration
sovereignty|sovereign · ty|sovereign 联想最高统治权，-ty 将这种权力变成名词。|一艘挂旗的船载着人驶过海面，两侧有冰山。|设想船靠岸后，人们讨论哪一国家对土地有最高管辖权，用这个问题记 sovereignty（主权）。|illustration
simulate|simul · ate|simul 联想相似，-ate 是使出现，把真实情况用模型重现。|有人坐在操纵台前，宽大的屏幕显示从空中看到的山谷。|用屏幕和操纵台做出飞越山谷的体验，用 simulate a flight 记模拟飞行。|illustration
indent|in · dent|in 是向里，dent 联想凹陷，把行首往里凹一小格。|几排图案块排在桌面上，猫爪碰着上方一排较靠里的方块。|把每排方块想成一行字，第一格朝里挪一点，就是 indent the first line。|illustration
ideology|ideo · logy|ideo 是观念，-logy 联想有联系的一整套观念。|几个人戴着相近颜色的眼镜，围看中央透明球内的小城。|把眼镜想成一套影响大家如何看城市、如何判断它该怎样运作的观念，用 ideology 记意识形态。|illustration
taboo|taboo|把词记成群体规则上圈出的不能碰、不能谈的区域。|几个人围桌吃饭，一人正讲话，其他人的表情像是吃惊。|设想他忽然提起大家公认不该在饭桌谈的事，用 a taboo topic 记禁忌话题。|illustration
fortify|fort · ify|fort 是堡垒，-ify 是使变成，让保护更牢靠。|几个人在浪打过来的岸墙上搬放大沙袋。|沿着浪与墙的交界想象新添的一排沙袋抵挡冲击，用 fortify the seawall 记加固。|illustration
trench|trench|想象在地面上挖出一道深长窄沟。|工人旁有一条笔直而深的土沟，底部放着一段管道。|想象工人一路挖开地面让管子躺进去，用 trench 记这种长沟。|illustration
incinerator|in · ciner · at · or|ciner 是灰，-ator 是设备，放进去后经燃烧变灰。|传送带把废物送进大炉子，炉窗能看见火。|跟着废物进去直到被火烧掉，这种烧废物的设备叫 incinerator。|illustration
supreme|suprem · e|suprem 联想最上层，把权位推到再无更高一格。|戴冠的人坐在台阶顶端，下面的人沿红毯两边低头。|把王座的位置连到权力的最高一层，用 supreme authority 记最高权力。|illustration
boldness|bold · ness|bold 是大胆，-ness 把敢做的品质说出来。|有人从侧幕走进聚光灯，幕边几个人还在探头看。|用迈出幕布、大步走向观众的这一步记 boldness（大胆）。|illustration
analytic|ana · lyt · ic|lyt 联想拆开，ana 联想逐层，-ic 描述善于分析。|研究者对着羽毛和其他标本，用放大镜单独看手中的一件。|把一桌资料分门别类再逐件细看，从 analyze（分析）记 an analytic approach。|illustration
discrepancy|dis · crep · ancy|dis 是分开，crep 联想声音不合拍，记理应对上的两项没对上。|桌上左右摆着两箱样子不同的水果，中间的人皱眉拿它们作比较。|若一箱该装和另一箱一样的品种，却摆出不同的果子，核对出来的差异就是 discrepancy。|illustration
amplification|ampl · ific · ation|ampl 是扩大，-ification 是使其变大的过程。|户外歌手拿着话筒站在两只大音箱之间，听众散坐在远处。|声音从小话筒送到大音箱，后排也能听到，从 amplify 记声音放大 amplification。|illustration
precedence|pre · ced · ence|pre 在前，ced 是走，-ence 指可以走在前面的地位。|交叉路口的车辆排队停住，画面横向有一辆救护车先过。|设想因救人紧急，它比普通车辆先过路口，用 take precedence 记优先通行。|illustration
resonance|re · son · ance|son 是声音，re 联想回响，延伸到感受与别人互相应和。|老人并坐在沙发上听后面的人弹吉他，面前桌上立着旧照片。|想象旋律碰到照片里的往事，听者心里也跟着有回应，用 emotional resonance 记情感共鸣。|illustration
apologetic|apolog · etic|apolog 提示 apology 道歉，-etic 描述说话时带出的歉意。|茶杯倒在客厅桌上，站着的人拿着布低头看坐着的人。|设想她把茶弄洒后，一边想擦干一边道歉，从 apology 记 an apologetic look。|illustration
stoop|stoop|把两个 o 想成头和肩往下落成弧。|有人由腰部弯下去，把手伸向桌下地板上的小球。|膝盖没蹲到底、上身已往地面垂过去，用 stoop to pick it up 记弯腰去捡。|illustration
postmortem|post · mortem|post 是之后，mortem 指死亡，检查在死亡之后进行。|摆着医疗器具的房间里，白衣人员站在盖着白布的台旁。|把检查放在死亡之后，从 post-（之后）记对死因等做的 postmortem。|illustration
certify|cert · ify|cert 是确定，-ify 是使得到确认，把查到的事实正式写出来。|制服人员检查打开的烤箱，旁边桌上摆着印章和文件。|设想验过合格才在纸上盖章，用 certify that it is safe 记正式出具证明。|illustration
heighten|height · en|height 是高度，-en 是使变成，把程度再往上抬。|孩子趴近一个系着彩带的大盒子，大人正在解盒子上的带子。|带子越快拆完孩子越期待，用 heighten anticipation 记“让期待变得更强”。|illustration
advocate|ad · voc · ate|ad 是朝向，voc 是声音，-ate 表示发声去支持一个主张。|有人举着小树苗向众人展示，好几个围观者也举起手。|假想他公开呼吁给社区多种树，用 advocate planting more trees 记提倡某种做法。|illustration
tigress|tigr · ess|tigr 提示 tiger，-ess 在这里指雌性。|成年老虎侧卧在草地上，几只虎崽挨着它肚子。|看到挨着的虎崽，就想到这只成年虎是母虎，从 tiger 加雌性词尾联想到 tigress。|illustration
aptitude|apt · itude|apt 是合适，-itude 指状态，像某种本事天然合手。|孩子捏出一只立体的泥猫，旁边的大人看着成品合起双手。|假想他刚接触陶艺就捏出清晰的造型，用 an aptitude for sculpture 记天生擅长某事。|illustration
humiliate|humili · ate|humili 联想把人压低，-ate 是使人感到难堪。|一个孩子低头站在翻倒的杯子前，另几个孩子指着他大笑。|把私下的小失误变成当众被指笑，从他的站姿体会 humiliate 是使人丢脸。|illustration
scrutiny|scrut · iny|scrut 联想仔细搜寻，想象放大镜沿各处走一遍。|有人把小宝石举到灯下，用眼前的放大镜细看它。|假想她逐面检查宝石有没有裂纹，用 under close scrutiny 记受到仔细审查。|illustration
amphibian|amphi · bi · an|amphi 是两边，bi 联想生命，-an 指这一类动物。|一只蛙蹲在水和陆地交界处，周围同时有陆岸和浮叶。|把池塘与岸边这两个生活环境记在一起，用这只蛙认识 amphibian。|illustration
reinforcement|re · in · force · ment|force 是力，re 联想再，-ment 指再添一层力量的举措。|两个人搬木支架，把长斜撑抵在一面老石墙上。|在已立好的墙外再加支撑，从 reinforce（加固）记到这道 reinforcement。|illustration
fabricate|fabric · ate|fabric 联想织布，-ate 指把假的话织成像真的一样。|碎掉的花瓶在地上，孩子伸手指猫，猫坐在碎片旁。|若他明知花瓶是自己打的，却临时编出猫撞翻的故事，这就叫 fabricate a story。|illustration
sorrowful|sorrow · ful|sorrow 是悲伤，-ful 表示充满。|一人独站站台，头微微低下，背后的列车沿铁轨远去。|假想刚送别了亲人，盯着远去的车才觉出心里的 sorrow（悲伤），对应的形容词是 sorrowful。|illustration
overextend|over · ex · tend|over 是过头，extend 是伸展，像把橡皮筋拉超过能承受的份量。|有人仰身抱着高过头顶的一堆箱子，几件东西正掉下来。|搬两件没事，一次全揽却超出能力，用 overextend yourself 记让自己承担过多。|illustration
sportsmanship|sports · man · ship|sports 是体育，-ship 联想到比赛中应有的风度。|比赛跑道上，一名选手停下来伸手扶起倒地的对手。|想争名次也先公平友善地对待对手，用 sportsmanship 记这样的体育精神。|illustration
deviation|de · vi · ation|vi 联想道路，de 是离开，-ation 指离开原线的距离或动作。|林间的路径直向里面，另一条小道从旁边拐向水边。|设想沿原路线走时转拐到岸边，从 deviate（偏离）记 departure from the route 这个 deviation。|illustration
optics|opt · ics|opt 联想视觉与光，-ics 指学科。|一束光穿过三角棱镜后，在白墙上分成几种颜色。|沿光线看到它经棱镜改方向、分颜色，用 optics 记研究光的领域。|illustration
snowbound|snow · bound|snow 是雪，bound 联想被绑住，出入口被雪封死。|木屋门口的人停在台阶上，厚雪把门外的路埋得看不见。|想象门能打开但雪太深出不去，从 snow＋bound（受困的）记 snowbound。|illustration
oversight|over · sight|sight 是看，over 联想视线从问题上越过去而没停住。|背包客正跨出门，打包好的餐盒还在桌沿。|设想她忙着看时间而忘记把午饭放进包，这一时漏掉的事就是 oversight。|illustration
kerosene|kerosene|用老式灯里盛着油、灯芯浸在里面来记。|窗边的玻璃灯油壶里有液体，上方的灯芯在罩内燃烧。|顺着灯芯往下找到供它燃烧的灯油，用 kerosene 记煤油。|illustration
temporal|tempor · al|tempor 是时间，-al 表示相关。|几张照片并排摆在桌上，树木分别处于枯枝、长叶和变色的状态。|把同处景色按一年里的先后来排，用 temporal order 记时间顺序。|illustration
redundant|redund · ant|redund 联想多得漫出来，-ant 表示在系统里已经用不着。|手机和音箱摆在桌上，两者已分开使用，旁边还有一卷线。|假想它们用蓝牙就能连好，多拿来的线成了 redundant cable，记多余的。|illustration
righteous|right · eous|right 是正当，-eous 形容坚持自己认为正确的道德准则。|两人在路上面对面交谈，其中一人抬掌解释，另一人把手放到胸口。|假想年轻人捡到物品后原样归还，用 a righteous act 记合乎正义的正直举动。|illustration
lenient|leni · ent|leni 联想温和放松，-ent 描述处罚等相对宽松。|背书包的学生走进教室，老师没有挡他，而是挥手示意。|想象迟到本可记过，老师只让他入座，用 lenient 记处罚宽大。|illustration
oblong|ob · long|long 是长，记作一边拉长的形状。|三明治装在一个比宽度长很多的木盒里，边上还有圆盘。|对比圆盘和拉长的木盒，用 oblong 记明显比宽度长的长形外廓。|illustration
jeopardise|jeopard · ise|jeopard 提示 jeopardy 危险，-ise 让对象落进风险里。|装水的杯子正往打开的笔记本电脑旁倾，手已往回缩。|设想水一泼就会让电脑和文件处于危险中，用 jeopardise the laptop 记危及。|illustration
disentangle|dis · en · tangle|tangle 是缠成团，dis- 把缠住的方向反过来。|两只手分别捏着细链和耳机线，中间还缠成一团。|一段段把相缠的线退回去，从 entangle（缠住）加 dis-（解除）记 disentangle。|illustration
indignant|in · dign · ant|dign 联想尊严，-ant 表示这种情绪，受到不公时心里不服。|队伍里穿红裙的人朝前面的人抬起手，表情像在质问。|设想她发现有人插队，因为觉得不公平而生气，用 indignant 记这种愤愤不平。|illustration
deficient|de · fic · ient|de 表示欠缺，fic 联想做足，后缀描述没有达到所需量。|两盆植株一大一小，小的叶片黄且下垂。|设想小盆土壤缺少足够的养分，用 soil deficient in nutrients 记“缺乏某物的”。|illustration
finicky|finick · y|联想别人觉得够好，他对最细小部分还要挑。|桌上好多碟菜，吃饭的人却低头逐颗盯着盘里的小青豆。|想象挑到每颗豆子都要过关才肯吃，用 a finicky eater 记过分挑食。|illustration
flick|flick|把声音想成指尖啪地弹出一下。|女人用指尖弹向手边一点碎屑，画面还标出了飞走的轨迹。|把手指快速屈伸、碎屑一下被弹开的动作记成 flick。|illustration
literate|liter · ate|liter 是文字，-ate 在此描述会运用文字的状态。|桌边的人翻开书独自阅读，手边还放着另外的书。|用能独立看懂书页的本领记 literate（有读写能力的）。|illustration
watertight|water · tight|water 是水，tight 是紧，缝紧到水也钻不过去。|湖上的透明壳里有台相机，水就在壳外，壳内仍然清楚。|缝隙封得足够紧，连 water 都进不去，能保护相机的壳叫 watertight case。|illustration
embryo|embryo|把词配给尚未长成完整形态的发育初期个体。|研究人员把一个透明样本举到灯下，里面有蜷着的小形体。|把目光放到还在早期发育、轮廓刚可辨认的形体上，记 embryo。|illustration
misrepresent|mis · re · present|mis 是错误，represent 是呈现，把事实呈现成另一副样子。|推介者举着明亮宽敞的房屋图片，身后的实际房间却很窄。|本来该 represent 实际房间，却拿更宽的图来误导，用 mis-（错误地）记 misrepresent。|illustration
miser|miser|把它记成坐在钱堆前连必要开支也舍不得付的人。|炉边的人紧紧搂着装满硬币的袋子，脸贴着袋口。|设想他只肯把钱攥在怀里，连自己的取暖钱都舍不得花，用 miser 记吝啬鬼。|illustration
oxidize|oxid · ize|oxid 提示 oxide 氧化物，-ize 指使之氧化。|同一只苹果有一边已经变褐，另一边的切面还比较白。|想象新切面继续接触空气、慢慢变褐，用 oxidize 记物质发生氧化。|illustration
compute|com · pute|com 是一起，pute 联想算，几项数放在一起运算。|有人按着计算器，桌上零件已按大小分成几列。|假想先数出每列个数，再用计算器算出总和，用 compute 记计算一个结果。|illustration
rouse|rouse|把词与一阵响声把人从睡眠中拉出相连。|一个人从床边弯下腰，伸手到被子里还躺着的人身边。|把轻拍肩膀后人从睡梦里醒来的变化记成 rouse someone from sleep。|illustration
subsidize|sub · sid · ize|sub 联想从下面托，-ize 指提供支持，用钱托低成本。|公交车门边，一位乘客递出卡片，驾驶员也伸手接过来。|设想车资只收乘客一部分，其余由政府出钱补足，用 subsidize public transport 记补贴公共交通。|illustration
obligate|ob · lig · ate|lig 是绑，-ate 是使，规则像绳把行动和责任绑住。|桌上摊着合同，有一只手被链子扣在桌边，手边放着钱。|把链子看成签约后必须履行的约束，用 a contract can obligate you to pay 记“使有义务”。|illustration
chronic|chron · ic|chron 是时间，-ic 描述一种情况拖了较长时间。|一位老人坐着按膝盖，凳边还有支护用品。|设想这样的膝疼已经反复几个月，用 chronic pain 记持续已久或反复发作的疼痛。|illustration
secluded|se · clud · ed|se 联想分离，clud 联想关闭，-ed 描述被隔在热闹处之外。|小木屋藏在树林和草丛深处，前面是一条偏僻的小溪。|目光越过一层层树才找到屋子，用 a secluded cottage 记远离人群的住所。|illustration
dissatisfy|dis · satis · fy|satisfy 是使满意，dis- 使效果往反面去。|餐桌上的客人皱眉低头看菜，服务员弯腰来听他说话。|想象菜上错了，没有达到顾客期望，从 satisfy 前加 dis- 记 dissatisfy。|illustration
deduction|de · duct · ion|duct 是引导，de 联想从前提出发，-ion 指领出的结论。|脚印从地毯边一直走到帘子下，孩子俯身顺着脚印找。|若脚印止在帘子前且没有走出的印子，就推想来者在帘后，这个按线索推出的结论叫 deduction。|illustration
equilibrium|equi · libr · ium|equi 是相等，libr 联想秤，-ium 表示两边盘子一样高。|吊饰两侧挂着不同形状的物件，最上方的横杆仍维持在平衡位置。|设想不同重量通过挂的位置互相抵消，横杆稳定下来的状态就是 equilibrium。|illustration
monumental|monument · al|monument 是纪念碑，-al 联想规模好比巨型碑体。|巨石拱门远高于地面，在它两边施工的起重机显得细小。|把如此高大的拱门联成一座 monument（纪念建筑），用 monumental 形容体量巨大。|illustration
ply|ply|把它记成同一条线来回走许多趟。|两艘相似的渡船在港湾中航行，远处还看得见两岸建筑。|想象船每天按同一条线路往返两岸，用 ferries ply the route 记定期往返。|illustration
fidelity|fidel · ity|fidel 是忠实，-ity 表示保持原样或守诺的性质。|在花叶装饰下，穿婚服的两个人相向握手。|想象许下承诺之后还一直守着承诺，用 fidelity 记对伴侣的忠诚。|illustration
curt|curt|把回答想成被突然剪短，连礼貌缓冲都省掉。|柜台前的人抬手询问，柜台后的人只抬起一掌，脸转向别处。|假想她一句“No”就转开脸，用 a curt reply 记简短而失礼的回答。|illustration
cock|cock|用天刚亮就站在围栏上打鸣来记雄鸟义。|一只红冠、长翘尾羽的鸡站在围栏最上面。|用鸡冠和高翘的大尾认出公鸡 cock。|illustration
repertoire|repertoire|把它记成演员随时能拿来演的节目单，不限这一次。|歌手和钢琴伴奏者在画中央，四周一圈小画面里是不同装扮和演出场景。|把一圈画面想成歌手上台时能拿出的全部节目，这套可演曲目就是 repertoire。|illustration
deflection|de · flect · ion|de 联想离开，flect 是弯，-ion 指转离原方向。|球员伸脚，足球旁的线条从原来的路径拐向球门一侧。|目光顺着球的路线拐一下，抓住碰过之后偏离原方向的 deflection。|illustration
blunder|blunder|联想一步笨拙的误踩连带碰翻一整排东西。|做点心的人把大罐里的白色粉粒往碗里倒，自己却张大了嘴。|设想拿错罐倒了许多盐，整碗料都得重做，用 a blunder 记这种粗心大错。|illustration
devaluation|de · valu · ation|de 向下，valu 是价值，-ation 指价值下调。|天平一侧是堆起的金色硬币，另一侧放着不一样的货币，一个人在观察它们。|设想原先这堆本币能换更多外币，现在官方把汇率调低，用 devaluation 记货币贬值。|illustration
oscillate|oscill · ate|oscill 联想小幅来回摆，-ate 表示做这个动作。|悬着的球画出了从红到蓝的几处位置，最下方还有一个居中位置。|目光跟球越过中点，再从另一侧摆回来，用 oscillate 记反复摆动。|illustration
integral|integr · al|integr 是完整，-al 描述少了它就拼不完整的。|自行车旁的人提着卸下的长链条，车就停在他身边。|少了链条，蹬脚踏也传不到车轮，用 integral to the bike 记不可缺的一部分。|illustration
contemplate|contempl · ate|contempl 联想凝神看，-ate 引申为认真在脑中盘算。|一个人坐在湖边岩石上托腮，面前是平静的水和映在里面的山。|把看湖的片刻留给同一个问题，慢慢权衡后才作决定，用 contemplate 记认真考虑。|illustration
baffle|baffle|把问题想成一道挡板，想法走过去就被拦住。|桌边的人抓着两块形状不同的木件，皱眉摸头，台面还散着更多木件。|想象他试了几回也弄不清两块怎么对上，用 the puzzle can baffle him 记“把人难住”。|illustration
longing|long · ing|long 有渴望义，-ing 让这种念头绵延很久。|孩子站在面包店外，双手贴近身前，望着窗内的奶油蛋糕。|隔着玻璃久久望着想要却还拿不到的东西，这股渴望就是 longing。|illustration
mobilize|mobil · ize|mobil 提示 mobile 可动，-ize 表示让人员资源动起来。|户外聚来了许多人，有的搬桶，有的把东西装进桌上的容器。|设想原本分散的人响应号召一起做事，用 mobilize volunteers 记动员志愿者。|illustration
snag|snag|先记勾住衣袖的小尖头，再联想到意外绊住计划的事。|推车行经石面，前面的小轮停在一道裂缝处，篮里还装着盆花。|好好的一趟路被一条意料外的缝绊住，用 hit a snag 记遇到意外障碍。|illustration
superiority|super · ior · ity|super 是上方，-ior 用于比较，-ity 指站在更高一档的优势。|两台相机对着同一间房，左屏的图像比右屏清晰。|让两台拍同一间房再比细节，用这份看得出的成像优势记 superiority。|illustration
oath|oath|把它放到郑重举手宣誓的画面里。|法庭里一人举右手，旁边是穿法袍的人和听众。|把举手想成在开口作证前郑重承诺说真话，用 take an oath 记宣誓。|illustration
drop-off|drop- · off|drop 是下降，off 联想从原来高度落下来。|传送带进料处堆满盒子，往右走盒子却越来越少。|沿带子每段数一数盒子，后段明显变少，用 a drop-off in output 记产量下降。|illustration
rosy|ros · y|ros 提示 rose 玫瑰，去掉 e 接 -y，像花瓣那样红润。|孩子在雪地里戴着厚帽和手套，脸颊有明显的粉红色。|从 rose 的花瓣颜色联想到寒风里的粉红脸蛋，用 rosy cheeks 记玫瑰色的脸颊。|illustration
ridicule|ridicul · e|ridicul 提示 ridiculous，记把人当作笑柄而不是一起开心。|戴尖帽的孩子垂着头，另两个孩子在旁边指着笑。|用指指点点的笑声和低下去的头记 ridicule，指拿别人开涮的嘲笑。|illustration
dimensional|di · mens · ion · al|mens 联想测量，dimension 指方向维度，-al 表示相关。|工人用卡尺夹住金属圆件，台上排着其他工件。|把卡尺读出的直径当作 dimension（尺寸），由此记 dimensional checks 是核对尺寸。|illustration
depreciation|de · preci · ation|de 是向下，preci 联想 price 价值，-ation 指账面价值逐期下降。|两辆车各配了一堆硬币，旧车前只剩几枚，新车那边叠得更高。|想象车随使用年限增加而越来越不值钱，用 depreciation 记这种价值折减。|illustration
climactic|climact · ic|climact 提示 climax 高潮，-ic 标出情节最紧张的那一刻。|舞台中央舞者跃起，其他演员的动作交汇在她身边，台下坐满观众。|把所有舞步推到这次腾跃才到最激烈的一刻，从 climax 记 climactic scene。|illustration
bona fide|bona fide|把 bona 联想善，fide 是信实，记经过核实而真诚可信。|有人拿放大镜细看彩绘瓷瓶，另一人站在桌旁等结论。|若核验年代、材质之后确认瓷瓶确为真品，就用 a bona fide antique 记货真价实的古董。|illustration
assassination|assassin · ation|assassin 是暗杀者，-ation 指实施的事件。|王座前倒着一名穿华服的人，两名卫兵在旁制住另一人。|把场面想成一次针对掌权者的预谋杀害，用 assassination 记暗杀这一事件。|illustration
gloom|gloom|把 oo 想成两扇窗都透不进多少光。|烛光只照亮箱子的一角，石阶和房间深处仍一片昏暗。|目光从有限的烛光移向阴暗的台阶，记 the gloom 是光照不足的昏暗环境。|illustration
sewer|sewer|把它配给街面下送走污水的管网。|剖面画出街道底下的圆管，管内有水流，梯子通向地面。|从街面沿梯子钻到排走污水的大管里，这条地下管道就是 sewer。|illustration
displeasure|dis · pleas · ure|pleas 联想 pleasure 愉快，dis- 把高兴转成不悦。|客人看着端上来的菜皱眉抱臂，服务员俯身在桌边。|看到期待落空后把双臂一抱，从 pleasure（愉快）加 dis- 记不悦 displeasure。|illustration
financier|financ · ier|financ 提示 finance 金融，-ier 指安排资金的人。|桌上摆着待建项目的模型，有个人在会议上打开一只装满钱的手提箱。|设想他为建造项目筹来资金，从 finance（融资）记到负责这类资金安排的 financier。|illustration
contaminate|contamin · ate|contamin 联想混入外来杂质，-ate 指让原本洁净的东西受影响。|一只木桶横倒在溪边，流出的深色液体混进水里。|从桶口顺着黑水流到整条溪，用 contaminate the stream 记让原本干净的水受污染。|illustration
envision|en · vision|vision 是脑中画面，en 是使出现，把未来想出来。|手持图纸的人站在空地外，想象框里却已出现建好的绿树庭院。|设想未来的庭院已经能在心里看见，从 vision 联想到动词 envision。|illustration
foretell|fore · tell|fore 是提前，tell 是说，在事情来到前先说出结果。|占卜者盯着水晶球，球里像有一艘航行中的船。|让球中船影变成她提前说出的未来场景，从 fore-（事先）＋ tell（说）记 foretell。|illustration
testify|test · ify|test 联想见证核实，-ify 是行动，把亲见的事说给法庭。|法庭一侧，证人坐在独立的小席位上向大家讲话，旁边有人面对她听。|想象证人正式讲出亲眼所见的事，用 testify in court 记出庭作证。|illustration
proofreading|proof · read · ing|proof 是校样，read 是读，-ing 指读校样去找错。|桌前的人一手拿放大镜看纸页，另一手拿笔准备在页上标记。|把文稿发布前从头检查一遍，看到错字就在纸上圈出来，用 proofreading 记校对。|illustration
communicative|communicat · ive|communicat 提示 communicate，-ive 表示倾向主动沟通。|餐桌上一个孩子边说边张开双手，另一个托腮看着他。|用乐意开口表达、把话同人分享的孩子，把 communicate 记到 communicative。|illustration
null|null|想象本可生效的项目，法律效力栏却被写成零。|法官在桌前抬起手掌，两个人面对着摊开的文件。|想象法官裁定这份协议没有法律效力，用 the agreement is null 记无效。|illustration
lawful|law · ful|law 是法律，-ful 表示行为合乎它。|女人在专用车架上锁自行车，制服人员站在近旁。|设想按规定把车停在指定处，用 law（法律）记 lawful（合法的）。|illustration
snobbish|snob · bish|snob 是势利者，接 -ish 双写 b，形容据身份高低待人。|一人拿着普通手包站在门外，另一位盛装来客站在门边，门口的人朝外伸手。|设想主人因衣着和身份对来客另眼相看，用 snobbish behavior 记势利的做派。|illustration
endeavor|endeavor|联想目标还有很远，人仍用尽力气往前走。|做陶器的人弯着腰，把双手放在旋转的陶轮中心整形。|想象手劲一变就得耐心再调，记 endeavor to shape the pot 是努力把陶坯做成形。|illustration
solitary|solit · ary|solit 联想 solo 一个人，-ary 表示独自。|山湖边只坐着一个背包客，周围是空旷的斜坡和松林。|用湖岸这一位独坐的人记 a solitary figure，表达单独一人。|illustration
ample|ample|想象容器足够用，装完所需还留有余量。|两人坐在野餐毯上，面前铺开几盘菜、水果和大篮子。|两个人吃，这一整毯仍有余，用 ample food 记充足有余的食物。|illustration
provocation|pro · voc · ation|voc 联想呼喊，pro 联想向前，故意挑动他人的反应。|一个孩子把手伸到另一个孩子肩头旁，女孩皱眉扭身。|设想那一下是故意做给对方看、想惹她发火的，这个动作就是 provocation。|illustration
reiterate|re · iter · ate|re 是再次，iter 也是重复，-ate 把要点再说一遍。|几个人围着建筑模型，站着的人弯腰指回同一个位置。|想象讨论偏开以后，他指回模型重复强调刚才那一点，用 reiterate 记重申。|illustration
notwithstanding|not · with · standing|站着的困难仍在那里，后面的事照样成立。|雨点打满湖边，一人撑着红伞继续跨过积水。|用 notwithstanding the rain, she carried on，把没能阻止前行的雨记进“尽管”。|illustration
dishonorable|dis · honor · able|honor 是荣誉，dis- 表示失去，想象荣誉牌被取下来。|桌游桌边，有人趁旁边的人转头时把手往棋盘中央伸。|假想这只手在偷偷多拿棋子，从 honor（荣誉）记背着别人作弊很 dishonorable。|illustration
meticulous|meticulous|把整词记成连最后一个小数位也要认真核对。|戴单眼放大镜的修表人用镊子挪一个小齿轮，桌面散着许多细小零件。|每一颗齿轮都要辨认、对准、放稳，用 a meticulous watchmaker 记极细致的人。|illustration
fluorescent|fluor · escent|fluor 提示荧光，-escent 描述受到照射便发光的状态。|梯子上的人抬手调整天花板下发亮的长灯管。|用这支发光的长管记 fluorescent light（荧光灯），把 fluorescent 和灯管的光联系起来。|illustration
tertiary|terti · ary|terti 是第三阶段，-ary 指属于它，教育阶梯走到中学以后。|校园前的石阶上，有几个人穿着毕业袍，手里拿着卷起的证书。|顺着小学、中学往后数到他们毕业的大学阶段，用 tertiary education 记高等教育。|illustration
concur|con · cur|con 是一起，cur 是跑，双方想法跑向同一个结果。|人们围着建筑模型坐下，发言的人站着指模型，几个听众朝她看。|想象有人听完方案点头说“I concur”，记意见走到一起，表示同意。|illustration
protracted|pro · tract · ed|pro 向前，tract 是拉，-ed 表示事情被长长拉开。|月亮已经在窗外，会议桌上的纸和杯子都没收，几人仍坐在原处。|设想谈判从白天拖到深夜仍没谈完，用 a protracted meeting 记拖得很久。|illustration
stagnation|stagn · ation|stagn 联想积水不流，-ation 指过程停止往前。|传送带上停着一排容器，几名工人站在旁边没有继续操作。|让本该流动的生产线卡住，看不到进展，用 stagnation 记停滞。|illustration
afflict|af · flict|flict 联想打击，af 指朝向，困难落到对象身上。|有人坐在沙发上用纸巾擦鼻，桌上已堆着用过的纸巾。|见到一张张纸巾便想起反复发作的不适，用 allergies afflict her 记过敏一直使她受折磨。|illustration
fulfillment|fulfill · ment|fulfill 是实现，-ment 指实现之后感觉内心填满。|陶艺师把刚做成的碗托到眼前，工作台还摆着用过的泥和工具。|从一团泥做到能捧起一只碗，亲手完成有意义的事带来的充实感就是 fulfillment。|illustration
stationer|station · er|station 提示 stationery，-er 指卖这类办公学习用品的人。|店员在柜台上拿着本子，前面排着笔和几摞纸本。|眼睛扫过 stationery（文具），再抬头看卖这些本子和笔的人，便记住 stationer。|illustration
microbe|micro · be|micro 是微小，be 联想生物，记放大后才看得见的生命。|观察者俯身看显微镜，旁边的放大画面出现许多小点和杆状物。|用 micro-（微小）记需要放大才能看见的小生物，每一只都可叫 a microbe。|illustration
steamer|steam · er|steam 是蒸汽，-er 指借蒸汽做饭的工具。|厨房里掀开的竹笼飘出白汽，里面排着几个圆包子。|水烧出的 steam 从下面穿上来蒸熟包子，这套用蒸汽做饭的器具叫 steamer。|illustration
twilight|twi · light|light 是光，twi 联想两界之间，白天和夜晚交接时的一点光。|树影几乎全黑，湖边的地平线还带一线橙光，月牙已经升起。|抓住天色将暗、余光还没退尽的这段时光，用 twilight 记暮色。|illustration
entrant|entr · ant|entr 提示 enter 进入，-ant 指报名进入比赛的人。|几名运动员伏身站在跑道起点，举旗的人就在旁边。|从 enter a race（报名参赛）想到名单上每一名来跑的人都是 an entrant。|illustration
cardinal|cardin · al|cardin 联想门轴，-al 形容其他决定都围它转。|有一排立柱撑着顶梁，正中的蓝色大柱比周围几根显眼。|借最醒目的中柱记重要性排在首位，用 a cardinal principle 记首要原则。|illustration
fallacy|fallac · y|fallac 联想错误，记表面有说服力、实际站不住的判断。|旅人蹲在沙地边伸手去够看似有水的蓝色区域。|假如那片水其实是蜃景，“看起来有水，所以可喝”的推理就犯了 fallacy。|illustration
funnel|funnel|把它画成上方大口接住、下端细口送出。|油被倒进宽口的橙色器具，再从窄嘴进了玻璃瓶。|沿油的路线从宽口到细口，用 funnel 记帮液体灌进窄口瓶的漏斗。|illustration
cutting|cut · ting|cut 是切，接 -ing 双写 t，借割痛皮肉记话语伤人。|男人举着叉子皱眉看蛋糕，做蛋糕的人站在身边低着头。|假想他开口说了一句像刀划过去一样伤人的话，从 cut 记 a cutting remark。|illustration
procure|pro · cure|联想资源还在别处，主动设法把它弄到手。|修理工从一箱包装里拿出齿轮，桌上有一台拆开的机器。|想象为了修机器专门四处找来这枚难买的配件，用 procure a spare part 记设法取得。|illustration
feeble|feeble|把一盏电量将尽的小灯想成虚弱的信号。|老人靠着枕头坐在床上，两只手一起捧着一只小杯。|想象手上没太多力，连端杯都要用两手，用 feeble 记身体虚弱。|illustration
deadlock|dead · lock|dead 联想完全停住，lock 是锁，两边谁也不能把锁拨开。|分坐桌子两边的人各自转脸，桌中央的纸还摊着。|想象两边谁也不让、文件一直签不了，用 deadlock 记谈判卡死的局面。|illustration
capillary|capill · ary|capill 联想毛发一样细，-ary 描述极细的管。|组织剖面里有一条细血管，红细胞顺着管内排开。|想象血液进入细小到仅容血细胞依次通过的血管，用 capillary 记毛细血管。|illustration
maiden|maiden|在 maiden voyage 中记「第一次」，像新船的第一次出门。|挂着彩旗的新船来到水边，岸上的人一起朝它挥手。|设想这艘船第一次出海，用 maiden voyage 记首航，maiden 就是首次的。|illustration
prosecution|prosecut · ion|prosecut 提示 prosecute 刑事起诉，-ion 指案件被提起并检控。|法庭里一人站着向高台陈述，其他人在座位上听。|设想站着的人代表控方提出刑事指控，用 the prosecution 记控方，也记提出并推进刑事起诉的过程。|illustration
liberal|liber · al|liber 是自由，-al 描述愿给不同观点留空间。|有人穿着颜色混搭的衣服在镜子前展示，身边的人看着她笑。|假想家人愿意让她自由选择打扮，用 a liberal attitude 记对不同做法宽容开明。|illustration
conceive|con · ceive|con 是一起，ceive 联想拿到，把零散想法在脑里合成新方案。|有人站在空地上，远处浮着白色的建筑轮廓。|眼前什么也没建，脑中已想出一栋建筑，用 conceive a design 记构思。|illustration
laborious|labor · ious|labor 是劳作，-ious 描述须投入许多时间和力气。|女人坐在凳上刮墙面，地上散满已经刮下的碎片。|墙这么大，只能一点点刮，从 labor（劳动）记需要长时间辛苦做的 laborious。|illustration
clarity|clar · ity|clar 是清楚，-ity 指能看懂或听懂的程度。|她一手托着毛线团，一手将一根线从团中拉直。|把乱线抽出一条能看清的主线，再联想到把杂乱信息讲 clear，得到的就是 clarity。|illustration
indebted|in · debt · ed|debt 是欠债，-ed 描述有亏欠，引申成欠人一份情。|戴头盔的人在单车旁与拿工具的人握手，工具箱就在门边。|假想店主帮她修好车，这一握手表示对帮助心存感谢，用 I’m indebted to you 来记。|illustration
din|din|用很多声音叠到一起、耳边一片响来记短词。|车、施工设备和摊位挤在一条路上，路中央的人用手捂耳朵。|把车声、工地声和叫卖声叠成一片，吵得捂耳的噪声就是 din。|illustration
telecommunication|tele · communicat · ion|tele 是远，communicat 是交流，远处双方依然能互传信息。|隔着海的两个人都拿着手机，弧线经上方卫星连起两岸。|沿弧线从近岸连到远岸，从 tele-（远距离）和 communication（通信）记 telecommunication。|illustration
expenditure|ex · pend · iture|ex 是出去，pend 联想支付，-iture 指流出去的支出。|有人面对购物袋和食材按计算器，桌边还摆着一张单子。|想象她把刚买的每样东西的钱加起来，从 expend（花费）记这一笔 expenditure。|illustration
drudgery|drudg · ery|drudg 提示 drudge 做苦工，-ery 指整套重复费力的工作。|有人跪在地上用刷子刷瓷砖，旁边一排桶往后延伸。|刚刷完一块，后面还等着一整排，用 drudgery 记辛苦又单调的重复差事。|illustration
prosecutor|prosecut · or|prosecut 提示 prosecute，-or 指在法庭提出刑事指控的人。|法庭里有人站在被告席对面，把一张文件举给法官看。|让这张证据指向“依法提出指控”，从 prosecute 记代表控方出庭的人 prosecutor。|illustration
fluctuate|fluctu · ate|fluctu 联想海浪起伏，-ate 是变化动作。|市场秤后画着橙色曲线，在摊位上方忽高忽低。|把每个起伏当成一天的菜价，用 prices fluctuate 记反复升降。|illustration
observance|observ · ance|observ 提示 observe 也能指遵守，-ance 指照规则做这件事。|围裙里的人在备菜台旁先把手伸进水槽清洗。|若这是每次碰食物前必守的卫生规定，从 observe a rule（遵守）记 observance。|illustration
ironical|iron · ical|iron 提示 irony 反讽，表面一句话和真实意思相反。|盘里的食物已经烤黑，吃饭的人却朝着它竖拇指。|想象他说“烤得真好”，让眼前焦菜和口头赞美相撞，用 an ironical compliment 记反讽。|illustration
outward|out · ward|out 是外，-ward 指方向，把观察停在朝外的那一面。|舞台上的人双手交叠、站得很稳，观众只从前面看着她。|如果台上心里紧张，台下却只看见镇定，把观众能看见的一面记为 outward calm。|illustration
disperse|dis · perse|dis 是分开，联想原先聚成一团的点撒向四面。|剧院前的人散成若干小组，有人向左走、有人朝右走。|把散场前挤在门口的一团人顺着画里的不同方向分开，用 the crowd began to disperse 记散去。|illustration
fungus|fung · us|fung 提示真菌，把蘑菇、霉菌等收进这一类。|倒木长着一层层橙色扇状菌盖，边缘从树干伸出。|借这些从腐木上长出来的伞片，认出这种生物是 fungus（真菌）。|illustration
premise|pre · mise|pre 是在前，mise 联想放，把一个前提先摆在推理起点。|积木塔用一块宽木块垫底，有人正往塔顶再放一块。|把底部当成论证的起始前提：底座一撤，上面的结论就失去支撑，借此记 premise。|illustration
purity|pur · ity|pur 提示 pure 纯，-ity 指纯到什么程度。|研究人员一手举着一管清澈的样品，另一手拿着颜色较杂的罐。|用实际检测确认清澈样品是否混有别的物质，从 pure（纯的）记 purity（纯度）。|illustration
autonomy|auto · nomy|auto 是自己，nomy 提示规则，规则可以自己决定。|一人独自驾驶小船，船的位置已离开两侧岸边。|想象航线、停靠和回程都由驾驶者自己决定，用 autonomy 记自主决定的权利。|illustration
know-how|know- · how|know 是知道，how 是怎么做，重点在真正会操作。|师傅伸手调整架起来的车轮，徒弟凑近看他怎样做。|跟着师傅学会哪一处该拨、哪一处该拧，靠实践积累的门道就是 know-how。|illustration
brisk|brisk|用走路步点干脆、速度又快的样子记。|一个人沿湖边小路走，手臂前后摆，步子跨得很开。|看不用跑也走得又爽快又快，用 a brisk walk 记轻快地走。|illustration
polymer|poly · mer|poly 是多，mer 是单元，许多小单元接成长链。|实验人员举起一层透明薄膜，旁边画着相连的分子模型。|把薄膜里的材料想成许多小单元重复连接，从 poly-（多）记 polymer（聚合物）。|illustration
idiomatic|idiom · atic|idiom 是习用说法，-atic 形容符合当地语言习惯。|谈话的人之间画着几块可以扣合的拼图块。|像拼图块按合适方式相扣，把词按母语者惯用方式搭起来，比如 make a mistake，就是 idiomatic English。|illustration
supersede|super · sede|super 联想在上，sede 是坐，新安排接过旧安排的位置。|新的平板显示器已经放在桌上，箱里装着更笨重的旧显示器。|从旧屏退到纸箱、新屏接手工作，用 the new monitor will supersede the old one 记取而代之。|illustration
census|cens · us|cens 联想人数登记，记把某地区的人整体点数一遍。|一个拿着记录工具的人站在门口，面前是屋里的一家老少。|设想他按地址逐户登记有几人，用 a population census 记人口普查。|illustration
nickel|nickel|把它和元素符号 Ni 及合金标签相连。|实验人员用镊子举起一小块银色金属，台面放着一盘金属样件。|把镊子里的小片当作牌号已确认的镍样品，用这个金属样片记 nickel。|illustration
infringement|infring · e · ment|infringe 是侵犯，-ment 指越过规则或他人权利边界的一件事。|市集上相邻两家摆着图样相似的商品，其中一人拿起样品比较。|若一家的画作被另一家擅自复制用于商品，侵犯版权就是 copyright infringement。|illustration
astronomical|astro · nom · ic · al|astro 是星，astronomic 关联天文，借太空距离记异常大的数字。|天平一端托着一座小房子，另一端是高高一座硬币堆。|设想买房的钱多到要堆成一座小山，用 an astronomical price 记高得惊人的数字。|illustration
disreputable|dis · reput · able|reputable 是名声好的，dis- 否定。|摊主俯在秤前招呼顾客，旁边有人表情怀疑地看向他的秤。|假想这摊因缺斤少两在市集出了坏名声，用 a disreputable dealer 记名声不好的商贩。|illustration
vicious|vici · ous|vici 联想 vice 恶行，-ous 表示带有恶意或凶猛性质。|铁栅里一只狗压低身子，咧嘴露出牙齿。|把露牙还向前逼近的凶猛神情记成 vicious。|illustration
agonize|agon · ize|agon 联想强烈的挣扎，-ize 指陷入这种痛苦思考。|旅行箱敞开，衣服散在地上，坐在旁边的人用双手抱头。|设想她为了选带哪些东西迟迟不能下决定，用 agonize over what to pack 记苦苦思索。|illustration
propulsion|pro · puls · ion|pro 向前，puls 是推，-ion 是把东西往前送的力量。|快艇向前冲，在船尾留下长长的白色水迹。|看船尾把水向后推出，船就获得向前的推力，从 propel（推进）记 propulsion。|illustration
harmonious|harmon · ious|harmon 提示 harmony，-ious 形容不同部分相配。|树荫下一家人围桌吃饭，孩子在旁边跑，大人互相递着东西。|用大人相互照应、孩子安心玩耍的一幕记 a harmonious family。|illustration
generic|gener · ic|gener 提示类属，-ic 指用于整类而非专属于某一款。|柜台最前面排着外形相同的一排白杯，没画出商标。|用这些没有专属样式或牌子的杯子记 generic（通用的、无特定品牌的）。|illustration
aural|aur · al|aur 提示耳，-al 表示相关。|钢琴旁的人戴着耳机，闭着嘴专心听。|把琴声从耳机送到耳朵这条路线记成 aural，表示与听觉有关。|illustration
locomotive|loco · mot · ive|loco 联想位置，mot 是移动，-ive 描述让列车移动的那件设备。|车头冒出一长串白烟，带着后面多节车厢沿铁路前行。|眼睛越过车厢去找带动整列车的车头，用 locomotive 记机车。|illustration
mock|mock|把词和故意模仿别人的说话方式来取笑相连。|几个孩子在笑，一个孩子夸张地比划着前面低头孩子的动作。|想象他故意学对方的姿势再逗伙伴笑，用 mock someone 记取笑。|illustration
exertion|exert · ion|exert 是施力，-ion 是为做事用出的精力。|背大包的人拄着两根登山杖，弯腰沿陡坡往上走。|把脚蹬坡和双手撑杆用的力气合起来，从 exert effort 记 exertion（用力）。|illustration
genocide|geno · cide|geno 指群体，cide 指杀灭，记针对受保护群体存心实施毁灭的行为。|一人跪在由几块开裂石像组成的纪念碑前，脚边摆着花。|把那些开裂人像想成纪念因针对其群体而被灭绝的人，用 genocide 记对民族等群体实施的灭绝。|illustration
fallible|fall · ible|fall 借「跌错」记失误，-ible 表示可能。|棋手伸手挪棋子，另一只手扶额；对面的人盯着棋局。|好棋手也可能一时走错，用 even a good player is fallible 记人人都有犯错的可能。|illustration
transact|trans · act|trans 表示往来，act 是行动，两边把一笔事办成。|柜台两侧，店员递出纸盒，顾客手里拿着票据或钱款。|把交货和付钱算成一桩办完的买卖，用 transact business 记办理交易。|illustration
consolidate|con · solid · ate|con 是合到一起，solid 是牢固，-ate 表示使变成。|工人跪在木平台下，正用工具固定一根立柱与底部。|设想松动的连接拧牢后整个平台更稳，从 solid 记巩固叫 consolidate。|illustration
manure|manure|把词和农田中用来增加养分的腐熟粪肥连起来。|园丁从手推车旁铲出一团深色物料，把它撒到田里。|把车中的粪肥想成养分被撒回地里，用 spread manure 记施粪肥。|illustration
verge|verge|把它画成道路最外头的一条狭边。|盛水的玻璃杯悬在桌角，底已经探出桌面。|把最后托住杯子的一线边缘记作 verge，再用 on the verge of falling 记眼看要落下。|illustration
optimal|optim · al|optim 提示最好，-al 描述给定条件下最适宜的点。|园丁把盆栽摆在有日光、墙上还有水龙头的角落。|假想她比较过光和供水后选出最适合生长的位置，用 optimal conditions 记最适条件。|illustration
resolutely|resolute · ly|resolute 是坚定，-ly 表示决定已下、行动不轻易动摇。|背包客迎着风往陡坡上迈步，长发向后飘。|风越往下吹，脚仍坚定地往上迈，从 resolute（坚定的）记 resolutely。|illustration
upkeep|up · keep|keep 是保持，up 联想让设备维持在可用水准。|有人蹲在院门边涂刷门柱，脚边摆着漆桶和工具。|想象每隔一阵就要补漆、修门以保持好用，这类日常保养叫 upkeep。|illustration
haunt|haunt|借「幽灵反复出现」记一个念头总回到脑中。|女人夜里坐在床上托腮，头旁的回忆画面里有摔碎的花瓶。|设想事情已经过去，碎花瓶的画面却一次次闯进脑海，用 haunt her 记萦绕不去。|illustration
comprise|com · prise|com 是一起，prise 联想拿住，大范围把组成部分收在里面。|礼盒打开分成三格，里面是肥皂、瓶装用品和叠好的毛巾。|说 the set comprises soap, a bottle and a towel，借整盒包含的物件记原形 comprise。|illustration
royalty|royal · ty|royal 是王室的，-ty 联想这一家人作为一个群体。|戴着冠的两个人披着礼服走在红毯上，周围的人向他们行礼。|顺着众人的视线找到戴冠的一对，从 royal（王室的）记这些王室成员 royalty。|illustration
perish|perish|联想严寒过去后，原先的生命已经消失。|田地里一层白霜盖着发黑的枝叶，有人蹲下来摸它们。|设想这批植物没能熬过霜冻，用 plants may perish in the frost 记因严寒死去。|illustration
transferable|trans · fer · able|trans 是跨过去，fer 是带，-able 指可以带到另一处。|入口处来客把一张小纸片递给另一个人，门边有人等着验看。|若入场凭证交给别人后仍能使用，从 transfer（转给）记 a transferable ticket。|illustration
vice|vice|把它记成知道是坏习惯，却仍屡次重复的行为。|桌上盒中的巧克力已经少了几块，旁边堆着揉皱的包装纸，有人还伸手去拿。|设想她明知老是忍不住吃太多，还常常去拿，用 a small vice 记自己难戒的小坏习惯。|illustration
airway|air · way|air 是空气，way 是道路，空气进出肺部要经过它。|人体剖面中蓝线从口鼻一路经过喉和气管进入肺。|跟着 air 走过的 way 到肺，记 airway 就是呼吸道。|illustration
compel|com · pel|pel 是推，com 加强，把人用力推去做不得不做的事。|雨水落进野餐地的水洼，一群人弯身跑向有顶的地方。|设想本打算继续野餐，暴雨却迫使大家离开，用 rain can compel them to leave 记“迫使”。|illustration
displace|dis · place|place 是原来的位置，dis- 使离开。|洪水漫到房屋周围，几个人拎包在水中向救援艇靠近。|本来待在自己的 place，洪水却使他们离开家，用 floods displace families 记迫使搬离。|illustration
lure|lure|把它想成放在眼前的一样好处，把人一步步引过来。|门口蹲着的人把一小块食物伸向鼠，鼠停在外面的台阶上。|假想用食物把胆小的鼠吸引到门内，用 lure it closer 记引诱靠近。|illustration
cruiser|cruis · er|cruis 提示 cruise 游航，-er 指用来巡游的船。|码头边有一艘带窗舱的小艇，几个人站在甲板上。|想象人靠它沿水湾慢慢 cruise、看景，用 cabin cruiser 记这种带舱游艇。|illustration
lieutenant|lieu · tenant|lieu 是位置，tenant 联想暂代某个位置，记作一个军官级别。|制服人员站在军用卡车边，其中一人抬手指示搬运方向。|把指挥这一小队的人想成陆军中尉，用 lieutenant 记这个军衔。|illustration
accumulation|accumul · ation|accumul 提示 accumulate，-ation 指一点一点攒出的量。|溪边倒木间挂住许多瓶子和树枝，下游水里还漂着瓶子。|每逢流水又带来一件，就卡在先前那堆上，从 accumulate 记到 accumulation。|illustration
prophecy|prophec · y|prophec 提示 prophet 预言者，记成预先说出的那句话。|占卜者俯身看玻璃球，球里映出一座带雪的城镇。|把球中画面想成她对这座城未来的预告，用 prophecy 记预言。|illustration
swift|swift|借同名雨燕记轻而快的动作。|有人跨出一大步，伸手赶在杯子掉地前去接。|杯子从手边落下只给她一瞬反应，用 a swift move 记迅速的一个动作。|illustration
doctrine|doctr · ine|doctr 提示教导，-ine 联想长期讲授并作为准则的内容。|老师坐在山湖边中央开口讲，几名听众围成一圈。|设想他在教一套门徒遵循的信念，用 doctrine 记成体系的教义。|illustration
elevate|elev · ate|elev 提示高举，-ate 是使向上。|坐着的男人把腿伸出来，护士把几层靠垫堆到脚下。|沿靠垫从椅座一层层加高，看腿怎样被抬高，用 elevate the leg 记抬高。|illustration
tranquil|tranquil|把整词放到湖面几乎没有波纹的一刻。|湖面平滑如镜，远山边有薄雾，一个人静坐在石上。|把没有波纹的湖面和长时间的静坐合在一起，用 a tranquil morning 记宁静。|illustration
thrive|thrive|联想向光和空间充分伸展的发展状态。|温室里的花盆长满了绿叶，种植者提着工具来查看。|设想水、热和光都适合，植株便长成满屋旺盛的叶子，用 plants thrive 记茁壮生长。|illustration
stimulus|stimul · us|stimul 联想刺激了反应，-us 在此指引出反应的因素。|练小提琴的人看着面前的谱，旁边桌上还摆着一座奖杯。|假想过去赢来的奖杯鼓励她今天继续练，用 the trophy is a stimulus to practise 记促进行动的刺激因素。|illustration
deft|deft|把短词和手指动作快又准确连起来。|厨师一手把饼皮抛到空中，另一手还在照管台上的下一张。|把抛起再稳稳接住的熟练手法记成 deft。|illustration
culminate|culmin · ate|culmin 联想顶处，-ate 让整段过程最后到达最高点。|几位演出者在最后一起排成一列鞠躬，舞台下面是满场观众。|想象经过独奏和合奏，演出最终 culminate in a curtain call，记以某个最后场面达到高潮或结束。|illustration
touchy|touch · y|touch 是碰，-y 是带这种反应，一说到某点就像触碰了痛处。|厨师站在餐桌边抱着双臂，坐着的顾客抬头与他说话。|假想只说一句菜太咸他就板起脸，用 touchy about criticism 记对批评很容易生气。|illustration
workmanship|work · man · ship|work 是制作，man 是人，-ship 指成品体现的手艺。|木工正在抹平木柜表面，柜门重复着整齐的雕纹。|从平整台面和合齐花纹看出这柜子的做工，用 fine workmanship 记精良做工。|illustration
marshal|marshal|把词配给负责人把散在各处的人和物集中安排。|有人站在户外物资旁指挥，身边的人和一排工具都分开摆好。|设想他把人分组并给各组配上物资，用 marshal people and supplies 记组织和调集。|illustration
pharmaceutical|pharmaceut · ic · al|pharmaceut 提示药物，后缀说明属于药品或制药领域。|实验人员拿着小片样品，台面上摆着装药的瓶子和显微镜。|把样品从检测到准备做成药品的工作记进 pharmaceutical research（制药研究）。|illustration
bleak|bleak|用寒天、空村和没灯的窗户记那种灰暗感。|枯黄的庄稼压低了一大片，乌云下的农人提着空篮。|空篮和蔫倒的田让人对收成难乐观，用 a bleak outlook 记暗淡的前景。|illustration
weary|weary|想象走了很长一段路，膝盖开始觉得沉。|徒步者坐在大旅行包旁休息，身体弯向膝盖。|想象走了整天才卸下沉包，把拖着疲惫身体到这儿的感觉记成 weary。|illustration
mantle|mantle|借披风围在外面的画面记覆盖层。|白雪连续盖过小路、石头和灌木，原来的表面露不出来。|把一整层雪看成披在地上的外衣，用 a mantle of snow 记覆盖层。|illustration
ceremonial|ceremon · i · al|ceremon 提示 ceremony 仪式，-ial 形容用于正式仪式。|穿正式长袍的人站在拉起的红丝带前，旁边有观礼来宾。|用剪彩这种按正式步骤举行的 ceremony 记 ceremonial（仪式用的）。|illustration
lunar|lun · ar|lun 是月，-ar 表示与月有关。|宇航员踩在满布环形坑的地面上，身后有蓝色地球悬在黑空中。|从能望见整个地球的这片月球地面，记 lunar surface 是月面。|illustration
administer|ad · minister|minister 联想掌理事务，ad 表示面向，把事项管起来并执行。|大厅里一人整理桌上的纸和盒子，旁边有来办事的人排着。|假想她负责让登记、核对和发放都按次序进行，用 administer a programme 记管理和执行一项事务。|illustration
combustion|com · bust · ion|bust 联想点燃后的燃烧，-ion 表示过程。|黑炉子里火焰包围着木柴，烟从炉管向上走。|从木柴受热起火到持续放热，炉膛里发生的燃烧过程就是 combustion。|illustration
nameless|name · less|name 是姓名，-less 是没有或没给出。|一只手把装着面包和果蔬的篮子放在深色门外。|想象收篮人找不到署名，也不知道谁送的，用 nameless donor 记 name 加 -less 得到“无名”。|illustration
catastrophe|cata · strophe|cata 联想向下，strophe 联想突然转折，整体一下跌到灾难中。|镇上的水已经淹过房门，有人把被困者拉上船。|整个街区都要乘船撤离，用这种严重改变许多人生活的灾难记 catastrophe。|illustration
wreath|wreath|把词画成花与枝叶绕合的一圈。|女人把一圈带绿叶和小花的装饰挂上木门。|眼睛沿着枝叶绕一整圈，记挂在门上的环形花饰叫 wreath。|illustration
legible|leg · ible|leg 联想读，-ible 表示可以，字能辨清就能读。|雪地上有一串轮廓清楚的小兽爪印，一直延伸到远处。|从清楚到能辨认的印迹联想到手写字也能一眼读清，用 legible handwriting 记字迹可辨。|illustration
gracious|graci · ous|graci 提示 grace，-ous 描述待人有礼和宽厚。|门口来客还穿着外套，屋主微笑伸手接过他手上的衣物。|刚进门就被温和体贴地招待，用 a gracious host 记亲切有礼的主人。|illustration
seaman|sea · man|sea 是海，man 是人，在海上船舶工作的人。|穿黄雨衣的人在浪打上来的甲板上抓住粗绳。|从 sea（海）想到在这片海上做甲板工作的人，记住 seaman（海员）。|illustration
arduous|ardu · ous|ardu 联想陡坡，-ous 描述走起来相当艰难。|背大包的徒步者弯腰往上爬，前面满是大块碎石和陡坡。|想象上坡的每一步都要找落脚点，还得坚持很久，用 an arduous climb 记艰苦费力的攀登。|illustration
expressly|express · ly|express 是明确表明，-ly 是把话直明地定下来。|孩子伸手向冒汽的锅，旁边的大人举掌让他停。|想象大人明明白白说“别碰锅”，用 she expressly told him not to touch it 记明确说出。|illustration
supposition|sup · posit · ion|posit 是放，联想先把一个未核实的想法放到推理桌上。|女人仔细看陶罐，头顶的想象画面里有狗和散落的碎块。|她只看到破损就猜狗闯了祸，这个还没有证实的推测叫 supposition。|illustration
thermal|therm · al|therm 是热，-al 表示与热量相关。|手持设备的屏幕上人身呈红黄，周围的房间呈蓝色。|沿颜色的冷暖差看设备读出的热量，用 thermal image 记热成像中的 thermal。|illustration
differentiate|differ · enti · ate|differ 是不同，-ate 指把差别识别出来。|拿望远镜的人面前，两只相似的小鸟分别栖在树枝上。|用胸前颜色或翅纹找出 difference，借 differentiate between two birds 记辨别二者。|illustration
sluggish|slugg · ish|slugg 联想 slug 蛞蝓，-ish 描述像它一样慢。|女人垂着肩和头，在沙发旁拖着步子。|想象平常两步能走到，今天拖了许久才到，用 sluggish 记迟缓、没精神。|illustration
embroider|em · broider|broider 联想装饰缝线，em 联想把图案加在上面。|绣绷里的布上已有红花和绿叶，手里的针正在花边落下。|顺着针穿过布留下的一小段彩线看花纹如何成形，用 embroider a flower 记绣花。|illustration
papercut|paper · cut|paper 是纸，cut 是剪，留下剪成的图样。|两手举着剪出来的红色蝴蝶，桌上有剪刀和镂空的纸。|从红纸上剪出翅形和空洞，就得到这样一件 papercut。|illustration
homogeneous|homo · gene · ous|homo 是一样，gene 联想种类，-ous 描述各部分一致。|勺子提起时红酱顺着勺边流下，碗里也都是相近的色泽。|假设酱汁搅匀到哪处舀一勺都相似，从 homo-（相同）记 homogeneous mixture。|illustration
morality|moral · ity|moral 是道德的，-ity 指判断正误的规范。|一个人在湖边把小包递回给另一人，对方露出惊喜的样子。|设想他捡到钱包后选择交还，从 moral（道德的）记支撑这种选择的 morality。|illustration
uncap|un · cap|cap 是盖，un- 把动作反向。|手指捏着瓶盖往上拿，下面的绿色瓶口已露出螺纹。|从 cap（瓶盖）跟到盖子被取下的那一步，用 uncap the bottle 记打开瓶盖。|illustration
consensus|con · sens · us|con 是共同，sens 是感受或判断，结论终于合到一起。|几个人围着桌上的规划模型讨论，目光都落在中间的方案上。|假想讨论到最后大家都认可桌上的同一版方案，这份共同意见叫 consensus。|illustration
mistress|mistress|放在关系的语境里记这一义项，指婚外女伴。|男人俯身和坐着的女人亲密交谈，桌边和墙上都摆着合照。|假想合照里的婚姻关系仍在，这段在婚姻之外的关系里的情人可称 mistress。|illustration
hideous|hide · ous|借 hide「躲开」联想看了觉得太丑而想移开目光。|客厅里有一把混着多种亮色和花纹的椅子，旁边的人惊得退开。|借这把椅子让人第一眼想移开视线的反应，用 hideous 记难看得惊人。|illustration
ammonia|ammonia|把词和化学标识 NH₃ 与刺激性气味相连。|球棍模型里一个蓝球连三个白球，旁边有一只盛气体的玻璃容器。|记住一氮连三氢的 NH₃ 模型，就能从图中认出氨 ammonia。|illustration
erection|erect · ion|erect 是竖起，-ion 指搭建竖立的过程。|起重机的吊钩牵起一根钢柱，工人在下面扶着柱脚。|跟着钢柱由平躺移到站直，从 erect（架起）记 the erection of a steel structure。|illustration
allegiance|allegi · ance|allegi 联想把属于自己的支持交给一方，-ance 表示忠诚。|披红斗篷的人单膝跪在王座前，戴冠的人坐在高处。|设想跪下的人承诺效忠君主，用 pledge allegiance 记郑重宣誓效忠。|illustration
fatigue|fatigue|把它联想成工作太久后电量见底。|徒步者卸下大包坐在木凳边，弯腰撑着腿。|想象爬过好几段山路后连站都累，用 fatigue 记长时间用力后的疲劳。|illustration
outlandish|out · land · ish|out 是外，land 是地，-ish 像，古怪到仿佛从陌生地方来。|有人戴着比头大许多的菠萝造型帽，周围的宾客都看过来。|用这顶在普通聚会里格外离奇的帽子记 an outlandish outfit。|illustration
explanatory|explan · atory|explan 提示 explain，-atory 描述起说明作用的。|教师举着切面模型，孩子们也能对照桌上的植物图。|假想旁边的图把花瓣里面的结构解释清楚，从 explain 记 explanatory diagram。|illustration
commence|commence|把词记成正式倒计时终点亮起的开始提示。|指挥站在乐团前举起指挥棒，乐手们已经准备就位。|等指挥棒第一次挥下，演奏才正式开始，用 the concert will commence 记正式开始。|illustration
rhetoric|rhetor · ic|rhetor 联想演说家，-ic 在此记只修饰话语却无落实。|穿西服的人在岸上大幅挥手讲话，工人们面前的石桥还断着。|假想宏大的话讲了半天，断桥却始终没人修，用 empty rhetoric 记空洞辞令。|illustration
pretext|pre · text|pre 是在前，text 联想说法，把一句理由摆到真正动机前挡住。|聚会中一人侧身朝门外走，一手抬向耳边，沙发旁的人还坐着。|设想他假称得接电话，其实只是想离开，用 a pretext for leaving 记离场的借口。|illustration
pounce|pounce|把它与猫伏低后一下跃向目标的动作相连。|猫从草地跃起，前爪已经伸向前方的小物件。|从蹲伏想象到猛然跳过去一抓，用 pounce on it 记突然扑向目标。|illustration
pioneering|pioneer · ing|pioneer 是开路先行的人，-ing 形容在前面开路的。|围观者凑到桌前，看一只机械手把花举到瓶子上方。|设想这是团队率先试出来的一种新操作，从 pioneer（开辟者）记 pioneering work。|illustration
undertaking|under · tak · ing|undertak 提示 undertake 承担，-ing 指接下的大事。|高大的木框架下有多名工人、脚手架和一叠叠建材。|把盖起整栋房子看成他们接手并要完成的大任务，从 undertake 记 undertaking。|illustration
neutralize|neutral · ize|neutral 是中性或不偏，-ize 指使原有作用减掉。|两人分别从车的两头向中间推，木车还在同一处。|假设两股力大小相同、方向相反，一边抵消另一边，用 neutralize 记让作用变没。|illustration
aspiration|aspir · ation|aspir 联想渴望，-ation 指长期想抵达的方向。|孩子朝停在地上的螺旋桨飞机看，有人正爬向驾驶舱。|想象孩子也希望有一天能坐到驾驶位，用 an aspiration to fly 记长远志向。|illustration
conception|con · cept · ion|con 一起，cept 是拿住，-ion 指把零散想法抓成的一幅图。|孩子蹲在空庭院，想象框里同一片地方已经摆进花草和步道。|还没有动工，脑中已形成花园的初步概念，用 her conception of the garden 来记。|illustration
conscientiously|conscientious · ly|conscientious 联想尽责，-ly 描述没人监督也按要求做的方式。|修车人蹲在自行车前处理车轮，工具排在手边，孩子在旁等。|假想他装好还再次检查螺丝和车轮，因为对使用者负责，从 conscience（良心）联系 conscientiously。|illustration
faction|faction|把它记成大组织内部为同一主张抱成一队的人。|大桌周围坐着许多人，其中几位凑在一起低声说话。|假想大团体里有一小群人坚持同一套意见，便形成一个 faction（派别）。|illustration
aboriginal|ab · origin · al|origin 是起源，ab 联想从，-al 描述从很早起就在当地。|一位老人和孩子在河边坐着编制篮筐，身旁摆着几件编织物。|借长辈带晚辈延续的手艺认识 aboriginal traditions，指当地原住民的传统。|illustration
offset|off · set|off 是离开，set 是放，联想放另一份重量抵掉过去那份。|天平一侧有一摞物品，另一侧有人正加上金色砝码。|在一侧增加重量来抵消另一侧造成的倾斜，用 offset a loss 迁移到抵消损失。|illustration
arable|ar · able|ar 联想耕地，-able 是可以，记适合用来种庄稼的地。|田里土壤翻成平整的垄，一株株幼苗已经种下。|沿田垄看到土既能耕又能长作物，用 arable land 记可耕种的土地。|illustration
truce|truce|想象交战双方先把钟按停一段时间。|两名穿军装的人在瓦砾和车辆之间伸手握住彼此。|假想双方约好先停止交战，用 agree to a truce 记达成停战协议。|illustration
exuberant|exuber · ant|exuber 联想向外冒出来，-ant 形容热情盛得溢出。|孩子张开双臂跳起来，旁边小狗也四脚离地。|从扑面而来的蹦跳和笑脸记 exuberant，形容旺盛到藏不住的快乐。|illustration
oxide|oxid · e|oxid 连接 oxygen 的线索，记某元素与氧形成的化合物。|台面摆着一小盘红褐色粉末，旁边是两种颜色相接的球模型。|把红褐色粉末想成铁与氧结合后的物质，用 iron oxide 记铁的氧化物。|illustration
inscribe|in · scribe|in 是在上面写进去，scribe 是写，用刀笔留下字。|石匠一手拿锤、一手扶凿，正在一块石头上留下痕迹。|想象凿痕连成名字刻在石面，从 scribe（写）联想到 inscribe a name。|illustration
handicap|handicap|把它记成比赛还没开始，某一边已多背了一件东西。|跑道上只有一名选手背着很重的大包，其他人轻装跑步。|同一场跑步却额外背一包重量，用 a handicap 记让人处于劣势的条件。|illustration
generalization|general · iz · ation|general 是一般，-ization 指把若干具体例子说成普遍情况。|她只拿着一颗苹果，头顶的想象画面却是一整片挂果的果园。|如果尝了这一颗就说园里每颗都甜，便从个别推到整体，做了一个 generalization。|illustration
transplant|trans · plant|trans 是跨到别处，plant 是栽植，把已长着的东西搬去另一处继续生长。|园丁捧着连土的根团，把一株小苗安放到新挖的穴里。|用 trans-（移到另一处）＋ plant 记 transplant，沿用在医学上就是把器官或组织移植到别处。|illustration
uphold|up · hold|up 联想撑起来，hold 是托住，维持规则不被放倒。|一人把天平稳稳拿在中央，另一侧有人弯身靠近。|把天平持稳想成受到压力时仍维护公正，用 uphold the law 记维护法律。|illustration
expiration|ex · pir · ation|ex 向外，pir 联想呼气，-ation 指有效期吐完最后一口气。|店员在冷柜旁拿起包装，看手中另一个小标签。|设想她核对的是包装上“此日过后不再有效”的日期，用 expiration date 记到期日。|illustration
conformity|con · form · ity|con 是一起，form 是形式，-ity 指做法与同一标准对上。|一排人穿款式相近的灰外套，中间有一人穿鲜艳花衣。|先看整排人穿得同样，再看那个醒目的例外，从 conform（遵从）记到 conformity。|illustration
formality|formal · ity|formal 是正式，-ity 指按规定完成的那道手续。|女人坐在桌前签字，一旁的人拿着待办的文件。|假设双方早已谈妥，现在按程序补签，用 a legal formality 记法律上的例行手续。|illustration
tedious|tedi · ous|tedi 联想厌倦，-ous 描述长到叫人失去兴趣。|工人面对一整堆垫圈，托着脸把它们一批批分进托盘。|想象下一盘还得分完全一样的零件，用 a tedious job 记漫长重复而乏味。|illustration
outlay|out · lay|out 是向外，lay 是放，把钱为一个项目先摆出去。|有人隔着柜台递钱或票据，后面的工人正在空货架边忙。|假想她在为开店购置第一批用品付钱，用 initial outlay 记前期支出。|illustration
angular|angul · ar|angul 提示 angle 角，-ar 描述轮廓有尖角。|海边台面一边是尖棱锐角的雕塑，另一边是圆石球。|先看球的平滑轮廓，再移到雕塑突出的 angle（角），用 angular 记有棱角。|illustration
restock|re · stock|re 是再次，stock 是库存，把卖完的货再补进来。|店员从木箱取出罐子，伸手放到还空着的货架上。|用 re-（再）＋ stock（存货）记 restock the shelves，把卖空的货补回来。|illustration
feud|feud|把争执想成多年都没有合上的旧账本。|两个年长的人分站木栅两边，分别抱着手臂看对方。|假想两家隔着这道栅栏不和了许多年，用 a feud between neighbours 记邻里间长期争执。|illustration
potion|pot · ion|借 pot 容器联想瓶里装着的神奇液体。|穿星星袍的人把液体倒进容器，紫烟从里面冒出来。|把泛紫烟的液体想成喝了能产生魔法效果的药水，用 potion 记魔法药剂。|illustration
appraise|ap · praise|借 praise 好评联想鉴定时要先掂清价值，再作评价。|师傅把一个陶碗举起来端详，工作台还有几个类似的碗。|想象他转动小碗，看成色和瑕疵后评定价值，用 appraise a bowl 记评估。|illustration
tariff|tariff|把它记在货物跨过国界时的税费栏。|载着货物的车停在栏杆前，人员在岗亭旁交接单据。|假想这一车进口货在进关时要按类别纳税，用 an import tariff 记进口关税。|illustration
sarcastic|sarcast · ic|sarcast 提示 sarcasm 讽刺，-ic 形容说话带刺。|男人指着烤得很黑的蛋糕竖拇指，做蛋糕的人却皱眉。|把“烤得可真漂亮”想成对焦蛋糕的挖苦，用 a sarcastic comment 记讽刺的话。|illustration
devastating|devastat · ing|devastat 提示 devastate 严重摧毁，-ing 形容造成这种影响。|水漫过住宅和道路，折倒的树和碎木堵在岸边。|从倒树、进水到居民无法正常生活，用 a devastating flood 记破坏极重的洪水。|illustration
simultaneous|simult · aneous|simult 是同时，-aneous 描述两个动作落在同一刻。|两个人同时在泳池上方跃起，脚还都没碰到水。|把两个起跳设在同一拍，用 simultaneous jumps 记同时发生。|illustration
desolate|de · sol · ate|sol 联想孤独，-ate 描述四周空荡而少有人烟。|地表开裂，枯树旁只有一座残屋，四周没有人。|沿裂土走到空屋也见不到生机，用 desolate 记荒凉冷落。|illustration
rodent|rod · ent|rod 提示啃咬，-ent 指用不断生长的门齿啃东西的动物。|红松鼠蹲在石头上，前爪捧着坚果，嘴在啃外壳。|从用门牙啃开坚果这个动作认出松鼠所属的啮齿动物一类，英文叫 rodent。|illustration
normalization|normal · iz · ation|normal 是正常，-ization 指调整回正常状态的过程。|市场地面还积着水，有人在清扫落叶，摊位却已经继续营业。|对照积水未退与买卖回归日常，从 normal（正常）记灾后回归常态的 normalization。|illustration
consulate|consul · ate|consul 是领事，-ate 联想办理领事事务的地方。|带旅行箱的人到柜台递交护照，柜台后方挂着旗帜。|设想他在异国到这个办公地点找 consul 帮忙，从领事记到领事馆 consulate。|illustration
vainly|vain · ly|vain 在此是徒劳，-ly 表示付出却没得想要的结果。|女人使劲拉门把，身体都向后仰，门仍合着。|力气花了不少，门还是没拉开，用 tried vainly 记徒劳地尝试。|illustration
amputate|amput · ate|amput 联想切除，-ate 记在外科语境，指移除肢体部分。|医务人员对着人体腿部模型比划，小腿上方可以看到关节。|设想医生借模型解释必须通过手术切除无法保留的肢体，用 amputate 记医学上的截肢。|illustration
feasible|feas · ible|feas 联想做，-ible 是可以，方案能按眼下条件执行。|推独轮车的人来到水沟边，两岸已铺起一块能过车的木板。|想象量过宽度、试过承重，发现确实能推车过去，用 feasible 记现实中行得通。|illustration
rig|rig|把整词放在海上远远可见的高架钻井设备上。|海面上立着装了高塔和起重机的大平台，钢架扎在水中。|从高塔和下面支起的平台认出一整套海上钻井设备 offshore drilling rig。|illustration
erosion|eros · ion|eros 提示 erode，-ion 指一小块一小块被带走的过程。|海浪拍到陡崖底部，崖边的碎土和岩粒正往下掉。|想象浪一次次冲掉一小层，最后把崖磨掉一块，用 coastal erosion 记海岸侵蚀。|illustration
scornful|scorn · ful|scorn 是轻视，-ful 表示言行里满是轻蔑。|一人捧碗请对方看，另一人抱臂昂下巴，嘴角带着不屑。|从眼神和仰头的姿态体会 scorn（轻蔑），用 a scornful look 记轻蔑的目光。|illustration
disadvantageous|dis · advantage · ous|advantage 是优势，dis- 转成不利，-ous 描述带这种影响。|两名骑车人并行，一人走平路，另一人轮胎正陷在泥泞的窄路上。|同样蹬车，走泥路更费力也更慢，从 advantageous 加 dis- 记这种处境很 disadvantageous。|illustration
flaunt|flaunt|把词记成举高一样贵重东西，让全场都看到。|聚餐时一人抬高一件发光饰品，周围的客人纷纷转头。|想象他特地把新首饰放到人人看得见的位置，用 flaunt jewellery 记炫耀首饰。|illustration
robust|robust|配一张风吹不动、日晒雨淋仍然结实的椅子。|椅子上叠了很多花盆仍站得稳，旁边小凳却已经散架。|让坚固椅脚承担这堆盆的重量，用 a robust chair 记经得起使用的坚固物件。|illustration
tacit|tacit|想象嘴没有开口，双方却懂得对方同意。|孩子伸手去拿盘里的食物，大人在旁托腮微笑，没有阻止。|如果她没说“可以”，孩子却从微笑中得到许可，用 tacit approval 记默许。|illustration
solidify|solid · ify|solid 是固态，-ify 使变成。|液态巧克力还在碗里，模具旁已摆出几个定形的小块。|从可舀动的液体到剥模后能拿起的 solid（固体），用 solidify 记凝固。|illustration
crave|crave|把它记成即使忙别的，心还被一种需要反复牵走。|旅行者两手靠近碗沿，身体往一大碗冒汽的汤凑。|假想走累受冻后特别想喝这碗热汤，用 crave hot soup 记强烈地想要。|illustration
shriek|shriek|用很高很急、刺过嘈杂背景的一声来记。|洒水器突然喷出扇形水柱，女孩跳开并张大嘴。|想象这一下又尖又短的惊叫，用 shriek 记尖叫。|illustration
cripple|cripple|把它记成主要功能受重创，原本的正常活动几乎停了。|工厂的大转轮旁散着掉落的零件，附近的人停下来望着轮子。|假想这台关键机器一坏就让整条线几乎不能生产，用 cripple production 记严重削弱。|illustration
ultraviolet|ultra · violet|ultra 是超出，violet 是紫色，沿光谱向紫色外侧走。|暗处的研究者用发紫蓝光的灯照标本，标本显出彩色亮点。|把照出荧光的检测灯想成紫外灯，从 ultra-（超出）＋ violet（紫光）记 ultraviolet。|illustration
everlasting|ever · last · ing|ever 是永远，last 是持续，-ing 描述还不结束。|两位老人在树下并肩站着，树根在地面画成两个相连的环。|从相伴到老和没有明显起止的环，记 lasting forever 的 everlasting。|illustration
asylum|asylum|把它记在避风港的入口，外面有威胁，里面受保护。|提着箱子的大人带孩子走向开着的门，门内有人抬手接应。|设想一家人逃离迫害后请求安全居留，用 seek asylum 记寻求政治庇护。|illustration
parasite|para · site|para 联想身旁，site 联想吃住在宿主体内或体表。|放大镜在狗毛内照出一只附着皮肤的小虫。|想象虫靠吸宿主的血生存，这只依附别的生物取食的虫就是 parasite。|illustration
decompose|de · com · pose|compose 是组成，de 把它拆开，原先完整的物质逐步分解。|园丁拨开堆中的落叶，下面是颜色更深的碎叶和土。|想象完整的叶片逐渐碎化成腐殖物，用 leaves decompose 记落叶腐解。|illustration
colonialism|colon · ial · ism|colon 提示 colony，-ism 是政策或体制，记外部势力控制殖民地。|大帆船旁堆着装货木箱，岸上有背货的人和穿制服的人。|把港口贸易想进外来政权控制当地劳力和货物流向的背景，用 colonialism 记殖民主义。|illustration
meteorologist|meteoro · log · ist|meteoro 提示大气现象，log 是研究，-ist 是专业人员。|观测员看着屏幕上一圈圈旋转的云图，窗外也压着深云。|把屏幕数据和实地天气联系起来做预报的人，就是 meteorologist。|illustration
theatrical|theatr · ic · al|theatr 提示 theatre 剧场，后缀表示属于这个领域。|红帷幕拉开，舞者在灯光下把手脚伸得很开，台下黑压压都是观众。|用舞台上刻意放大的动作和神态记 theatrical gestures（戏剧化的姿态）。|illustration
agitation|agitat · ion|agitat 联想摇动，-ion 可指心像被摇得停不下来。|候机大厅有人坐着等，一位旅客却站起来握紧双手，箱子放在脚边。|想象她因等不到消息而坐立不安，用 agitation 记焦虑躁动的状态。|illustration
accrued|accru · ed|accru 提示 accrue 逐步积累，-ed 表示已经累计。|柜台上的硬币堆成几叠，旁边罐中也存着不少硬币。|想象每一天多出一点利息，慢慢叠成这些硬币，用 accrued interest 记已累积的利息。|illustration
vocal|voc · al|voc 是声音，-al 记愿意让别人听见自己的主张。|会议桌周围的人还坐着，站起来的女人举手张嘴，大家都看向她。|用她不把意见闷在心里的动作，从 voice（声音）联想 be vocal about your views。|illustration
elapse|e · lapse|e 联想离开，lapse 是流逝，时钟的刻度一格格走远。|座位旁的大沙漏里，上半部的沙已经有一部分落到下面。|眼看一粒粒沙落下就像一秒秒过去，用 minutes elapse 记时间流逝。|illustration
dishonour|dis · honour|honour 是荣誉，dis- 使名誉掉下去。|领奖人低头站在台上，颁奖者把手中的奖牌举起，其他人转开视线。|假想奖牌因违背规则而被收回，用 bring dishonour on the team 记给队伍带来耻辱。|illustration
ominous|omin · ous|omin 提示 omen 预兆，-ous 描述让人预感危险的。|帆船前方是压得很低的黑云，近处海浪已经翻白。|设想黑云和大浪是在预告更糟的天气，用 ominous clouds 记不祥的乌云。|illustration
overlap|over · lap|over 是盖在上，lap 联想叠边，两个区域交叠一块。|橙圆与蓝圆压住彼此的一部分，中间出现一块深色区域。|沿两个圆找到共同盖住的范围，用 these circles overlap 记它们部分重叠。|illustration
volatile|volat · ile|volat 联想飞动，-ile 联想容易，走势随时飞到另一处。|挂着不同物品的秤向一侧倾斜，还有人提着篮子改变两端重量。|假想篮里的货量稍变，价格就像秤盘一样大起大落，用 volatile prices 记价格不稳。|illustration
pertain|per · tain|tain 联想拿住，per 联想沿线追，把问题连回所属范围。|培养皿的放大画面上面连着两幅场景，一幅是河流，一幅是工厂。|设想化验结果用于追查工厂与河水之间的关系，用 the findings pertain to water quality 记“与……有关”。|illustration
filament|fila · ment|fila 联想线，-ment 指形成的细丝。|叶上的毛虫与旁边白茧之间，能看到一缕很细的白丝。|用很细、能从一端连到另一端的丝记 filament（细丝）。|illustration
impart|im · part|part 是一份，im 联想把知识分一份传给别人。|菜园里大人俯身演示怎么把小苗栽进土，孩子在旁边看。|大人把手上的种植诀窍传给孩子，用 impart a skill 记传授技能。|illustration
depreciate|de · preci · ate|de 是下降，preci 联想价值，-ate 表示使量改变。|两辆车旁各放了一堆硬币，右边较旧的车前只剩很少几枚。|想象同样一辆车开了几年后从左边的大堆变成右边的小堆，用 cars depreciate with age 记车辆掉价。|illustration
hereby|here · by|here 是这里，by 是借由，借这一份文书作正式表示。|台上人把证书递给站在面前的人，台下有人观看。|想象递证时说 I hereby declare you qualified，把“我特此宣布”连到这一次正式动作。|illustration
twinkle|twinkle|想象小亮点亮一回、暗一下又亮。|月牙边布满小星，几颗较亮的星画出了放射光。|想象远处的星光一明一暗交替，用 stars twinkle 记闪烁。|illustration
scarlet|scarlet|配一小块比深红更醒目的亮红色布来记。|椅背上披着一条鲜红围巾，旁边的灰外套使它更显眼。|让灰衣衬出这条围巾的亮红色，用 a scarlet scarf 记鲜红。|illustration
realm|realm|借王国的边界来记思想或活动的范围。|圆形画面内聚着星球、研究者和器材，圆外散着琴、书和家具。|把边线里面的一组物件看成科学所涵盖的世界，用 the realm of science 记科学领域。|illustration
gramophone|gramo · phone|gramo 联想记录，phone 是声音，读取唱片里留下的声音。|躺在地上的人面向一架放着唱片、装有大喇叭的机器。|沿着唱片找到旁边传出声音的大喇叭，用这台老式留声机记 gramophone。|illustration
swarm|swarm|把它想成许多小虫挤成一团会移动的云。|一大团蜜蜂绕着花枝和果实飞，树枝附近几乎排不开。|从一只变成密密飞聚的一群，用 a swarm of bees 记蜂群。|illustration
strive|strive|配给遇到阻力还一次次用力往前的动作。|跑者朝日光下的山脊上方跑，前面仍有很长一段碎石坡。|每一步都吃力还继续朝着顶端去，用 strive to reach the summit 记奋力争取实现目标。|illustration
yearn|yearn|把念头想成朝一个很久得不到的东西伸出去。|坐在床边的人紧抱照片，窗边搁着一只旅行箱。|设想照片上的人远在故乡，她长久想回去相见，用 yearn to see her family 记殷切渴望。|illustration
concede|con · cede|cede 是让出，联想在事实面前不得不让出一分。|两个烘焙者站在柜台后，一人把发黑的面包举给另一人看。|假想烤坏的一方嘴硬了一会儿，最后只好 concede that the bread was burnt，记不得不承认。|illustration
conversely|converse · ly|converse 联想相反面，-ly 表示从另一边看回去。|同款条纹布分别搭在两个阳台上，左边晒太阳，右边正在下雨。|日照下布会变干，conversely，淋雨后布会变湿，用同一块布的相反结果记“反过来”。|illustration
coherence|co · her · ence|co 是共同，her 联想黏住，-ence 指几段能顺畅连成整体。|女孩把拼块安进已经连成一条弯路的拼图里，周围还散着其他块。|拼上去的图案要与前后接得上，像一段话句句相接才有 coherence。|illustration
monarch|mon · arch|mon 是一个，arch 是统治，国家有一位君主。|戴冠的人坐在红毯上方的王座，侍从和来客分列两边。|整座宫廷仪式围着这一个坐在王座的人进行，把君主记成 monarch。|illustration
bypass|by · pass|by 联想在旁，pass 是经过，从旁边走避开中间。|公路沿山城的外围弯过，汽车没有驶进屋群之间。|从弯道看车如何绕开城中心，用 bypass the town 记绕行。|illustration
multitude|multi · tude|multi 是多，-tude 联想集合，许多对象聚在一起。|广场几乎被人群填满，人从前景一直排到教堂门口。|让视线逐渐拉远依然看见人，借 multi-（多）记 a multitude of people。|illustration
deceased|deceas · ed|deceas 提示 decease 去世，-ed 表示已经发生。|几个人围着放了遗像的桌子轻轻放下花束。|用放花纪念去世的人这一幕记 the deceased person（逝者）。|illustration
resentful|resent · ful|resent 是因受委屈而不满，-ful 表示满是这种感受。|桌前一人抱臂皱眉，只分到一点蛋糕，另一人面前是很高的一块。|假想他心里一直记着分得不公平，从 resent（怨恨）记 resentful。|illustration
radical|radic · al|radic 是根，-al 表示改到根部。|房子露出整副骨架，楼上楼下都有人施工。|与换一面墙的颜色相比，从框架起重做动到了基础，用 a radical change 记根本性的改变。|illustration
diversion|di · vers · ion|di 联想分开，vers 是转，-ion 指转到另一路。|挖掘机前的横栏挡住主路，汽车从旁边一条弯路绕过去。|沿车辆被引离主路的转弯，从 divert（改道）记 a traffic diversion。|illustration
tack|tack|把它想成帽大、杆短，用手能按进去的小钉。|小锤对准凳面边缘的一枚短钉，边上已钉好一圈。|看钉帽怎样把软布压紧在木头上，这枚大头短钉叫 tack。|illustration
reappraisal|re · apprais · al|re 是重新，apprais 提示 appraise 评价，-al 指再评一次。|有人用放大镜重新细看画架上的人物旧画。|设想第一次按普通画估价，这次重新辨认细节再定价值，从 re-＋ appraisal 记 reappraisal。|illustration
toad|toad|配上皮肤粗糙、有疙瘩的蹲坐身影来记。|一只褐色动物蹲在大叶子下，脸和背上有一粒粒鼓起的小疙瘩。|借这只蹲在陆地上、背部斑驳起粒的蟾蜍记 toad。|illustration
inflict|in · flict|flict 联想打击，in 联想落在身上，把伤害加在对象上。|大风吹歪了树，折枝正朝被压坏的木围栏落下。|顺着断枝找到被造成的破损，用 storms inflict damage 记使某物遭受损害。|illustration
duplicate|dupli · cate|dupli 提示双份，把原本只有一件的东西复制成两件。|锁匠在灯下拿着两把外形接近的钥匙比对。|假想一把按原钥匙的齿形复制，能开同一把锁的这一份就是 duplicate。|illustration
methodology|method · ology|method 是方法，-ology 指其体系，重点是方法怎样组成一套研究。|研究员在显微镜旁用滴管给样品加液，器材按位置排在桌上。|把如何取样、加多少、怎样观察连成一整套可重复的研究做法，用 methodology 记方法体系。|illustration
farmhand|farm · hand|farm 是农场，hand 联想帮手，在农场搭手干活的人。|牛棚里的人抱着一捆草，朝一排探头进食的奶牛走去。|农场需要人手把饲料喂到牲口槽里，从 farm＋hand（帮手）记 farmhand。|illustration
enlighten|en · light · en|light 是光，后缀指使改变，明白后像心里亮起来。|桌上的罩布被揭起，露出小行星模型，孩子朝它张大眼睛。|让模型照亮原本不明白的行星关系，用 enlighten someone 记启发、使人明白。|illustration
pore|pore|配上放大镜下皮肤上的许多极小开口。|放大镜下能看见皮肤上的细小开口和一滴水珠。|沿汗珠往回想象它从那个小孔出来，用 a skin pore 记毛孔。|illustration
magnitude|magn · itude|magn 是大，-itude 指量级，问事物规模到底有多大。|房屋大片屋顶垮塌，断梁从院里散到前景，人在外面察看。|从一根断梁看向整个倒塌的屋顶，用 the magnitude of the damage 记破坏的大小和程度。|illustration
irony|iron · y|记期待与事实对着干、因此像场反讽的情况。|雨中的人浑身淋湿，站在摆满雨伞的明亮橱窗外。|最需要雨伞的时候，雨伞多到排满一窗却拿不到，用 irony 记这种出乎意料的反差。|illustration
advent|ad · vent|ad 是朝向，vent 是来，联想新技术或时代走到眼前。|夜幕下街道一盏路灯刚亮，附近的人望向灯光。|把这盏灯想成当地第一次有夜间照明，用 the advent of street lighting 记一种新事物的出现。|illustration
mediate|medi · ate|medi 是中间，-ate 表示行动，站到双方之间帮助谈妥。|三人围桌，中间的人朝两边各伸一只手，另外两人隔桌说话。|把中间一位当成帮双方轮流说清诉求的人，用 mediate a dispute 记出面调解。|illustration
latitude|lati · tude|lati 联想宽，把地球两侧展开，再量距赤道有多偏北或偏南。|有人指着地球仪上绕球一圈的橙色线，线与赤道的走向平行。|以赤道为起点往北或往南定位，用这圈线记 latitude（纬度）。|illustration
relentless|relent · less|relent 是缓和，-less 是否定，势头始终不松。|倾盆雨一直打在街上，窗旁的水倾下，行人的伞被风吹得斜过来。|设想雨从出门到回家都毫无停歇，用 relentless rain 记持续不断的暴雨。|illustration
incline|in · cline|cline 是倾斜，in 联想向一边，拿斜板来记选择的倾向。|人在两只背包之间张开手，目光偏向左边较小的那只。|想象她比较后心意朝小包这边倾，用 incline toward the smaller bag 记偏向某个选择。|illustration
analogous|analog · ous|analog 提示对应比较，-ous 描述有一处可类比。|一棵树的枝根与一张肺部管道图并排，两边都画了很多分叉。|沿两边的大干看到都拆成细支，用 analogous 记不同事物在某一结构上可以类比。|illustration
popularize|popular · ize|popular 是流行，-ize 使变成，把小圈子用的东西带给大众。|屏幕中央有人展示一道菜，画面四周是多组人在厨房照着做。|从一个人示范到很多家庭会做这道菜，从 popular（大众流行的）记 popularize a recipe。|illustration
depict|de · pict|pict 是画，联想把场面描到眼前。|画家在柳树下坐在画架前，旁边水上有船，远处是湖岸。|把眼前湖边船只用线条和颜色画在纸上，用 depict the lakeside 记描绘。|illustration
pasture|pasture|记住牲畜可以低头吃草的大片绿色场地。|牛在围栏里面低头吃草，栏边还有饮水槽。|从栏内开阔的草地记住供牲畜放牧吃草的地方叫 pasture。|illustration
biographer|bio · graph · er|bio 是人生，graph 是写，-er 指动笔的人。|有人拿着本子采访钢琴旁的老人，桌面散开许多黑白照片。|把采访和旧照片拼成老人的一生，用 bio（生命）联想书写别人一生的 biographer。|illustration
assertion|assert · ion|assert 是断言，-ion 指郑重讲出的那条主张。|男人指着盖好的银盘说话，站在旁边的人抱着手臂等他揭开。|假想他斩钉截铁说盘里是当天特色菜，在开盖前这仍是一个 assertion。|illustration
standstill|stand · still|stand 是站住，still 是不动，全队都停在原位。|马路上车队堵到远方，有司机甚至打开车门站在路上。|车一辆挨一辆、许久都没有挪动，用 traffic came to a standstill 记陷入停顿。|illustration
fodder|fodder|借食物的样子记专门留给牲畜吃的那堆物料。|有人把手推车里的草料倒进长槽，牛头朝同一处凑过来。|跟着干草从车斗进牛槽，再到牛嘴里，记牲畜吃的 fodder。|illustration
globalize|global · ize|global 是全球的，-ize 表示使进入这个范围。|地球仪上多条弧线连起不同地点，前景还画着一座本地小作坊。|从小作坊看商品怎样经各条线销往世上许多地方，从 globe（地球）记 globalize。|illustration
sway|sway|把它配给树枝往一边弯又弹回另一边。|人站在吊床上伸手保持平衡，吊床悬在两棵树之间。|想象再挪一下重心，床就会左右来回摇，用 sway 记摇摆。|illustration
spatial|spat · ial|spat 提示 space 空间，-ial 指对象之间的位置和距离。|孩子转动手里的方块，试着放进对应形状的洞里。|想好转成哪个方向才同洞对正，从 space（空间）联系 spatial reasoning（空间推理）。|illustration
habitual|habit · ual|habit 是习惯，-ual 表示动作反复进行成习惯。|女人托腮坐在桌前，窗边是白昼，手边又摆着那只杯子。|假想每天同一时间都在这儿喝一杯，从 habit（习惯）记 habitual。|illustration
narcotic|narcot · ic|narcot 联想麻木镇痛，-ic 在这里记药物类别。|病床边的医生把药递给病人，身后的柜子里排着药瓶。|设想医生在严密管理下给重痛病人用药，用 narcotic pain relief 记有麻醉性的一类镇痛用药。|illustration
conspiracy|con · spir · acy|con 是一起，spir 联想呼吸，几个人压着气声秘密商议。|昏暗角落里几人背对大厅、压低身子一起看文件，远处有人高坐。|设想他们私下合谋瞒着别人办坏事，用 a conspiracy 记密谋。|illustration
reliance|reli · ance|reli 提示 rely，-ance 是需要依靠的状态。|藤蔓绕着竖直木棍向上攀，高处只靠木棍支住。|假想拿掉木棍藤便撑不住，从 rely on（依靠）记对支撑物的 reliance。|illustration
restraint|re · strain · t|strain 联想拉紧，re 联想往回，把想冲出去的举动拉住。|女孩把手伸向盘里的小点心，男孩把双手收在自己面前。|假想他也想马上吃，却把手收住等大家坐下，用 show restraint 记表现出克制。|illustration
lark|lark|把词放在清晨田野上空一边飞一边唱的小鸟身上。|一只带斑纹的浅褐色小鸟从草尖上方张翅升起。|从草地上突然升空的小鸟想到在飞行中鸣唱的云雀，用它记 lark。|illustration
dual|du · al|du 提示二，-al 形容一件事物承担两份。|客厅沙发向前伸出床垫与枕头，靠背仍留在原处。|白天用作沙发，晚上展开作床，同一物件有两种用途，叫 dual purpose。|illustration
amendment|amend · ment|amend 是修改，-ment 指正式改动的条文或建议。|一卷旧纸上贴了一块较新的方形纸，旁边是羽毛笔和墨水。|假想有一条内容需要改，先写改动再加进原文，从 amend 记修订条款 amendment。|illustration
canvass|canvass|把它记成带着主张逐门访问，争取人们支持。|一人拿着纸逐门拜访，对开门的住户边说边抬手。|想象选举前她挨家请求支持，用 canvass for votes 记上门拉票。|illustration
obliging|oblig · ing|oblig 联想帮忙让对方方便，-ing 描述热心愿意行动。|有人拎着装满菜的篮子迈过门槛，另一人停下来替她扶住门。|用主动腾出一只手帮别人进门的举动，记 obliging 是愿意帮忙的。|illustration
awkwardness|awkward · ness|awkward 是笨拙别扭，-ness 将这种表现变成名词。|初学者在冰面上把手大大张开，脚步看着不稳，旁边的人已滑出几步。|从动作放不开、几次差点失衡，从 awkward 记滑冰时的 awkwardness。|illustration
commotion|com · motion|com 是一起，motion 是动，很多人突然一起动起来。|小狗冲过餐桌之间，服务员的托盘倾了，椅子旁的人纷纷转身。|把跑动、椅腿声和盘子碰撞叠到一块，用 a commotion 记突然的一阵骚动。|illustration
heiress|heir · ess|heir 是继承人，-ess 表示女性。|老人在宅邸前把一件小物交到年轻女人手里，房子在二人身后。|把小物设想成宅邸钥匙，从 heir（继承人）记将继承家产的女子 heiress。|illustration
fervent|ferv · ent|ferv 联想热得沸腾，-ent 描述感情热烈。|看台上的观众紧握球队围巾，目光始终追着球场。|想象她为队伍每一次进攻都揪心，用 a fervent supporter 记热切的支持者。|illustration
whirl|whirl|把它与一阵风吹得纸片沿圈飞转连在一起。|舞者两臂伸开，彩裙因转动而摊成一个旋起的圆。|让目光跟着裙边迅速绕圈，用 whirl 记快速旋转。|illustration
composite|com · pos · ite|com 是一起，pos 是放置，把多种材料放在一起合成一件。|自行车车架旁放着织物纤维和一杯树脂样的液体。|想象把纤维与树脂合做成车架用料，用 composite material 记由不同材料组合成的复合材料。|illustration
flora|flora|由 flor 联想花草，把一整地区植物都收进图鉴。|半山上有人在蕨类、开花草丛和大片绿叶间辨认植物。|把视野里的蕨、花和其他植物汇成这一地区的植物群，用 local flora 记。|illustration
hawk|hawk|把它记成在田野上盘旋找目标的猛禽。|一只大鸟停在枯枝上，钩形的嘴朝着下方田野。|从高处警戒的姿势、尖爪和钩嘴认出图里的鹰，用 hawk 记。|illustration
manifesto|manifest · o|manifest 是公开显明，把目标和主张明明白白写出。|一人在台上扬手讲话，身旁的人举起纸页，台下坐满听众。|想象纸上把团体要做什么、为什么要做都写清并公开宣读，用 manifesto 记这种宣言。|illustration
footing|foot · ing|foot 是脚，-ing 指脚踩在怎样的基础上。|徒步者双臂张开，正把一只靴子踩稳在突出的岩石上。|把 foot 找到稳定的着力点的画面记进 find your footing（站稳脚跟）。|illustration
mirage|mir · age|mir 联想看见奇景，远处出现像水面但实际上并没有的影像。|沙漠里的旅人看着远处一片像湖水的蓝色，周围却都是灼热的沙地。|想象走近才发现并没有水，这种酷热远景造成的幻象就是 mirage。|illustration
ultrasound|ultra · sound|ultra 是超出，sound 是声音，频率超过人耳能听的范围。|夜里的蝙蝠朝蛾飞，二者之间画了成圈的声波。|从人耳听不到而蝙蝠可用于定位的高频声入手，用 ultra-（超出）＋ sound 记 ultrasound。|illustration
orientation|orient · ation|orient 是辨方向，-ation 指让新人知道地点、规则与做法。|一群背书包的人跟着前面指路的人，走向校园大门。|把这趟认识校门、教室和路线的第一次导览，想成新生 orientation。|illustration
carnivore|carni · vore|carni 是肉，vore 是吃，专以动物为食来记。|一只带斑点的大猫压住一块肉，低头咬住它。|从 carn-（肉）联想以肉为主食的动物，图中这只就是 a carnivore。|illustration
highland|high · land|high 是高，land 是陆地，指整体海拔较高的一带。|两名徒步者在高处草坡上穿行，远处还立着成列的雪山。|看脚下坡地高于谷底，用 high＋land 记 highland（高地）。|illustration
feat|feat|把它记成一件很难、做成后大家会赞叹的事。|运动员一只手撑住平衡木，两条腿在空中分开，观众在下方看。|想象这么窄的木面上还要单手保持不掉下去，用 a feat of balance 记难度很高的壮举。|illustration
warden|ward · en|ward 联想看护，-en 指负责看管的人。|穿制服的人在林间拦在步道旁，伸手指向地面的鸟巢，两名游客看着她。|假想她负责保护栖地并提醒游客避让，用 a park warden 记保护区管理员。|illustration
assert|as · sert|把主张联想成当众立起一块写着「我确认」的牌。|会议桌边有人站起来做手势，目光对着其他与会者。|想象她直截了当地说“这方案能行”，用 assert a position 记明确而坚定地表态。|illustration
exile|ex · ile|ex 是向外，联想被送到故乡界线之外。|一人提着箱子越过岗哨间的栏杆，留在近处的是持守的士兵。|设想命令要求她离开本国且不得回去，这种被迫离国生活的处境叫 exile。|illustration
symposium|sym · pos · ium|sym 是一起，联想把许多见解摆在同一张讨论桌。|讲者举着一个分子模型，桌边的人戴着名牌、手边放着资料。|想象几位研究者就同一主题轮流报告并交流，这场研讨会叫 symposium。|illustration
sceptical|scept · ic · al|scept 联想审视，后缀形容不急着相信。|一人将小物件拿给朋友看，朋友抱臂抬眉，没有伸手接。|假想她还没证据相信对方的说法，用 be sceptical about the claim 记对此持怀疑态度。|illustration
intervene|inter · vene|inter 是之间，vene 是来，在事情发展途中来到中间。|两名穿球衣的人朝对方竖起手，裁判站到中间把两人隔开。|沿裁判走到争执双方中间的动作，用 intervene 记出面干预。|illustration
verification|ver · ific · ation|ver 是真实，-ification 是使得到确认。|工作人员把证件举到对面的人脸旁，对照证件和来人。|从 verify（核实）记比对照片与面孔的身份核验 verification。|illustration
attentive|attent · ive|attent 提示 attention，-ive 形容能把注意力放住。|老师手里正折一张纸，几个孩子的脸都朝着她的手。|用每个人都盯住下一道折痕的专注状态记 attentive。|illustration
tempo|temp · o|tempo 借时间快慢联想，拍子以什么速度经过。|指挥举起指挥棒，旁边的小提琴手正在拉奏。|想象指挥加快挥棒，乐手跟着把每拍拉快，用 tempo 记音乐进行的速度。|illustration
equivalence|equi · val · ence|equi 是相等，val 是价值，-ence 指比较后两边相当。|天平一侧放一个大砝码，另一侧放几个小砝码，横梁仍然水平。|虽然两边个数不同，总重量相等，从 equal 的意思联想到这种等值 equivalence。|illustration
nostril|nostr · il|nostr 联想 nose，-il 提示小孔。|孩子抬着食指，手指抵在鼻子下方一个明显的小孔旁。|顺着手指找到空气进鼻子的一个孔，用 one nostril 记一个鼻孔。|illustration
patent|patent|把词和发明公开后获授的专有权证书相连。|一件带齿轮的发明置在玻璃罩下，发明者与来宾站在旁边。|将玻璃罩想成一圈法律保护，发明人可依法阻止他人擅用，用 a patent on an invention 记专利。|illustration
treason|treason|把它放在法律课上讨论严重背叛国家的罪行。|城门边有人避在墙下，门外的武装人员正朝入口移动。|设想这个人故意放敌方进入本国城门，便把为敌背叛国家的重罪记作 treason。|illustration
truant|truant|把词放在旷课时空着的课桌和没获准离校的学生之间。|背书包的孩子躲在树旁，从窗外看教室里的人正在上课。|该坐在教室里的人却未经允许留在外面，用 truant 记逃课的学生。|illustration
chasm|chasm|把地面想成被劈开了一道深得看不见底的缝。|吊桥横跨两座陡峭岩壁，桥下能看见很远处的谷底河道。|向下看那条深不见底似的裂谷，用 chasm 记深沟或深渊。|illustration
reluctance|re · luct · ance|luct 联想挣扎，re 联想往回拉，-ance 指内心不想向前。|一个孩子抱住玩具不松手，另一个孩子向他伸出手。|假想他其实可以借出玩具，但抱得更紧表现出内心不愿，从 reluctant 记 reluctance。|illustration
grudge|grudge|把过往不快想成长久攥在掌心的一块石头。|一人把花送到桌前，另一人仍抱紧双臂，把脸朝相反方向。|假想对方已经来示好，她却还记着那次冒犯，用 hold a grudge 记一直怀恨。|illustration
imperial|imperi · al|imperi 提示 empire，-al 表示范围归帝国或皇帝。|殿内穿龙纹袍的人坐在宝座上，两侧来人躬身。|用高处的龙袍和宝座从 empire（帝国）联想到 imperial court（帝国朝廷）。|illustration
leafy|leaf · y|leaf 是叶，-y 描述长满了叶。|长椅上方的大树铺着厚厚一片绿冠，阳光只从叶间漏下。|从 leaf（叶子）＋ -y 记被密叶包围的这处 leafy spot。|illustration
prosperity|prosper · ity|prosper 是兴旺，-ity 指经济生活的富足状态。|市集一路铺满果菜摊，不少人提着篮子来买，摊主正忙。|看摊上货多、街里客多、买卖红火，用 local prosperity 记地方经济繁荣。|illustration
metallic|metall · ic|metall 提示 metal，-ic 描述由金属组成、含金属或像金属。|女人举起一把椅子的银灰色管架，桌上木质座面呈明显的棕色。|对照木座和有金属反光的框架，用 metallic frame 记金属的或呈金属质感的框架。|illustration
lavish|lavish|把花费想成大壶向外倒，物资用得富足而不吝惜。|长餐桌摆满细瓷器、大盘食物、鲜果和高高的花饰。|设想主人投入许多物力办这席宴请，用 a lavish banquet 记铺张豪华的宴席。|illustration
versatile|vers · atile|vers 提示转，想象技能能随任务转去多个方向。|厨师在同一口锅边处理几种原料，旁边摆着不同成菜。|会处理多种菜式的厨师可以叫 versatile cook，用这一桌变化记多才多艺。|illustration
awaken|a · wak · en|wak 提醒 wake，-en 表示使醒，睡意被推开。|女人从被子里撑起身子，转脸看向亮起来的窗外。|从睡着到看见晨光、撑身坐起，用 awaken at dawn 记醒来。|illustration
paralysis|para · lysis|lysis 联想失去活动控制，记身体或系统陷入无法正常行动。|治疗师托起躺着的人一条腿，病人并没有自己抬腿。|设想因失去主动活动能力，这条腿必须由别人托起，从 paralyse（使失去活动能力）记 paralysis。|illustration
invigilate|in · vigil · ate|vigil 提示警觉看守，-ate 把注意力用于考场。|一名老师在一排排桌子之间巡视，学生各自低头做卷。|看老师走过过道监督答卷过程，用 invigilate an exam 记监考。|illustration
exorbitant|ex · orbit · ant|ex 在外，orbit 是轨道，价格高到飞出正常轨道。|餐厅里服务员端来一盘堆成小山的金色硬币，客人惊得转头。|把成堆硬币想成一顿饭的价格，用 an exorbitant bill 记账单贵到超出合理范围。|illustration
abrupt|ab · rupt|ab 联想脱离，rupt 是断，连续过程突然断开。|公交车开到一截横在公路上的树枝前，车头已挨近障碍。|想象车正平稳向前，司机却因树枝猛踩刹车，用 an abrupt stop 记突然停止。|illustration
spiral|spiral|画一条绕中心同时不断改变距离的弯线。|剥下来的橘皮从中央绕出一圈圈越来越大的弯。|指尖沿橘皮从中心绕到外端，画出的这种螺旋形就是 spiral。|illustration
exempt|ex · empt|ex 是在外，联想把名字划出必须执行的名单。|博物馆入口有大人在柜台前停下，孩子从旁边走向大厅。|设想成人须购票而孩子可直接进，用 children are exempt from the fee 记免交费用。|illustration
preside|pre · side|pre 是在前，side 的词形联想坐在前面负责带流程。|长桌尽头的人面朝所有与会者，左右两边都能看向她。|让坐在主位的人统筹谁先说和何时表决，用 preside over a meeting 记主持会议。|illustration
diffuse|dif · fuse|dif 是分散，fuse 联想倒流四散，物质从一处慢慢散到周围。|透明水碗中，蓝染料从一股较深的细流向四周晕开。|从深蓝集中在一点到淡蓝进入周围的水，用 dye can diffuse through water 记扩散。|illustration
bread-earner|bread- · earn · er|bread 借面包指生计，earn 是挣钱，-er 指承担者。|穿西服的人提着食物从门口进来，家人坐在桌边迎他。|把带进屋的 bread 当全家的生活开支，赚钱维持这些开支的人叫 bread-earner。|illustration
conscientious|conscient · ious|conscient 提示 conscience 良心，-ious 描述凭责任心把事做严谨。|修车工蹲在前轮边细查，顾客和工具箱都在旁等着。|想象他交车前把每个需要检查的部位都查一遍，用 a conscientious mechanic 记认真尽责。|illustration
whitewash|white · wash|white 是白，wash 联想刷上一层漆，把问题覆盖过去。|墙边的人把白色涂料刷过裂缝，后面正有两人走过。|白漆能把裂缝暂时藏住，用 whitewash a wall 记刷白，也联想到 whitewash a scandal 记粉饰丑事。|illustration
vogue|vogue|把它记成随处都看见大家跟着穿的流行款。|集市的帽摊挂着成排草帽，好几位路人都戴着相似的帽子。|当街上的人纷纷跟着戴同一款帽子时，这款帽子就在 in vogue（流行）。|illustration
grit|grit|把发音和鞋里磨脚的细小硬粒配起来。|有人倒扣靴子往外抖，许多小黑点落向门垫。|想象穿着靴子时脚底硌着这些硬细粒，把抖出的沙砾记作 grit。|illustration
endeavour|endeavour|记成有阻力仍朝目标认真出力，可联系拼写变体 endeavor。|众人在石坡上推拉载货的大车，最前的人还要往上爬。|要把货车弄上坡，每个人都得使力，把他们合在一起的这次努力叫 an endeavour。|illustration
insulation|insul · ation|insul 联想岛的隔离，-ation 指隔开热、声或电。|房屋剖面画出夹有黄色材料的墙，屋外下雪，屋内还烧着火。|屋内的热不易穿过夹层流到雪地里，用 insulation 记这层隔热结构。|illustration
clench|clench|想象两排牙或五根手指用力合拢。|女人皱眉，两手在胸前握成拳，手指收得很紧。|让手指向掌心收紧到骨节发白，用 clench your fists 记攥紧拳头。|illustration
acquaint|ac · quaint|quaint 联想熟悉的线索，先把不认识的对象介绍一遍。|厨师朝成排的锅和调料比划，穿围裙的同事在旁边看。|让厨师带她认各处东西放哪里，用 acquaint her with the kitchen 记使人熟悉。|illustration
weld|weld|用两块金属的边熔合成一道接缝记。|带面罩的工人把工具对准两片金属接缝，碰到时火星四散。|让两块本可分开的金属在接缝处结合，用 weld the pieces together 记焊接。|illustration
serenity|seren · ity|seren 提示 serene 平静，-ity 是平和状态。|有人坐在水边，湖面平静，雾和倒影遮住远处山脚。|借湖面几乎无波、岸上静坐的一刻记 serenity，指环境或内心的宁静。|illustration
colloquial|col · loqu · ial|loqu 是说话，col 联想一起，记朋友聊天时自然用的表达。|左边两个人在沙发上闲聊，右边的人站在讲台后讲话。|想象沙发上随口说 What’s up，把这种日常口语表达记成 colloquial。|illustration
construe|con · strue|strue 联想搭结构，把词句搭成一种理解。|一个人边说边摊手，另一个托腮听，上方想象框中有个背影。|假想听者把一句随意的告别理解成对方不满，用 construe the words as criticism 记“把话解读为批评”。|illustration
transcend|trans · cend|trans 是跨越，cend 联想向上行，越过原有边界。|一道高墙隔开两位乐手，音符从墙顶飞到另一边。|用挡得住人却挡不住乐声的墙，记 music can transcend barriers（音乐可跨越隔阂）。|illustration
pry|pry|借撬开盒盖记试图打开别人不愿说的私事。|有人站在窗外拨开帘子，把脸凑近看屋里的人。|把这次主动窥看连到 pry into someone’s private life，记刺探别人的私事。|illustration
outset|out · set|out 联想出发，set 联想从起点启动。|陶轮旁两个人刚把手放到还没成形的泥团上。|把轮子第一次转起来、泥还未成碗的时刻记成 at the outset（在开始时）。|illustration
offhand|off · hand|off 联想不经准备，hand 联想顺手，回答张口就来。|两个人面对面喝咖啡，其中一人摊手随意比划。|假想她没翻笔记就随口给了个估计，用 I’d say, offhand, about ten 记未经细想地回答。|illustration
potluck|pot · luck|pot 是一锅菜，luck 是运气，谁带什么到了现场才知道。|院里有人端着不同菜盘走近长桌，桌上已经摆了好几道菜。|每位客人贡献一道菜，合起来才有整桌餐，用 potluck 记各自带菜的聚会。|illustration
exemplify|exempl · ify|exempl 提示 example 例子，-ify 指作为清楚的例证。|陶艺师把做好的碗举给旁边的人看，桌上还摆着几只相似的。|挑这只碗给大家看这一批的典型手艺，用 it can exemplify the style 记举出典型。|illustration
paramount|para · mount|mount 是山，想象最重要的事被放到山顶一格。|自行车就在路边，大人先蹲下帮孩子检查头盔。|车要出发，先把头盔戴稳，用 safety is paramount 记安全最重要。|illustration
chamber|chamber|将它记成供正式讨论使用的一整间大房。|高厅中央是一张圆桌，许多与会者围坐，后面是高拱窗。|把桌和周围发言的人一起装进画面中央这间议事厅，记它是 a council chamber。|illustration
cellular|cell · ular|cell 是细胞，-ular 表示属于细胞层面。|圆形放大图里是一格格有边界的小单元，每格里还有一个深色圆点。|从这些 cell（细胞）拼成的组织记 cellular，表示与细胞有关或由细胞组成。|illustration
extravagant|extra · vag · ant|extra 是超出，vag 联想走得太远，开销越过合理范围。|购物的人抱着一大堆盒子和袋子，脸上方又被递来一只手提包。|用买到两手都抱不住的场面想一次花钱过头的购物，用 extravagant 记奢侈挥霍。|illustration
hepatitis|hepat · itis|hepat 是肝，-itis 是炎症，把词义落在肝脏发炎。|医生把人体模型里的肝脏指给坐在对面的人看。|把手指所在的肝和 -itis（炎症）合在一起，用 hepatitis 记肝炎。|illustration
discreet|discreet|把它记成先看场合再说话，也知道哪些话不能随便传。|柜台前的人把小纸条藏在身后，身体仍面朝柜台。|想象他避开旁人的视线悄悄处理私事，用 discreet 记谨慎且不张扬。|illustration
microfilm|micro · film|micro 是微小，film 是胶片，把大张文件拍成微小图像。|女人举起一条透明胶片，里面分成一格格微小影像，旁边放着读片机。|用 micro-（微小）＋ film（胶片）记用于缩小保存文件图像的 microfilm。|illustration
synthesis|syn · thesis|syn 是一起，thesis 联想放置，将分散观点放进同一结构。|工作台前的制作者把不同形状的部件接进同一件作品。|把分散的材料或想法融合成一个可用的整体，用 synthesis 记这种综合。|illustration
sober|sober|记喝酒后仍需等到头脑重新清醒的状态。|餐桌边其他人拿着酒杯，中间的人举的是一杯清水。|想象她这场聚餐只喝水、结束时头脑仍清醒，用 stay sober 记保持清醒。|illustration
representation|re · present · ation|present 是呈现，re 联想替别人再现立场，-ation 表示代为表达。|桌前的人拿着纸发言，身后几位不同年龄的成员看向她。|假想她代大家把意见说出来，从 represent（代表）记这些人的 representation。|illustration
evict|e · vict|e 是向外，vict 联想克服，记按程序使占有者离开。|门边有人在换门锁，另一个人抱着家当往外走。|想象这是房东走完法律程序要求租户搬走，用 evict a tenant 记依法驱逐租户。|illustration
permanence|perman · ence|perman 提示 permanent，-ence 记可以长期留在原处的属性。|河水从石拱桥下奔流，桥墩上长了不少青苔和藤叶。|想象流水一刻刻换过，老桥却常年还在，从 permanent 记持久性 permanence。|illustration
preset|pre · set|pre 是预先，set 是设定，先设好再启动。|菜还留在烤盘里，女人先伸手调烤箱上的旋钮。|烤盘未进炉，温度已经 set 好，用 pre-（事前）记 preset the oven。|illustration
protectionism|protect · ion · ism|protection 是保护，-ism 是政策，记对本国产业设置贸易保护。|集装箱码头的入口有拦杆，卡车只能在关口内外行驶。|把栏杆想成提高关税等限制，挡住部分外国货以保护本国产业，用 protectionism 记贸易保护主义。|illustration
obtainable|obtain · able|obtain 是获得，-able 表示能做到。|商店货架挂满车胎，一位顾客在柜台旁拿着自己要找的那种。|找得到、也能买到这副轮胎，就是 it is obtainable here，从 obtain 记到 obtainable。|illustration
psychiatry|psych · iatry|psych 是心理，iatry 是医治，归到医学的精神科领域。|戴听诊器的人坐下听来访者交谈，手里还有一块记录板。|设想医生通过面谈评估心理症状并诊治，用 psychiatry 记精神医学。|illustration
nomad|nomad|把整词与随牧草季节更换住处的家庭连起来。|毡帐旁有驼队，骆驼背上驮着卷布和箱子。|想象帐篷和行李能打包随驼队迁到新水草地，用 nomad 记随季节或资源迁移生活的人。|illustration
practicable|practic · able|practic 提示 practice 实践，-able 表示能付诸实施。|一条结实木坡接到了门沿，有人把装着植物的手推车推上去。|比起抬整车，坡道在现场能做也能用，用 a practicable solution 记实际可行的办法。|illustration
degenerate|de · gener · ate|de 是往下，gener 联想发展，-ate 指走向较差状态。|一个人坐在坏掉的公园椅上，木条开裂，碎片散在地面。|想象长椅原本完好，久不养护逐步坏到一坐就垮，用 degenerate 记逐渐恶化。|illustration
thereby|there · by|there 指刚说的办法，by 是通过，连出后续结果。|外面下大雨，女人伸手把窗户合上，室内的垫子还干着。|把两个动作连起来：she shut the window, thereby keeping the cushions dry，记“从而”。|illustration
detriment|detriment|把它想成看似进账时却从另一边扣掉的损失。|夜已经深了，有人在亮着的电脑屏幕前托头，床还空着。|想象熬夜工作占掉休息时间，用 to the detriment of his sleep 记对睡眠造成损害。|illustration
malpractice|mal · practice|mal 是坏，practice 是执业行为，指违反职业要求的做法。|诊室里同事伸手阻止，白衣人拿着东西站在病人旁。|假想关键步骤偏离医疗标准并让患者受损，用 medical malpractice 记医疗执业失当。|illustration
volley|volley|联想球还在空中飞来，未落地便把它打回去。|球员伸长手臂，把球拍迎向仍在空中的网球。|球还未落地就被拍回去，借击球时机记 volley。|illustration
conclusive|con · clus · ive|clus 是关闭，-ive 描述证据足够合上争论。|地上有翻倒的盆，旁边的相机屏幕显示猫正在花盆边。|若录像清楚拍到猫碰倒盆，就能结束猜测，用 conclusive evidence 记确凿证据。|illustration
inertia|inert · ia|inert 联想不主动变化，-ia 是保持原状态的倾向。|拖地工具在扶手椅旁立着，有人却一直靠坐着没起来。|想象一直坐着便越来越不愿动，用 inertia 记保持原状态的惯性。|illustration
confer|con · fer|con 是一起，fer 是带，双方各带理由来商量。|几个人蹲在球场一侧彼此凑近，球员们排在远处。|用教练们临场交换意见、决定打法的短会记 confer with each other。|illustration
dwell|dwell|把词放到一处人长期吃住、每天都会回来的地方。|石屋里炉火正亮，家人围坐，桌上摆着吃饭和起居的东西。|想象他们每天回这间屋取暖、吃饭和睡觉，用 dwell in a cottage 记居住。|illustration
marxist|marx · ist|Marx 是马克思，-ist 关联追随其思想的人或理论。|讲课人站在工厂模型后，桌前的人朝模型望。|借工厂讨论谁掌握生产、谁提供劳动，联系马克思的理论，用 Marxist 记马克思主义的。|illustration
hateful|hate · ful|hate 是仇恨，-ful 表示充满。|一人向前逼近、握紧拳头，另一人后仰躲开，旁观者也停住。|假想冲过去的人还在说带着恨意的话，从 hate 记 hateful remarks。|illustration
ploy|ploy|把它记成棋局里看似普通却另有所图的一步。|店主把一件物品伸出门给顾客看，摊里还挂着许多商品。|假想他用一件便宜货先引顾客进门，再推其他东西，这一招就是 a ploy。|illustration
aerosol|aero · sol|aero 是空气，sol 联想分散微粒；日常也把喷雾罐这样叫。|有人按下罐顶，细雾从喷嘴飘向前面的叶片。|从喷出后悬在空气中的众多细滴，记 aerosol（气雾）。|illustration
palatable|palat · able|palat 提示 palate 味觉，-able 表示能让味觉接受。|桌前的人从小勺尝菜，做饭的人弯腰等他的反应。|假想入口后味道让人乐意再吃一口，从 palate（味觉）联想 palatable。|illustration
frantic|frant · ic|把它联想成焦急到动作和思绪一起乱跑。|有人跪在打开的行李箱边翻包，衣物和小东西已经散了一地。|设想马上要出门却怎么都找不到证件，用 a frantic search 记急得手忙脚乱地找。|illustration
ware|ware|把它和货架上按用途分组的制品相连。|架上排着杯碗和壶，店员正把一只花碗放回架上。|把这一类做成出售的器皿记成 ware，例如 ceramic ware（陶瓷制品）。|illustration
rigorous|rigor · ous|rigor 是严格，-ous 描述每一步都按高标准检查。|有人在显微镜前观察，台面整齐排着待查看的样本和器具。|假想每份都按同样步骤仔细检查再作记录，用 rigorous testing 记严谨的检验。|illustration
unwarranted|un · warrant · ed|warrant 是使合理的依据，un- 否定。|穿西装的人皱眉指着擦地人员，后者握着拖把望着他。|假想地面已经清洁合格却仍遭训斥，用 unwarranted criticism 记无正当理由的指责。|illustration
renowned|renown · ed|renown 是声名，-ed 描述已经获得这种声誉。|演奏者在钢琴旁鞠躬，观众坐满厅内多层座席。|设想不少人因他的名声特地来听，用 a renowned musician 记声名远播的乐手。|illustration
condemn|condemn|把它配给公开声明某种行为不可接受的场面。|有人把桶里的东西倒进河中，后面的三人都朝他伸手。|假想旁观者强烈指出把垃圾倒进河里不对，用 condemn the dumping 记公开谴责。|illustration
shipowner|ship · own · er|ship 是船，own 是拥有，-er 指拥有者。|码头上两人对着一艘船交谈，一人手托轮船模型，后面停着真正的大船。|把站在旁边的商人想成拥有并负责这条船的人，从 ship＋owner 记 shipowner。|illustration
hail|hail|想象雨点变成许多小粒冰，落在屋顶噼啪响。|冰粒从窗外落下，桌椅和草地已铺上一层白色小点。|区别普通雨滴和砸下来还能堆在桌面上的冰粒，用 hail 记冰雹。|illustration
firearm|fire · arm|fire 提示发射，arm 是武器，合起来指枪械类。|玻璃柜里单独陈列着一支长枪，参观者停在柜外看。|把柜里的枪放进利用火药发射的枪械大类，用 firearm 记枪支。|illustration
remuneration|re · muner · ation|muner 联想报酬，re 联想给回去，劳动换回应得的钱。|做完一张木桌的师傅向顾客伸手，顾客正把钱递给他。|抬眼看成品，低头看因此拿到的钱，用 remuneration 记因劳动获得的报酬。|illustration
zinc|zinc|把整词与元素符号 Zn 和防锈镀层相连。|银亮的桶与红褐生锈的桶并排，旁边放着一块银灰色金属。|设想银桶表面用 zinc 镀过以保护下面的铁，借两只桶的对照记“锌”。|illustration
attain|at · tain|tain 是握住，at 是朝向，走到目标处抓住它。|背包客已经站在峰顶的大岩块上，高举两手。|想象为到这个位置爬很久、最终如愿，用 attain a goal 记经过努力达成目标。|illustration
dew|dew|把短词记成天刚亮时草尖上的透明小水滴。|蛛网细线和长叶上挂着一粒粒透明水珠，低处太阳刚照进来。|在没有下雨的清晨看到这些凝在网上的水珠，用 dew 记露水。|illustration
suppress|sup · press|press 是压，sup 联想往下按，把要冒出的反应压回去。|观众席上一人闭眼捂着嘴，台上演出还在继续。|假想眼泪快出来，她屏住不愿哭出声，用 suppress a sob 记忍住呜咽。|illustration
dumping|dump · ing|dump 是倾倒，-ing 想成低价把大量商品一下倒进市场。|大船旁货物多得一箱接一箱，待运货堆延伸到岸上的仓库。|若这些货在海外以远低于正常价值的价格大量售卖，这种贸易做法叫 dumping。|illustration
ingenious|ingeni · ous|ingeni 联想生出聪明点子，-ous 表示有这种特点。|菜地旁一只倒置储水瓶引出几根细管，分别接到小苗边。|想象用一个瓶子解决多株苗慢慢供水的问题，用 an ingenious watering system 记巧妙的设计。|illustration
pulp|pulp|把词和剥皮之后榨得出汁、嚼得碎的柔软部分相连。|橙子被挤在凸起的榨汁器上，碗中除了汁还有橙色碎瓣。|用过滤后仍留着的柔软果肉记 pulp。|illustration
liberate|liber · ate|liber 是自由，-ate 是使成为，把束缚打开。|沉重栅门向两边敞开，门里的人举手往外走。|从被关在门内到终于可以走出去，从 liberty（自由）记 liberate（使获得自由）。|illustration
morale|moral · e|把它与一群人总体的信心和斗志相连。|队员围成一圈，把手高举碰在一起，露出笑容。|用集体碰手后有干劲的感觉记 team morale（团队士气）。|illustration
schooling|school · ing|school 是学校，-ing 指在那里接受教育的一段经历。|老师站在教室里指着地球仪，几个孩子一排排坐着听。|从每天在学校学习的课堂累计起来，用 years of schooling 记接受学校教育的年数。|illustration
inaccessible|in · access · ible|access 是进入，-ible 是可以，in- 否定。|徒步者来到峡谷边，木桥从中间断掉，两岸被深沟隔开。|连过去的桥断了，眼前那块地方便失去 access，用 inaccessible 记无法到达。|illustration
imminent|immin · ent|immin 联想到事情已逼到眼前，-ent 描述就快出现。|孩子和沙堡就在浪脚前，一道高浪已经卷到头顶附近。|给浪落下来只留一眨眼的时间，用 imminent danger 记即将到来的危险。|illustration
payable|pay · able|pay 是支付，-able 这里提示依约应付。|带箱子的旅客在柜台前接过工作人员出示的单据。|设想账单上的金额现在该付，从 pay（付款）记 the amount is payable now。|illustration
grove|grove|把它配给从开阔地望去独自聚着的一小片树。|几棵橄榄树成片立在湖边，树下铺着野餐毯。|从其中一棵看向旁边同一片的几棵，用 an olive grove 记一片小树林。|illustration
diligent|dilig · ent|dilig 联想认真对待，-ent 描述长期做得勤而细。|园丁蹲在一行苗旁，一株株查看和照料，工具和盆都备好了。|想象她天天从第一株检查到最后一株，用 diligent 记勤勉认真。|illustration
propagate|propag · ate|propag 联想向前扩展，-ate 指使思想消息传远。|许多人凑成两三人的小圈互相低声讲话，画里接连排着好几组。|假想同一消息从一组传给下一组，用 propagate an idea 记传播一种想法。|illustration
quantitative|quant · it · ative|quant 提示 quantity 数量，-ative 描述用数字衡量的。|卖水果的人对着秤称重，前面的水果按品种堆成几组。|记下秤上的数字再比较重量，从 quantity（数量）记 quantitative data（定量数据）。|illustration
wordy|word · y|word 是词，-y 表示全是字，能短说的话说得太长。|说话的人手势不断，头上缠成一大团的线，听者已靠倒在椅背上。|把这团越绕越多的线想成能删却没删的 word，从而记 a wordy explanation。|illustration
fluff|fluff|把它想成衣服上飘下的小团松软细毛。|一只手从深色衣袖上捏下一团浅色的细毛。|从袖子上很轻、很松软的那团绒认出 fluff。|illustration
stern|stern|用管理者一丝不笑、清楚要求守规定的表情记严厉义。|孩子垂头站在碎片旁，大人抱着双臂直直地看着他。|想象大人以同样严肃的语气要求他来收拾，用 a stern look 记严厉的眼神。|illustration
reactor|react · or|react 是反应，-or 指承载反应的装置。|厂房剖面显示中间有一组竖装的棒，管路连到设备和冷却塔。|在这个装置中央让核反应受控发生，用 a nuclear reactor 记核反应堆。|illustration
massacre|mass · acre|借 mass 大量联想许多人同时受害，记为残酷屠杀。|一片残垣前陈列着许多双鞋，有人蹲下放花，另外两人默立。|假想一双鞋代表一名遭集体杀戮的遇害者，用 massacre 记大屠杀。|illustration
herald|herald|借传令者先到宣布消息，记一个迹象带来即将发生的大事。|枝头已经开白花，地上却还留着斑块状的雪。|把第一朵花想成传来春讯的信号，用 blossoms herald spring 记预示春天。|illustration
disciplinary|disciplin · ary|disciplin 提示 discipline 纪律，-ary 指依据纪律处理的情况。|一个人低头坐在办公桌前，对面的人拿着文件向他指出一条。|假想这是一次因违反单位规则而开的会议，从 discipline 记 disciplinary hearing（纪律处分听证）。|illustration
plantation|plant · ation|plant 是种植，-ation 在这里记成集中种植的大片地方。|整片山坡排着连续的绿色作物带，采摘者背着篮子穿行。|用一垄又一垄同种作物的有组织栽种，从 plant 联想到大面积种植园 plantation。|illustration
screech|screech|用尖细拉长的一声记轮胎或嗓音的刺耳声。|有人推开铁门时捂住一边耳朵，铁门与门柱相接处已经发锈。|想象门一动就发出细长刺耳的一声，用 hinges can screech 记尖锐的声音。|illustration
mimic|mim · ic|mim 联想 mime 模仿，两方的动作像被描在一起。|大人两臂举过头，旁边孩子把胳膊抬成相似的形状。|跟着她的举臂方式依样做一遍，用 mimic her movement 记模仿。|illustration
elaborate|e · labor · ate|labor 是劳作，想象细节经多轮精心加工。|有人给两层蛋糕加花饰，表面已经布满密集的花纹。|每朵花、每条边都细心做出来，用 an elaborate cake 记精心制作、细节繁复。|illustration
mechanics|mechan · ics|mechan 提示机器与运动，-ics 指研究一类规律的学科。|男孩看一颗球沿木斜面下滑，斜面一端架在高木块上。|比较坡度变化后小球怎么加快，用 mechanics 记研究力和运动的力学。|illustration
tradesman|trades · man|trade 在此联想专业手艺，man 是人。|穿工具腰带的人站在木门旁，用手里的工具安装部件。|把学过一门维修手艺、靠手艺安装维修的人记作 tradesman。|illustration
heroic|hero · ic|hero 是英雄，-ic 形容表现有相应气概。|救援者在急流里托起孩子，把孩子送向旁边小艇。|用冒险把人从水里救出来的一步记 a heroic rescue（英勇救援）。|illustration
fiddle|fiddle|把它放在民间舞曲里被弓拉响的四弦小提琴上。|屋里一人把小提琴夹在肩上拉，另外几个人随音乐转圈。|在民间舞曲的场合把这把小提琴叫作 fiddle，用伴舞的琴声帮你记。|illustration
utilise|util · ise|util 联想有用，-ise 表示让东西发挥用处。|女人在卧室矮柜边整理东西，柜内几格都放着物品。|想象她把闲着的格子拿来收纳，用 utilise the available space 记充分利用空间。|illustration
deplete|de · plete|plete 联想满，de 联想去掉，原本充足的量被耗下去。|干裂的池底只余一小片水，有人把水管伸向水边。|假想一直抽取却没有补水，水量会越来越少，用 deplete the water supply 记耗减水源。|illustration
strategic|strateg · ic|strateg 提示 strategy，-ic 描述对全局目标有安排的。|棋手捏着一枚棋子，托着下巴打量余下棋子的阵势。|想象这一手是为后两步创造机会，用 a strategic move 记服务于长远布局的行动。|illustration
repel|re · pel|pel 是推，re 联想向回，把东西推离自己。|有人把喷瓶朝手臂边按，画出的蚊虫向外散开。|想象喷雾使靠近手臂的蚊虫掉头飞走，用 repel mosquitoes 记驱赶蚊虫。|illustration
flare|flare|把小火突然冒成一团亮光来记骤增。|有人蹲在营火旁伸手加柴，火焰一下高过木柴堆许多。|想象新柴碰到火星后火苗猛地窜起，用 flames flare up 记火突然旺起来。|illustration
proprietor|propriet · or|propriet 联想自己所有，-or 指持有经营权或产权的人。|面包铺里站着拿托盘的店家，门外的顾客从敞开的门看向她。|把每天开店经营面包生意、也拥有店铺的人叫 the proprietor of the bakery。|illustration
assimilate|as · simil · ate|simil 是相似，联想把新信息吸进自己已有的知识里。|女孩手中的拼块正接到巨大的头形拼图里。|把新学到的信息接进已有知识，直到成了自己能用的一部分，用 assimilate new ideas 记吸收并理解。|illustration
malnutrition|mal · nutrition|mal 是不好，nutrition 是营养，营养的量或结构不合需要。|诊台上的小猫非常瘦，兽医扶着它，旁边有一碗食物。|假想薄弱体况来自长期没吃到足够合适的食物，从 mal-（不良）＋ nutrition 记 malnutrition。|illustration
infirmary|infirm · ary|infirm 是虚弱患病，-ary 联想照料这类人的场所。|一位医护人员在小病床边给学生处理腿，旁边有置物柜。|学生在校内受小伤，便到这类有人能做基本处置的 infirmary（医务室）。|illustration
kindle|kindle|把它记成星星火种让干柴开始有火。|石圈里放着小枝，露营者蹲着伸手，枝下刚露出一点火苗。|盯住第一缕火从细枝上起来那个瞬间，用 kindle a fire 记把火点起来。|illustration
regretfully|regret · ful · ly|regret 是遗憾，-ful 表示满是，-ly 描述说话的态度。|女人面对洒了水的地面抬手谢绝，画面左边有人递来一个篮子。|假想她很想收下却因手乱只能婉拒，用 she regretfully declines 记带着遗憾地谢绝。|illustration
tranquility|tranquil · ity|tranquil 是平静，-ity 表示持续的平和。|一人坐在岸边，远山被薄雾包着，静湖倒映橙色天光。|从天光和倒影之间几乎没有一丝扰动，从 tranquil（平静的）记 tranquility。|illustration
sterling|sterling|把词配给兑换牌上的 pound sterling 与符号 £。|兑换柜台后挂着英国旗，柜台上摊开多张纸币。|让旗帜指明这次要换的是英国货币，用 pounds sterling 记英镑。|illustration
operational|operation · al|operation 是运转，-al 描述系统已能按预定用途工作。|面包顺着传送带从烤炉那头一排排出来，有个工人站在机器旁。|看到烤炉和输送带一起做出成品，就知道整条线已 operational（可运转）。|illustration
allocate|al · loc · ate|loc 是地方，联想给每份时间或资源安排一个具体去处。|工房中央的人从一桌工具中拿起几件，周围每个工位都有相应工具。|想象为各岗位挑出所需工具再分发，用 allocate tools 记分配。|illustration
rave|rave|把词配给兴奋到反复夸同一件东西的人。|几个人围着一大碗菜谈笑，有人兴奋地朝同伴打出手势。|假想他吃完还不停夸这道菜，用 rave about the meal 记赞不绝口。|illustration
plagiarize|plagiar · ize|plagiar 提示 plagiarism，-ize 指进行把他人作品当成自己的行为。|有人将一幅风景举给别人看，旁边画架上的画几乎同样构图。|若直接照搬另一位画家的成品还说是自己原创，用 plagiarize another artist’s work 记剽窃。|illustration
victorious|victori · ous|victori 提示 victory，-ous 形容带着胜利归来。|穿同样队服的人把金杯举过头顶，旁边的队员也举手。|从 victory（胜利）记捧起冠军奖杯的队伍是 victorious。|illustration
originate|origin · ate|origin 是源头，-ate 指开始出现或产生。|水从岩石下的小落差流出，再穿过石块汇进下面宽些的水道。|逆着溪水一路找到最先流出的地方，从 origin（起源）记 originate。|illustration
tract|tract|把它配给地图上连续圈起、面积较大的一整片土地。|背包客站在前景岩脊上，望出去是延伸很远的林地。|把那片从脚下铺到湖边的森林连成一大块，用 a tract of forest 记大片土地。|illustration
noted|note · d|note 是注意或记下，-d 形容被人广泛记住。|钢琴旁的演奏者面向观众深深鞠躬，楼座和地面都坐满人。|想象大家为了这位知名琴手买票到场，用 a noted pianist 记著名的钢琴家。|illustration
contradiction|contra · dict · ion|contra 是相反，dict 是说，-ion 指两种说法互相抵消。|花瓶碎片就在两人脚边，一人指向左，另一人指向右。|假设一人说是左边的猫撞的，另一人坚称人从右边碰倒了，互不相容的说法构成 contradiction。|illustration
prototype|proto · type|proto 是最初，type 是类型，第一种可测试的样机。|木工正摆弄一把未上漆的折椅，旁边摊着图纸和散木件。|把试做的第一把拿来验证能不能折好、站稳，用 prototype 记批量制作之前的原型。|illustration
sinful|sin · ful|sin 是宗教意义的罪，-ful 描述行为有罪。|有人在神像前把手伸向容器，另一人正合掌跪坐。|假设前者打算拿走不属于自己的供物，用 sinful act 记在宗教或道德观念中有罪的行为。|illustration
granular|granul · ar|granul 提示小颗粒，-ar 描述能看出一粒粒的质地。|一只手把一杯白色细粒倒到黑盘上，小粒散向四周。|盘上能看清一粒一粒的 grain（颗粒），这种质地就是 granular。|illustration
distil|distil|联想物质先成蒸气，再收回凝成液体。|烧瓶受热后接着一段冷凝管，管尾通向另一个小瓶。|跟着蒸气沿管走、冷却后又接成液体，用 distil a liquid 记蒸馏。|illustration
sturdy|sturdy|联想按下去不晃、用久了接缝也不松的结实东西。|一只很大的陶盆整个压在木凳上，四条短凳腿仍稳稳支着。|能扛住这只大盆不摇不弯，用 a sturdy stool 记结实的凳子。|illustration
discretion|discret · ion|discret 提示 discreet，-ion 指知道何时说、该怎样做的谨慎。|办公室里一人半关着门拿文件，另一个人坐在桌后。|假想涉及隐私的文件需要轻声当面交接，用 handle the matter with discretion 记审慎处理。|illustration
subsidy|sub · sid · y|sub 是下面，sid 联想坐稳，资金从下方托住项目。|有人站在灌溉渠边把一张纸递给农户，水泵在他们身后。|把这张纸想成政府替农户分担购泵费用的凭证，用 a farming subsidy 记农业补贴。|illustration
adjacent|ad · jac · ent|ad 是朝向，jac 联想躺着，两处位置挨在一边。|浅色房子和橙色房子紧贴在一起，共用中间的分界。|出了一家门就到另一家门，用 adjacent houses 记紧挨着的房子。|illustration
wither|wither|把词配给缺水后逐渐失去形状和颜色的叶片。|盆中的叶片已经卷了边，茎软下去，整株贴近盆沿。|想象断水后叶子渐渐失去挺度，用 the leaves wither 记枯萎。|illustration
dazzling|dazzl · ing|dazzl 提示 dazzle 耀眼，-ing 描述强光或效果让人睁不开眼。|雪山前的徒步者抬起手护住眼睛，天上的太阳画出许多光芒。|阳光和雪地反光亮到要用手挡，用 dazzling sunlight 记耀眼的阳光。|illustration
utterance|utter · ance|utter 是说出，-ance 指实际从嘴里说出来的一段。|孩子面对话筒开口，旁边戴着耳机的大人弯腰听。|孩子从开始说到这一次停下来，这段被麦克风录到的发话就是 an utterance。|illustration
occurrence|oc · curr · ence|curr 联想跑到眼前，-ence 是某事发生的实例。|有人候车时转头，一只拖着长尾的孔雀走到了站台上。|把站台上意外看到孔雀算作一件发生的事，用 an unusual occurrence 记不寻常的事件。|illustration
oceanography|oceano · graph · y|ocean 提示海洋，graph 联想记录，把海里的变化一项项测下来。|研究船的吊臂把取样器送向海里，甲板上有人操作仪器。|沿采样器从海表下到水中，想象研究者据此了解海洋，用 oceanography 记海洋学。|illustration
gauge|gauge|借仪表刻度记衡量，就算没表也能根据迹象估。|泳者坐在池边把足尖伸进水里试探。|还没下水，先凭脚感估一个水温，用 gauge how cold the water is 记判断或估量。|illustration
signify|sign · ify|sign 是标志，-ify 使它传达某个意思。|天空布满乌云，路上的人转头看向云层，手里已经拿着伞。|用乌云作为快有雨的信号，用 dark clouds signify approaching rain 记表示。|illustration
permeate|per · meate|per 联想穿过，想象一点香气穿过各处空隙。|房屋的剖面画出一股气味线，从楼下锅边绕到楼上各间屋。|想象饭香向各间房越散越开，最后到处都闻得到，用 permeate the house 记弥漫整屋。|illustration
paranoia|para · noia|noia 联想思绪，记成普通线索也被解释为有人要加害。|坐着的人紧张地抱着自己，头上想象框中是一群可疑的黑影，周围的人各忙各的。|假想这些人明明在忙自己的事，他仍反复觉得人人要害他，用 paranoia 记这种偏执的猜疑。|illustration
conqueror|conquer · or|conquer 是征服，-or 是人。|全副铠甲的骑手进城，身边的人朝他低下身子。|假设他打赢后占领这座城，从 conquer（征服）记取得控制的 conqueror。|illustration
cape|cape|借披肩向外伸出的角记地图上伸入海里的一角。|一条高而窄的岩地伸向海面，尽头的岩尖上有座灯塔。|从岸上沿岩脊走到三面围水的尖端，用 cape 记伸入水中的海角。|illustration
tinge|tinge|联想清水只滴进一点颜色。|日落时的云主要是浅色，云边和湖面沾着淡淡的粉橙。|用 a tinge of pink 记这种浅浅混进去的一点色泽。|illustration
endurance|endur · ance|endure 是撑过，接 -ance 时不保留词尾 e，联想长时间挺住的能力。|跑者迈过石地继续上坡，身后别的跑者落在较远处。|比起快跑几步，更难的是很久之后仍有力往前，从 endure 记 endurance（耐力）。|illustration
undermine|under · mine|under 是下面，mine 是挖掘，地基被一点点掏空。|木椅两条腿里出现许多小洞，底下积出一层木屑。|想象内部被一点点掏空后椅腿就撑不牢，用 undermine a structure 记从根基逐渐削弱。|illustration
tentacle|tent · acle|tent 联想伸展，想象伸出去摸索的一条软腕。|章鱼伸出几条带吸盘的长肢，其中一条卷起贝壳。|沿着吸盘摸到能卷拢贝壳的那条柔软长肢，用 tentacle 记触手。|illustration
uniformly|uniform · ly|uniform 是一致，-ly 描述每一处都一样。|有人用刀把黄油往一片切好的面包上摊开。|让中央和边缘都铺上差不多厚的一层，用 spread it uniformly 记均匀地涂开。|illustration
reproduction|re · product · ion|re 是再次，product 联想产生，生命又产生下一代。|沙滩的小海龟从蛋壳里爬出来，旁边还有没裂开的蛋。|把产卵到孵出下一代连起来，从 reproduce（繁殖）记 reproduction。|illustration
deem|deem|把它联想成审阅人给申请盖下「视为合格」的一枚章。|戴安全帽的人示意住户停下，正前方的楼梯上有清楚的裂缝。|假想检查后作出楼梯不安全的判断，用 deem the stairs unsafe 记认定。|illustration
fellowship|fellow · ship|fellow 是研究员等身份，-ship 记附带的研究职位或资助。|有显微镜的实验桌旁，穿西服的人把一份文件交给研究者。|假想文件批准她用一笔经费专心做研究，用 a research fellowship 记研究奖助金。|illustration
mourning|mourn · ing|mourn 是哀悼，-ing 指表达悲痛的行为与时期。|几个人站在墓碑前，脸朝下，年轻人手里捧着花。|用这束花和墓边沉默的一刻记 mourning，指为逝者悲伤和哀悼。|illustration
premier|premi · er|premi 联想第一，把政府里居首的负责人标出。|长桌主位的人抬手发言，各方与会者朝他看过来。|把他想成主持政府会议的首脑，用 premier 记总理。|illustration
acceleration|ac · celer · ation|celer 是快，-ation 是速度增加的过程。|乘客靠在车座上，头发往后飘，车窗外风景被拉成长线。|想象车速突然升高、身体往后贴住椅背，从 accelerate 记 acceleration。|illustration
deviate|de · vi · ate|de 是离开，vi 联想到路，离开原来划定的路线。|几名车手沿公路走，一名骑手转到旁边的土路。|跟着这一个轮胎走出原路线，用 deviate from the route 记偏离路线。|illustration
courteous|courte · ous|courte 提示 courtesy 礼貌，-ous 表示举止带着礼貌。|车门旁有人扶着门让年长乘客先上，还伸手准备帮忙。|用腾出门口、让人先过的动作记 courteous（有礼貌的）。|illustration
reproach|reproach|想象把错处指出并带着责备的口吻说给对方。|孩子低着头看泥脚印，大人叉腰并伸手指向地面。|想象大人开口责问为什么没在门前擦干鞋，用 reproach him for the mess 记责备。|illustration
regime|regime|联想由一套掌权人员和规则管理国家。|仪式大厅里，装束整齐的人沿中轴两边坐在统治者下方。|把座位、礼仪和权力都集中到高台看，借这场景记 the ruling regime（掌权的政权）。|illustration
duet|du · et|du 提示二，一首曲子由两人共同表演。|两名歌手各拿一支话筒站在同一处灯光下，旁边有钢琴。|从两个声音合唱一首歌，从表示二的 duo 联想 duet（二重唱）。|illustration
extraction|ex · tract · ion|ex 是向外，tract 是拉，-ion 指取出来的过程。|研究者用工具从石块里取出一小段橙色物，手边还有散落的石屑。|把原先嵌在石里的东西单独取出，从 extract（取出）记 extraction。|illustration
mishandle|mis · handle|mis 是弄错，handle 是处理。|接待台上卡着一个被摔坏的箱子，几个人朝柜台比划。|假想搬运行李时把箱子摔破了，用 mishandle luggage 记处理行李不当。|illustration
waken|wak · en|wak 提示 wake，-en 是使进入这种状态。|人从床上撑起上身，转头朝开窗处看，窗边有一只鸟。|假想鸟叫把她从睡梦带回清醒，用 birdsong can waken her 记唤醒。|illustration
reel|reel|想象胶片被一圈圈卷在轴上。|有人用拇指和指尖碰钓竿下的圆盘，上面缠着鱼线。|想象把远处的鱼线绕回这个盘，用 a fishing reel 记钓线的卷轴。|illustration
manor|manor|把它和庄园大片土地中央的大住宅连起来。|大片果园的道路通向一栋带许多窗户和烟囱的大宅。|把有宅子、园地和附属土地的旧式庄园记成 manor。|illustration
conceivable|conceiv · able|conceiv 提示 conceive 构想，-able 表示办得到。|坐在岸上的人望着湖面，想象框里又画出了改变后的另一幅湖景。|如果能把这种变化想象出来，用 it is conceivable 记并非不可想象。|illustration
defendant|defend · ant|defend 是辩护，-ant 指要到庭回应指控或主张的人。|两个人坐在桌前背向观众，面对高台上的法官，其中一人转头和同伴商量。|把与律师商量的人想成受指控后要 defend 自己的一方，用 defendant 记被告。|illustration
irrigate|irrig · ate|irrig 提示 irrigation，-ate 使水到达田地。|一股水从闸口流进主渠，再分到田里一条条苗垄旁。|跟着水从沟渠进到根边，用 irrigate the field 记给农田灌水。|illustration
proximity|proxim · ity|proxim 是接近，-ity 记为距离近的状态。|坐在阳台上的人低头就能看见旁边的公园及里面活动的人。|从阳台到公园只有很短一段距离，用 proximity to the park 记邻近公园。|illustration
residue|residue|把它记成倒掉上层液体后仍贴在杯底的一点东西。|透明罐看着已经空了，玻璃内壁仍黏着几处浅色斑点。|想象倒出内容物之后，这些还留在罐壁上的东西叫 residue。|illustration
analogy|ana · log · y|log 联想关系，用熟悉情形的相似关系解释陌生问题。|老师一手托着心脏模型，旁边放着正在出水的手压泵。|借泵把水往外送解释心脏如何泵血，用 an analogy 记以熟悉的东西类比新概念。|illustration
flicker|flick · er|flick 联想短促闪动，-er 记一小下接一小下。|窗帘向里吹起，窗边蜡烛的火苗也偏向一旁。|想象风一来火焰就忽明忽暗，用 the candle flame can flicker 记摇曳闪烁。|illustration
aerodynamics|aero · dynam · ics|aero 是空气，dynam 是力，-ics 是研究领域。|透明风洞里一段弯曲模型立在中央，白线从周围流过。|顺着这些线看空气怎样掠过物体、影响物体受力，用 aerodynamics 记空气动力学。|illustration
recurrence|re · curr · ence|re 是再次，curr 是跑，-ence 指同一现象又跑回来。|跑步机边的人坐着按住绑带包着的膝盖，旁边还靠着拐杖。|假想膝伤之前已好、这次跑步又出现疼痛，从 recur 记复发 recurrence。|illustration
oasis|oasis|把词记在大片干旱沙漠里的那一点水和绿。|沙丘中间是一潭蓝水，两侧棕榈树在水中投出倒影。|先走过干沙，再看有水有树的小片土地，用 oasis 记沙漠中的绿洲。|illustration
defraud|de · fraud|fraud 是欺骗，de 联想从人手里拿走，合起来记骗取。|柜台展示一条项链，一人给顾客看打开的盒，另一手在柜台下有别的动作。|设想顾客以为买到真首饰，付钱后才发现被掉包，用 defraud a customer 记骗取顾客的钱。|illustration
turnover|turn · over|turn 是转动，over 联想一轮又一轮，把每次销售加起来。|店员在打烊时数钱，身边是已空出好几格的点心柜。|假想把卖出的糕点所得全加一遍，得到的是总销售额 turnover。|illustration
embroidery|embroider · y|embroider 是刺绣，-y 指做这一手艺或绣好的图样。|红花和绿叶已经在绷好的布上成形，手里还拿着针在缝。|目光跟着针把线绣成花朵，从 embroider 记这项刺绣手艺或成品 embroidery。|illustration
attributable|at · tribut · able|tribut 提示归给，-able 表示能把原因连到那一项。|修理工把手指对准滴水的管接头，正下方地面已有一小潭水。|沿水滴从地面往上追到接头，用 the puddle is attributable to the leak 记“可归因于漏水”。|illustration
vain|vain|借「努力过后两手仍空」记无效这层意思。|船里进了水，有人用有洞的小篮舀水，刚抬起水就往下漏。|想象舀得再快水也从洞里回到船上，用 a vain attempt 记费力却没有结果。|illustration
wrench|wrench|把工具记成一张卡紧螺母的硬嘴。|蹲着修车的人把带柄工具卡在前轮中间的螺母上。|用这把工具夹住螺母、加力拧转，记 wrench（扳手）。|illustration
affirm|af · firm|firm 是稳固，af 联想加到上面，把自己的确认再按稳。|会议发言人站起来把手放在胸前，其余人都朝着她。|假想她明确确认支持提议，用 affirm her support 记清楚表达或确认支持。|illustration
denote|de · note|note 联想标记，用一枚记号指明一件事。|女人把手放在地图上，窗外也有一条和图上相似的蜿蜒河道。|用图上一条蓝线代表窗外真实的河，用 blue lines denote rivers 记符号表示某物。|illustration
lag|lag|把队伍画成大多到终点，而有一人还在后方。|沿山路上行的车手与前方一小群车手之间拉开一大段空路。|前面同伴转过弯了、自己还在坡下，用 lag behind the group 记落在后面。|illustration
formulate|formul · ate|formul 提示 formula 形式，-ate 把想法整理成明确方案。|众人围着城市模型谈布局，中间的人拿着计划一边指一边调整。|设想把街道、房屋和公园的零散意见整理为一套方案，用 formulate a plan 记制定计划。|illustration
captive|capt · ive|capt 是抓住，-ive 描述被留在受控制的环境。|窗外几只鸟飞过，窗前的鸟还在关着的笼子里。|看它虽有翅膀却飞不出笼，用 a captive bird 记被圈住或俘获的鸟。|illustration
timidity|timid · ity|timid 是胆怯，-ity 指缺少胆量的状态。|女孩只从教室门后露出半个身子，其他孩子已经坐在桌旁玩。|想象她想参加又迟疑，只敢躲着朝里看，从 timid（胆怯的）记 timidity。|illustration
verdict|ver · dict|ver 是真实，dict 是说，联想审理后正式说出裁决。|法庭里一人从一组人中站起来，朝法官方向宣读消息。|设想这是陪审团的代表报出“有罪”或“无罪”的决定，用 verdict 记裁决。|illustration
aero|aero|aero 提示空气，把它配到航空和飞机的行业标签上。|机库里有一架飞机，发动机外壳打开，技术人员在旁查看。|用机翼旁的飞机发动机记 aero engine，aero 表示与航空有关。|illustration
computerization|computer · iz · ation|computer 是计算机，-ization 把原本手做的流程转到电脑。|桌上摆着电脑和输入设备，一排旧的纸档案柜仍立在房间里。|想象把原来在抽屉翻档案的工作搬到电脑上查询，从 computer 记 computerization。|illustration
verify|ver · ify|ver 是真，-ify 表示作确认，检查某说法是不是真的。|鉴定者拿放大镜细看宝石，桌上盒内还放着另一块供对照。|想象确认成色前先细查，再用 verify the stone’s authenticity 记核实真假。|illustration
enumerate|e · numer · ate|numer 是数字，联想编号一项项写出来。|有人对着自行车伸出几根手指，车的几处部件在圆框里放大显示。|从车把、车座到车轮一项一项报出来，用 enumerate the parts 记逐项列出。|illustration
intimidate|in · timid · ate|timid 是胆怯，-ate 使对方胆怯。|个子高的人弯到桌边攥拳，坐着的人后仰缩手。|假想站着的人故意压近，让对方害怕而不敢反驳，用 intimidate 记恐吓。|illustration
physique|phys · ique|phys 提示身体，把注意力放在身体的整体外形。|泳池旁的人伸展手臂，画出了肩宽与腰腿的肌肉轮廓。|把体格想成从肩、腰到腿的整个形态，用 a muscular physique 记健壮的体格。|illustration
deafen|deaf · en|deaf 是听不见，-en 是使成为。|大船靠岸，一只喇叭朝码头方向响，女人赶紧捂耳。|想象响声强到一时听不见别的，用 the blast can deafen her 记震得耳朵失去听觉。|illustration
analogue|ana · logue|联系 analogy 类比，把另一套系统里同样作用的东西找出来。|人手与机器手相对摆放，机器手也有可弯折的指节。|把机器手看成在功能上对应人手的类似物，用 an analogue of the human hand 记 analogue。|illustration
franchise|franchise|用店铺按统一品牌经营、却由不同经营者开办来记。|三间店面用一样的条纹棚，店员也穿相似的围裙，橱窗摆相同类的货。|若每家由不同经营者获准使用同一品牌开店，这项许可就是 a franchise。|illustration
mechanically|mechanical · ly|mechanical 是机械的，-ly 表示借机器或从机械角度。|传送带上有几只机械臂轮流抓起果子，分放到下方不同篮筐。|不用人伸手挑，按机械臂重复的程序来分，用 sort fruit mechanically 记用机器处理。|illustration
innovate|in · nov · ate|in 是引入，nov 是新，-ate 是行动。|桌边的人在一只碗旁测试小机械臂，夹爪托住一个水果。|想象餐桌原来靠手分水果，现在尝试用新装置改进做法，用 innovate 记创新。|illustration
stimulation|stimul · ation|stimul 提示刺激，-ation 指引出活跃反应的过程。|孩子伸手摸放在托盘里的一组不同材质和颜色的小球。|让粗糙、柔软等不同触感唤起注意与探索，用 sensory stimulation 记感官刺激。|illustration
lapse|lapse|借「滑过」记该留意的一刻溜走了。|厨房里的人把脸转向窗外，锅里的泡沫已经溢过边沿。|只一小会儿没留意，锅就扑出来，用 a lapse in attention 记一时疏忽。|illustration
utility|util · ity|util 提示有用，-ity 指能满足实际需要的程度。|露营者坐在帐篷旁用一件小工具处理手中的物件，地上还有随身用品。|想象户外遇到多件小活，同一件工具都能帮上忙，用 utility 记实用性。|illustration
premature|pre · mature|pre 是提前，mature 是成熟，还没到该发生的时候。|园丁伸手去摘其中一颗番茄，旁边的枝上果实色泽深浅不同。|若这颗番茄还没转红就被摘下，用 premature picking 记做得太早。|illustration
cavern|cav · ern|cav 联想 cave，大到人站在里面也显得很小。|探险者在钟乳石下显得很小，洞里还有能映出石柱的水面。|把一整片地下水和高高的洞顶都收进视线，用 cavern 记这种内部空间很大的洞穴。|illustration
partition|part · ition|part 是部分，-ition 指把一处隔成两处的东西。|半高的木隔墙把厨房的蓝地面和餐桌一侧的木地板分开。|从 part（部分）联想到把一间房分成两部分的实体隔断 partition。|illustration
predecessor|pre · decess · or|pre 是在前，-or 是人，前面负责过同一岗位的人。|年长者将钥匙递给新来的人，桌上放着一箱要移交的东西。|让钥匙从先前坐这张办公桌的人手里交到下一位，带出 predecessor（前任）。|illustration
feudalism|feudal · ism|feudal 是封建的，-ism 指组织土地和权力的一套制度。|城堡台阶上的领主接过农人送来的东西，远处是大片农田。|假想土地由领主控制，耕种者靠使用土地谋生并承担义务，把这类土地和权力的关系记成 feudalism。|illustration
corrode|cor · rode|rode 联想啃，材料表面像被反复啃掉。|海边铁栏的铰链满是红褐色锈斑，表面已经变得粗糙。|想象盐雾和湿气日复一日侵蚀铰链，用 salt water can corrode iron 记腐蚀。|illustration
chant|chant|把词配给许多人连续按节拍重复同一句。|跑道旁的人张嘴举手，几个人的动作和节拍很相似。|把观众反复齐喊的同一句加油口号记成 a chant。|illustration
municipal|municip · al|municip 提示 municipality 市政单位，-al 表示有关。|穿反光衣的工人在公共街道施工，路旁停着橙色工作车辆。|设想这段路由市政府派人修护，用 municipal services 记市政服务。|illustration
dungeon|dungeon|把它记在城堡阴暗的地底牢房。|石阶下来，拿灯的人面对一扇锁住的铁栅，里面很暗。|从城堡地面往下走到用铁门关人的石室，记 a dungeon（地牢）。|illustration
dismay|dismay|把心情想成听坏消息时猛地朝下沉。|女人弯腰往打开的烤箱里看，烤盘上的点心已经塌了。|以为会端出成品，看到塌掉的点心却心里一下沉下去，用 dismay 记失望又惊愕的反应。|illustration
ascribe|a · scribe|scribe 是写，把原因写到事情旁边作为归因。|园丁蹲看枯苗，一旁是浇水壶，土已干裂。|如果她认为苗枯是因为缺水，就用 ascribe the wilting to lack of water 记“把结果归因于某事”。|illustration
bout|bout|把它记为在时间轴上隔出来的一小段强烈症状。|有人裹着厚被坐起来，正拿纸巾捂住鼻子。|想象不适集中在这一小段时间，用 a bout of coughing 记一阵咳嗽。|illustration
renaissance|re · naiss · ance|re 是再，naiss 提示出生，-ance 指重新有生机。|帷幕拉开，台上有人演出，包厢和地面座位聚满观众。|假想剧院沉寂多年后演出再度兴盛，用 a theatrical renaissance 记戏剧复兴。|illustration
hereditary|heredit · ary|heredit 提示 inherit，-ary 指由家族代代传递的。|医生和一家人在一架放大的 DNA 双螺旋模型旁说话。|沿着同一家人一代传到下一代的 DNA 想遗传特征，用 hereditary traits 来记。|illustration
epoch|epoch|用史书里在重大变化处拉开的新一章来记。|蒸汽机车和冒烟的工厂在一处，近前还停着马车。|把蒸汽机与新工厂兴起写在一整段时间上，用 an epoch of industrial change 记历史上的一个时代。|illustration
imperialist|imperi · al · ist|imperial 是帝国的，-ist 指支持相应扩张政策的人。|戴冠者伸手罩住地球仪，球下画着开往远处的船。|把手伸得比本国更远看作扩张 empire 的主张，用 imperialist 记支持帝国扩张的人。|illustration
sly|sly|记嘴上若无其事，心里已经在盘算的小动作。|猫半藏在桌下，只露眼和伸向点心的爪子，做饭的人背对它。|等人没看见才悄悄伸爪，用 a sly move 记狡猾的小动作。|illustration
ascent|a · scent|scent 提示 ascend，联想行程由山脚一路上到山顶。|背包客抬脚登上石阶，山峰还在画面的更高处。|目光从山脚一路跟到山腰，再想到接下来的上坡，用 ascent 记攀登过程。|illustration
youthful|youth · ful|youth 是青春，-ful 是充满。|满头白发的人和两个孩子一起跳绳，三人都腾离地面。|用跟孩子一样活泼的那一下跳跃，从 youth（青春）记 youthful（有青春活力的）。|illustration
cosmopolitan|cosmo · polit · an|cosmo 是世界，polit 联想城市，来自各国的人和文化汇进同城。|同桌的人穿着不同风格的衣服，桌上拼在一起的是许多样式的菜。|把来自不同文化的人和菜聚在一桌，用 a cosmopolitan gathering 记多元文化交汇。|illustration
quicken|quick · en|quick 是快，-en 是使变成。|街上雨水四溅，撑伞的人大步赶路。|设想雨一大，原来的步速立刻变快，从 quick 记 quicken your pace。|illustration
republican|republic · an|republic 是共和国，-an 表示有关或支持。|排队者往透明票箱投票，玻璃里的王冠摆在后方。|用“公职由选举等制度产生”的场景连接 republic（共和国）和 republican system（共和政体）。|illustration
contrive|contrive|联想常规办法都堵住时，又设法想出一条可走的路。|旅行者抬着小车尾门，箱包已经精确叠到后备箱顶。|想象试了好几种摆法才让箱子全放进去，用 contrive to fit everything in 记设法做到。|illustration
furnace|furnace|记在工厂里能让硬金属变为液态的高温炉。|工厂里的大容器和出口烧得通红，一股熔融金属倾进下方模具。|把使材料达到熔化温度的高热设备记成 furnace（熔炉）。|illustration
approximation|ap · proxim · ation|proxim 是靠近，-ation 指一个接近但未完全命中的数。|大罐装着许多颗豆子，旁边少数豆可数，桌上还有一大堆。|先数一小撮，再按大堆约有几撮估总数，估出来的数就是 an approximation。|illustration
thereafter|there · after|there 指已经说的时点，after 指在它之后。|小树苗刚种在土堆上，从它旁边的一串脚印通向远处树林。|用“先栽苗，后来定期去照料”来读脚印，用 she planted it and watered it regularly thereafter 记此后。|illustration
alloy|alloy|想象一种金属与另一种元素混成新材料。|两束加热后的金属液汇进同一只坩埚，旁边放着凝出的金属锭。|设想两种金属熔在一起冷却得到新材料，用 alloy 记合金。|illustration
estuary|estu · ary|estu 联想潮水进出，把它记在河水与海水交会的一带。|浅水中有露出的沙泥滩，一前一后有涉水鸟，水道向远处开阔。|沿河道走到它和海水交汇、滩地受潮汐影响的地方，用 estuary 记河口湾。|illustration
preface|pre · face|pre 在前，face 是正面，正文前先跟读者面对面说几句。|读者从打开的厚书前面翻起一页，桌上还有杯子。|假设这一页在正文之前，先交代作者为何写这本书，用 preface 记前言。|illustration
defective|de · fect · ive|fect 联想做成，de 联想没做到位，-ive 形容带缺陷。|台上一台风扇完整，另一台拆下了护罩，有人正在里面找故障。|从 defect（缺陷）出发，用 a defective fan 记不能正常工作的风扇。|illustration
decipher|de · cipher|cipher 是密码，de 把它还原成读得懂的信息。|研究者用放大镜看拼来的鸟图，桌面散着带字或图案的小纸片。|设想要靠放大和拼合才读懂模糊字样，用 decipher a note 记辨认难读的信息。|illustration
authoritative|authorit · ative|authorit 提示 authority，-ative 描述有资格作出可信判断。|几人围着年长的研究者，看她用放大镜检查桌上的植物标本。|假想她有长期研究和可靠证据，从 authority（权威）记 an authoritative identification。|illustration
universally|universal · ly|universal 是适用全部，-ly 指无论放到哪一组都如此。|同桌男女老少都朝着中间的菜露出笑脸，附近还摆着其他碟子。|假设桌上人人都喜欢这道菜，用 universally liked 记普遍受到喜爱。|illustration
reticent|re · tic · ent|tic 联想静默，re 联想把话收回，-ent 描述少说。|同桌的人互相张嘴说话，中央一人却垂眼托着脸，几乎不参与。|设想大家问起私事，她仍不愿多开口，用 reticent about her life 记寡言、不愿透露。|illustration
offspring|off · spring|off 是从母体出来，spring 联想弹出新生命。|一列鸭雏沿着水边跟住走在前面的大鸭。|从母鸭顺回到跟着它的小鸭，每一只小鸭都是它的 offspring（后代）。|illustration
firmness|firm · ness|firm 是坚实，-ness 指摸上去有多挺实。|顾客把手按在床垫上试，垫面只在掌下微微下陷。|按下去越难陷，触感越 firm，从这个硬度测法记 firmness。|illustration
provoke|pro · voke|pro 联想向前，voke 是唤起，行动把别人的反应引出来。|造型奇特的雕塑前，一人抬手解说，有人转向别人发言。|设想这件作品一展示就激起各方讨论，用 provoke debate 记引发争论。|illustration
exasperate|exasper · ate|exasper 联想火气被刺激到很重，-ate 表示使发生。|桌上揉了好几个纸团，打印机里又卡住一页，使用的人两手都抬起来了。|小毛病连来几遍，终于把人弄得烦透，用 the jam keeps happening and can exasperate anyone 记惹恼。|illustration
counter-offer|counter- · offer|counter 是回应，offer 是报价，对报价另给一个价。|顾客与摊主隔着蔬果摊各伸一只手，像在商量价格。|摊主先说十块、顾客回说八块，这个针对原报价提出的新报价就是 counter-offer。|illustration
designation|de · sign · ation|sign 是标志，联想在名单上给某人某事正式标上资格。|球员列成一排，有人给其中一位交上一件臂带，旁人鼓掌。|若臂带代表队长身份，用 his designation as captain 记对某人作职务指定。|illustration
vessel|vessel|把载货义放在港口能停靠的大型船上。|带桅杆和甲板设备的船驶入港湾，码头在画面一侧。|从船身浮在港水中并能运载人货，记较正式的船舶用词 vessel。|illustration
humanities|human · ities|human 是人，-ities 记关注人和文化的几类学科。|桌边的人一起看书、人物雕像和几件彩绘器物。|从书里的文学和历史、雕像里的艺术想到研究人类文化的学科统称 humanities。|illustration
vegetation|veget · ation|veget 联想植物生长，-ation 指铺在一个地区的植物整体。|河岸一侧密密长着蕨、草和树木，叶子几乎把小路挡住。|视线沿河岸把所有长在那里的绿色植物算成一片，用 riverside vegetation 记河岸植被。|illustration
clothe|cloth · e|cloth 是布，e 让词指把衣物穿到人身上或给人备好。|冬天门口，大人帮孩子把橙色外套拉到身前，旁边还放着围巾。|从 clothes（衣物）联想到实际为孩子穿上保暖衣物的动作 clothe。|illustration
marginal|margin · al|margin 是边缘，-al 在这里指只小小伸出原范围。|两叠硬币摆在一起，右边只高出薄薄一截。|只多一枚时，两叠的差别很小，用 a marginal difference 记轻微的差异。|illustration
intellect|intellect|把它与能将线索组合并判断意思的头脑能力相连。|孩子转动木质立体拼块，旁边三人看着他试出合适的方向。|用观察、推理和想象去解决这道题，这些思考能力合起来就是 intellect。|illustration
ordeal|ordeal|整词记成 an ordeal，一场让人身心受罪的考验|雪山小屋门口，一个裹斗篷的人弓腰在大风里艰难迈步。|想象终于到门口之前，他在暴雪里走了很久，用 a gruelling ordeal 记一段痛苦考验。|illustration
underlying|under · lying|under 是在下方，lying 是 lie 的 -ing 形式，联想 lie beneath 藏在表面之下|女人把蔫掉的植株从盆里拔出，露出泥土下面的根团。|叶子蔫在表面，决定它为什么蔫的问题却可能在根部，用 an underlying cause 记深层原因。|illustration
deformation|de · form · ation|form 是形状，de- 提示偏离原样，-ation 把变化写成名词|压力机的压头抵着金属条，金属两端已弯向上方。|从原形的 form 被外力压弯想到 deformation（变形）。|illustration
domain|domain|用熟悉的 domain name 域名认识 domain 的“范围、地盘”|人在摆满成套工具的工作台上专心拆装发动机。|把发动机维修当成他的专长范围，用 the domain of engine repair 记领域。|illustration
pneumonia|pneumon · ia|pneumon 对应肺，-ia 常见于病名，词首 p 不发音|医生用听诊器检查咳嗽者胸口，桌上放着肺的模型。|把胸口的听诊对到模型上的肺，用 pneumonia 记肺炎。|illustration
swirl|swirl|把整词与 swirl of steam 一团旋动的蒸汽一起记|人从秋叶间走过，落叶在靴子和衣摆外边一圈圈卷起。|眼睛跟着叶片打转，像顺着一阵涡流走，用 swirl 记盘旋。|illustration
elicit|e · licit|e- 提示向外，licit 在这个词里联系“引出”，可连着 elicit a response 记|老师举起手中的小物件，学生看到后立即抬手。|假想老师问“这是什么”并引出学生的回答，用 elicit a response 记把反应引出来。|illustration
mast|mast|用 the mast of a ship 记住船上直立的长杆|船身中央竖着长杆，上面挂帆，船员在下面拉绳。|目光从船板沿杆看到帆顶，记撑起船帆的竖杆叫 mast。|illustration
shapeless|shape · less|shape 是形状，-less 表示缺少|挂着的宽毛衣肩部塌下，松落的袖子和衣身难看出固定轮廓。|从 shape（形状）＋ -less（缺少）记没有明显外形的 shapeless。|illustration
conform|con · form|con- 提示一致，form 是形状，联想套进同一个模子|工人进厂门时都戴着安全帽，还有一人在门外戴正自己的帽子。|别人都按规定戴帽，他也照规则做，用 conform to safety rules 记遵守要求。|illustration
appreciably|appreciab · ly|appreciable 指大到能感觉出来，换成 -ly 就是“明显地”|两盆植物摆到一起，一棵的叶尖比另一棵高出很明显一截。|光用眼比就能感出它高多了，用 appreciably taller 记明显地更高。|illustration
dangle|dangle|用 dangle from 连记，从某处挂下来且能轻晃|女孩坐在高凳上，双脚碰不到地，在凳沿下垂着。|双脚悬空很容易随意晃动，用 let her feet dangle 记让脚垂下来。|illustration
redundancy|redund · ancy|redundant 有多余的意思，redundancy 可用于岗位成为多余后的裁撤|工厂门口的人抱着一箱个人物品走出来，背后的铁门正关上。|假想岗位被取消才需要收拾离开，用 redundancy 记因岗位不再需要而裁员。|illustration
recapture|re · capture|re- 是再次，capture 是抓到、夺得|园丁蹲在打开的栅门旁，把一只羊重新拢到自己身边。|假设它先跑掉过，用 re-（再）加 capture 记 recapture an escaped animal（重新捕回）。|illustration
idealism|ideal · ism|ideal 是理想，-ism 表示主义或思想倾向|墙脚的人正栽小苗，想象框却画出繁花满园、多人共享的样子。|她为自己心中更好的社区先种下这一株，用 idealism 记理想推动行动的态度。|illustration
hydraulic|hydr · aulic|hydr- 提示水或液体，用车间的 hydraulic lift 记整词|修车房中一根粗顶杆把车和升降台抬到工人上方。|设想顶杆靠受压液体推动，从升起来的车记 hydraulic lift（液压升降机）。|illustration
gratis|gratis|联想 gratitude 的感谢，把 gratis 记成“谢一声就能拿”|烘焙摊的店员把一块面包递来，另一只手示意顾客不必付钱。|假想这个是赠送试吃，递过来时不收钱，用 offer it gratis 记免费提供。|illustration
slowdown|slow · down|slow down 是慢下来，合写成名词指速度或增长放缓|施工锥桶挤掉了一条车道，旁边的车辆在弯路上排成长队。|跟着队尾看到车从正常行驶变成缓行，用 a slowdown in traffic 记交通减速。|illustration
despatch|despatch|与常见拼法 dispatch 一起记，词里联想把包裹送出库|仓库工人在厢式货车尾门把包裹递给送货员。|包裹交接后就安排车辆送走，用 despatch a parcel 记发出货件。|illustration
panther|panther|用 black panther 把整词和黑豹的画面连起来|黑色大猫趴在高处横枝上，尾巴从枝旁垂下来。|从树上的黑毛和大猫的体形认出图里的黑豹 panther。|illustration
paradox|para · dox|para- 提示背离，dox 联系 opinion 观点，想成背离常识的说法|一个人对着多块亮着视频通话的屏幕，身旁那把椅子却空着。|联系的人越多，屋里的人却越觉得独自一人，用这种似乎相反又可能同时成立的现象记 paradox。|illustration
reexport|re · export|re- 是再次，export 是出口|吊机吊着木箱从一艘货船移到另一艘货船，两艘船并靠。|假想箱子作为进口货到港，又装往国外，从 re-＋ export 记 reexport（再出口）。|illustration
restrictive|restrict · ive|restrict 是限制，-ive 表示具有这种作用|骑车人在两道很高的围栏之间骑，只剩刚能过单车的窄道。|想象两边把能选的路线限制到只剩一条，从 restrict（限制）记 restrictive。|illustration
lubricate|lubric · ate|lubric 联系滑，-ate 提示做一个动作|修理工用油壶细嘴对准门轴，正要向铰链里滴油。|想象加进去的油让铁片相互滑动、不再卡响，用 lubricate a hinge 记给铰链润滑。|illustration
magnate|magn · ate|magn 提示“大”，像 magnify 的 magn，把 magnate 想成商界的大人物|一人站在整面玻璃窗前，俯看下方几处码头和来往货船。|设想港中许多船运生意都由他掌管，用 a shipping magnate 记航运巨头。|illustration
accrue|accrue|联想 accrue interest，记住它常带着“一点一点长出来”的感觉|一个玻璃罐已经装了很多硬币，手还在一枚枚往里投。|把一次只加一两枚、久了存成一罐的变化记成 accrue over time。|illustration
eradicate|e · radic · ate|e- 提示向外，radic 是根，-ate 让它成为动作|园丁提起一株草，整束带泥的根已经离开地面。|借根和叶都从土里清走的动作，用 eradicate weeds 记根除杂草。|illustration
aggregation|aggregat · ion|aggregate 是聚成一团，-ion 表示过程或结果，联想群羊会合|几股颜色不同的细珠从上方同时倒进同一只碗。|从四处零散的小粒聚到一处形成一大堆，用 aggregation 记汇集。|illustration
discern|dis · cern|dis- 提示分开，cern 联系分辨，像从细微线索里筛出差别|徒步者在雾中眯眼张望，远处的桥塔只露一点轮廓。|在朦胧景色里刚刚认出桥形，用 just discern the bridge 记勉强辨出来。|illustration
commemorate|com · memor · ate|com- 联想一起，memor 是记得，-ate 表示做一个动作|人们围着新种的小树，树旁立着照片并摆着花。|假想以后看到这棵树都会想起相片里的人，用 plant a tree to commemorate her 记种树纪念。|illustration
devastate|de · vast · ate|用 vast 的广大联想破坏过后的大片空地，-ate 提示动作|一家人站在高处，看见镇上树倒、屋顶破损，水漫过街道。|当一场风雨毁了整片镇子，便可说 the storm can devastate a town，记重创。|illustration
enclosure|en · clos · ure|enclose 是围起来，clos 可联系 close，-ure 表示形成的东西|几只山羊躺在木栅内，后方栅栏又在棚屋边合上。|从 enclose（围住）记被栅栏完整围起来的 enclosure（围场）。|illustration
wane|wane|从 the waning moon 记逐渐变小的过程|舞台仍亮着，前面的折椅渐渐空下来，只有少数人还停着。|想象节目近尾声、观众热情慢慢退去，用 interest begins to wane 记逐渐减弱。|illustration
inducement|in · duce · ment|in- 联想引进去，duce 联系引导，-ment 指促使行动的东西|卖家指着沙发的价签或促销牌，女顾客站在旁边端详。|设想卖家给个额外折扣让她点头买，这项促使她下决定的好处就是 an inducement。|illustration
materialism|material · ism|material 在这里联想物质，-ism 表示看问题的观念|有人穿戴考究，坐在一堆购物袋之间，远处的人正在聚餐。|若她用买到的物品衡量生活是否成功，从 material（物质）记 materialism 的重物质生活观。|illustration
standpoint|stand · point|stand 是站，point 是点，联想站在某个位置看事情|两个人站在一座雕塑的不同侧面拍照，看到的轮廓自然有别。|从站的点不一样、看出的样子就不同，联想到看同一问题的 standpoint。|illustration
adverse|ad · verse|ad- 提示朝向，verse 联系转，联想本来顺利的情况掉头朝着自己来|骑车人弯着腰顶雨向前，路上有积水，旁边伞已被吹翻。|用逆风急雨拖慢单车的事实记 adverse weather conditions，不利的天气。|illustration
orderly|order · ly|order 是秩序，-ly 在这里组成形容词|等车的人一位挨一位顺着站好，前面的人先靠近车门。|眼睛沿队尾顺到队首，从 order（秩序）记 an orderly queue（有序的队伍）。|illustration
brandy|brandy|把 brandy 和蒸馏过的葡萄酒连着记，可用“酒经火”联想加热蒸馏|透明瓶和矮杯里盛着琥珀色液体，旁边有一串葡萄。|用葡萄联想到将葡萄酒蒸馏得到的烈酒，从杯中琥珀色记 brandy。|illustration
cordial|cord · ial|cord 联系心，-ial 组成形容词，联想发自心里的热情|门内人与来访者在打开的门口微笑握手，没有把客人晾在门外。|把这次让来访者感到受欢迎的招呼记成 a cordial welcome。|illustration
rein|rein|连着 hold the reins 记，reins 是骑马时手里握着的带子|骑马的人手上有皮带，皮带从手指通到马头的嚼子旁。|顺着骑手用来传递转向信号的皮带，记 a rein（缰绳）。|illustration
carp|carp|用 pond carp 池塘里的鲤鱼固定这个词的名词义|一条金褐色大鱼游在睡莲下面，宽身覆盖成片大鳞。|借池里的宽身大鳞鱼记常见淡水鱼 carp（鲤鱼）。|illustration
secretariat|secretari · at|secretari 联想 secretary 秘书，-at 在整词里帮助记住一个组织机构|开会前有人往每张椅子前摆文件，桌边其他人也在准备。|把会前备材料、会中做记录的机构想进这几双忙着的手，记 secretariat（秘书处）。|illustration
degrade|de · grade|de- 提示向下，grade 是等级，联想掉了一个档次|农人蹲在干裂的地面，几株作物叶尖都垂下来。|假想连年的干旱让好土渐渐丧失保水和养苗的能力，用 degrade the soil 记使土壤质量下降。|illustration
hoist|hoist|跟 hoist a flag 一起记，用一根绳把东西往上提|木箱系在绳端悬空，有人通过上方滑轮拉动另一端。|顺着绳看手往下拉而重箱被往上提，用 hoist a crate 记吊起木箱。|illustration
seizure|seiz · ure|seize 有猛然抓住的意思，用身体突然被一股力量抓住作联想|一人倒在地毯上，肢体旁有抖动线，旁边有人转身来看。|若这种突发的不受控制的抖动来自癫痫发作，可用 a seizure 表达这一次发作。|illustration
asymmetric|a · symmetric|a- 表示不，symmetric 是对称的|人台上夹克两侧翻领不同，纽扣也没有在正中排。|沿衣服中心假划一条线，两边对不上，从 symmetric（对称的）加 a- 记 asymmetric。|illustration
permissible|permiss · ible|permiss 联系 permit 允许，-ible 表示可以|栅门开着，里面的龟抬手示意走到门口的兔子。|把过门设成须先获 permit（许可）的动作，门开且主人同意，就叫 permissible。|illustration
cubism|cub · ism|cub 联想 cube 立方体，-ism 在这里是艺术流派|画家的脸像里同时能看到正脸的眼和侧脸的鼻子，外形由许多色块拼起。|用几何形块把不同角度合在同一张脸上，从 cube（立方体）联想 cubism。|illustration
senator|senat · or|senat 联系 Senate 参议院，-or 表示人|发言者站在半圆议席里面拿着纸，周围坐着听取意见的人。|把这里想成 senate（参议院），里面代表选民发言的人叫 senator。|illustration
drench|drench|用 drenched to the skin 记湿到贴着皮肤的程度|大雨打在骑车人身上，雨衣和短裤湿着，脚下积水反光。|若从肩头到衣摆全部湿透，就用 the rain can drench the cyclist 记淋透。|illustration
fir|fir|用 fir tree 记树名，联想扁平针叶和向上立的球果|雪里一棵常绿树尖顶层叠，侧枝上挂着球果状物。|用冬天仍是绿的塔形针叶轮廓来记 fir（冷杉）。|illustration
living quarters|living quarters|living 是居住，quarters 在这里指住处，用复数连记|同一室内有人整理床铺、有人坐在桌旁，橱柜也放着日用品。|把能睡觉、收放生活物品和歇坐的这一组空间记成 living quarters（住处）。|illustration
redeem|re · deem|用 re- 联想拿回价值，deem 只作拼写提示，可连记 redeem a voucher|顾客把一张蓝色卡片递到柜台前，店员托着系蝴蝶结的礼盒。|凭卡上的资格换来盒子里的礼物，用 redeem a voucher 记用券兑换。|illustration
allude|al · lude|lude 联想 play，想成话在题目旁边打转，用 allude to 连记|两人在椅旁交谈，一人一边侧头说话，一边用手朝别处比划。|假想他只说“上回客厅那件事”就让对方明白，用 allude to an incident 记间接提及。|illustration
ballot|ballot|词首 ball 联想早期用小球投票，现代可用 secret ballot 一起记|一名投票者把纸放进箱顶窄缝，背景有人在隔板后。|在隔板后选好再投入箱里，让谁选了谁不公开，用 a secret ballot 记无记名投票。|illustration
torpedo|torpedo|用 naval museum 里的展品把整词和名词义连起来|展厅支架上有一件圆柱形物体，头部圆尖，尾端带螺旋桨。|沿水下能自行前进的长形外壳看到尾桨，用 torpedo 记鱼雷。|illustration
disarray|dis · array|array 是排好的阵列，dis- 提示拆散、失序|厨房里碗翻了、粉撒开，抽屉和架子上的东西散得横七竖八。|平时各归各处的东西此刻乱作一团，用 the kitchen is in disarray 记一片混乱。|illustration
pipeline|pipe · line|pipe 是管，line 是线，联想一根根管接成线路|巨型管道的剖面露出蓝色液流，管线连过开阔地通到储罐。|顺着液体从一个地方经一长条管输送到另一个地方，从 pipe 记 pipeline。|illustration
baron|baron|用 a British baron 记贵族头衔，并联想 oil baron 石油大亨|城堡前一位穿华袍的贵族站在台阶上，面前有人仰头拜见。|假想他在城堡领地有世袭的男爵头衔，用 baron 记这一级贵族。|illustration
lukewarm|luke · warm|warm 是暖，luke 作记忆提示，把温度想成只多一点暖意|女人低头望着桌上的汤，没急着吃，手在碗边垂着。|假想汤放了一会儿，只剩一点暖意，从 barely warm 记 lukewarm（微温）。|illustration
arrogantly|arrogant · ly|arrogant 是傲慢的，-ly 说明说话或做事的方式|坐着的人扬起下巴交叠双腿，向旁边端盘的人抬起一根手指。|假想他用命令人服侍自己的口吻讲话，从 arrogant（傲慢的）记 arrogantly。|illustration
pellet|pellet|用 wood pellets 木颗粒记住它是小而结实的一粒|一只手把几粒大小相近的棕色小丸撒向兔子的食盆。|从手下每一粒压得圆实的小饲料认 a pellet，记小丸状物。|illustration
adhere|ad · here|ad- 提示贴近，here 借作拼写联想“贴在这里”，用 adhere to 表示紧贴或遵守|实验者戴好护目镜和手套后才举起试样瓶，器具摆得规整。|把每个防护步骤都照规做，用 adhere to the safety procedure 记严格遵守流程。|illustration
stony|ston · y|stone 去掉末尾 e 加 -y，表示石头多或像石头|徒步者在斜坡小径上前进，鞋旁到处是大大小小的石头。|从 stone（石头）想到布满碎石的小路，记 a stony path。|illustration
paralyze|para · lyze|用 paralyzed with fear 记住身体像卡在原地，para 和 lyze 可帮助认拼写|一个人坐在轮椅里，治疗者用手托起他的脚。|设想某种病伤使他没法主动抬脚，用 an injury can paralyze a leg 记使肢体瘫痪。|illustration
parish|parish|跟 parish church 一起记，一座堂区教堂服务周围一个区域|人从镇里的四周小路聚向共同的教堂，尖塔高过附近房子。|把受同一所教堂服务的周边社区合起来记成 a parish（教区）。|illustration
bulky|bulk · y|bulk 是体积，-y 表示具有这个特点|搬运者抱着一只大扶手椅，椅背高到遮住脸，还几乎和门框一样宽。|这件东西难搬主要因为又大又占地，用 bulky furniture 记体积庞大的家具。|illustration
glamour|glamour|用 Hollywood glamour 记住灯光和服饰营造的吸引力|华服来宾下车踏上红毯，两侧有相机，对面是明亮的剧院入口。|把晚装、闪光和众人注视带来的吸引力记成 glamour。|illustration
marxism|marx · ism|Marx 是马克思，-ism 表示思想体系|厂房内工人与穿西服的人面对面交谈，上方另画着大家共同议事的场面。|从工人与所有者在工厂里的位置出发，联想到马克思关于劳动、资本和阶级的理论，用 Marxism 来记。|illustration
apprehension|ap · prehens · ion|prehens 联系“抓住”，-ion 形成名词，联想事情尚未发生，担心已攥住心口|新司机握着方向盘，睁大眼睛看前方，坐旁边的人转头准备用话提醒她。|想象车还没开，心里已经担忧接下来会不会出错，用 apprehension 记这种对将来不安的感觉。|illustration
safeguard|safe · guard|safe 是安全，guard 是守住|画廊工作人员把防护材料垫在彩绘陶器和木架之间。|为了器物运输时不碰坏，先给它垫好保护，从 safe＋guard 记 safeguard the artefact。|illustration
penetration|penetrat · ion|penetrate 是穿进内部，-ion 表示过程或程度|雨打在一侧墙面，剖面画出水穿进砖缝并从内侧滴落。|沿水滴从外墙进到内壁，从 penetrate（穿透）记 water penetration（渗水）。|illustration
downfall|down · fall|down 是向下，fall 是跌落，联想从高位垮下来|昔日坐宝座的人摔倒在台阶旁，王冠滚落到很远的地面。|看到王冠从高座滚到地面，从 fall down 联想到掌权者的 downfall（垮台）。|illustration
outrage|out · rage|out 联想向外涌，rage 是盛怒，想成怒气憋不住了|林中的动物聚到一截树桩旁，几只动物张嘴举起前肢。|设想它们对栖身的树被砍共同发怒，把这种强烈的愤慨记成 outrage。|illustration
plea|plea|把 plea 和 plead 一起记，联想急切请求|骑车人在路边合手求助，车里的人停下来看她。|假想车出了故障、她恳切央求对方捎一程，用 a plea for help 记恳求帮助。|illustration
outlaw|out · law|out 是在外面，law 是法律，联想把某种行为排除出法律允许的范围|有人正把垃圾倒在草地上，执勤者伸手示意他停下。|假设当地制定新规宣布这种倾倒违法，用 outlaw dumping 记宣布倾倒非法。|illustration
troublesome|trouble · some|trouble 是麻烦，-some 表示容易带来某种情况|骑手蹲在单车旁，链条掉下来散在地上，后轮也动不了。|想象链条刚装回去又掉了，用 a troublesome chain 记一条总惹麻烦的链条。|illustration
intermittent|inter · mitt · ent|inter- 提示夹在中间，mitt 联系发出，-ent 组成形容词，记成每次发出之间都有停顿|草地上喷头的细水柱只落到附近一圈，软管还接在喷头后。|想象它喷一轮便暂停，再过一会才开始下一轮，用 intermittent spraying 记间歇喷水。|illustration
impartial|im · partial|im- 表示不，partial 在这里指偏袒某一方|裁判在两队球员中间张开手臂，同时听两边解释。|同样给两边申辩机会，即使一方更讨喜也照规则判断，用 an impartial referee 记公正的裁判。|illustration
divergence|di · verg · ence|di- 提示向不同方向，verg 联系转向，-ence 表示状态或现象|两名设计者分别拿着高楼和低矮建筑模型，桌面摊着图纸。|把本来在同一项目上的想法想成走向两条不同路线，这一分歧就是 divergence。|illustration
magnify|magn · ify|magn 提示大，-ify 是使变成，用 magnifying glass 联想|孩子用放大镜对着一只甲虫，镜内甲虫的腿和外壳显得比实物大许多。|把镜里突然增大的外壳用 magnify the image 记放大图像。|illustration
candid|candid|借 candid photo 的不摆拍，记住说话时的直率|厨房台上摆着烤黑的蛋糕，一人对同伴直视并摊手。|设想她没说客套话，直接指出蛋糕烤糊了，用 candid feedback 记坦率的反馈。|illustration
grieve|grieve|与 grief 一起记，grief 是悲痛，grieve 是经历这份悲痛|墓旁一人低头跪着，旁边人把手搭在他肩上，地上有花。|从失去亲人后的低头和陪伴记 grieve for someone，表示为某人的离去悲伤。|illustration
manhole|man · hole|man 是人，hole 是洞，联想大到能供检修人员进出|路上的圆盖被抬起，下面露出一架供人下去的梯子。|想象维修者从能容一人进入的口沿梯子往下，用 manhole 记街上的检修孔。|illustration
intangible|in · tang · ible|in- 表示不，tang 联系接触，-ible 表示可以|前景伸来一只手，暖色光中两个人相拥，手还停在外边。|手能抓住物品，却不能把两人的亲情握成一个东西，用 intangible 记无形的。|illustration
evoke|e · voke|e- 提示引出，voke 联系呼唤，联想把记忆从脑子里叫出来|有人闭眼闻刚端来的面包，上方画着家人在厨房备食的旧场景。|用闻到的面包香把那次跟家人做饭的记忆带回来，记 evoke a memory（唤起记忆）。|illustration
prospective|pro · spect · ive|pro- 提示向前，spect 联系看，-ive 组成形容词，联想往前看有望发生的事|参观者跟工作人员在实验室穿过器材，工作人员拿着资料向他们介绍。|假想他们还未入职、只是前来了解工作，用 prospective employees 记可能入职的人。|illustration
mover|mov · er|move 去掉末尾 e 加 -er，表示负责搬动的人|两个人抬着沙发从屋门走到敞开的货车旁，内侧已装了纸箱。|家里的大件从旧门口 move 到卡车，负责搬运的人就是 mover。|illustration
constituent|constitu · ent|constitute 是构成，-ent 让人想到其中的一员|有人在听众面前向在座代表展示社区里的秋千图。|假想她住在代表的选区，带来对公共设施的要求，用 constituent 记被代表的选区居民。|illustration
metropolitan|metro · politan|metro 可联想地铁，politan 联系都市，像地铁串起整片城区|列车从郊边的屋顶旁驶上高架，前方是密集的高楼。|从列车把 city 中心和周边连起来的广域场景记 a metropolitan area（大都市区）。|illustration
amidst|a · midst|midst 联系 middle 中间，想成整个人在当中|孩子坐在花地中央，身前和身后都挤满白黄和橙色的花。|让视线找不到没被花围住的一侧，用 she sits amidst flowers 记“在花丛之中”。|illustration
conversant|convers · ant|convers 联想 converse 交谈，熟到能谈得来|维修师傅指出剖开的设备内某条管，旁边的学徒仔细听。|想象师傅能说清每根管的走向，用 conversant with the system 记对这个系统熟悉。|illustration
phonetics|phon · etics|phon 联系声音，像 telephone 里的 phon|大人用张开的口腔模型对着孩子示范说话，孩子也张开嘴。|看舌头、牙齿和嘴唇如何共同发出声音，用 phonetics 记研究实际语音的学科。|illustration
deliberation|deliberat · ion|deliberate 作动词是仔细斟酌，-ion 把过程变成名词|三个人弯腰看同一方案，有人托腮，没有立刻举手决定。|想象他们先比较模型的成本、效果再投票，用 after careful deliberation 记仔细权衡之后。|illustration
constraint|con · strain · t|strain 联想拉紧，con- 想成绑住，末尾 -t 帮助认词形|厨师拉开烤箱后侧着身子操作，背后是离得很近的另一排橱柜。|开门后过道剩不了几步，用 space constraint 记空间限制。|illustration
propagation|propagat · ion|propagate 是繁殖或传播，-ion 指这个过程|园丁把同类小苗一株株安进一行新翻的土里。|假设这排苗由老株的种子或枝条育出，从 propagate（繁殖）记 propagation。|illustration
deter|de · ter|de- 联想让人退回去，配 deter someone from doing 记|骑手在山道上碰到塌石和枝木，停下来撑脚张望前路。|假想见到前方风险便不敢继续，用 falling rocks can deter riders 记使人打消行动念头。|illustration
shelve|shelve|把 shelve 和 shelf 架子一起记，联想放上架子暂停处理|几人讨论模型时，一人把卷起的设计图拿离台面。|假想方案暂时不上工，卷起来先放到 shelf 上，用 shelve the plan 记把计划搁置。|illustration
infest|in · fest|in- 联想钻进去，fest 借 festival 记“成群”|人掀起一片菜叶，叶底密密分布着小虫和被咬出的孔。|想象害虫多到占满菜叶并造成损坏，用 pests infest the cabbage 记虫害大量侵扰。|illustration
characterize|character · ize|character 可指特征，-ize 联想用特点认出某一类|摊位上的挂布和提袋反复用到鲜明的圆、三角和曲线。|从成排作品找出最能让人一眼认出的共同风格，用 geometric patterns characterize the collection 记构成特征。|illustration
vicinity|vicin · ity|vicin 联系邻近，-ity 指状态或范围|俯视图里车站和铁路紧靠好几排住宅，街巷把它们连在一起。|以车站画一个小圈，圈内的住宅都在 in the vicinity of the station，记附近范围。|illustration
scant|scant|用 scant evidence 记“少到撑不起结论”|女人把小罐倾到碗口，能倒出来的粉只剩细细一线。|若要做一整碗而现有粉料远远不够，用 scant supplies 记不充足的用料。|illustration
precarious|precari · ous|用 precarious position 连记，联想脚底随时会滑掉|碗叠得很高，顶上的碗已经向柜边歪斜。|一点碰撞就可能让碗摔下去，用 a precarious position 记危险不稳的处境。|illustration
exert|ex · ert|ex- 联想把力往外用，配 exert pressure 记|有人弓背用身子向下压手柄，泵口流出水。|顺着从双手传到水泵的力，用 exert pressure 记施加压力。|illustration
recollect|re · collect|re- 是再，collect 是收集，把记忆碎片重新收拢|老人端详小贝壳，头上浮出小时候蹲在海滩捡壳的画面。|让这枚贝壳把旧场景带回脑子，用 recollect a childhood memory 记回想起往事。|illustration
condolence|con · dol · ence|con- 是一起，dol 联系悲痛，联想分担伤痛|一人把白花送给坐在照片前低头的人，桌上还有燃着的小灯。|用送花和一句“我为你的失去难过”记 an expression of condolence（吊唁）。|illustration
dormant|dorm · ant|dorm 联系睡，像 dormitory 宿舍里的 dorm|雪地小树没有叶子，枝端却还留着几颗芽。|想象枝芽在严寒中暂时不长，回暖还能再发，用 dormant buds 记休眠的芽。|illustration
vocation|voc · ation|voc 联系呼唤，把工作想成内心一直在叫你去做的事|照料者被大小动物围着，蹲在它们中间耐心喂养和查看。|假想她觉得照护动物是长期愿投入的事业，用 she found her vocation in animal care 记人生志业。|illustration
invert|in · vert|vert 联系转，想象把原先在上面的一头转下去|女人双手握着一个倒扣的透明模具，果冻落在盘上。|从模具口向上变到口朝下，借翻转的动作记 invert the mould。|illustration
precipitate|pre · cipit · ate|cipit 联想头，整词想成事态忽然一头扎下去|孩子触到最前一枚多米诺骨牌，后面几枚立即跟着倾倒。|用最前面轻轻一触迅速引发后续连锁反应，记 precipitate a chain reaction。|illustration
cynical|cynic · al|cynic 是惯于怀疑动机的人，-al 组成形容词|一人微笑捧礼物，另一人交叉双臂，歪头打量递礼物的人。|假想他第一反应是“她送礼必有所求”，用 cynical about her motives 记怀疑别人的动机。|illustration
prevail|pre · vail|vail 联想力量占上风，用 prevail over 或 customs prevail 记|屋里几个人举着杯子围拢聊天，还有猫窝在安静的椅子上。|让亲切的气氛盖过屋里其他动静，用 a friendly mood can prevail 记占主导、普遍存在。|illustration
hasten|hast · en|hast 联系 haste 匆忙，-en 提示使之变得更快|太阳直晒着雪人，雪人脚下已经有了一大摊水。|有了直射阳光，原本慢慢融化的雪就化得更快，用 sunlight can hasten melting 记加速。|illustration
sprawl|sprawl|把 sprawl 与 spread 联想在一起，脑子里留一张四肢摊开的图|有人横靠沙发，双臂沿椅背展开，两只脚伸向地面。|肩臂和腿随意向几边摊开，用 sprawl across the sofa 记四肢摊开地躺。|illustration
lubrication|lubric · ation|lubric 联系滑，-ation 指让接触面变滑的过程|自行车牙盘旁的人拿着细嘴油壶，准备往链条上滴。|从在链条表面加油避免干磨的实际过程记 lubrication（润滑）。|illustration
dogged|dogg · ed|dog 是狗，想象叼住绳结怎么也不松口，形容词读两音节|攀岩的人紧贴陡壁，伸手抓上方岩沿，仍在一步步上攀。|想象几次找不到好支点却继续往上，用 dogged determination 记顽强的决心。|illustration
submerge|sub · merge|sub- 是在下，merge 借来想象轮廓融进水里|两手把玻璃罐压到水线下，罐口附近仍冒气泡。|当手中物件完全没入水面下，用 submerge the jar 记浸没。|illustration
prestige|prestige|搭配 academic prestige 记，想象名声先人一步进门|舞台中央有人接过奖座，台边和观众席都朝她拍手。|用受同行尊重、站在舞台中央领奖的场景记 prestige（声望）。|illustration
affiliate|af · fili · ate|fili 联系家族，联想把新成员接进一个大家庭|穿跑团服的人向穿便服的几人介绍活动，摊桌上放着报名材料。|假想这支小队加入了更大的体育组织，用 affiliate with a sports association 记加入或隶属。|illustration
salutation|salut · ation|salut 联想 salute 和法语 salut，-ation 形成动作名词|来访者提包来到敞开的门边，屋内的人笑着伸手迎他。|想象握手时顺口说“您好”，用 salutation 记问信和见面时的问候语。|illustration
painstaking|pains · taking|take pains 是费心费力，合起来形容工作做得精细|工匠在灯下用小工具给圆形花纹一块块嵌入彩片。|每片都调准位置才放手，把这份极细致且耗力的工作记成 painstaking work。|illustration
missionary|mission · ary|mission 是使命，-ary 在这里表示从事这项使命的人|一名拿着书的旅人向树下围坐的一群人说话，众人朝着他听。|假想他远行到这里向人讲授自己的宗教信仰，用 missionary 记传教士。|illustration
prominence|promin · ence|promin 联系 prominent 突出的，-ence 形成名词|昏暗展厅中只有正中央一幅大画被灯光照亮，观众都望向它。|同一间屋里最显眼、最引人注目的位置给了大画，用 prominence 记这种显著地位。|illustration
explicit|ex · plicit|ex- 联想向外，plicit 联系折叠，想成把折起来藏住的话摊开讲|大人把手指落在形状板的一个方槽旁，孩子拿着小块看她示范。|假想她直接说“把蓝方块放在这一格”，无需孩子猜，用 explicit instructions 记明确的指示。|illustration
finite|fin · ite|fin 联系终点，像 finish，-ite 组成形容词|水坝下面大面积都是干裂地，只剩一小块水池。|用见得到边界、取完将用尽的剩水记 a finite supply，表示供给有限。|illustration
slit|slit|用 a slit in the envelope 和记单词，想象薄薄一道开口|闭着的深色窗帘中间只有一条细长缝，一道光穿过来。|沿着光向上找到两片布间细长的开口，这样的窄缝就是 slit。|illustration
clamp|clamp|联想 clamp 和 clip 都有夹住的手感，clamp 夹得更紧|木工在工作台上用金属工具从两边夹住一块木件。|旋紧后两端一起压住木头，方便继续加工，记这件夹具叫 clamp。|illustration
quota|quot · a|quot 联想“多少个”，用 weekly quota 记可分配或规定的数量|码头的执勤者看着渔网和鱼箱，渔民弯腰把鱼拉上来。|假想每条船每天获准捕捞的数量有上限，用 a fishing quota 记捕捞配额。|illustration
arouse|a · rouse|rouse 是唤醒，把被唤醒的换成一种情绪|大人打开一只箱子，孩子立刻把脸凑近里面亮光处。|用箱盖揭开后眼神从普通变成好奇的那一下，记 arouse curiosity（激起好奇）。|illustration
thrust|thrust|用 thrust into 记迅速而用力往里推|女人两手往前推一本很厚的物件，身体压到塞满的柜子前。|用这次一下发力把东西推进空隙，记 thrust it into the cupboard。|illustration
patron|patr · on|patr 联系父亲，联想在背后照应扶持的人|穿长袍来客在画室与画家伸手交接，画家身边是画笔和画架。|假想来客出钱支持画家继续创作，用 a patron of the arts 记艺术赞助人。|illustration
solvent|solv · ent|solv 联系 solve 解开，联想把债务这笔账解清|店主照常在市场给顾客称货，摊上摆满蔬果。|设想经营收入和现有资产足够还清到期欠款，用 stay solvent 记保持偿付能力。|illustration
tumour|tum · our|tum 联系肿起，用英式拼法 tumour 和记美式 tumor|医生指向人体模型内部的一处圆形隆起，旁边病人认真听。|把医生指出的异常组织团块记成 tumour（肿瘤）。|illustration
fitting|fitt · ing|fit 是合适，fitting 形容和场合很相称|花园小径里人们围着一位长者，有人递上装饰好的花。|设想长者多年照料这座花园，大家就在花园里向她致谢，用 a fitting tribute 记恰当的致敬。|illustration
prophet|pro · phet|pro- 联系在前，phet 联系说，联想先把预言说出来的人|穿袍的人站在较高的石头上朝天光抬臂，众人从下方看去。|把他想成对众人传达神意或预告事情的人，用 prophet 记先知。|illustration
violate|viol · ate|viol 联系强行破坏，-ate 表示动作，用 violate a rule 和记|参观者从隔绳内侧伸手摸展品，安保人员抬手跑来。|隔绳就是不得触碰的界线，越过去等于 violate the museum rules（违反展馆规定）。|illustration
cultivate|cultiv · ate|cultiv 联系耕种，-ate 把它变成动作|园丁把耙子伸向菜地里的土，身边的蔬菜已经排成行。|用挖松土再护理作物的动作记 cultivate the soil（耕作），也可联想到培养能力。|illustration
elaboration|e · labor · ation|labor 是用力工作，想成在简短说法上多花力气，把细节补全|有人对同伴指着建筑的内部剖面，桌上还有许多分开的零件和小样。|把只讲一句“造房子”的方案展开到楼层、房间和部件，用 elaboration 记详细说明。|illustration
slender|slender|用 slender stem 记轮廓细长|舞者踮脚举臂，身体和拉长的腿显得细而修长。|顺着脚尖到指尖看窄长轮廓，用 a slender figure 记苗条的身形。|illustration
placard|pla · card|card 是卡片，联想举起一张能从远处读到的大卡|广场中的人把印有自行车图案的长方牌高举过头顶。|抓住从人群上方把主张亮给大家看的硬板，用 placard 记标语牌。|illustration
nostalgia|nost · algia|nost 联系返回，-algia 联系痛，想回去却回不去|老人看着一张旧照片露出笑容，桌上还有老玩具飞机。|旧照片和玩具让他怀念小时候的日子，用 nostalgia 记对往昔的留恋。|illustration
antagonist|ant · agon · ist|ant- 联系对抗，agon 联系竞赛，-ist 表示人|两人坐在棋盘两侧，分别操控对面颜色的棋子。|与自己争夺同一局胜负的那一方，就是 antagonist（对手）。|illustration
nullify|null · ify|null 是无效，-ify 是使变成|法官高坐，中间摆着一份看似撕开的文件，桌前双方正为它争论。|假想裁决使原合同失去效力，效力等于归零，从 null（无效）记 nullify。|illustration
anatomy|ana · tom · y|tom 联系切开，联想把结构逐层分开看|讲解者让孩子看人体模型胸腹中分开标出的器官，桌上还有几个取下的部件。|把心、肺、胃放回对应位置理解身体构造，用 anatomy 记解剖学。|illustration
outright|out · right|out 联想说出来，right 联想直直地说过去|女人递来一个方案，站在对面的人掌心朝前挡在纸与自己之间。|想象他一点协商余地都没留，当场直接拒绝，用 reject it outright 记彻底拒绝。|illustration
unthinkable|un · think · able|un- 是否定，think 是想，-able 表示能够|搬家车已经装好纸箱，女子却仍蹲下来抱住身旁的大狗。|设想对她来说搬走却留下狗连想都不能接受，从 thinkable（可想象的）记 unthinkable。|illustration
trespass|tres · pass|pass 是经过，tres 联想越过界线|有人从院外攀上围板往里跨，住在门边的人注意到了。|没有得到同意就越过私家围栏，用 trespass on private property 记擅入私产。|illustration
viable|vi · able|vi 联系生命，-able 表示能够，想成方案能活下去|园丁手中的新盆里有长势旺盛的绿苗，旁边的旧盆有一株已经蔫了。|先用能在新盆活下来的苗记 viable 的“能存活”，再用 a viable plan 记能实际行得通的方案。|illustration
interim|inter · im|inter- 提示两段之间，用 interim manager 记过渡|砖房未盖完，工人们在旁边简易木棚里围桌休息。|正式房间建好前先用棚子应付这一段，用 interim shelter 记过渡用的临时住处。|illustration
breeding|breed · ing|breed 是繁殖或培育，-ing 表示过程|棚里一只母羊身旁有几只小羊，栅外有人看护。|眼前的小羊是羊群留下的下一代，从 breed（繁育）记 breeding。|illustration
barren|barren|用 barren soil 记，联想光秃秃的地里连苗都稀少|园丁蹲在干裂的田里，周围只有少数枯枝状的作物。|用难以养出健康作物的贫瘠土地记 barren land。|illustration
assault|as · sault|sault 联想跳扑，配 an assault 记人身受到袭击|公园里一人冲向另一人并伸手，对方后退，巡警正在靠近。|从被逼退的人和赶来的巡警，记 an assault 指对他人的人身袭击。|illustration
animate|anim · ate|anim 联系生命，像 animal 里的 anim，-ate 是使发生|餐桌边原本坐着的人都把脸转向比划着讲话的一位，有人已经笑起来。|假想他的故事让整桌人来了精神，用 animate the conversation 记使谈话有活力。|illustration
tentative|tentat · ive|用 tentative date 记初步试定的日期|建筑师捏着一块楼体模型，还在考虑要把它摆在底板哪边。|设想摆上去只是先看看合不合适，用 a tentative plan 记仍可调整的暂定方案。|illustration
chronological|chrono · logical|chrono 联系时间，logical 联想有条理地排列|狗的照片排成一行，形象从小狗逐步变到成犬。|从幼年那张开始，照拍摄时间先后把照片排好，用 chronological order 记按时间排序。|illustration
probe|probe|用 a probe 探针记动词义，想象把问题向深处探|维修者拿灯照向墙内暴露出来的线路，视线深入墙洞。|外观查不出问题，就沿线往里找原因，用 probe the cause 记深入调查。|illustration
nuance|nuance|用 a nuance in tone 记语气里的一线差别|画画的人把两张蓝色色卡举在眼前，身旁调色盘也有蓝色。|同样叫蓝色，却要放到一起才看出偏暖或偏冷，用 a nuance of colour 记细微差别。|illustration
smuggling|smuggl · ing|smuggle 是非法偷运，去掉 e 接 -ing 说这类行为|执勤者打开旅客的箱子，里面露出藏着的鸟和小动物。|设想动物没申报就被藏在箱里带过关，把躲避检查的非法运输记作 smuggling。|illustration
proportional|proportion · al|proportion 是比例，-al 组成形容词|四只杯子的水位依次升高，杯前的四堆小球也逐步变多。|假设小球加倍时水也加倍，用 water is proportional to the number of balls 记成比例的关系。|illustration
statesman|states · man|state 是国家，man 是人，整词暗含经验与声望|年长者站在桌子中间微笑，两方代表在他身前握手。|假想他有多年公共事务经验，能让两边达成共识，用 a respected statesman 记受敬重的政治家。|illustration
enact|en · act|en- 表示使进入某状态，act 可指法案|议事大厅里许多人举手，前面高台坐着主持者。|提案须经议事和表决之后才正式成为法律，用 enact a law 记立法通过。|illustration
bi|bi|bi- 表示双，bi 也用作 bisexual 的简称|女人头上的想象画面各有一个人，旁边分别有小爱心。|把两份心动联到 bisexual 的简写 bi，形容可能被不止一种性别的人吸引。|illustration
esthetic|esthetic|与 aesthetic 一起记，两者都和审美感受有关|单独摆在聚光灯下的花瓶有蓝橙花纹，有人站着端详。|想象她在比较瓶身比例、花纹和光线怎样构成美感，用 esthetic appeal 记审美吸引力。|illustration
inorganic|in · organic|in- 表示否定，organic 在化学语境中指有机的|研究者夹起一小块透明晶体，盘里还有一批相似矿样。|把桌上的矿物晶体放入无机物这一类，用 inorganic minerals 记无机矿物。|illustration
desertification|desert · ific · ation|desert 是荒漠，-ification 可联想“变成……的过程”|农田的绿作物到人的脚边为止，旁边已经是裂土和风吹的沙。|想象绿地逐年退到更后面，土地渐渐向 desert 转变，用 desertification 记荒漠化。|illustration
embark|em · bark|em- 联想上去，bark 可指船，从登船延伸到启程做事|屋里铺好遮布，刷墙人把滚筒刚抬到大块白墙上。|用滚筒落下第一道想象正式开工，记 embark on a project（着手做项目）。|illustration
cohesion|co · hes · ion|co- 是一起，hes 联系黏住，-ion 形成名词|六个人手拉手在水上木筏围成一圈，身体前倾保持平衡。|各人的力量连在一圈里才不易被浪打散，用 team cohesion 记团队凝聚力。|illustration
conquest|con · quest|quest 联想追求目标，整词记最终征服的结果|有旗帜的队伍穿过城门，城门两侧的人已经屈身。|假想城门从抵抗的一方手里落入进城者之手，从 conquer 记征服结果 conquest。|illustration
rivalry|rival · ry|rival 是竞争对手，-ry 表示这样的关系|泳池相邻泳道的两位泳者同时伸臂往前。|假设两人多场比赛都互相争第一，把持续的竞争关系记成 rivalry。|illustration
daze|daze|和 in a daze 一起记，联想反应慢半拍|地上有碎碟和翻倒的托盘，女人睁大眼朝下看，猫坐在旁边。|用冲击声过后愣在原地的一瞬记 the crash left her in a daze，这个词表示恍惚。|illustration
criterion|criter · ion|criter 联系判断，复数 criteria 可以一起记|园丁把不同高度的苗和木框比较，旁边有一排现成的小苗。|如果她按苗的高度决定哪棵先移栽，那项用来判断的标准就是 criterion。|illustration
piggyback|piggy · back|back 是背，piggy 联想后背上驮着一只小猪|一个人沿岸边小路走，背上还稳稳托着另一个人。|从后面的人搂住肩、双脚不用落地的姿势，记 give someone a piggyback（背人一程）。|illustration
exceedingly|exceed · ing · ly|exceed 是超过，-ly 表示程度，联想超过通常水平|面包店里烤架满满当当，许多顾客已经围到柜台。|设想一个普通早晨竟忙到顾客围满柜台，用 exceedingly busy 记非常繁忙。|illustration
humanitarian|human · itarian|human 是人，整词把焦点放在人的困境和援助上|帐篷边的工作人员扶着裹毯的孩子，旁边有人准备发放物资。|把食物、保暖用品和照护送到灾民身边，用 humanitarian aid 记人道主义援助。|illustration
pledge|pledge|用 make a pledge 和记，联想当众说出愿意兑现的话|海边捡拾垃圾的人围成一圈碰手，脚边有装垃圾的桶。|假想他们郑重约好以后继续清理海滩，这份承诺就是 a pledge。|illustration
conspicuous|con · spic · uous|spic 联系看，联想东西一摆出来就让所有人看到|街上一片黑伞，中央只有一把鲜黄的伞。|用不必找也一眼看中的黄伞记 conspicuous（显眼的）。|illustration
gunpowder|gun · powder|gun 是枪，powder 是粉末，合起来用展签记词义|展柜里大炮旁放着一小堆黑粉和木桶。|把这堆与旧式大炮一起展示的黑色火药记成 gunpowder。|illustration
salvage|salv · age|salv 联系挽救，像和 save 有相似的意思|洪水漫进房间，有人把浸湿的木箱往小船上搬。|想象木箱若继续泡就会坏，趁还能保住它便搬上艇，用 salvage belongings 记抢救财物。|illustration
roam|roam|把 roam 和 room 联想在一起，有空间就到处走走|旅人沿开阔山谷独自走，溪流和草坡往远处伸展。|想象没有固定终点，随地势在这片谷里走走看看，用 roam the valley 记漫游。|illustration
hijack|hijack|用 a plane was hijacked 这个新闻搭配认识劫持义|公交车上一人越过乘客靠近驾驶位，司机回头，座位上的人紧张观望。|假想对方非法夺取车辆控制权，用 hijack a bus 记劫持公交车。|illustration
periodical|period · ic · al|period 是一段时间，想成每隔一段时间就出一期|有人把一本刊物拿到眼前，架上同一栏目还有不同封面。|假想每隔一个 period（周期）就出新一期，这份定期出的刊物叫 periodical。|illustration
colonel|colonel|整词连发音 /ˈkɜːnəl/ 一起记，拼写看上去和读音差别很大|营地旁一名军官伸手指向远处，一列士兵面向他听。|把发命令的军官设想为陆军上校，用这次点兵场景记 colonel。|illustration
fibreglass|fibre · glass|fibre 是纤维，glass 是玻璃，想成把玻璃拉成细丝|工人把白色纤维布平铺在船壳弧面上，旁边还有一卷布。|用可以沿弧面铺开的细纤维层记 fibreglass（玻璃纤维及其材料）。|illustration
artery|artery|用 a main artery 和记，联想从心脏出发的主干道|心脏图上大血管从顶部伸出并向外分支。|沿图中粗红管从心脏向外追，记把血运离心脏的血管叫 artery。|illustration
hoof|hoof|用 horse's hoof 固定画面，复数常写 hooves|马低头看地，一只脚提起来，露出最下端的深色硬蹄。|目光沿马腿找到落地时接触土的硬部位，记它是 hoof。|illustration
gaol|gaol|与 jail 同音同义，可当作旧式英式拼法一起记|带铁栅的石屋沿走廊排开，一个人在栅门外停下。|用这条排满牢房的走廊记 gaol，它是 jail 的传统英式拼法。|illustration
unprecedented|un · precedented|un- 表示没有，precedent 是先例，联想先于现在发生的同类例子|面包摞得比人还高，占了柜台上方很大空间，店员抬头望着。|若店里过去从未烤过这么多，可称 an unprecedented batch，表示前所未有。|illustration
delinquency|delinquen · cy|delinquen 联系 delinquent 违法的，-cy 把行为或状态写成名词|戴帽少年蹲在公园长椅旁涂画，有人从小路走来望向他。|把破坏公共座椅的事算入 juvenile delinquency，记青少年违法或违规行为。|illustration
barge|barge|用 canal barge 记在运河运货的平底船|一条长而低的平底船带着货穿过石拱桥，水道很窄。|从贴近水面的长平甲板记内河上常用的运货驳船 barge。|illustration
forensic|forens · ic|forens 联系 forum 的公共审理场所，-ic 表示相关|戴手套的研究者在显微镜边从容器取样，台面还有待检物。|假想样品是要提交法庭的检验证据，用 forensic analysis 记法庭或法医学鉴定。|illustration
frugal|frugal|用 live frugally 联想处处把已有的东西用足|徒步者在湖边补衣，脚边的餐盒装着带来的简单食物。|不急着买新衣，补好继续穿，也带够用的饭，从这些节省动作记 frugal。|illustration
whisker|whisk · er|whisk 有轻快扫过的动作，联想猫经过时几根细须扫过手背|猫脸特写里，几根细白硬毛从鼻口两侧朝外伸。|沿鼻边一根长毛看到尖端，记猫的这根须叫 a whisker。|illustration
cognitive|cognit · ive|cognit 联系认知，-ive 表示相关，想到脑在辨认、记忆和判断|孩子拿着三角块琢磨能放进哪个洞，想象框画着不同颜色形状的配对。|从辨认形状、比较大小到决定怎么放，记 cognitive skills（认知技能）。|illustration
slaughter|slaughter|用 the slaughter of livestock 认识屠宰义，可和 slaughterhouse 一起记|清洗过的工作间里有成排挂钩，一名工人站在盖着布的工作台旁。|借这里处理牲畜的场景记 slaughter，动词可指宰杀牲畜。|illustration
intensify|intens · ify|intens 联系 intense 强烈，-ify 是使变成|一阵骤雨把树吹弯，行人的伞翻起，脚下已经积水。|用从风雨初起到大得伞都撑不住的变化，记 the storm may intensify（风暴可能增强）。|illustration
eminent|e · min · ent|min 联系向上突出，联想一个人的成就高过周围|台中央的获奖者捧着奖座，同事们在两边和台下鼓掌。|假想她因长期杰出研究受到同行尊重，用 an eminent scientist 记杰出而受敬重的科学家。|illustration
ration|ration|跟 daily ration 一起记，联想每天按份发|露营的人在锅旁把食物分别舀进每人的碗里。|物资有限，每人只能领固定的这一份，用 a food ration 记食物配给量。|illustration
pivot|pivot|用 pivot point 记转动离不开的那一点|跷跷板一端高一端低，两端都绕中间的圆接点转。|用手指在中心圆处沿着木板转动一下，记 pivot 是转动的枢轴。|illustration
insomnia|in · somn · ia|in- 表示没有，somn 联系睡眠，-ia 表示状态|深夜两人还在床上，其中一人睁眼看着上方，另一个侧身已睡。|月亮挂着却迟迟无法入睡，用 insomnia 记持续的失眠困扰。|illustration
accord|ac · cord|cord 联系心，联想各方的心意合到一处|两组人隔着桌子握手，前面还摆着装好的文件。|假想双方谈妥、并把条款写入文件，用 sign an accord 记签署正式协议。|illustration
virtue|virtue|用 honesty is a virtue 固定搭配，联想考验中仍守得住的好品行|孩子屈膝把落下的东西递还给老人，老人低头来接。|假想那是捡到的钱包，靠归还它记 honesty is a virtue（诚实是一种美德）。|illustration
fluctuation|fluctu · ation|fluctu 联系波浪，-ation 把起伏写成过程名词|红白浮标斜浮在起伏的浪间，另一处画出浮标先前的位置。|看浮标随着波峰和波谷忽上忽下，从 fluctuate 记 fluctuation（波动）。|illustration
deception|de · cept · ion|cept 联系抓取或接受，想成让对方接收了假的信息|摊贩向顾客举起一颗好看的苹果，另一只手背着她藏着一颗。|若他用给她看的好苹果做样子，实际却卖掉包的坏果，用 deception 记故意欺骗。|illustration
obscure|obscure|从 obscured 被遮住联想名气也被遮住，用 obscure author 来记|深巷里的一处小展厅藏在爬藤拱门后，路上的行人很少。|设想这店好看却几乎没人知道，用 an obscure gallery 记鲜为人知的画廊。|illustration
insider|inside · r|inside 是里面，-r 表示人，联想知道内情的人|玻璃墙里面的人正揭开物件上的布，墙外几人探头等着看。|假想屋内参与准备的人早就知道布底下是什么，用 insider 记掌握内部消息的人。|illustration
invalidate|in · valid · ate|in- 是否定，valid 是有效的，-ate 表示使成为|维修者在顾客眼前用工具拆开设备外壳，壳旁摆着拆下的部件。|假想保修条款规定擅自开壳后保修失效，用 opening the case can invalidate the warranty 记使失效。|illustration
dramatize|dramat · ize|dramat 联系 drama 戏剧，-ize 表示变成某种形式|舞台上几人穿动物服表演，旁边有人拿着本子，台下坐着观众。|让纸上的故事用服装、角色和动作在舞台上演出来，用 dramatize a story 记改编成戏剧。|illustration
computation|comput · ation|comput 联系 compute 计算，-ation 表示过程|有人拨动算盘，台面按颜色排着几摞硬币。|假想用算盘求出这几摞钱加起来的总数，从 compute（算）记 computation。|illustration
potent|potent|potent 联系 potential 中的“能力”，用 potent force 和记有力义|滴管只滴下几滴深蓝色液体，整碗已经显出很浓的蓝。|少量就能改变一整碗水的颜色，用 a potent dye 记效力强的染料。|illustration
ripple|ripple|联想 ripple effect 涟漪效应，记住一圈带出下一圈|湖面中心有一点水花，周围同心的细圈沿水面向外。|跟着最里面一圈滑到外面，把这一道道小波纹叫 ripple。|illustration
strait|strait|strait 可联想狭窄，和地图上的 a narrow strait 一起记|船在两块陡峭陆地之间一段明显变窄的水道里航行。|用能通船却被两岸夹窄的海上通道，记 a strait（海峡）。|illustration
blindfold|blind · fold|blind 是看不见，fold 联想把布折起来|玩游戏的人眼睛蒙着布，用手摸橙子，其他孩子看着她猜。|把布蒙在眼前只靠手感认水果，记这条蒙眼布是 blindfold。|illustration
outcast|out · cast|cast 有扔的意思，out 是出去，想成被推到群体外|几个人结伴往外走，只有一个人坐在远一点的墙上看。|若这人因为被群体排斥没法加入，从 cast out（赶出去）记 outcast。|illustration
negotiable|negoti · able|negoti 联系 negotiate 商谈，-able 表示可以|两人隔着茶几相对交谈，手势都指向中间。|假想交易价格还可以两边再商量，从 negotiate 记 the price is negotiable。|illustration
proficient|pro · fici · ent|pro- 提示向前，fici 联系做，想成练到做事顺手|陶艺师在转动的轮盘上双手控制泥土，碗形已经拉得端正。|从反复练习到能稳定地做出合格陶碗，用 proficient at pottery 记熟练。|illustration
pamper|pamper|用 pamper a pet 来记，联想把照料做到格外周到|一人靠椅坐好泡脚，旁边还有人把点心端过来。|既准备热水又端来吃的，用 pamper someone 记细致到近乎宠着地照料。|illustration
blaze|blaze|用 a raging blaze 和记，联想远远也看得见的火光|房屋上方蹿出高火焰，远处消防人员已把水喷到墙边。|把平常小火放大到吞掉整面屋顶的规模，用 a blaze 记熊熊大火。|illustration
devour|de · vour|vour 联想吞下，借 de- 记吃完吃尽|山坡上坐着的徒步者已经大口咬着厚三明治，手里还拿着吃的。|假想走完长路饿极了，几口就吃完，用 devour a sandwich 记狼吞虎咽。|illustration
haven|haven|用 safe haven 记可以躲开风浪的地方，也可联想 harbour|暴雨打在大叶子外，几只小动物在贴近地面的叶子底下躲着。|外面雨水四溅，下面却能藏身，用 a haven from the rain 记避风避雨的地方。|illustration
tyranny|tyran · ny|tyran 联系 tyrant 暴君，整词指这样的统治|统治者在高座上，台下人低头伏地，旁边有人持盾守着。|假想所有人都在恐惧中服从他的恣意命令，用 tyranny 记暴政。|illustration
dodge|dodge|用 dodge the ball 记一个快速闪开的动作|球员上身向旁边急弯，球从他肩后掠过。|让眼睛跟着身体从球原来的线路旁一闪，用 dodge the ball 记躲开来球。|illustration
summon|summon|用 summon to court 和记正式传唤，联想一句话把人叫到面前|门口穿正装的人抬手招呼，办公桌旁的人已经转身准备过去。|假想他传来命令要对方立刻到另一个房间，用 summon someone to the office 记召唤到场。|illustration
bitterness|bitter · ness|bitter 是苦，-ness 表示状态，把味觉的苦想成心里久久不散的不满|聚会里其他人抬手大笑，近处独坐的人却抱臂望向一旁。|若她还在为过去被冷落的事耿耿于怀，用 bitterness（怨恨）记久久散不掉的苦味般的情绪。|illustration
entrust|en · trust|en- 联想交进去，trust 是信任|门口的访客手提行李，正把钥匙交给站在门内的人，猫在脚边。|假想临行前把照看屋子和猫的事托给对方，从 trust（信任）记 entrust someone with the keys。|illustration
whaling|whal · ing|whale 是鲸，写 whaling 时去掉 e，-ing 表示活动|帆船出现在海面上，近处一条鲸正浮上来喷水。|把船与近处的 whale 连起来，记 whaling 指的是捕鲸活动。|illustration
auditorium|audit · orium|audi 联系听，-orium 表示场所，联想很多人坐下听台上|从成排观众座椅望向灯光明亮的舞台，可看见一整座高厅。|从 audience（观众）看他们聚在同一处观看或倾听，用 auditorium 记礼堂。|illustration
seniority|senior · ity|senior 指资深者，-ity 表示地位或状态|年长的工人在成排工具旁介绍，身后一排年轻工人正看他示范。|假想他进厂最早、资历最长，从 senior（资深的）记 seniority（资历）。|illustration
substantiate|substanti · ate|substanti 联系 substance 实质，-ate 表示施加动作|有人围着完整骨架和散放的骨骼碎片检查，对比位置和形状。|设想拿真实化石去支持对动物体形的判断，用 substantiate a claim 记为说法拿出证据。|illustration
monologue|mono · logue|mono- 是一个，logue 联系说话|聚光灯下只有一名演员开口比划，其他人都在台下听。|从 mono-（一个）记全段只有一个人说的 monologue。|illustration
plateau|plateau|借 plate 平盘联想高处有一片开阔平面|大片平平的草地抬高到峡谷上方，远边缘突然跌落成峭壁。|把平顶和高边一起认出来，用 plateau 记高原。|illustration
acknowledgment|ac · knowledg · ment|knowledg 联想 knowledge，-ment 形成名词，整词联想让别人知道你认可这件事|会议桌边的人向站着的讲解者和模型的制作者微笑，有一人抬手示意。|假想大家公开承认成功离不开这位制作者，从 acknowledge（承认）记 acknowledgment。|illustration
traverse|tra · verse|tra 联系越过，verse 联系转向，整词联想从这一侧走到另一侧|背包队从山谷斜坡的一边沿碎石路走向另一边。|沿队伍的足迹在地图上横穿这片山谷，用 traverse the valley 记横越。|illustration
parameter|para · meter|para 联想在旁，meter 联系度量，想成决定计算结果的设定项|研究者旋动带管路水槽侧面的控件，水中有流线。|假设实验规定要调的项目是水流速度，把这个影响结果的可设定变量叫 parameter。|illustration
macroeconomics|macro · economics|macro- 是宏观、大尺度，economics 是经济学|研究者看的是一幅同时画出工厂、住宅、农田和交通的全景模型。|把研究尺度从单家工厂放大到全社会的就业和产出，从 macro-（大尺度）记 macroeconomics。|illustration
inconsistency|in · consist · ency|in- 是否定，consist 联系前后相符，-ency 把状态写成名词|同一辆倒地单车前，两个人各指相反方向，第三人在中间听。|两个人对发生经过指向不同，若说法不能吻合，这个差异就是 inconsistency。|illustration
articulate|articul · ate|articul 联系关节，联想让意思像活动关节一样分节展开|发言者站在桌边把手势停在重点处，几个与会者专心看她。|假想复杂的提案也被她讲得条理清楚，用 an articulate speaker 记善于清楚表达的人。|illustration
freight|freight|用 freight train 对照 passenger train 记谁或什么在车上|码头吊臂吊起一个集装箱，旁边还有等着接运的铁路货车。|跟着箱中货物从船换到火车，用 freight 记运输中的货物。|illustration
engulf|en · gulf|en- 联想包进去，gulf 是海湾，想成一股水把东西围住|沙堡立在近岸，一道大浪已经涌上它的四周，泡沫几乎盖顶。|想象浪再进一点就把整座沙堡吞掉，用 engulf the sandcastle 记吞没。|illustration
starvation|starv · ation|starv 联系 starve 挨饿，-ation 指状态或过程|一只很瘦的狗伏在空盆旁，有人蹲下来给它带食。|假想长时间没有足够食物已经威胁它的生命，用 starvation 记严重饥饿乃至饿死的状态。|illustration
civic|civ · ic|civ 联系 citizen 市民，-ic 表示与之有关|公共建筑门前聚着街坊，站在入口的人抬臂朝他们讲话。|假想这里正办本市居民的公共活动，用 civic gathering 记市民集会。|illustration
sampling|sampl · ing|sample 是样本，去 e 接 -ing 表示取样过程|盘旁有一大碗混合小球，有人只捡了少量装到小碗里。|从整碗取有代表性的一小份来观察，从 sample（样本）记 sampling（抽样）。|illustration
ascend|a · scend|scend 联系攀爬，用 ascend the stairs 记向上义|热气球已经脱离地面，底下的人仰头看着它越来越远。|视线跟气球从山坡升向天空，用 the balloon ascends 记上升，原形是 ascend。|illustration
degradation|de · grad · ation|de- 提示向下，grad 联系台阶或等级，-ation 表过程|地面裂成许多片，原有的庄稼已经枯掉，旁边还看得到绿垄。|想象好地变成不能种的裂土，从 degrade（使变差）记 land degradation。|illustration
integrity|integr · ity|integr 联系完整，-ity 表示品质，联想原则在压力下仍保持完整|市集上的人对着失主伸手递回钱包状的小件。|即使无人监督也把拾来的东西还给原主，用 integrity 记正直诚信。|illustration
hamper|hamper|用 hamper progress 联想脚被沉重的东西拖住|轮子陷进潮湿土块，有人弯腰费力推载满物料的小车。|想象泥让车每次都只挪一点，用 mud can hamper progress 记阻碍进度。|illustration
stipulate|stipul · ate|用 stipulate that 记写得明白而有约束力的约定|一人在楼梯口指着墙面向一位住户解释，另一手还提着猫笼。|假想租约白纸黑字写着可不可以养猫，用 stipulate a condition 记明确规定条件。|illustration
bonded|bond · ed|bond 可指担保，-ed 表示已处于这种状态，搭配 bonded warehouse|穿制服的人站在装木箱的港口仓门旁，背后还有靠岸的货船。|设想进口货暂存仓内、税款等办出仓时再结，用 a bonded warehouse 记保税仓库。|illustration
pragmatic|pragmat · ic|pragmat 联系做事，-ic 组成形容词，联想先问办法能不能解决眼下的问题|有人蹲在晃动的桌脚旁，拿一小块东西往短腿下面垫。|先用手边小块垫稳定桌子就能吃饭，用 a pragmatic solution 记务实能用的办法。|illustration
materialize|material · ize|material 可指有实体的材料，-ize 表示变成，联想草图变成能摸到的东西|设计者托着小房屋模型，身后是已经建成、形状相近的实物建筑。|从只在图纸和模型里到眼前真有一栋屋，用 the plan began to materialize 记逐步实现。|illustration
cartridge|cartridge|和 ink cartridge 一起记，联想卡进机器里的一整个更换单元|打印机盖被掀起，使用者正把一块盒状的耗材安进去。|用这块可以装取、里面供墨的盒子记 an ink cartridge。|illustration
industrialize|industri · al · ize|industrial 是工业的，-ize 表示变成，联想机器和工厂逐渐成为生产主力|一侧还有住宅和田地，另一侧已增建成片厂房和烟囱，人们向厂区走。|从以田地生产为主到工厂成片运转，用 a region begins to industrialize 记开始工业化。|illustration
rotary|rot · ary|rot 联系 rotate 转，-ary 组成形容词|工具台上的圆形切片绕着机器中央的轮轴，外面套着护罩。|沿圆片看它绕同一轴转动，从 rotate（旋转）记 a rotary blade。|illustration
coincide|co · in · cide|co- 表示一起，借 in 联想落进同一个时间格|孩子正朝生日蛋糕的蜡烛吹气，窗外烟花也亮了起来。|想象烟花恰在吹蜡烛那刻绽开，用 the celebrations coincide 记同时发生。|illustration
inattention|in · attention|in- 表示缺少，attention 是注意力|有人托着脸看窗外，水龙头还开着，水已经从杯中溢出来。|该看的杯子被忘在视线下面，从 attention 加 in- 记 inattention（疏忽大意）。|illustration
bazaar|bazaar|用 covered bazaar 记有多排摊位的集市|挂着彩布篷的一条巷子里摆着成排摊位，从编织品卖到陶器。|从巷口逛到里面的各种货摊，用 bazaar 记这种市集。|illustration
deluge|deluge|用 a deluge of rain 记水大量涌下来的样子|屋檐流水连成一片，雨水在院中积成大片，几个人躲在门廊。|用雨密到让院子很快像一面水镜的画面记 a deluge（暴雨）。|illustration
stiffen|stiff · en|stiff 是硬而难弯，-en 表示变得或使变得|飞机乘客从一排座位间撑着腿起身，动作显得吃力。|假想坐久以后膝盖由灵活变僵，用 knees can stiffen after a long flight 记变僵硬。|illustration
paralyse|paralyse|paralyse 与美式 paralyze 对照记，联想让原来能动的停下来|治疗者双手托着坐姿病人的一条小腿，病人身体仍在床边。|设想受伤后那条腿无法自行活动，用 the injury can paralyse the leg 记造成瘫痪，paralyse 是英式拼法。|illustration
linger|linger|借 long 联想时间拉长，用 linger over coffee 来记|路上其他人已往远处走，穿橙裙的人还靠院门与一位住户讲话。|假想已经道别却舍不得走，还在门口多说几句，用 linger at the gate 记逗留。|illustration
stranding|strand · ing|strand 是使搁浅，-ing 可指事件，联想退潮后困在岸边|一条鲸横在很浅的沙滩边，人们涉水聚到它旁边。|本该游在深水里，却因搁浅离不开沙床，用 a whale stranding 记鲸搁浅事件。|illustration
patriotism|patriot · ism|patriot 是爱国者，-ism 表示思想或信念|人群在赛场边裹着三色旗，场内还有同样的旗帜和游行者。|用在公开场合珍重举着国旗的情感记 patriotism（爱国情怀）。|illustration
refinement|re · fine · ment|re- 联想再做一遍，fine 是精细，-ment 表示过程或结果|有人给两把相同木椅中的一把加上软垫，另一把仍露着木座。|原椅子已能坐，加上一层垫使坐感更好，用 a refinement 记在已有基础上的小改进。|illustration
preach|preach|把 preach 和 preacher 连起来，联想到讲坛上向会众宣讲|教堂里的人站在十字架下方的讲台后，双臂张开面向听众。|从台下听他讲解信仰、劝勉众人，用 preach a sermon 记讲道。|illustration
meek|meek|用 a meek voice 记柔顺得很少提出反对的样子|一人抬手指出方向，旁边的人低着头把手收在身前。|假想她有自己的想法却不作争辩，用 a meek response 记温顺、少反抗的回应。|illustration
accompaniment|ac · compan · i · ment|accompany 是陪伴，接 -ment 时 y 变 i，联想一条声部陪着主旋律|歌手站着握话筒，坐在一旁的人弹三角钢琴。|唱的旋律在前，钢琴为它配节奏与和声，从 accompany（伴随）记 accompaniment。|illustration
logistics|logistics|用 event logistics 记人与物怎样按时到齐|仓库传递纸箱的人分散在货架、门口和车尾，有人给他们指挥路线。|把何时取箱、怎样装车和送往哪里安排到一起，用 logistics 记物流和运输调度。|illustration
perceptible|per · cept · ible|percept 联系 perceive 察觉，-ible 表示能被|有人把脸凑向装水的玻璃杯，杯中能看到一条很细的水面线。|相较一眼瞧见，靠近仍能辨认的细差也算 perceptible（可察觉的）。|illustration
adept|adept|用 be adept at 记处理起来得心应手|车匠把自行车支好，在整齐摆开的工具中取用一件去调整前轮。|设想他很快选对工具、找准要拧的部位，用 adept at repairing bikes 记擅长修车。|illustration
pretentious|pretenti · ous|pretenti 联想 pretend 装作，-ous 表示有这种特征|餐桌前的人披红衣、戴白手套，举手摆出很夸张的姿态，别桌的人也在看。|想象普通用餐也要刻意显得尊贵，用 pretentious behaviour 记故作不凡。|illustration
peripheral|peripher · al|peripher 联系周边，-al 组成形容词，联想外圈与中心|几个人围着大型发动机操作，另有拆下的小部件放在远离中心的一侧。|把放在机器整体外围、对眼下主故障较次要的件叫 peripheral parts，帮助记“外围的、次要的”。|illustration
deterioration|deterior · ation|deterior 联系变得更差，-ation 记录变化过程|长椅表面漆已脱落，木条发暗，周围地上一直有积水。|从一把好椅渐渐变到油漆、木料都坏掉，从 deteriorate 记 deterioration。|illustration
alienation|alien · ation|alien 有陌生的意味，-ation 表过程或状态|热闹的人群聚在桌旁，一个人远远坐在台阶上低头。|假想明明身在同一聚会却感到与人群隔开，用 a sense of alienation 记疏离感。|illustration
indispensable|in · dispens · able|in- 表示不，dispense with 是省掉，-able 是能够|攀岩者悬在岩壁外，身体靠一根绳承托着。|设想此时绳子不可拿走，从“没有它便无法继续”记 indispensable。|illustration
negligence|neglig · ence|neglig 联系 neglect 疏于照管，-ence 表示状态或行为|天花板水滴落到满桶里，地板已淹湿，住户还背身坐着。|如果该检查维修却一直没管才让水淹开，用 negligence 记本应注意却没尽责。|illustration
terrestrial|terr · estrial|terr 联系地面，像 terrain 里的 terr|龟在池边陆地上爬，四只脚都踩着沙地，水中另能看到游鱼。|把沿陆地走的龟与水中的鱼分开，从 terra（土地）记 terrestrial animals。|illustration
starch|starch|跟 potato starch 和记，也可以想起浆洗衬衣时用的浆|土豆放在案前，做饭的人把一勺白粉加进混合碗里。|从土豆中常见的储藏性成分想到烹调用白色淀粉，记 starch。|illustration
situational|situation · al|situation 是情境，-al 表示和它有关|孩子在座位上做卷，周围几个人交谈走动，他皱眉捂着耳朵。|假想他的紧张来自这一次嘈杂考场，用 situational stress 记特定情境引起的压力。|illustration
headlong|head · long|head 是头，long 联想沿着一个方向直冲|有人上半身扑上沙发，头和肩先落，双脚扬在空中。|看清运动的方向是头冲前面，用 fall headlong onto the sofa 记一头栽过去。|illustration
monopoly|mono · poly|mono- 表示单一，poly 在这里联系售卖，联想整条街只准一家卖|街市上好几个摊位都摆着相同食物，中间只有一名卖家面向排队的人。|如果镇上只有这一家供货，顾客无处另买，从 mono-（一）联想 monopoly（垄断）。|illustration
quarry|quarry|用 a stone quarry 记住地点义，联想一面面露出的岩层|分层开挖的石壁围着作业面，挖掘机把成块岩石装上卡车。|沿一卡车石头回看被切出的大台阶，这个露天采石地叫 quarry。|illustration
wallaby|wallaby|用和 kangaroo 对照来记，抓住体形较小这个线索|一只长尾、耳朵竖起的动物在灌木间站着，腹袋还有小脑袋。|把体形较小但同样有育儿袋的袋鼠类动物记成 wallaby。|illustration
hustle|hustle|用 hustle to catch the train 记匆匆赶路的节奏|旅客提着包跑向车门，前面的人已经抬脚跨上车。|想象车要发了，来不及慢慢走，用 hustle to catch the train 记匆忙赶车。|illustration
layman|lay · man|lay 表示非专业的，man 指人，联想用外行也懂的话解释|技师在巨大齿轮旁比划，听讲的人穿着日常衣服，还在托着下巴琢磨。|把需要技师用通俗话解释齿轮的普通听众叫 a layman。|illustration
dart|dart|名词 dart 是飞镖，动词联想像飞镖一样一下窜出|松鼠四脚离地窜过林间小径，后面的徒步者刚回头看。|像一支突然射出的小镖，一瞬从这边到那边，用 dart across the path 记猛冲。|illustration
refrain|re · frain|re- 联想把动作收回，frain 联系缰绳，记 refrain from 是把自己拉住|参观者俯身细看花瓶，却把双手背到身后。|她想摸清花纹但把手收住，用 refrain from touching 记克制自己不触碰。|illustration
nitrate|nitr · ate|nitr 联系氮，-ate 是多种含氧酸盐名称常见的末尾，想起硝酸盐这个分类|园丁握着小勺，往幼苗旁的土里撒了几粒白色颗粒。|把颗粒想成给作物补氮的硝酸盐肥料，用 nitrate fertiliser 记 nitrate。|illustration
detract|de · tract|de- 联想离开或减少，tract 联系拉，像把原有的价值往下拉|喷泉花园里，一人举手皱眉看向花坛旁的杂物，水池就在身后。|原本好看的花园会被杂物减损美感，用 the mess can detract from the view 记使逊色。|illustration
quench|quench|跟 quench your thirst 一起记，联想把口渴像小火一样浇灭|徒步者仰头喝水，手中的瓶底朝上，湖和山在身后。|口渴得难受，喝几口水使这种感觉退去，用 quench your thirst 记解渴。|illustration
adversity|advers · ity|advers 联系 adverse 不利的，-ity 表示处境|屋顶漏雨，地上放着好几个接水盆，屋里的人仍一起清理和递东西。|想象屋里虽乱却必须彼此帮着克服困难，用 face adversity 记面对逆境。|illustration
wretched|wretch · ed|wretch 指可怜的人，联想那人当下的境况|雨地里一人抱膝坐在长椅上，坏掉的伞倒在水洼边。|雨挡不住、人又冷又难受，用 feel wretched 记心情或身体十分糟糕。|illustration
endow|en · dow|dow 联想 dowry 带来的财物，想象拿出本金让事业持续|穿正装的人把带礼带的盒子交给实验室的人员，显微镜摆在旁边。|把盒子看成能够长期支持研究的捐款，用 endow a research fund 记捐资设立研究基金。|illustration
fob|fob|跟 key fob 一起记，盯住钥匙圈上多出来的小东西|一只手把小遥控器朝汽车举起，下方还挂着几把钥匙。|顺着钥匙圈找到那个用于开车锁的挂件，记 key fob。|illustration
translucent|trans · luc · ent|trans- 是穿过，luc 联系光，-ent 组成形容词|植物隔着一扇磨砂板，日光能透过去，叶片只能看出模糊轮廓。|光能过，细节却分不清，用 translucent glass 记半透明玻璃。|illustration
gorge|gorge|联想整词的喉咙义，把峡谷想成大地的窄喉咙|两道高岩壁夹出一道窄谷，河水贴着谷底奔流。|从崖顶望下，那条深而窄的河谷就是 a gorge。|illustration
indebtedness|in · debt · ed · ness|in debt 是欠债，-ness 把这样的状态名词化|女人面前有空钱包，画面侧面几只手朝她伸来。|假想伸手的人在等她还钱，钱包却不够支付，用 indebtedness 记负债的状态。|illustration
immerse|im · merse|im- 提示进入，merse 联系没入，联想整个人都泡进去|树林里的人窝在扶手椅上专心读书，四周是高树和远山。|让书里的内容像树林把人围住一样占满注意力，用 immerse yourself in a book 记沉浸读书。|illustration
veteran|veter · an|veter 联系年长，联想在一个行业待久了的人|年长面包师在中央揉面，两侧较年轻的助手看她的手。|想象她多年都在靠这双手做面包，用 a baking veteran 记有多年经验的老手。|illustration
perpendicular|per · pend · icular|pend 联系悬挂，联想铅锤吊线和水平线成直角|木匠把拐尺放在横梁和竖柱的拐角，两边和尺边贴合。|让竖柱和横梁夹成九十度，用 perpendicular 记两线互相垂直。|illustration
saline|sal · ine|sal 联系 salt 盐，-ine 提示性质|池水边沿聚着白色晶体，浅水与干地之间像镶了一圈盐。|想到水分蒸发却留下盐，从 salt 联系 saline water（含盐的水）。|illustration
concession|con · cess · ion|cess 联系让出或退让，-ion 表示行为或结果|两个邻居隔着院子对话，一人正把绳桩挪到靠近自己的一边。|假想双方争分界线，他主动让出这半步，给对方一点空间，就是 make a concession。|illustration
displacement|dis · place · ment|dis- 提示离开，place 是原来的位置，-ment 表结果|洪水中的镇房只露屋顶，一行人提着行李沿坡向上走。|原先住在下方，因水灾不得不搬走，从 displace（迫使离开）记 displacement。|illustration
emigrant|e · migr · ant|e- 表示向外，migr 是迁移，-ant 指人|带箱的旅客背对岸上挥手的亲友，正在沿坡道登船。|站在送行人所在的国家看，从本国搬去别国定居的人就是 emigrant。|illustration
precede|pre · cede|pre- 是在前，cede 联系走，联想比另一个事件早到|晚餐还未开吃，餐桌留着摆好的一圈盘子，一人先起身说话。|把开场的话放在第一道菜之前，用 the speech will precede the meal 记先于。|illustration
diaphragm|dia · phragm|dia- 联系横贯，phragm 联系隔开，想成胸腹之间横着一层膜|人体模型剖面上，讲解者指着两片肺和腹部之间的弧形边界。|用上下两个空间的分界记呼吸时会活动的横膈膜 diaphragm。|illustration
numerate|numer · ate|numer 联系 number 数字，联想见到数字就能处理|柜台上排着不同硬币，店员正用手给顾客数找零。|能熟练数清每种硬币、算出该找多少，从 number 联系 numerate（具备基本计算能力）。|illustration
concerted|concert · ed|concert 联想音乐会里的协同，-ed 表示已有这种安排|几个人围着倒树，分站两侧共同拉抬，力量都用在同一截树干。|一人抬不起，众人商量齐发力，用 a concerted effort 记协调一致的努力。|illustration
prairie|prairie|用 North American prairie 和记，抓住宽广开阔的画面|几头野牛在满眼草浪的平缓长地上吃草，视线远处少有树。|把野牛成群和开阔北美草原的环境连起来，记 prairie。|illustration
mighty|might · y|might 可指力量，-y 表示具有这种特点|一棵老树的主干很粗，宽树冠远超下面的草丛和岩块。|用粗树干撑起巨大枝叶的形象记 a mighty oak（强壮高大的橡树）。|illustration
opium|opium|可和 poppy 罂粟一起记，从历史课场景认词|玻璃柜内陈列干罂粟果，旁边小瓶里放着棕色物质。|把玻璃瓶作为博物展品来看，用它记 opium（鸦片），即从罂粟得到的麻醉性物质。|illustration
falcon|falcon|和 falconry 驯鹰活动一起记，联想翼尖细尖的猎鹰|一只尖翼猛禽俯向悬崖边的巢，脚爪已经张开。|盯住尖长双翼和从空中俯下的身影，用 falcon 记隼。|illustration
boycott|boycott|把它记成集体拒买或拒参加，用 boycott a brand 和记|几位顾客提着篮子离开商店，空购物篮还留在入口外。|设想大家约好因某项争议停止光顾，用 boycott a shop 记联合抵制购买。|illustration
equitable|equit · able|equit 联系公平，-able 在这里组成形容词|不同身高的孩子站在不同高度的箱上，都能够到同一个水池。|给孩子各自所需的高度，最后大家都能用水，用 an equitable solution 记兼顾各人需要的公平做法。|illustration
petite|petite|借法语 petit 小来记，常用来形容个头小巧|试衣时一个人比身边的同伴矮小许多，裁缝正俯身量她的裤腿。|用专按较小身形裁衣的情境记 a petite woman（娇小的女性）。|illustration
iconic|icon · ic|icon 是标志或图标，-ic 表示具有这种特征|游客举着相机对准跨河的连续石拱桥，都从同一面拍它的轮廓。|设想一看这座桥的拱形就知道当地是哪里，用 an iconic bridge 记标志性的桥。|illustration
catalyst|cata · lyst|由化学课的催化剂联想促成变化的人或事|公园的垃圾旁先有人蹲下来捡，后面的几个人拿着袋子也开始清理。|将第一个主动捡的人当成触发整群人行动的 catalyst，记促成变化的人或事。|illustration
kernel|kernel|从 corn kernel 记谷粒，再联想包在壳里面的仁|核桃壳裂成两半，旁边露出皱褶状的可食果仁。|先把壳放到一边，里面的果仁叫 kernel。|illustration
synopsis|syn · opsis|syn- 是一起，opsis 联系看，联想把各部分合在一起看|桌上一册像故事书，旁边另排出几幅只抓主人公和主要时刻的小图。|把整本的情节缩成几件大事来交代，用 a synopsis of the story 记故事概要。|illustration
suppression|sup · press · ion|press 是压，sup- 联系往下，-ion 把动作写成名词|一只大手压向一群拿扩音器的人，扩音器被挡在手下。|把压住扩音器想成阻止人公开发声，从 suppress（压制）记 suppression。|illustration
abound|abound|用 abound in 和记，联想一找就有、遍地都是|孩子走进原野，野花从脚边一直铺到远方。|用放眼看去比比皆是的花记 wildflowers abound（野花大量生长）。|illustration
ponder|ponder|ponder 可联想 pound 磅，像把不同选项放秤上称|女人托腮对比桌上的两座小房模型，没有马上选其中一座。|假想她把采光、空间和费用都想一遍，用 ponder the options 记仔细考虑。|illustration
destine|destine|跟 destination 目的地一起记，想成路线提前安排好了|舞者沿长路走向前方已经亮起灯的空舞台。|想象舞台像在等她一直走来的结果，用 be destined for the stage 记注定走上舞台，词形来自 destine。|illustration
surpass|sur · pass|sur- 提示超出，pass 是超过、经过|一棵直树已经长得比旁边弯曲的老树高出大截。|以矮树的高度为线，看旁边的树继续长过那条线，用 surpass the other tree in height 记超过。|illustration
mount|mount|用 mounting costs 记增长义，联想一级一级往上爬|厨房里脏盘子摞了很高，旁边还伸来一只手往上添盘。|每用掉一只就又多一层，用 dirty dishes mount up 记逐渐堆积。|illustration
utilize|util · ize|util 联系用途，像 utility，-ize 提示付诸使用|一人拉开楼梯底下的篮筐，在斜板间整理东西。|原本闲着的楼梯下部也拿来收纳，用 utilize the space beneath the stairs 记把空间用起来。|illustration
transistor|trans · istor|trans- 联想传递，istor 记拼写，整词和控制电信号的元件一起记|镊子夹着带细长引脚的小元件，正要放进电路板上的孔。|把这枚能在电路里当开关或放大信号的元件记成 transistor（晶体管）。|illustration
exquisite|ex · quisite|quisite 联系 seek 寻找，联想千挑万选才见到的精致品|陶艺师托着精细彩绘碗，眼睛贴近碗口看花纹。|图案小到要拿近才看得清又做得整齐漂亮，用 an exquisite bowl 记精美的碗。|illustration
embankment|em · bank · ment|bank 是堤岸，em- 联想加上，-ment 表形成的结构|松软的河岸上沿水道筑起高高的草坡，屋子在坡另一面。|让抬高堆起的长土坡挡住河水，用 embankment 记岸堤。|illustration
incompatible|in · compat · ible|in- 否定，compatible 是能配合的，compat 联想彼此适配|人手里拿着一个圆形插头，电脑侧面却只有别的形状的接口。|两边连形状都接不上，用 the plug is incompatible with the laptop 记插头不兼容。|illustration
refined|refin · ed|refine 是提纯，-ed 表已处理，想到把杂质筛出去|甘蔗旁一台加工器具将原料处理后送出白色晶粒，碗在下方接着。|从原来的甘蔗和液体到分离杂质后的白糖，用 refined sugar 记精炼的糖。|illustration
senate|sen · ate|sen 联系年长，联想组成议事机构的资深成员|议事者坐在半圆形厅里分排面对中央讲台，高处还有主持席。|把这座正式议事厅想成立法机构的上议院，用 senate 记参议院。|illustration
coherent|co · her · ent|co- 是一起，her 联系黏合，想成各句话接得上|拼图里天空、山和水已能连成一景，另外几片还散在桌边。|每块接到附近能读出同一幅景，用 coherent argument 记论点彼此接得上、整体连贯。|illustration
rectify|rect · ify|rect 是直，-ify 表示使变成，联想拉直歪线|修车者蹲在架起的自行车旁，用工具对准前轮上的偏差。|假想先找出轮圈偏斜再把它校正，用 rectify the fault 记纠正故障。|illustration
above-mentioned|above- · mentioned|above 是上方，mentioned 是提过的，连字符连接两个部分|展示板下排有三幅小图，讲解者却把手指回上方较早展示的大图。|用指回上方的动作记 the above-mentioned example，表示前头提到的例子。|illustration
queer|queer|旧义中用 a queer sound 记出乎寻常的感觉|摊上好多水果色形相近，女人托腮细看其中一颗显得特别不同的。|若那颗形状怪得让人停下来研究，可用 a queer shape，记这里的词义“奇怪的”。|illustration
nautical|naut · ic · al|naut 联系水手，像 astronaut 里的 naut，-ical 表相关|船员在舵轮旁用圆规量桌上的海图，远处能见海岸。|把海图、方向和掌舵连到航海，用 nautical chart 记海图。|illustration
disclose|dis · close|close 是关，dis- 联想打开原本封闭的东西|有人把挡住陈列架的红帘拉开，原来遮住的器皿全显出来。|从外面看不到到帘开后众人都知道，用 disclose a secret 记揭露秘密。|illustration
exasperation|ex · asper · ation|asper 联系粗糙，联想一再被磨得心烦，-ation 记状态|桌上纸团已经揉了一堆，打印机还卡纸，使用者抬起双臂。|想象反复重试直到烦透，从 exasperate（惹恼）记 exasperation。|illustration
discord|dis · cord|dis- 提示不一致，cord 联想和弦或同心|厨房桌旁两人面对面抱紧手臂，各自瞪着对方，台面仍一团乱。|假想谁也不肯让步，争执破坏了平日的和气，用 household discord 记家庭不和。|illustration
inclusive|in · clus · ive|clus 联系关在一起，in- 提示往里，想成留位置让人加入|舞圈中一位参与者坐着轮椅，其他人仍向她伸手连在同一圈。|让不同身体条件的人都能加入同一活动，用 an inclusive dance group 记包容性的舞蹈小组。|illustration
happening|happen · ing|happen 是发生，-ing 在这里把发生的事写成名词|孔雀忽然在院子中央打开尾屏，几个人和动物都朝它转过去。|把大家刚好一起目睹的这一出记 a surprising happening（意外发生的事件）。|illustration
gush|gush|用 gush out 和记，多想一下水猛地冲出时的声音|水从水槽下方的柜里冲出来，很快在地面铺开一大片。|从滴一点扩大成一股猛往外冲的水，用 water began to gush out 记喷涌。|illustration
feudal|feud · al|feud 在这里联系领地，-al 表示相关|城堡高处站着领主，低处的人带来农产并递上去。|假想农户的耕地听命于住城堡的领主，用 feudal obligations 记封建制度下的义务。|illustration
prose|prose|和 poetry 对照来记，想成一段段向前走的句子|一边是打开的书和读者，一边竖琴旁画着音符。|把注意力放回书中按通常句段书写、可以直接读下去的文字，用 prose 记散文体。|illustration
streamline|stream · line|stream 是流，line 是线，想象流程像水一样沿一条线走|办公桌上少数几个文件盘排成一列，两人直接交接文件。|想象文件原先要过好几张桌，现在只需沿这一条线交接，用 streamline the process 记精简流程。|illustration
facet|facet|从宝石的切面记抽象义，一颗宝石可从几个面来看|切出许多面的透明物件每转一点，映出的图像就换一个侧面。|从宝石一个切面迁移到问题的一个方面，用 one facet of the issue 记。|illustration
ramble|ramble|和 roam 漫游一起记，抓住边走边改路线的感觉|两个人沿山坡小径走，身旁开满野花，路径缓缓弯向近湖谷。|假想他们不赶行程，只沿山坡随意走走，用 ramble through the hills 记漫步。|illustration
velocity|veloc · ity|veloc 联系迅速，-ity 把特性写成名词|透明直管的入口和出口在两端，彩珠随水朝出口一齐运动。|既问珠子走得多快，也记它们朝哪一端走，把带方向的速度记作 velocity。|illustration
intrinsic|intrins · ic|intrins 联系内部，-ic 表示这种性质，联想物体本身就有|木碗内壁有连续木纹，纹路一路延到碗边和外侧。|这些纹理来自木料本身，像 inherent（固有）一样，用 an intrinsic feature 记事物自有的特征。|illustration
extinguish|ex · tinguish|ex- 联想火光从有到无，用 extinguish a candle 记动作|露营者把水倒进石圈内的炭火，火光处冒出白烟。|想象亮着的最后一簇火也被水浇没，用 extinguish a campfire 记把营火熄灭。|illustration
dwindle|dwindle|用 supplies dwindle 记一小截一小截变少|一小片水留在干涸的盆地中央，周围裸露出宽阔的旧湖底。|想象原来整片有水，水边一天比一天缩进去，用 the water supply may dwindle 记逐渐减少。|illustration
piston|piston|配 piston in a cylinder 记往复运动的零件|发动机剖面中，圆柱形零件在筒内，连杆把它接到下方曲轴。|顺着圆柱在筒内上下移动的方向，看它怎样带着连杆动作，用 piston 记活塞。|illustration
invariably|in · variab · ly|variab 联系 variable 会变的，in- 是否定，-ly 表方式|长长一列托盘上都摆着同款碗、杯子和苹果。|从第一盘看到最后一盘，搭配从未改变，用 each tray invariably has an apple 记总是如此。|illustration
monopolize|mono · pol · ize|mono- 表单一，pol 联系售卖，-ize 是使成为|市集中央一人将多个陶罐全抱在怀里，两面摊主面前缺少货物。|若他把供应全握在手里，使大家只能找他买，从 monopoly 记 monopolize the market。|illustration
mortal|mort · al|mort 联系死亡，-al 表示相关性质|老人托腮看着桌上的沙漏，旁边的盆栽已枯萎。|让沙从上半部流到尽头，借有限的生命时间记 all humans are mortal（人终有一死）。|illustration
tactful|tact · ful|tact 是分寸感，-ful 表示有，联想话刚好说到合适程度|聚会上两个人靠近轻声说话，没有朝厅里其他客人高声讲。|如果她不在众人面前指出同伴的尴尬，而是私下提醒，用 a tactful reminder 记得体的提醒。|illustration
ampere|ampere|来自人名 Ampère，常简写 A|电池、指针表和亮起的小灯由电线接成一条回路。|把安在回路中测得的电流大小用安培记录，用 ampere 记这个电流单位。|illustration
amend|a · mend|mend 是修补，amend 联想把文本有问题的地方修好|几人围着建筑模型，把一件房屋模型拿起来，在图纸和底板间比对。|原设计用这个位置，现在把模型挪到更合适处，用 amend the plan 记修改方案。|illustration
peasant|peasant|放进历史书的 peasant family 来记，联想靠少量田地生活|乡村小屋外，有人在自己面前的一小片菜田里弯腰劳作。|把他想成历史上主要靠耕一小块地生活的乡村农民，用 peasant 记。|illustration
mandatory|mandat · ory|mandat 联系 mandate 命令，-ory 提示性质|施工区入口，戴安全帽的人在门边向来访者递上一顶帽。|假想戴好安全帽才准入内，用 helmets are mandatory 记强制要求。|illustration
successor|success · or|success 联系 succeed 的接任义，-or 指人|资深者把钥匙交给旁边的年轻人，桌前的人朝他们看。|想象交钥匙等于把前任职责接过来，下一位继续坐这位置的人就是 successor。|illustration
spectrum|spectrum|从光谱的连续颜色记抽象的范围|色卡在台上一格格排开，从浅黄过渡到橙色和深红。|顺着色卡走遍两端与中间所有过渡，用 a spectrum of colours 记连续范围。|illustration
registrar|registr · ar|registr 联系 register 登记，-ar 在这里指负责的人|佩花的两个人坐在桌前，桌后的工作人员手边有记录册和文件。|跟着工作人员把这次结婚登记入册，从 register 记负责正式记录的人 registrar。|illustration
refuge|re · fuge|fuge 联系逃离，联想逃到能避开险境的一处|三名旅人在山洞里停留，洞外的雪山和风雪就在入口前。|从风雪中钻到洞里才有个挡风的地方，用 take refuge in the cave 记借洞避险。|illustration
gaudy|gaudy|用 a gaudy outfit 记过分夺目的打扮|衣架上的外衣堆满鲜艳拼色和花饰，旁边的人看见后抬手后退。|用花色多到抢走所有视线的外套记 gaudy，表示俗艳刺眼。|illustration
prolific|prol · ific|prol 联系后代，-ific 联想产生，想成一项成果接一项长出来|画室里靠墙、架上、地上都放着画，画家还在给新画加颜色。|从一室成品看到仍在创作的人，用 a prolific painter 记作品多产。|illustration
meadow|meadow|和 a wildflower meadow 一起记，想象开阔地上长满草和花|开阔草地长着白花和红花，蝴蝶在草尖上方飞，后面才接上树林。|沿野花和草茎看出整片开阔地，用 meadow 记有草和野花的草地。|illustration
loom|loom|用 loom out of the mist 记视觉义，想到大型轮廓缓缓出现|划艇前的雾里浮出巨大船头，船头的暗影远高过水上的小艇。|想象船先是一块模糊阴影，越来越近才显出整个轮廓，用 a ship can loom out of the fog 记庞然显现。|illustration
supersonic|super · sonic|super- 表超过，sonic 与声音相关，速度比声音传播还快|飞机边缘有一道向后张开的白色锥形云，机身正划过天空。|用飞机飞得比声速还快，从 super-（超过）＋ sonic（跟声音有关）记 supersonic。|illustration
liability|liabil · ity|liabil 联系 liable 应负责的，-ity 表示负有这种责任|门外正在交接货物，旁边有扇已经破裂的窗，还有人在查看窗框。|假想接下来要确定谁须赔窗户的损失，用 liability for the damage 记法律赔偿责任。|illustration
philosophical|philo · soph · ical|philo- 是爱，soph 联系智慧，-ical 表相关|一个人坐在分岔路前望着远山，身边放着一只地球仪。|把分岔路当成人生选择，想“什么才值得追求”，用 a philosophical question 记哲学问题。|illustration
ramification|ram · ific · ation|ram 联系树枝，联想基本事件结出一串分支|推倒的多米诺骨牌从起点分成几股，有一股朝小房子倒过去。|最初只倒一块，影响却分岔传到远处，用 an unexpected ramification 记间接延伸出来的影响。|illustration
amplifier|ampl · ifi · er|ampl 联系增加，amplify 是放大，-er 指装置|有人接着音箱弹吉他，箱旁画出的声波越向外越大，前面有听众。|顺着吉他信号从小变强，从 amplify 记把信号变强的设备 amplifier。|illustration
embed|em · bed|bed 联想底座，em- 提示放进去，想成牢牢嵌在底座里|陶艺师把一小块东西用手按进碗身外侧的泥里。|想象泥干后那块东西仍固定在里面，用 embed a decoration in clay 记嵌入。|illustration
distortion|dis · tort · ion|tort 联系扭转，dis- 提示偏离，-ion 表示结果|小鱼所在的水缸旁，布幕上却出现巨大的鲨鱼状影子。|用原先的小鱼和被拉成夸张模样的影子对照，从 distort 记改变原形的 distortion。|illustration
lash|lash|跟 rain lashed the windows 一起记，联想长鞭抽过去的急劲|大雨在窗外斜着打，树枝被风推弯，屋里却亮着灯。|让耳朵想到雨骤然一阵阵重击玻璃，用 rain can lash the windows 记猛烈抽打。|illustration
depletion|de · plet · ion|plet 联系填满，de- 提示减下去，-ion 表示过程|裂地向两旁铺开，原来的水面只剩远处一小片。|假想长期取水超过补充，湖几乎见底，从 deplete 记 water depletion（水资源耗减）。|illustration
triumphant|triumph · ant|triumph 是大胜，-ant 组成表示状态的形容词|队员们围着获胜者，胜者把金杯高举过头。|从 triumph（胜利）联想到捧杯、昂头、欢呼的 triumphant team。|illustration
resilient|re · sili · ent|re- 提示回来，sili 联系弹跳，联想压下后又弹回来|折断的老树还留着树桩，边上却钻出许多绿色新枝。|暴风过后还能重新发芽，用 a resilient tree 记遇到打击仍能恢复。|illustration
misuse|mis · use|mis- 是错误地，use 是使用|女人把一只瓷杯握在手中，正拿它敲木板上的钉子。|本该喝茶的杯子被当成锤子用，从 mis-（用错）＋ use 记 misuse a cup。|illustration
legitimate|legitim · ate|leg 联系法律，配 legitimate business 记依法成立|面包铺柜台后的人给工作人员看一份文件，柜台前仍有来买东西的顾客。|假想文件证明经营已经获准，用 a legitimate business 记合法经营的生意。|illustration
collaborate|col · labor · ate|col- 联系一起，labor 是工作，-ate 表动作|两人从模型两头同时搭桥，桥要在中间接成一段。|一人稳住桥的一端，另一人对准另一端，从 labor（做工）前加表示共同的 col-，记 collaborate。|illustration
eloquent|e · loqu · ent|e- 提示说出，loqu 联系说话，联想意思讲得流畅又能打动人|台上人面向观众讲话，伸出手把重点说给前排听，听众齐朝她看。|设想她能清楚有感染力地表达想法，用 an eloquent speaker 记善于表达的人。|illustration
pantry|pantr · y|pantr 联系面包，联想储存干粮和瓶罐的地方|高柜里整齐放着罐子、篮子、面包和各种干粮。|借存放这些食物的专门空间记 pantry（食品储藏室）。|illustration
intrigue|intrigue|用 intrigue an audience 记“让人想追下去”|孩子蹲在有铜扣的旧木箱前，把头凑向箱盖边看。|因为不知道箱里藏什么而忍不住凑近，用 the chest can intrigue her 记激起好奇。|illustration
fanatic|fanat · ic|从 fan 爱好者联想极端的投入程度，fanatic 的热情更强|整间工作室挂着车轮和几辆自行车，主人还蹲着修另一辆。|想象他的几乎全部空闲时间都留给自行车，用 a cycling fanatic 记狂热的自行车爱好者。|illustration
essence|ess · ence|ess 联系“是”，-ence 形成名词，联想东西之所以是它的那一点|钟壳被拉向两边，中间露出成排齿轮和发条。|拨开外壳看到让钟真正走起来的部分，借这个核心记 essence（本质）。|illustration
pilgrimage|pilgrim · age|pilgrim 是朝圣者，-age 在这里表示行程|几个人沿山间台阶往上走，远处最高处是一座寺庙。|如果终点是带着信仰前往的圣地，这一段艰辛旅程就是 a pilgrimage。|illustration
tiresome|tire · some|tire 是使疲倦，-some 表容易带来这种感受|桌上缠着一大堆线，女人托头皱眉，手里还捏着一根难分出来的线。|想象刚解开这个结后面还有十个，从 tire（使疲劳）记 tiresome（令人厌烦的）。|illustration
commonsense|common · sense|common 是人人共有的，sense 是判断力，合起来是日常常识|门外黑云压下来，正要出门的人从柜边拿伞。|看见天要下雨就随手拿伞，从 common sense 记 a commonsense precaution（合乎常识的预防）。|illustration
heed|heed|配 heed a warning 记，想到听完警告真的照做|一名背包客快踩到边缘，另一人举掌示意停下，石子正往崖下掉。|看到掌势要听进提醒并停住，用 heed the warning 记留意并听从告诫。|illustration
overrule|over · rule|over 是居上，rule 是裁定，想成有权的一方盖过原判|一人站在桌旁展示楼房模型，另一人在主位抬手拦在模型和图纸之间。|假想有决定权的人否掉经理先前的意见，用 overrule the decision 记推翻原决定。|illustration
entail|en · tail|tail 是尾巴，联想一件事走到哪，后面就拖着另一件事|大柜框已立起来，屋里还散着层板、螺丝、说明书和工具。|想装成整柜就必须量位置、上螺丝，把必然涉及的工序记成 assembly can entail extra work。|illustration
hallmark|hall · mark|hall 联想鉴定场所，mark 是戳记，再想成最能认出某样东西的标志|厨师端起一盘绕成彩色圆环的菜，桌上另外两盘也有相同摆法。|每道菜都认得出这种有辨识度的摆盘，把它记成 a hallmark of the chef’s style。|illustration
cog|cog|用 cogs of a gear 记小齿一颗颗咬在一起的画面|透明钟壳里有两只咬合的齿轮，旁边画出单个落下的齿形。|盯住把一个轮的力传给另一个轮的齿状零件，从咬合记 cog。|illustration
predisposition|pre · dis · posit · ion|pre- 是预先，posit 联系放置，想成身体本来就向某个方向倾斜|花地里有两个孩子打喷嚏，旁边同样接触花的人却平静站着。|同样遇到花粉，有些人更容易起过敏反应，用 a predisposition to allergies 记过敏倾向。|illustration
lament|lament|跟 lament the loss of 连用，想起失去以后止不住感叹|穿大衣的人站在废墟前，手里举着房屋尚完好时的照片。|让旧照片与眼前碎砖相对，用 lament the loss of his home 记因失去而悲叹。|illustration
decided|decid · ed|decide 是作出决定，decided 作形容词可指差异分明|一盆植物叶片绿而挺，另一盆的叶子枯黄下垂。|把两个盆放一起，一下看出健康差别，用 a decided contrast 记明显的对比。|illustration
disprove|dis · prove|dis- 提示否定，prove 是证明|玻璃罩内的羽毛与小球旁，有人仔细观察另一个人在操作。|假设实验抽去空气后两样东西同时落下，就能 disprove “重的一定先落地”的说法。|illustration
imperative|imper · ative|imper 联系命令，-ative 组成形容词，想成局面在命令你现在做|开放的冰箱门前有人指着里面的食物，另一人正在听。|假想易坏的食物不能久放在室温，用 it is imperative to keep it cold 记必须冷藏。|illustration
excavate|ex · cav · ate|ex- 是向外，cav 联系空洞，-ate 是做这个动作|挖掘机把土从大坑边挖起，层层土壁已经露出来。|沿铲斗反复移走的泥想出坑怎样变深，用 excavate a pit 记开挖。|illustration
ultimatum|ultimat · um|ultimat 联系 ultimate 最后的，联想对方给到最后期限|球场铁门两边，一人伸臂严肃地指向里面，另一人停住脚。|假想他最后一次说“现在回来，否则不得参赛”，这个附有最后条件的通牒叫 ultimatum。|illustration
resilience|re · sili · ence|re- 提示回来，sili 联系弹跳，-ence 表示能力|树在风中弯向一边，土层剖面里长根仍抓住地下。|弯得很厉害却没被拔起，风停后还可回正，从 resilient 记 resilience（承受冲击并恢复的能力）。|illustration
warfare|war · fare|war 是战争，fare 联想在战争中的行动，用 history of warfare 和记|泥地两边排开武装队伍和成列的旗帜，远处还有烟。|把对峙两方的战争行动合在一起，用 warfare 记作战活动。|illustration
acclaim|ac · claim|claim 联系大声说，ac- 联想朝向，想成众人朝着台上叫好|一名演出者在灯下张开手，台下许多观众朝她举手鼓掌。|用整厅观众公开表达的好评记 acclaim（公开赞誉）。|illustration
forthcoming|forth · coming|forth 是向前，coming 是来的，联想下一项正朝这边来|乘客提箱站在站台，远处的列车正朝他们靠近。|假想等会儿这班列车就会停在面前，用 the forthcoming train 记即将来的。|illustration
adorn|adorn|用 adorn the hall with flowers 和记给原有东西添上装饰|梯子上的人往蓝门上方加鲜花，门两边已经布置了枝叶。|跟着鲜花一枝枝放到门框上去的动作，用 adorn the doorway 记装饰。|illustration
decree|decree|联想决策定下后从发布者手里下达，用 issue a decree 和记|台阶上一名官员把文书拉开，下面的人停下看向他。|假想他代表有权者公开宣读具约束力的命令，用 issue a decree 记颁布法令。|illustration
augment|aug · ment|aug 联系增长，用 augment an income 记在已有基础上增加|摊主从筐里继续倒苹果，桌上的苹果堆已经很高。|给原来那一堆再加一点，用 augment the supply 记增加供应。|illustration
oppression|op · press · ion|press 是压，op- 联想朝下压在别人身上，-ion 名词化|一只大拳压在玻璃箱上，箱内很多人挤得无法伸展。|把限制空间的拳头想成以权力长期压制别人，用 oppression 记压迫。|illustration
quay|quay|用 alongside the quay 和记船停靠后装卸的一侧，读作 /kiː/|渡船用缆绳系在石砌岸边，乘客顺着舷梯走上岸。|沿船到岸的脚步认出这段供船停靠和人上下的岸台，用 quay 记码头。|illustration
mania|mania|用 a mania for collecting 和记着迷到停不下来|房间里连地面都摆着小火车，主人还踮脚把新车放到高架。|用兴味强到整间屋都塞满收藏的劲头记 a mania for model trains。|illustration
inflammable|in · flamm · able|flamm 联系 flame，in- 在这里提示燃起，-able 是能够|实验台上，托盘里的物品接触到火后已经升起火焰。|从 flame（火焰）联想遇火容易烧起来的 inflammable，和 flammable 同指易燃。|illustration
proxy|proxy|用 vote by proxy 和代理投票场景连起来|会议中有一个空座，另一人举手并拿着一张带头像的纸。|假想空座的成员委托她代投票，用 vote by proxy 记经由代理人行使投票。|illustration
restrain|re · strain|strain 联系拉紧，re- 联想把动作拉回|拴着牵引绳的狗向前扑，大人把绳拉紧拦住它。|两股方向相反的力中，绳把狗限制在身边，用 restrain the dog 记拉住不让冲。|illustration
cartilage|cartilage|用 cartilage in the knee 和记关节里缓冲的组织|医务人员指向膝关节模型里两段骨头之间的光滑蓝层。|把这层看成让关节活动时少磨擦的软骨，用 cartilage 记。|illustration
visualize|visual · ize|visual 是视觉的，-ize 是使成为，联想把文字化成心里能看的画|女人闭眼坐着，头边的想象画面里出现沙滩、树和海浪。|外面没有海，但她在脑中清楚看到一幅海景，从 visual 记 visualize a beach。|illustration
distort|dis · tort|tort 联系扭转，dis- 联想拧偏，想成把一句话扭成另一种意思|两只手用线把一根枝拉向竖桩，原来的枝条被勒成弯曲。|用把原轮廓拉得变样的动作记 distort the shape。|illustration
embody|em · body|em- 联想给……装进去，body 是有形体，想成抽象的想法找到形体|雨里有人蹲着把小狗藏进大衣，用手和身子一起挡水。|把抽象的同情心变成真的挡雨动作，用 embody compassion 记体现同情心。|illustration
enchant|en · chant|chant 是吟唱，en- 联想使进入状态，想成歌声把听众迷住|孩子伏在昏暗花草间凝望飘着的亮点，手停在脸旁。|想象花地像施了魔法一样叫孩子舍不得移开眼睛，用 the lights enchant her 记使着迷。|illustration
entirety|entiret · y|entire 联系整个，词尾把“完整”变成名词|桌上有一个完整拼成的圆形风景，湖、山和太阳都在边界内。|沿圆边把所有拼块一起算进去，用 view the scene in its entirety 记看整个场景。|illustration
bloc|bloc|借 block 一整块来记，联想几个成员抱成一块行事|会议桌旁的四位代表并排站立，拿着同一份文件面对另一排代表。|假想他们为共同政策结成一组，用 a voting bloc 记投票或政治上的联盟。|illustration
bottom-line|bottom- · line|bottom 是最下面，line 是一行，想成账单最底下的盈亏|店主在柜台把硬币按面额堆开，另一侧摊着账本。|想象她把销售额减去成本后看账上最后一行，用 bottom-line results 记关乎最终利润的结果。|illustration
plague|plague|把 the plague 和历史课的黑死病连记，固定其名词义|旧式病房里有成排病床，一名护理者正在给其中的病人递东西。|把这个场景设为过去瘟疫流行时收治病人的地方，用 the plague 记特指鼠疫。|illustration
mingle|mingle|用 mingle with 和记，联想分别进门的人在会场里混在一起|蓝和黄两股液体倒入同一碗，在表面盘成蓝绿交错的纹。|眼睛跟着两股液体在碗里交混，用 the colours mingle 记混合、交融。|illustration
aspire|a · spire|spire 联系呼吸，借尖塔的画面联想志向向上，用 aspire to 连记|孩子拿着小模型站在飞行员旁仰望，身后就是带桨的飞机。|把他盯着真飞机的眼神想成将来要亲手飞上天，用 aspire to be a pilot 记立志。|illustration
indigenous|indi · gen · ous|gen 联系出生、产生，联想在当地生根的事物|山谷原地生着各色野花，花丛沿小溪一路伸进远处坡地。|假如这些花本来就生长于这片山地，从当地自然生长记 indigenous plants。|illustration
reckless|reck · less|reck 联系留心，-less 表缺少，想成完全不顾后果|骑手下坡时把两手全放开，轮子仍在斜石路上向前。|危险明摆在脚下却不顾后果，用 reckless riding 记鲁莽骑行。|illustration
incineration|in · ciner · ation|ciner 联系灰烬，-ation 表过程，联想经燃烧化成灰|工业炉内火焰包着一堆废料，炉底剩下少量灰烬。|顺着废料进炉到灰落炉底的变化，用 incineration 记焚烧处理。|illustration
civilize|civil · ize|civil 联系公民社会和礼貌，-ize 表使成为，联想学会顾及共同生活|餐桌旁的大人手把手教孩子用勺，孩子的眼睛跟着勺子。|借小孩学习餐桌规矩的一步，记 civilize 可指教人遵从被视为文明的行为规范。|illustration
disuse|dis · use|dis- 表停止或缺少，use 是使用|自行车落在棚里，车架和车轮被细丝网罩住，地上浮着尘。|想象这辆车很久无人骑，渐渐成了 in disuse，从 disuse 记闲置不用。|illustration
consecutive|con · secut · ive|secut 联系跟随，con- 联想连在一起，-ive 组成形容词|多米诺骨牌按一条线挨着排，已经一块接一块倾倒。|跟着牌一块不漏地倒下，用 five consecutive falls 记紧挨着、连续发生的五次倒下。|illustration
cluster|cluster|用 a cluster of grapes 记一小团东西挤在一起|铁门边几枝紫花密密长在一起，旁边有空地。|重点看它们都聚到同一小片，用 a cluster of flowers 记一簇花。|illustration
tolerable|toler · able|toler 联系 tolerate 忍受，-able 是能够|窗边窗帘被风吹进来，坐在椅上的人仍能舒服地歇着。|假想天气略热，还好微风让热度能忍受，从 tolerate（忍受）记 tolerable。|illustration
filth|filth|借 filthy 肮脏的来记，指令人反感的脏东西|做清洁的人跪着刷过一片深色污渍，旁边水桶边也有脏水。|把很厚、很脏、需用力刷的积垢记作 filth。|illustration
studious|studi · ous|studi 联系 study 学习，-ous 提示有这个特点|窗外天色暗下，学生还低头看摊开的书，旁边架上满是资料。|日落之后仍耐心留在桌边做 study，用 studious 记勤奋好学。|illustration
forfeit|forfeit|用 forfeit a deposit 和记，想成因为违约失去原有的钱|桌上游戏还没结束，裁判把奖杯从低着头的一方旁边举走。|假想一方违规后必须失去原可获得的奖杯，用 forfeit the prize 记被罚失去奖品。|illustration
coil|coil|用 coil a rope 和记一圈套一圈的动作|园丁把长软管一圈一圈收成圆形，水龙头和末端仍连着。|用手跟着软管反复绕圆，记 coil the hose（把软管盘起来）。|illustration
derivation|deriv · ation|deriv 联系 derive 得自，-ation 表来源或推导过程|小溪从一块岩石下面涌出来，旅人正蹲着看源头。|把沿溪追根的动作搬到词汇，从 derive（源自）记 derivation（来源、派生）。|illustration
disloyalty|dis · loyal · ty|dis- 是否定，loyal 是忠诚的，-ty 表状态或品质|球队在远处练习，穿两种队服的人却在树后交接一份纸。|假想有人偷偷把本队机密交给对手，从 loyalty（忠诚）加 dis- 记 disloyalty。|illustration
worthy|worth · y|worth 是价值，-y 提示有这种特点|种植者站在花园中央，围着他的邻居鼓掌，有人还伸手拍他的肩。|假想大家认可他长久照料花园的付出，用 worthy of praise 记值得表扬。|illustration
recipient|re · cipi · ent|cipi 联系接住或领取，-ent 指人，借 receive 和记|快递员在门口把纸箱递过去，屋里的人两手托住另一端。|动作由快递员送出、到屋主 receive，这位收件者就是 recipient。|illustration
recitation|re · cit · ation|re- 联想再说一遍，cit 联系读出，-ation 表行为|台上只有一人对着台下观众开口，台面没有演奏用的器物。|假想她把背好的诗一行行朗读给人听，从 recite 记 recitation（朗诵）。|illustration
oblige|ob · lige|lige 联系绑，ob- 联想朝向，想成被义务拴住|制服人员伸手示停，开车者已把汽车停在路边。|假想司机因执勤命令不得不停车，用 the officer can oblige the driver to stop 记使有义务、迫使。|illustration
adornment|adorn · ment|adorn 是装饰，-ment 在这里表示添上的东西|深衣领边别着银色叶形胸针，旁边还有一只小耳饰。|从 adorn（装饰）想到作为点缀添上去的那一片银叶，即 adornment。|illustration
shrewd|shrewd|用 a shrewd judgment 记看出别人忽略的一点|陶器摊前，顾客拿放大工具仔细检查卖家手里的碗。|假想她看出碗的工艺与标价不符再议价，用 a shrewd buyer 记判断精明的买家。|illustration
avalanche|avalanche|用 snow avalanche 记斜坡上一大片积雪突然滑下|大股雪从山坡翻下，坡底逐渐被白色雪浪压住。|让目光沿坡追着崩落的大块雪走，用 an avalanche 记雪崩。|illustration
consolation|consol · ation|consol 联系 console 安慰，-ation 表过程或给到的安慰|球员低头坐在板凳上，队友把手搭到他的肩，脚旁放着球和包。|假想他刚输球，队友坐下来陪他让难受缓和一点，用 consolation 记安慰。|illustration
migratory|migr · atory|migr 联系 migrate 迁移，-atory 指这种习性|一群大鸟排成斜线飞过雪山和湖面。|设想同一群鸟每年按季节往返远方，从 migrate（迁徙）记 migratory birds。|illustration
nourish|nourish|联系 nourishment 营养，用 nourish the body 连记|母亲拿着小勺把食物喂给坐在餐椅上的孩子。|从勺子中的食物为孩子提供生长所需的养分，用 nourish a child 记滋养。|illustration
ailment|ail · ment|ail 是感到不适，-ment 把问题写成名词|围围巾的人拿着纸巾咳嗽，药柜前的工作人员举起一只药瓶。|用感冒这种通常不严重却令人不适的小病记 a common ailment。|illustration
withstand|with · stand|stand 是站住，with 在这里可联想顶着、对抗|巨浪撞在灯塔所在的岩礁上，白水冲到很高，灯塔仍然立着。|从受到一浪浪冲击却没有倒下的灯塔记 withstand the storm（经得住风暴）。|illustration
plausible|plaus · ible|plaus 联系赞同，-ible 表示可以，联想乍听愿意点头|打开的窗边窗帘被吹起，地上是碎花盆，猫也在不远处。|假设有人说是风把盆弄倒，扬起的帘子让这说法听起来 plausible（似乎说得通）。|illustration
ingenuity|ingenu · ity|ingenu 联系天赋和巧思，-ity 表示能力|菜畦上方的蓄水桶连着细管和小瓶，把水分别引向多条菜垄。|用有限的器材想出能给多垄苗供水的办法，这种发明巧思就是 ingenuity。|illustration
solidarity|solid · arity|solid 是牢固的，-arity 把它变成关系，想成分散的人站成一块|水已漫到人们的腰边，几人站成一列把沙袋传向门边。|没有人只顾自己，每个邻居都接力护住同一处，用 solidarity 记共同承担时的团结。|illustration
sectional|section · al|section 是一段或一块，-al 表示由这些部分组成或相关|两人分别握着橙沙发两侧，转角由几截座椅合在一起。|把座位分成能搬得动的一截截 section，再拼成整体，记 sectional sofa。|illustration
regeneration|re · gener · ation|re- 是再次，gener 联系产生，-ation 表过程|旧红砖房之间，有人修步道、推小车，还在空地新栽植物。|把一块衰旧空地重新改成人人能用的花园，用 urban regeneration 记城区复兴。|illustration
defiant|defi · ant|defi 联系 defy 反抗，-ant 表示展现这一态度|大人指向门外，小孩却抱胸站定，抬头看她。|想象别人命他出去，他仍不肯动，用 a defiant stance 记明显拒绝服从的姿态。|illustration
mane|mane|和 a lion’s mane 连记，想象围住脖子的一圈浓毛|狮子卧在岩石上，金褐色的长毛从额头沿脸侧垂到肩部。|沿脸周围找比身上其他毛长得多的一圈，用 mane 记鬃毛。|illustration
tonic|ton · ic|ton 联系 tone 状态和活力，用 a herbal tonic 记补养义|药房里，白衣的人把小瓶递给垂着头、手撑柜台的人。|假设小瓶里是用来帮助恢复体力的滋补剂，用 tonic 来记。|illustration
majesty|majest · y|majest 联系 majestic 壮丽的，-y 在这里是名词末尾|金色日光落在峰群顶部，山脚两名行人显得极小。|用近看高山时被规模和气势震住的感觉记 the majesty of the mountains（山的雄伟）。|illustration
stirring|stirr · ing|stir 是搅动，接 -ing 双写 r，联想话语搅动情绪|音乐厅里指挥展开双臂，乐手奏到一处，观众不少人抬手。|把音乐推到让听众激动的那个段落，用 a stirring performance 记振奋人心的演出。|illustration
condemnation|condemn · ation|condemn 是谴责，-ation 表示态度或行为|有人把桶里的东西倒在溪边，旁边三人同时举手表示反对。|假想居民齐声强烈反对把废物倒进溪流，从 condemn 记 condemnation。|illustration
ensue|en · sue|sue 在这里联系跟随，整词用 what ensued 记接下来发生什么|一箱橙子翻在厨房地上，孩子和小狗追着已经滚开的果子。|先是箱倒，接着才是满屋追果子的混乱，用 chaos can ensue 记某情形随之发生。|illustration
meteorology|meteor · o · logy|meteor 在这里联系大气现象，-logy 是学科|有人在风向仪旁放出气球，远处黑云正压向山谷。|想象用气球、仪表记录大气变化再预报天气，用 meteorology 记气象学。|illustration
warrant|warrant|用 search warrant 记正式授权文件，联想没有文件就不能按这一授权行动|两位制服人员来到门外，前面的人举着一张文件给住户看。|假想文件是法庭准许搜查的正式许可，用 a search warrant 记搜查令。|illustration
panoramic|pan · oram · ic|pan- 表示全部，oram 联系视野，-ic 表示具有这个特征|徒步者站在高坡俯看，湖的左湾直到右边雪山都纳入视野。|目光从最左扫到最右仍能连成全景，用 a panoramic view 记全景视野。|illustration
martial|mart · ial|mart 联想 Mars 战神，-ial 表示相关|一队制服人员踏着相同步点列队，前面有军鼓和高帽。|从有军队行进气质的鼓点，用 martial music 记军乐中的“军事的”。|illustration
navigable|navig · able|navig 联系 navigate 航行，-able 表示可以|一条载箱船在开阔平静的河道上通过，两侧岸壁离船有些距离。|若河够宽、够深，船能正常通过，就可以说 the river is navigable。|illustration
reap|reap|先记收割庄稼，再联想收取做事的回报|园丁在田里摘熟番茄，身前的大圆筐已经盛了不少。|先种苗，再把熟果摘进筐，用 reap the benefits 记后来获得早先付出的成果。|illustration
ore|ore|把 ore 和 iron ore（铁矿石）连在一起，联想石头里能提取有用矿物|矿车旁有人举起一块岩石，石中可见与外壳颜色不同的部分。|假想其中有能开采提取的金属，用 iron ore 记铁矿石，核心词 ore。|illustration
colonial|coloni · al|coloni 联系 colony 殖民地，-al 表示相关|穿旧式制服的人站在船边，周围在装卸一箱箱货，后面是海外港口建筑。|把它想成海外领地受外来政权管理的旧港，从 colony（殖民地）记 colonial port。|illustration
encircle|en · circle|circle 是圆圈，en- 表示使成这个状态|从高处看，各色树沿圆湖围成了一整圈。|目光走完湖的 circle，四周都被树围住，用 trees encircle the lake 记环绕。|illustration
pending|pend · ing|pend 联系悬挂，-ing 表示状态，想成事情还悬着|一人坐在柜台式办公桌前等候，桌后的人还在查看文件。|假想申请已经交上，但还没核完，记 the application is pending（申请待定）。|illustration
console|console|和 consolation 一起记，动词义是给失落的人安慰|长椅上一个人用纸巾掩住脸，朋友挨着坐并扶住她的肩。|用陪在哭泣的人身边让她好受一点的动作记 console a friend。|illustration
terminate|termin · ate|termin 联系边界或终点，-ate 表示使到达终点|工人伸手按墙边的控制钮，玻璃后面一只大转轮还在飞转。|假想按钮让整台机器停止运行，用 terminate operation 记终止运行。|illustration
specimen|spec · imen|spec 联系看，用 a specimen of rock 记取来观察的一件样本|研究者用放大镜观察盒内单独摆放的一只甲虫。|留下这只代表同类特征的甲虫供研究，就是 a specimen（标本）。|illustration
ruthless|ruth · less|ruth 联系怜悯，-less 表缺少，想成只管目的不顾别人|门外一家人提着行李和小孩，屋内人却转身要关门。|设想关门的人对他们的困境毫不留情，用 a ruthless refusal 记冷酷的拒绝。|illustration
taxation|tax · ation|tax 是税，-ation 表征收的过程或制度|店主、建筑工和医生各拿着钱，投向能代表一座小城的模型。|假想各类劳动所得都按规则拿出一部分供公共服务使用，从 tax 记 taxation（征税）。|illustration
turbine|turb · ine|turb 联系旋转或旋涡，联想流体推动叶片转动|剖面中的水从一侧管口冲过弯曲叶片，叶片固定在竖轴下部。|沿着水流找到被推动着转起来的叶轮，用 turbine 记涡轮机。|illustration
deficit|de · fic · it|de- 提示缺下去，fic 联系做或达到，想成应有金额没有凑够|账单在桌上堆得很高，算账的人手边却只有几枚硬币。|假想可用收入比账单所需少一截，用 a budget deficit 记预算缺口。|illustration
importation|im · port · ation|im- 是向内，port 联系运载，-ation 表过程|货船停靠后，吊臂把大箱货从船舱运到本地码头。|沿货物从国外经船到本港的方向，从 import（进口）记 importation。|illustration
intent|in · tent|tent 联系拉紧，想成心思被拉向一个目标|孩子给枯花浇水，上方想象的另一只花盆枝叶茂盛。|把那盆盛放的花当作孩子打算达到的结果，用 with the intent of saving the plant 记意图。|illustration
arbitrary|arbitr · ary|arbitr 联系个人判断，-ary 表示性质，联想作决定只凭当事人的心情|有人蒙眼从排列的几只杯里举起一只，无法凭颜色分辨。|假设她随手选，没有按任何标准，用 an arbitrary choice 记任意的选择。|illustration
recital|recit · al|recit 联系 recite 表演或朗诵，-al 在这里组成活动名词|独自一人弹台上的三角钢琴，台下观众整排坐着听。|想象今晚的节目就围绕这位演奏者的曲目，用 a piano recital 记钢琴独奏会。|illustration
limp|limp|配 limp home 记步伐一高一低的感觉|一名徒步者侧身搭着同伴的肩，抬脚时只敢把部分体重放到一条腿。|想象一只脚疼得不敢落稳，只能一拐一拐向前，用 limp along 记跛行。|illustration
tropic|trop · ic|trop 联系转，想起太阳直射点到了最南或最北开始往回移|地球仪赤道附近绕着突出的金色带，上面画了暖区风景。|把目光放在这带的南北边界，其中任意一条南北回归线叫 a tropic。|illustration
delude|de · lude|lude 联系戏弄，de- 联想带偏，像把人的认知引到错处|木匠望着想象中的高背精美椅，地上真正做出来的椅子却粗糙不齐。|若他仍说二者没差别，就可能 delude himself into thinking the work is perfect，记欺骗或蒙蔽自己。|illustration
fumble|fumble|用 fumble for one’s keys 和记，想象双手在暗处越急越摸不准|门口的人弯身低头，一只手慌忙往口袋和包边摸。|设想她在黑暗中几次摸不到钥匙，用 fumble for the keys 记笨拙摸索。|illustration
savage|savage|用 savage storm 记“猛烈得毫不留情”的感觉|两只猛兽在林地互相露齿，身体压低，正要扑向对方。|从凶狠扑击的紧张姿态记 a savage fight 里的 savage，表示凶猛的。|illustration
invaluable|in · valu · able|in- 是否定，value 是估价，想成价钱根本量不出来|山路上的两名旅人停步，一人看着手里的指南针状小仪器，同伴指着远方。|若小仪器在四面相似的群山中帮他们找到正确方向，用 invaluable guidance 记极其有用的指引。|illustration
cease|cease|把 cease 和 ceasefire 一起记，抽出“停下”的意思|传送带上的工件停在各自位置，几位工人也停手呆在站位。|从机器和人同时不再动作，用 operations cease 记作业停止。|illustration
gratify|grat · ify|grat 联系高兴、满足，-ify 是使成为|主人端一道大菜走来，围桌宾客纷纷微笑和抬手。|设想她的努力让客人的期待得到满足，用 it can gratify her guests 记让宾客高兴。|illustration
eventful|event · ful|event 是事件，-ful 表示充满|野餐毯还铺在近处，风雨一来，帽子、物品和人全都跑动起来。|原本只想坐坐吃饭，接着又遇风又遇雨，用 an eventful afternoon 记事情接连发生的一下午。|illustration
plume|plume|用 a plume in a hat 记帽上长而醒目的羽毛|试服装的人头戴高帽，一根细长红羽从帽顶朝外弯下。|从帽上那根醒目的长饰羽记 a red plume。|illustration
dubious|dubi · ous|dubi 联系 doubt 怀疑，-ous 表这种状态|摊主举起一顶单车头盔，顾客托着下巴、皱眉打量。|假设她对头盔的质量或说法没有把握，用 dubious about its quality 记心存怀疑。|illustration
monotony|mono · tony|mono- 是单一，tony 联系声调，想成天天只有一个调子|传送带从近到远都是一模一样的罐子，工人反复给每只罐合盖。|想象一班做到最后仍是同一个动作，用 monotony 记没有变化的单调。|illustration
propeller|propell · er|propel 是推进，双写 l 加 -er 得到装置名|船底伸出一件带几片铜色叶子的器件，后面拖着密密小气泡。|跟着叶片推水向后、船被推向前，从 propel（推进）记 propeller。|illustration
horsepower|horse · power|horse 是马，power 是功率，联想曾用马来说明机器出力|拖拉机正拉着装满草捆的拖车向石坡上走。|同一辆重拖车越费力，看发动机要输出多少功率，用 horsepower 记马力这一功率单位。|illustration
variance|vari · ance|vari 联系 vary 变化，-ance 表状态，联想两组数字不一致|建筑模型旁两人拿着不同斜度的屋顶部件，桌上的原模型另有一个样子。|量几种屋面斜度发现不同，就用 variance in roof pitch 记屋顶坡度的差异。|illustration
militia|milit · ia|milit 联系 military 军事，-ia 提示团体名，联想与正规军有别的民兵|乡间道路上有人列队操练，带队者站在前方示范步伐。|设想这些人来自当地社区，由平民组成武装队伍，用 militia 记民兵组织。|illustration
counsel|counsel|用 seek counsel 和记，想象做决定前去请教|年长者坐在办公桌后朝来访者摊开手，来访者弯身听。|假想年轻人来请教难作决定的事，用 seek counsel 记寻求正式或慎重的忠告。|illustration
abundance|abund · ance|abund 联系 abound 大量存在，-ance 表示状态|菜园的枝架爬满红番茄，地上两个大筐也装得很满。|用枝上还挂着、手边已经收满的丰盛记 an abundance of tomatoes。|illustration
shaft|shaft|通过 lift shaft 记竖井义，想成电梯只沿直直的空道上下|一台电梯吊在建筑中央垂直通道里，旁边每一层楼都朝这道空隙敞开。|沿电梯向上向下走同一条垂直通道，用 an elevator shaft 记电梯竖井。|illustration
accordingly|accord · ing · ly|accord 联系一致，-ly 表方式，联想行动和条件相配|徒步者刚拾起黄色雨衣，远处压来大片乌云。|先发现天气要变，再相应准备雨具，用 she saw the clouds and acted accordingly 记据此行动。|illustration
precinct|pre · cinct|cinct 联系圈起来，联想划出的专用区域|街两边开着店铺，路面有人慢逛和坐椅歇息，看不到开进街里的汽车。|把为步行购物划出来的这片范围记为 a shopping precinct。|illustration
acquisition|ac · quisit · ion|quisit 联系 seek 寻找，acquisition 和 acquire 配对记，-ion 表过程|师傅用手领着学徒在旋转的陶轮上扶正泥坯。|从第一次不会扶泥到能自己拉出碗，记 acquisition of a skill（技能的获得）。|illustration
mitigate|mitig · ate|用 mitigate the impact 记“把影响变轻”，-ate 提示动作|一排树把大片阴凉铺到步道，行人可以坐在荫下，外侧仍是亮阳光。|树没有把太阳移走，却减轻走路和歇坐时的热，用 trees mitigate the heat 记缓和。|illustration
maturity|matur · ity|matur 联系 mature 成熟，-ity 表示状态或品质|两个孩子伸手争着拿同一辆玩具车，年纪较大的孩子蹲在中间和他们沟通。|假想他知道先安抚两人再提轮流玩，用 maturity 记这种心智成熟。|illustration
stow|stow|用 stow away 或 stow your luggage 记收进合适位置|飞机座位旁的人弯腰，把包推到前排座椅下面。|从包碍着过道到被妥善收进座底，用 stow your bag 记把随身行李放好。|illustration
induction|in · duct · ion|in- 是进入，duct 联系引导，-ion 表过程|办公区有几位新人站着看，一人正在介绍设备和操作台。|上班第一天先了解设备和日常规则，用 staff induction 记入职培训。|illustration
vocalist|vocal · ist|vocal 跟人声相关，-ist 指从事的人|中央的人拿着麦克风唱歌，后方同伴分别弹吉他和打鼓。|从 vocal（嗓音的）记乐队里专门唱歌的 vocalist。|illustration
lax|lax|和 relax 里的 lax 联想在一起，想成规矩松了|开着的入口边，工作人员靠椅歇着，来往的人没有停下检查。|假想规定本要逐一核实却任人出入，用 lax security 记松懈的安保。|illustration
prone|prone|用 prone to 和记，想成事情容易朝某种结果倾过去|河边的几排房屋下半截已经进水，地势略高的房子在远处。|设想一遇大雨低处就进水，用 prone to flooding 记容易遭水淹。|illustration
accustom|ac · custom|custom 是习惯，ac- 联想使进入这种状态|大人在浅水池旁扶着孩子，孩子抓住梯子，刚把脚踏进水里。|让孩子一步步适应脚下有水的感觉，用 accustom the child to the water 记使习惯。|illustration
entity|ent · ity|ent 联系存在，-ity 把性质写成名词，联想有自己身份的单位|相邻的两间店各有自己的门、货柜和店员。|假想它们虽挨着开门，却分别登记、各自经营，用 a separate business entity 记独立经营主体。|illustration
burdensome|burden · some|burden 是负担，-some 表带来这特点|桌边的人勉强抱住高过头的文件和书，旁边已经堆满活。|想象每一摞都是尚待处理的工作，从 burden（负担）记 a burdensome workload。|illustration
chronology|chrono · logy|chrono 是时间，-logy 联想有条理地梳理记录|桌上四张图按小苗到大树排列，排图的人用手校准两端。|照时间从种下到长成重建先后次序，用 the chronology of growth 记生长过程的时间顺序。|illustration
extravagance|extra · vag · ance|extra- 是超出，vag 联想漫无边际，-ance 表行为或状态|有人提着满手购物袋走出街道，另一人只带着一只小包。|假想购物早超出本来预算，从 extravagant（奢侈的）记 extravagance。|illustration
expulsion|ex · puls · ion|ex- 是向外，puls 联系推，-ion 名词化|站在门口的人提包低头出去，门内穿制服的人把手指向外面。|若单位因严重违规正式取消成员资格、要求他走，从 expel 记 expulsion。|illustration
par|par|用 on a par with 记处于同一水平，或联想高尔夫规定杆数|烘焙师托腮打量两块面包，一块低平，一块已经鼓起。|拿鼓起的面包当日常标准，说那块没发好的 below par，记 par 指基准或一般水平。|illustration
irrespective|ir · respective|ir- 是否定，respective 联系 respect 考虑，常用 irrespective of|身高、穿着不同的孩子排着队，老师将同类书本逐一递给他们。|不论前面这位是谁都按相同规则发书，用 irrespective of their age 记不论年龄。|illustration
incur|in · cur|cur 联系跑，联想采取行动后费用迎面找过来|两个人站在停下的自行车旁对话，一人摊手并用另一手扶住额头。|假想自行车出故障，要付原本未计划的修理费，用 incur extra costs 记招致额外支出。|illustration
sift|sift|用 sift flour 记拿筛子分开粗细颗粒|细面粉从手中的筛网掉进白碗，网面以上还能留下大一些的颗粒。|跟着粉过筛网把团块留住，用 sift the flour 记筛面粉。|illustration
lumber|lumber|用 a stack of lumber 记原木锯开后堆着的木料|木工把一块裁成规整长方的板从层层木板上拿起。|把用于施工、加工到一定尺寸的成堆木板记成 lumber（木材）。|illustration
mangrove|man · grove|grove 是一片小树林，用词尾记画面，man 只作拼写提示|海水中的树根向四周伸下，部分根在水面上露着。|从潮水里支撑树干的发达支根，记红树林中的树叫 mangrove。|illustration
squirt|squirt|配 squirt out 和记，联想挤一下出来一小股|手挤压软酱瓶，一细股酱汁朝盘里的菜喷下去。|捏瓶后液体集成短短的一股喷出，用 squirt sauce onto the salad 记喷射。|illustration
reliant|reli · ant|reli 联系 rely 依靠，-ant 组成形容词|风吹弯了小树的叶冠，树干用绳绑在竖起的木桩上。|暂时还得靠桩才站稳，从 rely on 记 reliant on the stake（依赖木桩）。|illustration
disregard|dis · regard|dis- 表否定，regard 是留意、重视|有人抬手指向路上的水坑，前方的人仍朝那个方向迈过去。|假想他看见提醒却没放在心上，用 disregard a warning 记无视警告。|illustration
discourse|dis · course|course 联系沿路线行进，想成把观点按路线展开，用 public discourse 记|书架前，几位听者围着捧书者坐下，都朝向同一次发言。|把围绕书中概念展开的正式交流叫 discourse，用 academic discourse 记学术论述。|illustration
adjoin|ad · join|ad- 朝向，join 是接上，联想两边贴着接在一起|俯视前院，房后的草坪边界挨着公共小路，中间只隔一线篱。|从地图上把这两片地沿共同边界碰在一起，用 the garden adjoins the park 记紧邻，原形是 adjoin。|illustration
pinnacle|pinnacle|用 reach the pinnacle 连到登山最高尖点的画面|很长的台阶一直升到山尖，最上方站着高举奖杯的人。|视线沿红阶到再无更高一步的尖顶，用 reach the pinnacle 记到达顶峰。|illustration
dissipate|dis · sip · ate|dis- 提示分开，联想聚在一处的东西向四周散开|清晨薄雾摊在山谷中，升高处的树和房屋轮廓逐渐显出来。|想象雾越散越薄，最终露出整个谷底，用 the fog will dissipate 记消散。|illustration
peril|peril|跟 in great peril 一起记，比普通麻烦急得多|小渔船被巨浪卷得向一侧倾倒，下一道浪已高过船顶。|下一秒可能翻船，用 in grave peril 记身处严重危险。|illustration
aesthetic|aesthet · ic|aesthet 联系感受，-ic 表相关，用 aesthetic value 记美感义|有人站在一间布置简净的客厅里比较沙发、花瓶和墙画。|从单件好不好用转到整间屋的比例、色彩是否好看，用 aesthetic choices 记审美选择。|illustration
commencement|commence · ment|commence 是开始，-ment 成为名词|两名球员已拿好球拍就位，中间的裁判举手准备发令。|把第一次发令作为比赛开端，从 commence 记 the commencement of play。|illustration
first-rate|first- · rate|first 是第一，rate 联系等级，想成排在第一档|服务员端来摆盘整洁的餐点，客人带着期待看着盘子。|若从摆盘到味道和服务都出色，用 a first-rate meal 记一流的餐点。|illustration
hind|hind|借 behind 记方位，常用 hind legs 指后腿|兔子跃起时前腿收到胸前，后面两条长腿伸直向后。|从身体后侧那两条用来蹬地的腿记 hind legs（后腿）。|illustration
optimum|optim · um|optim 联系 best 最好，记成对某个条件最合适的一点|中央植物枝叶茂盛，左边酷热下叶子枯萎，右边冰雪中叶片发蔫。|从过热和过冷之间找到长得最好的一档，用 optimum temperature 记最适温度。|illustration
ambivalent|ambi · val · ent|ambi- 是两边，val 联系力量，想成双向各有一个力量在拉|带旅行箱的人身体朝公路，手却向留在门口的大人和孩子伸去。|一边想走一边舍不得家人，把两股相反心意放在同一刻记 ambivalent。|illustration
competitiveness|competit · ive · ness|competitive 是有竞争力的，-ness 表这种能力|两家面包铺相邻开门，更多顾客在明黄色棚前排队。|假想其中一家改进面包和价格以赢得客人，从 competitive（有竞争力的）记 competitiveness。|illustration
intact|in · tact|in- 表未，tact 联系触碰，想成连碰坏的痕迹都没有|从满箱包装纸中拿起一只杯子，取出的杯口没有破损。|想象经过运输拆包后它仍是完整的，用 the cup arrived intact 记完好无损。|illustration
susceptible|sus · cept · ible|cept 联系接受，-ible 表能够，联想容易接到外界影响|雪霜落到两排作物上，小苗已耷拉，旁边较壮的植株还站得住。|相同的霜一来，其中一排更容易受损，用 susceptible to frost 记容易受霜冻影响。|illustration
swerve|swerve|用 swerve to avoid 和记突然变向的那一刻|骑车人把车身急倾到一侧，前方地上正横着散落的树枝。|想象为躲枝条突然改变原来的行车线，用 swerve to avoid a branch 记急转方向。|illustration
lesser|less · er|less 是较少，-er 强化比较，放在名词前表示较小或较次要|天平左侧小钱袋升得更高，右侧大钱袋沉得更低。|比较后抬起的一端分量更小，用 the lesser weight 记两者中较小的那个。|illustration
err|err|和 error 一起记，err 是做错判断或事情的动作|厨师戴手套打开烤箱，拿着一盘已经烤黑的东西，神情着急。|假想设定烘烤时间时算错了，从 error（错误）联想动词 err（犯错）。|illustration
subordinate|sub · ordin · ate|sub- 是在下，ordin 联系秩序、排列，联想排名在下面|厨房里高帽主厨指向台面，矮帽厨师侧过身等他的安排。|从主管布置、下属执行的关系，用 a subordinate role 记从属的岗位。|illustration
heartfelt|heart · felt|heart 是心，felt 是感受到的|门口两人双臂紧紧抱住彼此，其中一人闭着眼。|用见面后自然而然抱紧的动作想到出自 heart 的真情，用 a heartfelt welcome 记衷心欢迎。|illustration
oust|oust|联想 out 的“出去”，记 oust someone from office|会议桌旁有人朝门指，另一人抱着纸箱，正离开办公区。|假想离开的人原本主持会议、如今被迫交出职务，用 oust a director 记罢黜负责人。|illustration
appraisal|apprais · al|apprais 联系 appraise 估价、评估，-al 表行为|制陶师把一只碗举高，细看碗口和外壁，同事在旁等待。|设想看完成色、釉面和瑕疵后才给它定价值，从 appraise 记 appraisal。|illustration
compatible|compat · ible|compat 联系相配，-ible 表能够，联想两件东西接好就能一起工作|台灯线上的插头正朝墙上插座送过去。|两边接口相合、装上就能通电，用 the plug is compatible with the socket 记兼容。|illustration
continual|continu · al|continu 联系 continue 继续，-al 组成形容词，关注停一下又来|厨房里的人转头看门，门外有人正举手敲门，手边的锅还在灶上。|想象门每安静一会又被敲响，用 continual knocking 记反复发生。|illustration
inventory|inventory|用 take inventory 记盘点，联想把存货一项项列出|店员一手拿着画有工具的表，另一手指向分区陈列的货架。|沿表单一款款清点货架上的货，得到的物品清单就是 inventory。|illustration
earthworm|earth · worm|earth 是泥土，worm 是蠕虫|泥土被铲子掘开，露出在土块间弯动的红色长虫。|沿着 earth 里的细长 worm 记 earthworm（蚯蚓）。|illustration
residual|residu · al|residu 联系 residue 残余，-al 表具有这种特征|玻璃碗里大部分粉已经倒空，碗底和内壁仍零散沾着白粉。|总量去掉后还能在内壁看见一点，用 residual flour 记残留的面粉。|illustration
transcript|tran · script|script 是书写的文字，开头联想 trans- 的转换义|戴耳机的人在书桌上录入文字，机器边伸出一张长纸。|把耳机里听到的话逐句写到纸上，得到的文字稿叫 transcript。|illustration
spouse|spouse|用 spouses on a form 记人与人的婚姻关系|两个人在家里的圆桌上并肩吃饭，都朝对方转过脸。|把和自己共同过日子的这位婚姻伴侣称为 spouse。|illustration
hypothesis|hypo · thesis|hypo- 是在下，thesis 联系提出的观点，想成实验开始前放在底下的一项假设|桌上两盆苗置于不同光线下，人物上方的想象框里画出更旺的苗。|先猜“照得多会长得快”，再用两盆苗验证，这个待检验的猜想叫 hypothesis。|illustration
bedsit|bed · sit|bed 是床，sit 联想白天坐着休息的地方，合在一间房|床、炉灶、椅子和储物架挤在同一个小房间里。|把 bed 和白天坐着生活的地方放在同一小间出租房里，用 bedsit 来记。|illustration
rampant|ramp · ant|ramp 联想沿坡一路上冲，记住蔓延时控制不住的感觉|藤条从园地里越过花盆，爬满矮架并向外扩张。|想象藤的蔓延已管不住了，用 rampant growth 记不受控制的生长。|illustration
refine|re · fine|fine 是细，re- 联想回头再做一次，想成在已有成果上细修|陶匠一手托起已经成形的碗，另一手用小工具修碗口。|碗能用了，还把边缘打磨得均匀圆滑，用 refine the shape 记精细改进。|illustration
obsess|ob · sess|sess 联系坐，想成念头蹲在脑中不走|正值用餐，一个人的头顶却反复浮出同一个奖杯画面。|想象连饭菜在眼前也只顾想着夺冠，用 the prize can obsess her 记让人过分着迷。|illustration
practitioner|practit · ion · er|practit 联系 practice 实际执业，-er 指做这项工作的人|穿白衣的人拿着病人手腕做检查，桌上有日常诊疗用具。|把所学医术落实到诊疗工作，从 practise（执业）记 a medical practitioner。|illustration
ferocious|feroc · ious|feroc 联系凶猛，-ious 组成形容词，用 ferocious roar 和记|猛兽在岩上压低身体，露出长牙，前掌张开。|借它露牙前扑的凶猛神态，用 a ferocious animal 记凶猛的动物。|illustration
turbulent|turbul · ent|turbul 联系搅动、紊乱，联想颠簸气流|议事厅内好几个人突然站起来指向对方，主持者仍坐在高台上。|把反复爆发争执的这段时间记作 a turbulent session（动荡不安的一场会议）。|illustration
negate|neg · ate|neg 联系否定，-ate 表使发生，想成一项效果被抵消|一个人把水舀出小船，另一个人却将一桶水倒回船里。|若倒进去的水与舀出去的一样多，后一个动作就会 negate 前一个动作的效果。|illustration
unanimous|un · anim · ous|un- 在这里联系一，anim 联系心，想成大家同一个心意|会议桌边所有可见的人都朝同一个提案举起手。|按座位逐个数完，手势全相同，用 a unanimous vote 记全票一致。|illustration
token|token|用 vending token 或 arcade token 记专用代替物|孩子一手拿着几枚小圆片，一手把一枚放进游戏机的投币口。|游戏机接受这枚圆片来换一次游玩，用 a game token 记代币。|illustration
hiss|hiss|词尾 ss 模拟嘶嘶的气声|猫弓背竖毛，两眼盯向靠近的小狗，嘴已经张开。|想象牙缝里发出压低的“嘶”声，用 a cat may hiss at a dog 记发嘶声。|illustration
attribution|at · tribut · ion|tribut 联系分给，at- 提示朝向，-ion 是过程，想到把成果或原因归到对应一方|画架立着人物像，两位看画的人分别望向画作和拿调色板的人。|假想他们要查明是哪位画家完成此画，用 attribution to an artist 记作品归属的认定。|illustration
cocaine|coca · ine|coca 是古柯，-ine 常见于某些生物碱的名称|医生拿着心脏模型和小样品向来访者解释，来访者坐着听。|把这里设成医生解释药物风险的谈话，用 cocaine 记可卡因。|illustration
clam|clam|想象两片壳像夹子那样合在一起，借词形联想|退潮的石边有一只带放射纹的双壳贝，壳微微开了一道缝。|从一对合拢而有纹路的壳片认出蛤蜊，英文是 clam。|illustration
maniac|mani · ac|mani 联系 mania 狂热，-ac 表示有这种行为的人|骑车人斜冲过人行道，几名行人慌忙向一旁避让。|用骑得让路人纷纷跳开的势头记 ride like a maniac，形容做事狂乱。|illustration
self-access|self- · access|self 是自己，access 是能取得，联想学习资料可以自行用|孩子戴耳机坐在矮架前，可以伸手挑不同的学习材料。|从自己挑材料到自己开始听，从 self（自我）＋ access（取用）记 self-access learning。|illustration
obscene|obscene|用 obscene remarks 记因猥亵而不宜公开的言语|看电视的人张大嘴，把布举过屏幕，想挡住画面。|假想她认为电视上出现的内容粗鄙下流，用 obscene material 记猥亵的内容。|illustration
fling|fling|用 fling something across the room 记突然而用力的抛出|孩子伸臂用力一甩，靴子已飞向附近的桶，泥点也跟着飞出。|沿靴子抛出的弧线记 fling a boot，表示把靴子猛扔出去。|illustration
encroach|en · croach|en- 联想进入，croach 联系钩住，想成边缘一点点挤进来|湿地岸边的建筑一栋栋紧贴水草带，高架平台已越到水边。|假想岸线被一点点占过去，用 buildings encroach on the marsh 记逐步侵占湿地。|illustration
petition|petit · ion|petit 联系请求，-ion 表所作的请求，想到签名交给有权决定的人|一张长纸展开在桌边，有人弯身签字，另一端递向台阶上的人。|把多人的诉求和签名写到同一文件，再交给能决定的人，这份请愿书就是 petition。|illustration
clamor|clam · or|clam 联系呼喊，-or 在此组成名词，想成大伙发出响亮诉求|台阶下有很多人抬手张嘴，高处的人站在门前面向他们。|想象人群声音一层盖过一层，用 clamor 记持续、很响的叫嚷声。|illustration
amiable|ami · able|ami 联系友爱，用 an amiable host 记让人愿意亲近的样子|篱笆两侧的人笑着把一篮水果递过来，身边的花开着。|用邻居愿意停下来微笑、送果子的和气劲记 an amiable neighbour。|illustration
illegible|il · leg · ible|il- 是否定，leg 联系阅读，-ible 表能被|女人在雨中展开被打湿的纸，字迹处晕成大片深浅色块。|水把原本能读的字泡得难认，从 legible（可辨认）加 il- 记 illegible。|illustration
notary|not · ary|not 联系做记录，想成证明文书签署等事项的人|坐在桌对面的人在文件上写字，正装人员在旁看，手边摆着印章。|假想负责核验签名并做公证的人是 notary。|illustration
idleness|idle · ness|idle 是闲着，-ness 表状态|有人仰躺在沙发上闲着，脚边放着还没整理的衣篮。|倘若这一下午什么事都不做，从 idle（闲着）记 idleness。|illustration
temperate|temper · ate|temper 联系调和，联想冷热调到适中|湖边树木郁郁葱葱，人们穿着普通长短袖在树荫下野餐。|假想这里全年既非酷热也非严寒，用 a temperate climate 记温和的气候。|illustration
herbivorous|herbi · vor · ous|herbi 是植物，vor 联系吞食，-ous 表具有此习性|长颈鹿伸头吃树叶，低处的斑马则低头啃草。|虽然一高一低，两者都以植物为食，用 herbivorous animals 记食草动物。|illustration
granary|gran · ary|gran 联系 grain 谷粒，-ary 在此表示存放场所|谷粒从麻袋流进木制储粮格，后方堆着装好的麻袋。|想象收来的 grain 要在这间仓内防潮储存，用 granary 记谷仓。|illustration
absurdity|absurd · ity|absurd 是荒唐，-ity 把这种性质变成名词|人举着洒水壶对着茂盛盆栽，旁边已经发蔫的盆反而没有照顾。|若她要救枯苗却把水全浇给另一盆，从 absurd（荒谬的）记这个错法的 absurdity。|illustration
innocuous|in · nocu · ous|in- 表否定，nocu 联系伤害，-ous 组成形容词|孩子伸平手掌，一只小蝴蝶停在掌上，她仍自在地笑。|手上的来客漂亮也不会伤她，用 an innocuous butterfly 记无害的。|illustration
sphere|sphere|用 a glass sphere 记空间里的球形，和纸上画的圆区别开|孩子用泥团搓出圆球，旁边另外摆着方块和圆锥。|转动泥球发现从任何方向看都是圆的，用 sphere 记球体。|illustration
alight|a · light|light 是光，a- 联想处在某种状态，跟 be alight 和记|夜色中餐桌上竖着三支蜡烛，每支顶端有小火苗。|从未着到烛芯上亮着火，用 the candles are alight 记在燃烧。|illustration
trivial|trivi · al|trivi 联想 trivia 琐闻，-al 组成形容词|两人都弯腰贴着一张空桌面，其中一人朝另一人摊手争辩。|设想他们只是争杯子该放左还是右，用 a trivial dispute 记为不值一提的小事争执。|illustration
assurance|as · sur · ance|sur 联系 sure 确定，-ance 表让人放心的承诺或做法|自行车旁，修理者把手伸给来取车的人，对方在头盔下面向他。|假想他说“刹车已经检查过，可以放心”，用 give an assurance 记作出保证。|illustration
mercury|mercury|用 mercury in old thermometers 记金属名，联想到“水银”|实验台的小瓶中有银亮液体，盖子盖着，旁边放着防护手套。|把常温下呈银色液态的这种金属记作 mercury（汞）。|illustration
latent|lat · ent|lat 联系躲藏，-ent 组成形容词，想成情况已存在但尚未显现|土层下面的大种子里已有小芽弯曲，地面仍看不见它。|发芽潜力已经在种子里但未露到地表，用 latent growth potential 记潜在的生长潜力。|illustration
spur|spur|先记马刺的名词义，再想成给某件事一个刺激，让它快起来|跑道终点拉着红带，场边有人拍掌为快冲线的跑者加油。|想象这阵加油激励跑者最后多使一把力，用 spur someone on 记鼓劲推动。|illustration
torment|torm · ent|torm 联系扭转，想成痛苦紧紧拧着人，用 mental torment 和记|夜里有人坐在床上抱住头，上方笼着一团浓黑乱线。|假想痛苦的念头久久不肯散去，连睡觉也受折磨，用 torment 记剧烈的痛苦。|illustration
ambiguous|ambi · gu · ous|ambi- 表两边，想象一句话可以朝两头理解|山路上有几名徒步者，站在中央的人伸手指向一边，另一人指向别处。|若他们按同一份指引却理解成两条路，说明 the directions are ambiguous（指引有歧义）。|illustration
quirk|quirk|用 a personal quirk 记一个特别的小习惯|抽屉里的刀叉按长短和类别排得几乎一条线，整理者还在调位置。|假想她有非把刀叉排成这样才满意的小习惯，这种个人特点叫 a quirk。|illustration
abide|a · bide|bide 联系停留、坚持，用 abide by an agreement 记守住条文|游泳池的栏杆边有人等，救生员坐在高处提醒入池秩序。|想象大家按规定等到放行再进水，用 abide by the rules 记遵守规则。|illustration
telegraph|tele · graph|tele- 是远，graph 联系写，联想到远处收到写下的消息|有人在桌旁按着一个有接线的键，桌上放着记事纸。|把按键发出的短长信号沿线送往远方，用 telegraph 记这种电报系统。|illustration
quantify|quant · ify|quant 联系 quantity 数量，-ify 表示使成为|桌上的天平两端放着谷粒和砝码，操作者正在增减重量。|从“有很多谷粒”改成给出精确重量，用 quantify the amount 记量化。|illustration
reed|reed|用 reeds by the lake 和记湖边高高成排的植物|鸭子旁的水岸立着一排细高的茎，顶端有淡色穗子。|从水边挺直的茎看到穗头，记 a reed（芦苇）。|illustration
industrious|industri · ous|industri 联系努力工作，-ous 表有这种特点|木工仍在削椅子的部件，周围已经做好几把椅子，脚下有刨花。|看他做完一把又准备下一把，用 an industrious carpenter 记勤劳的木匠。|illustration
foster|foster|由照料孩子的 foster 义联想到扶着某种能力长起来|大人坐在孩子们搭成的积木城旁，伸手引导他们一起玩。|设想她给孩子材料、鼓励他们合作，从这样的支持记 foster cooperation。|illustration
tremor|trem · or|trem 联系颤动，-or 在这里组成名词|杯中的水在抖，挂起的杯子也在摆，物体周围画着短动线。|假想地面只轻颤几秒却足以晃动杯水，用 a slight earth tremor 记轻微地震。|illustration
physician|physic · ian|physic 在这里联系医学，-ian 指专业人员|穿白衣的人把听诊器贴在坐着的病人背上。|把通过问诊和听诊判断健康状况的医生记作 physician。|illustration
jeopardize|jeopard · ize|jeopard 联系 jeopardy 危险，-ize 是使成为|桌上的碗摞得很高，有人在另一侧抬起桌板使它倾斜。|想象这一抬会让整摞碗摔下来，用 it can jeopardize their safety 记危及安全。|illustration
clarification|clar · ific · ation|clar 联系清楚，clarify 是讲清，-ation 把过程名词化|桌上一团打结彩绳，一端已经被大人理成几根平行线。|话说得像绳团，解释后条理 clear 了，从 clarify 记 clarification（澄清）。|illustration
zeal|zeal|用 zeal for learning 和记做事时满怀热情|前景的园丁在烈日下埋头种苗，后面还有几位邻居在一起做。|假想哪怕活很累，她仍主动继续帮社区种地，用 work with zeal 记满腔热情。|illustration
futures|future · s|future 是将来，-s 表这类合约，联想今天约定未来交割的条件|农户和商人握手，桌上有钱，头上画着还待收割的谷物。|假想现在约好未来某日按约定价格交易谷物，从 future 记 futures（期货）。|illustration
revelation|revel · ation|revel 联系 reveal 揭开，-ation 表被揭示的事|女人揭开大花窗帘，原先挡住的山谷和湖面一下展现在眼前。|借被遮住的景色忽然露出来，从 reveal（揭开）记令人惊讶的 discovery 即 revelation。|illustration
overpayment|over · pay · ment|over- 表超过，pay 是付，-ment 使之成为名词|顾客手摊开等找零，店员面对收银机把多出的硬币递回。|假如账单十二元却付十五元，多交的三元就是 an overpayment。|illustration
radiant|radi · ant|radi 联系从中心发光，-ant 表状态，联想喜悦从脸上发出来|怀抱婴儿的人低头笑得很明显，脸后有一圈亮暖的色彩。|用像把光从脸上放出来的喜悦记 a radiant smile（喜气洋洋的笑容）。|illustration
successive|success · ive|success 联系 succeed 的接续义，-ive 是形容词末尾|一排多米诺牌从前到后向相同方向依次倾过去。|从第一块挨到下一块不中断，用 successive stages 记一个接着一个的阶段。|illustration
discrete|dis · crete|dis- 表分开，crete 联系筛分，联想各份边界分明|好几个小岛分布在海水中，相互之间留着水面空隙。|沿每个岛各自圈出自己的边，再记 discrete units 就是彼此分开的单元。|illustration
persecute|per · secute|secute 联系跟随，per- 提示持续，想成持续追着人加以伤害|几个穿甲的人押着一位长袍人士离开，还有穿相似长袍的人在后面看。|假想当权者因他们共同信仰而反复拘禁、欺压他们，用 persecute a religious group 记迫害。|illustration
fusion|fus · ion|fus 联系熔化、合到一起，-ion 表过程或结果|红与蓝两股熔液交汇，卷成一团混在一起的新色。|用原来分离、现在融成一个整体的变化，从 fuse 记 fusion。|illustration
breadth|bread · th|bread 联系 broad 宽，-th 表性质或尺度，读作 /bredθ/|桌边的人两手伸向地球仪和弦乐器，旁边还有显微镜和陶器。|如果一个人的兴趣从科学到艺术都涵盖，用 the breadth of her interests 记兴趣的广度。|illustration
dilute|di · lute|di- 联想冲开、分散，用 dilute with water 和记|透明壶把清水倒进深紫果汁，杯中液面随即变高。|水越加越多、原汁浓度越低，用 dilute the juice 记稀释。|illustration
inmate|in · mate|in 是在里面，mate 联系共同住的人，固定监狱语境|一人坐在有铁栏窗的小室里看书，旁边是上下床。|把这里看成监狱住人的牢房，这位被关押的人可叫 a prison inmate。|illustration
contempt|con · tempt|借同族 contemptuous 和记，联想把人看得很低的神态|有人别过脸、昂着下巴向盘子抬手表示拒绝，厨师站在旁边。|假想他不仅不喜欢这菜，还瞧不起做饭的人，用 contempt 记那种轻蔑。|illustration
irresistible|ir · resist · ible|ir- 是否定，resist 是抗拒，-ible 是能够的|孩子盯着一大盘点心微笑，手已经朝中间的卷形面包伸去。|还没尝就忍不住伸手，用 an irresistible pastry 记诱人得难以抗拒。|illustration
inefficiency|in · efficien · cy|in- 表缺少，efficien 联系 efficient 高效的，-cy 表状态|两个人拿着东西往相反方向走，半路停着一辆装货的小推车。|假想同一批文件被两人反复搬来搬去，耗时却没多办事，用 inefficiency 记效率低下。|illustration
correspondence|cor · respond · ence|respond 是回应，cor- 联想相互，-ence 表过程或材料|老人手中展开一封信，抽屉里还收着许多卡片和往来信件。|把她与对方多次寄来的信一起算进去，用 their correspondence 记往来通信。|illustration
detest|detest|配 detest the smell 记厌恶得很强烈的程度|有人皱脸转头，两只手都推离面前一碗绿菜。|看到就拒绝入口，比平常的不喜欢强许多，用 detest the dish 记厌恶。|illustration
betrayal|betray · al|betray 是背叛，-al 在这里表示行为|有几人凑着看一张纸，另一个孩子离开那一圈抱臂站着。|假想朋友把受托保密的纸给众人看，从 betray（背叛）记 betrayal。|illustration
cradle|cradle|用 a baby in a cradle 记能轻轻摇的婴儿小床|婴儿躺在带栏杆的小床中，小床下面有弧形的摇脚。|靠弧形脚左右摇哄睡，和普通固定床区分开，用 cradle 记摇篮。|illustration
squeal|squeal|把 squeal 记成突然又尖利的声音，配题库常见的 tyres squeal|小狗朝小女孩扑来，女孩手举在面前、嘴张得很大。|想象惊喜一下从嘴里冲成尖高的一声，用 squeal with delight 记高兴得尖叫。|illustration
patriotic|patriot · ic|patriot 是爱国者，-ic 表具有或表达这种情感|聚会的人高举一面大旗，下方还有许多同样颜色的小旗。|从公开举旗表达对 homeland 的归属与热爱，记 a patriotic gathering（爱国集会）。|illustration
vulgar|vulg · ar|vulg 联系大众，-ar 组成形容词，用 vulgar joke 记粗俗义|正装聚餐时有人举起一根手指大声说，邻座一人偏身避开。|假想他说了冒犯众人的低俗笑话，用 a vulgar joke 记粗俗的笑话。|illustration
illiterate|il · liter · ate|il- 是否定，liter 联系字母，联想还不能用文字读写|一个人面对巨大的书本状物件仍无从读起，另一人站在他旁边说明。|从 literate（能读写）加 il- 记缺乏基本读写能力的 illiterate。|illustration
obsessive|ob · sess · ive|sess 联系坐，想成念头坐在脑里不走，-ive 表这一倾向|有人皱眉把一排同样的细物逐一对齐，旁边的饭都没有动。|想象非要反复调整到一点不差才肯吃饭，从 obsess 记 obsessive behaviour。|illustration
negation|neg · ation|neg 联系否定，-ation 把动作变成名词|对方伸来一片拼图，有人别过脸同时举掌拒绝。|把掌势翻成一个明确的“No”，从 negate（否定）记 negation。|illustration
fermentation|ferment · ation|ferment 是发酵，-ation 表过程|一大罐细切卷心菜泡在液体里，玻璃内可见细小气泡。|想象罐中微生物把菜里的糖转变成酸，让菜成酸菜，用 fermentation 记发酵。|illustration
elimination|e · limin · ation|e- 表向外，limin 联系门槛，想成从范围内送出去|池边有人用长杆网捞起水面的东西，已经捞到杆端附近。|把原先留在池中的杂物清出去，从 eliminate（除掉）记 elimination。|illustration
alienate|alien · ate|alien 有陌生的意味，-ate 是使成为|餐桌中间有人摊手争论，旁边原本同桌的几人已经转身离开。|设想这番话把原来亲近的人推得疏远，用 alienate friends 记使朋友疏离。|illustration
hover|hover|用 hover above the ground 和记低空停在一处|直升机在草地上空保持高度，旋翼仍在快速转。|画面里的机身既不着地也没继续往前，用 hover 记悬停。|illustration
proficiency|pro · ficien · cy|ficien 联系做事，proficient 是熟练的，-cy 表达到的熟练程度|制陶者双手稳定控制陶轮上的泥碗，碗沿已很匀整。|把长期练习后做得准又稳的能力记作 proficiency in pottery（制陶熟练度）。|illustration
resultant|result · ant|result 是结果，-ant 表性质，联想由先前变化而出现|水从门口冲进客厅，地毯泡湿，椅子和桶都翻倒了。|先有进水，后有倒家具和湿地毯，用 the resultant damage 记由此产生的破坏。|illustration
structural|structur · al|structur 联系 structure 结构，-al 表相关|戴安全帽的人用手电照一根承重木柱上的纵向裂缝。|裂在撑屋顶的柱子，问题关乎整个 structure，用 structural damage 记结构损伤。|illustration
segregate|se · greg · ate|se- 表分开，greg 联系群体，-ate 表行动|一道围网把原本相近的孩子分别隔在两侧放学区。|想象按群体把原可相处的人正式分开，用 segregate the pupils 记隔离。|illustration
craze|craze|借 crazy 来记一时间大家像着了迷|草地上许多人同时拿彩色呼啦圈转，老少都在试同一种玩法。|设想全城最近忽然都在玩这种圈，用 a hula-hoop craze 记一时风潮。|illustration
grim|grim|配 a grim outlook 和记看到形势时心情沉重|干裂的田地铺到远方，农人停下来看着垂头的庄稼。|如果再不下雨，几乎收不到什么，用 a grim outlook 记严峻的前景。|illustration
forerunner|fore · runner|fore- 是在前，runner 是跑者，把它想成先跑在前面的那一个|湖边两辆自行车一旧一新，车架和部件既相像又有改进。|沿现代车去找先出现的相似构造，早期那种车可叫 a forerunner of the modern bicycle。|illustration
millennium|mill · enn · ium|mill 联系千，enn 联系年，合起来是千年|巨树的根和树干粗过附近的人，远处还有历经岁月的建筑。|假设这棵树已活十个世纪，从 mille（千）联想 a millennium（一千年）。|illustration
antiquated|antiqu · at · ed|antiqu 联系 antique 古旧的，-ed 联想样式留在了旧时代|桌前一人操作老式打字机，旁桌摆着打开的笔记本电脑。|对照两种工具的年代感，用 an antiquated machine 记陈旧到过时的机器。|illustration
corps|corps|借法语 corps 的整体、身体义联想编成一体的部队，词尾 ps 不发音|一群同穿制服的人分工架起过河桥，岸边有施工设备和车辆。|把负责工程任务的这整支部队叫 an engineering corps，记 corps 是成建制的队伍。|illustration
wedge|wedge|用 a wedge under the door 记一头厚、一头薄的形状|一小段斜木块卡在门与地板之间。|把薄端推到门下、让厚端顶紧，用这块楔形门挡记 wedge。|illustration
brewery|brew · ery|brew 是酿造，-ery 在此指做这件事的场所|厂房里高铜罐一个接一个，用管子连着罐顶。|把这些专为发酵、酿造啤酒的大罐放在一起，从 brew（酿造）记 brewery（啤酒厂）。|illustration
initiate|initi · ate|initi 联系开始，像 initial，-ate 表使发生|工人按下一枚开关，旁边的传送带要把待加工的物件送进机器。|设备从这一下才正式启动，用 initiate the process 记发起一个流程。|illustration
dissertation|dis · sert · ation|sert 联系串接，联想把各章论证串起来，-ation 表写作结果|学生把一本厚稿子交给书架和摞书前的老师。|想象这份经过长期研究和写作才提交的学位论文，就是 dissertation。|illustration
mourn|mourn|配 mourn the loss of，联想为失去某人持续悲伤|几名亲友低头站在墓碑旁，有人蹲下把鲜花放到碑前。|通过到墓前献花表达失去亲友的悲痛，用 mourn a loved one 记哀悼。|illustration
bureau|bureau|用 a statistics bureau 记单位义，联想一组办事桌组成的机构|带背包的旅客在大厅柜台接过一张地图，后面挂着风景图。|假想专门给旅客答疑、发地图的机构叫 a tourist information bureau，记办事处。|illustration
aviation|avi · ation|avi 联系鸟，-ation 表行业或活动，联想人用飞机飞上天|从驾驶舱向外望，一架飞机正在起飞，面前还能看到仪表和跑道。|从跑道到空中，把驾驶、飞行和相关行业一起归到 aviation（航空）。|illustration
rebate|re · bate|re- 提示回来，bate 联系减，联想先付全价后返还一部分|一位顾客在新冰箱旁拿着钱包，工作人员把硬币递回她。|假想买下后商家按活动退回部分价款，这份返还叫 rebate。|illustration
valve|valve|用 turn off a valve 记能截断流体的零件|工人双手转着管道上的轮子，下方出水口的水落进水池。|把视线从转轮转到水量的变化，用 a valve 记开启、关闭或调节流体的阀。|illustration
hinge|hinge|用 a door hinge 记两片能绕轴转的五金件|柜门打开，侧边有两块金属片和连接它们的转轴。|让门围着这个小轴开合，用 hinge 记铰链。|illustration
flutter|flutter|借 flap 扑动来联想轻快反复的摆动，配 flags flutter 和记|开窗旁的薄窗帘被风轻轻吹起，布边向室内翻。|想象布边细细地来回摆动，用 the curtain can flutter in the breeze 记轻快飘动。|illustration
hierarchy|hier · arch · y|arch 联系管理、统领，联想从上到下一层层的管理关系|人的位置被排成高低几层，最下面人多，顶端只站一位。|沿层级一路从基层到顶端，用 hierarchy 记层层有序的等级体系。|illustration
radial|radi · al|radi 联系 radius 半径，-al 指相关，联想许多半径从一点向外排|自行车轮的细辐条从中心轮毂一根根伸到外圈。|看每根辐条都沿半径向外，从 radius 记 radial（呈辐射状的）。|illustration
amplify|ampl · ify|ampl 联系变大，-ify 表使成为|讲台上的人身旁有音箱，示意声波从近处小弧变成远处大弧。|想象借音箱让大厅后排也能听清，用 amplify the sound 记把声音放大。|illustration
backlog|back · log|back 联想落在后面，log 是记录，想成记录上排着许多未完事项|办公桌边的人托着头，两侧的未整理文件堆到几乎看不到桌面。|假想每天收到的文件比每天办得完的多，逐日积成这一堆 backlog。|illustration
clearance|clear · ance|clear 是清空，-ance 名词化，想成把阻碍清出去|货车厢里逐渐堆起木箱和旧物，有人还在把东西从屋边向外搬。|腾空一间屋时搬走所有不留的东西，从 clear（清空）记 house clearance。|illustration
uprising|up · rising|up 是向上，rising 是起来，联想人群集体起来反抗|宫门外聚起挥拳和举旗的人群，高处阳台有人往下看。|假想百姓集合起来公开反抗统治者，用 a popular uprising 记民众起义。|illustration
homely|home · ly|home 是家，-ly 在这里构成形容词，记英式的家常舒适义|厨房灯下有人在小餐桌旁抱碗吃饭，沙发上的猫还蜷着。|用可以边吃边歇、像回到家一样放松的气氛记 homely（舒适如家）。|illustration
sophistication|sophistic · ation|sophistic 联系 sophisticated 精密复杂，-ation 表程度或状态|制作者打开机器人的壳，里面布着许多不同颜色的线路和小部件。|部件多还必须精确配合，从 fine details 想到 technological sophistication（技术精密程度）。|illustration
avenge|a · venge|venge 联系 vengeance 报仇，联想为某人受到的伤害追讨|领奖者举杯，旁边人看着他，想象画面里还浮着一次早先失利。|假想先前败给某对手、这次终于赢回来，用 avenge an earlier defeat 记一雪前耻。|illustration
bestow|be · stow|stow 是放置，联想把荣誉郑重放到接受者手中|仪式上长者把奖章的长带套在获奖者颈上。|把有荣誉意味的东西郑重交给某人，用 bestow an honour 记授予荣誉。|illustration
deplore|de · plore|plore 联系哀叹，de- 加强这种感受，想到因行为恶劣而表示痛惜|河边有人倒下废弃物，岸上的人举手阻止并皱眉。|假想众人公开说这种污染不可接受，用 deplore the dumping 记强烈谴责。|illustration
splint|splint|联想 splinter 小木片，再想到用较长硬片作固定|医护人员用绷带把一根平直支撑固定到受伤的人前臂旁。|支撑让手臂在愈合前不再乱动，用 splint 记固定伤肢的夹板。|illustration
infantry|infant · ry|这组字母可借 infant 小孩子辅助拼写，词义用 infantry on foot 来记|戴钢盔的人背负装备成队沿土路步行。|注意他们靠双脚行军，联想到作战部队中的步兵 infantry。|illustration
staphylococcus|staphylo · coccus|staphylo- 联系葡萄串，coccus 指球菌|显微图里蓝色小球有好几团聚在一起，像一串串小葡萄。|从成簇的球形轮廓记 staphylococcus（葡萄球菌）。|illustration
depute|depute|和 deputy 副手联想在一起，用 depute someone to attend 和记|办公室门边，一人把公文包交给准备去会议室的人。|假想他本人去不了，指定接过包的人代为赴会，用 depute a colleague 记委派同事。|illustration
wreathe|wreath · e|wreath 是花环，末尾 e 帮助识别动词，想成烟雾绕成柔软的一圈|雾把突出山坡和树的四周一圈圈围住，树顶仍露着。|借从各边绕上去的雾，记 mist can wreathe the hillside（薄雾环绕山坡）。|illustration
vortex|vort · ex|vort 联系旋转，想象流体围绕中心迅速打转|水面的叶片绕着一个往下陷的中心打旋，外面还画着多圈弧线。|在旋流中跟一片叶子绕到中心，记住这种旋涡叫 vortex。|illustration
preclude|pre · clude|pre- 是预先，clude 联系关闭，想成条件先把一扇门关了|大树轰倒在路面上，把前方从左到右都堵死，自行车只好停住。|眼前障碍让继续通过这个选择完全没了，用 the obstruction can preclude access 记使通行不可能。|illustration
profuse|pro · fuse|pro- 联想向外，fuse 联系倾倒，想成东西一股股涌出来|运动者坐在石头上仰头歇气，脸、脖子和背心上有很多汗点。|汗多到沿身体往下滴，用 profuse sweating 记大量出汗。|illustration
vex|vex|用 vexed by delays 和记一点点被弄烦的感觉|水槽满溢，水顺柜面直流到地上，有人捂着脸发愁。|想象这水一直关不了而不得不擦地，用 the overflowing sink can vex her 记令人烦恼。|illustration
nicety|nice · ty|nice 在这里联想精细，-ty 表所讲究的地方|鉴定者在台灯下用放大镜对准夹在指尖的小物件。|只有放大才看懂做工里那一点细差，用 a nicety of craftsmanship 记细微的讲究。|illustration
pervert|per · vert|vert 联系转向，per- 联想朝错的方向一路转过去|裁判把一把不平衡的秤摆在两名运动者之间，其中一侧格外重。|假想裁判为了偏袒一方让本应公允的判断失真，用 pervert the course of justice 记歪曲司法程序。|illustration
pilferage|pilfer · age|pilfer 是小量偷窃，-age 表行为或因此造成的损失|仓库工在打开的小盒旁拿着物品往大衣前襟收，周围仍有其他货箱。|假想不是搬走整箱，而是偷偷拿一两件小货，用 pilferage 记零星小偷小摸。|illustration
virile|vir · ile|vir 联系男性，-ile 表性质，联想作品里表现旺盛体力的形象|男子单肩扛着一根很长的粗木梁，仍挺身迈步。|把木梁的重量与他显示出的强健劲头连起来，用 virile strength 记阳刚力量。|illustration
treatise|treat · ise|treat 可指论述或处理，-ise 在此是名词的一部分，联想对专题系统论述|研究者桌上摊着厚书，里面有多幅详细的解剖小图，旁边还有骨架。|假想整本书都系统讲人体结构，用 a treatise on anatomy 记专门系统论述一门题目的著作。|illustration
surmise|sur · mise|借有待证实的 guess 来记，联想从看到的迹象推出可能的事|人蹲下来查看泥脚印，旁边是空狗窝，想象画面里狗在院子。|只凭脚印就猜狗跑到院外去了，用 surmise where the dog went 记根据不完整的线索推测。|illustration
terminable|termin · able|termin 联系终点，-able 表可以，联想到途中允许画句号|两人各手持一截链条，接合处还能拆开。|像可按约定解开链扣一样，能够结束的合同叫 a terminable agreement。|illustration
prophesy|pro · phesy|pro- 联系在前，phesy 联系说，动词用 s，与名词 prophecy 对照记|披袍的老者在众人面前举手，球中显出还未亲眼看见的城。|想象老者要说出这座城未来将发生什么，用 prophesy the city’s fate 记预言。|illustration
intimation|intim · ation|intim 联系动词 intimate 暗示，-ation 形成名词|骑行或野餐的人坐在地上转向远处，山上方出现一小片乌云。|小片乌云先露头就像暗示将变天，用 an intimation of rain 记初步迹象。|illustration
glutinous|glutin · ous|glutin 联系胶黏，-ous 表有这性质，联想糯米煮熟后成团|木勺从碗里舀白米饭，米粒黏成整团挂在一起。|用舀起后仍连成团的手感记 glutinous rice（糯米），核心义是黏。|illustration
ostentation|ostent · ation|ostent 联系展示，-ation 表行为，联想展示专为显摆|聚餐中央的人把戴饰品的手高举给同桌看，珠宝在灯下格外显眼。|如果她故意让众人看到自己的派头，用 ostentation 记显摆和炫耀。|illustration
cervix|cervix|cervix 联系“颈”，想象宽部往下收成窄口|讲解者指向子宫模型最下方狭窄的部位，下端接着管道。|从宽大的子宫往下找到像颈一样收窄的连接处，记 cervix（子宫颈）。|illustration
assassinator|assassinat · or|assassinate 是暗杀，-or 指实行该行为的人|红帷后有人探身盯着大厅中的要人，旁边的人没有发现他。|把帷后人物设想为企图暗杀的角色，用罕用词 assassinator 记暗杀者，常见同义词是 assassin。|illustration
bushel|bushel|用 a bushel of corn 记装干货的一种容量|收割者用圆木容器盛满谷粒，旁边还有敞口粮袋。|假想那个容器按规定容量量粮，装满一次记 a bushel of grain（用蒲式耳计量）。|illustration
needful|need · ful|need 是需要，-ful 表具有这种性质|在雪山屋外的人打开背包，手边放着要带去山里的物件。|只把保暖、饮水等必需品放进包，从 need 记 needful supplies（必要的物资）。|illustration
prostrate|pro · strate|pro- 联想朝前，strate 联系铺平，想成全身向前伏平|有人双臂向前伸，脸朝下，整个身子伏在草地上。|区分坐着或跪着，用胸腹也贴地的姿势记 lie prostrate（俯卧）。|illustration
characteristical|character · istic · al|character 是特征，-istic 和 -al 帮助认出形容词形式|一排蓝杯同样印着竖线纹，和旁边不同风格的陶器相比很相像。|把这排杯子共有的杯纹记成 characteristical，即某组物品特有的，常用形式为 characteristic。|illustration
penury|penury|借 penny 作记忆联想，想到连小额硬币也凑不齐|有人独坐在空柜旁低头看着手中仅剩的物品。|假想食物和基本家用品都因缺钱补不上，用 live in penury 记赤贫。|illustration
burgeon|burgeon|用 a burgeoning market 记从嫩芽迅速长开的势头|窗台上一盆绿叶向周围伸出许多长枝，盖过盆和半扇窗。|想象几天前仅一两枝，现在很快长满窗边，用 shoots begin to burgeon 记迅速生长。|illustration
mincer|minc · er|mince 是绞碎或剁碎，-er 指工具|机器顶端放肉块，细条肉从前方孔板落进碗里。|跟着肉从块状变成细碎肉末，从 mince（绞碎）记绞肉机 mincer。|illustration
reactionary|reaction · ary|reaction 是反应，-ary 表倾向，想成遇到变革就要退回旧制|大厅一边有人向王座伸手，另一些人已经转身离开原来议事的桌子。|设想站在王座旁的人竭力恢复旧制度、拒绝变革，用 a reactionary stance 记这种反动立场。|illustration
madden|madd · en|mad 是恼怒或发狂，双写 d 接 -en 表使成为|女人在桌边攥拳皱眉，风扇周围画出密集振动线。|假想风扇噪音一直没停，到最后把她吵得抓狂，用 constant noise can madden people 记使极恼怒。|illustration
vanquish|vanquish|借 victory 记胜负，用 vanquish an opponent 强调败得彻底|棋盘前两人表情不同，一人苦恼托腮，另一人正落下关键的一子。|假想这一步是终局、彻底拿下对手，用 vanquish an opponent 记击败对手。|illustration
lexicographer|lexico · graph · er|lexico 联系词汇，graph 联系写，-er 指人|桌边的人在几本大书之间对照单张材料，手边还有放大镜和词条样的纸。|把搜集写法、核对词义和整理用例的人叫 lexicographer（词典编纂者）。|illustration
insolent|insol · ent|用 insolent reply 记一个自以为高人一等的无礼回答|老师拿书在前面讲话，学生却仰靠椅背，朝老师漫不经心抬手。|假想他还故意用没礼貌的语气顶嘴，用 an insolent reply 记傲慢无礼的回答。|illustration
adjudicate|ad · judic · ate|judic 联系 judge 判断，ad- 联想针对争议，-ate 表动作|两人在桌边向中间一位西装人士比划，中央摊着建筑模型。|假想由中间的第三方听过两边后正式裁定方案归属，用 adjudicate a dispute 记裁决争端。|illustration
jeer|jeer|配 jeer at，联想到看台用嘘声取笑人|球旁的男孩低头站着，后方两名孩子指着他笑喊。|假想他们拿一次失误当笑料，用 jeer at him 记朝他发出嘲笑声。|illustration
loth|loth|与更常见的 loath 同义，配 be loth to 记不愿做|门口的人拿着外套或行李等待，屋里蹲着的人仍抱住靠垫，朝门看。|假设她不愿放下家中的安稳出门，用 loth to leave 记不愿离开。|illustration
noxious|nox · ious|nox 联系伤害，-ious 组成形容词|倒桶附近有污液漫开，浓烟起来时工人示意路人后退。|要把人疏开是因为气体吸入会伤身，用 noxious fumes 记有害烟雾。|illustration
telefax|tele · fax|tele- 是远，fax 是传真，合起来想成把纸上的东西传给远处|办公室两台机器各有插纸口，一台出来的纸上重现同样的花。|把纸图经线路从一台送到另一台，用 telefax 记传真。|illustration
magnanimous|magn · anim · ous|magn 是大，anim 联系心，-ous 表性质|赛道上两位选手搭肩同行，穿白衣的选手扶住低头的同伴。|假想赢的人不炫耀、反过来照顾输家，用 a magnanimous winner 记有器量的胜者。|illustration
transgress|trans · gress|trans- 是跨过，gress 联系走，想成迈过不该越过的那条线|参观者一脚跨过展品的隔绳，制服人员抬手阻挡。|把绳当成规则的边界，脚迈过去就是 transgress the boundary，记越界、违反。|illustration
ramify|ram · ify|ram 联系树枝，-ify 表变成|土层下的树根从粗根分到细根，再从细根分出一批小枝。|沿着根一次次分岔向外走，用 roots ramify underground 记分支扩散。|illustration
hotelling|hotell · ing|hotel 是旅馆，办公桌像旅馆房间一样预约，词中双写 l|办公区有人在入口出示卡片，工作人员朝后一排相同工位示意。|假想座位要先预约、当天到场领用，没人固定占一个位，用 desk hotelling 记工位预约共享。|illustration
hitherto|hither · to|hither 是到这里，to 是到，想成时间一路走到此刻|搬开石盖后，旧陶罐才第一次从地下露出来。|在开盖这一刻前没人见过这些罐，用 hitherto unseen 记迄今未被发现。|illustration
foregoing|fore · going|fore- 是在前，going 是进行，联想刚从眼前走过的上文|大人和孩子翻着书，右页是树，左页是树由种子长成的几张前序图。|叙述右页的大树时回指前面的图，用 the foregoing stages 记上述阶段。|illustration
disburse|dis · burse|burse 联系钱袋，dis- 提示散出去，想象从大钱袋向各处拨款|一人在破损房屋前把钱或票据递给家长，旁边还有孩子。|假想救济预算已核准，现在按户发放，用 disburse relief funds 记拨付救济金。|illustration
furor|fur · or|fur 联系 fury 盛怒，联想消息激起一阵喧嚷|公园铁门紧闭，门外围满居民，好几个人抬手指向门内。|假想关闭决定一公布，街坊就聚在门前强烈抗议，用 a public furor 记公愤。|illustration
defray|defray|用 defray expenses 和记替人付掉一笔具体开销|背包客把钱递过柜台，店员面前摊着要结清的单据。|想象这笔钱用来支付旅行期间的费用，用 defray travel expenses 记支付开销。|illustration
tantalize|tantal · ize|tantal 联系神话中的 Tantalus，-ize 表使受其影响|孩子贴近糕点橱窗，隔着玻璃望见架上摆满糕点。|看得见、够不着，馋意却越来越强，用 tantalize 记拿难以到手的东西勾人欲望。|illustration
denominate|de · nomin · ate|nomin 联系名称，想成给金额定下计价货币名称|人用天平比较房屋模型和一叠货币，桌上放着不同面额的纸币。|想象为房价选择一种货币写在合同上，用 denominate the price in euros 记以欧元计价。|illustration
pervade|per · vade|per- 联想穿遍，vade 联系行进，像气味走遍每一角|热锅冒出的气味线穿过厨房，从台面盘到房间上方。|让锅边的香气逐渐填满整个屋子，用 the aroma can pervade the kitchen 记弥漫。|illustration
malleable|malle · able|malle 联系锤子，-able 是能够，想成经敲打可改形状|工匠拿小锤慢慢把铜片敲成碗，桌边已经有成形的器件。|铜片受锤后能弯成器皿而不立即破碎，用 malleable metal 记可锻造的金属。|illustration
salability|sal · ability|sal 联系 sale，ability 表能力，合起来指容易卖出去的程度|市场前橙色水果摆满一摊，好几个顾客凑上来挑果子。|同样陈列，有人愿意付钱买才卖得动，从 sale 联想到 salability（好不好卖）。|illustration
reportage|report · age|report 是报道，-age 形成名词，联想采访材料写成新闻叙述|摄像人员在田边对准采访者和农民，采访者把手中的设备伸向对方。|把现场采访摄录成提供给公众的新闻内容，用 reportage 记新闻报道。|illustration
trite|trite|用 a trite phrase 和记被磨得没新意的套话|魔术师在台上举手做表演，帽子附近涌出同类道具，观众有的表情无聊。|假想同一套戏法观众已经看过很多遍，用 a trite routine 记因重复而陈腐的节目。|illustration
vernacular|vernacul · ar|整词配 local vernacular 和记地方日常说法|市场里顾客和摊贩面对面谈价，其他人也在旁边交谈。|设想他们说的是当地街坊天天用的说法，用 the local vernacular 记本地日常语言。|illustration
exhilarate|ex · hilar · ate|hilar 联系欢乐，-ate 表使成为，想象快乐把精神提起来|帆船斜掠过浪尖，船上的人迎着飞溅的水花兴奋张望。|想象乘船破浪的速度叫人精神一下振奋，用 the ride can exhilarate the crew 记使兴奋。|illustration
infinitesimal|infinitesim · al|infinitesim 联系无限细分，-al 表性质，想到小到几乎可忽略|观察者把眼贴近显微镜，底下玻片小到不容易直接看清。|从必须放大才有机会辨认的一点微小差异，记 an infinitesimal difference。|illustration
componential|component · ial|component 是组成部分，-ial 表相关，想成逐个标出组成项|房屋模型的屋顶被手拿起来，下面可以分别看到墙面和窗框。|把房子分成屋顶、墙、窗来理解，从 component（部件）记 componential（按组成部分的）。|illustration
aforesaid|afore · said|afore 是在前，said 是已说过，常用于正式文本|桌后的人拿着文件指向原先展示过的房屋图，对面的人顺着看。|设想议定条款后又回指先前的房屋，用 the aforesaid property 记前文所述的房产。|illustration
profane|pro · fane|fane 联系神殿，pro- 联想在外，想象把严肃神圣的事当作随便取笑的话题|背包客把相机转向殿内的神像，周围的人显得正在静静参拜。|若某个动作在当地仪式中被认为不敬神圣，可称 a profane act，记“亵渎的”。|illustration
tibia|tibia|配 tibia of the lower leg，触摸小腿前侧来记位置|骨骼旁的讲解者把手指指向膝盖下面较粗、较直的长骨。|找到小腿承重的粗长骨，用 tibia 记胫骨。|illustration
vehement|vehem · ent|用 vehement opposition 记情绪和态度的强烈程度|发言者朝桌边听众挥动手掌，身体向前倾，其他人正望着她。|假想她语气非常强烈地反对提议，用 vehement opposition 记激烈反对。|illustration
raucous|rauc · ous|rauc 联系嘶哑响亮，-ous 组成形容词|桌前几个人仰头大笑，边上的人捂住了耳朵。|用响得夹杂着刺耳杂音的大笑记 raucous laughter。|illustration
opal|opal|用 opal pendant 记宝石，想到光线变化时的颜色|暗色垫上的一颗椭圆宝石在灯下显出碎片般的彩光。|转一转看里面的绿、蓝、橙光怎样改变，从这颗变彩宝石记 opal（蛋白石）。|illustration
multifarious|multi · fari · ous|multi- 是多，fari 联想 variety 的多样，-ous 表性质|摊位里既有果蔬和鲜花，又有吊篮、陶罐和编织品。|从一种货物看到许多种不同货物，用 multi-（多）联想 multifarious goods。|illustration
propellent|propell · ent|propell 联系 propel 推进，-ent 在这里表示具有推动作用的物质|喷雾罐剖面中液体下面有一段空腔，按喷嘴时有细雾往外出。|把推动罐内物质经喷嘴出去的那股加压介质记成 propellent（推进剂）。|illustration
loath|loath|配 be loath to，再和 loathe 厌恶联想，记心里有抵触|女孩扒住屋里的椅背，提着行李的人已在门口等她。|想象她舍不得放手动身，用 loath to go 记不情愿去。|illustration
panacea|pan · acea|pan- 是全，acea 联系治疗，想象一剂药包治百病|屋里既有滴漏水管，又有枯叶与破花盆，人却只拿出一件小东西。|如果期待一样东西包治所有这些不相关的毛病，这个想象中的万能办法就是 panacea。|illustration
miscarry|mis · carry|mis- 提示未能顺利，carry 联系怀胎，想成怀孕未能继续|医生在空摇篮旁安慰低头难过的人。|把原计划中的婴儿与空摇篮的落差，联到动词 miscarry（妊娠未能持续、流产）。|illustration
underwriter|under · writ · er|under 是下方，write 是签写，-er 指人，联想签名接下一份风险|拿记录夹的人站在房檐边检查损坏的屋顶，业主在旁看。|设想保险公司先评估房屋风险，再决定是否承保及费率，承担这类风险的一方叫 underwriter。|illustration
transship|trans · ship|trans- 是转移，ship 是船或运送|起重机将集装箱从大货轮吊向旁边较小的船，两者停在同一水域。|货没到最终目的地，而是中途换船，从 trans-（转移）＋ ship 记 transship。|illustration
eucalyptus|eu · calypt · us|eu- 联系良好，calypt 联系覆盖，可用花蕾像戴帽子来记|考拉抱着白浅色树干，树枝上垂着一片片长而窄的叶子。|用考拉常栖息、取叶为食的这类树来记 eucalyptus（桉树）。|illustration
bridle|bridle|用 a horse’s bridle 记带缰绳的整套马头装备|马头上套着皮革带，带子经面颊连到骑手手上的缰绳。|顺着绳向前找到套住马头、用来引导它的整套皮具，记 bridle。|illustration
ingenuous|ingenu · ous|ingenu 联系自然坦白，-ous 表性格，联想心里想什么就诚实说什么|小女孩两手合在胸前、睁大眼看男孩，男孩把玩具藏在背后。|假想她丝毫没想到对方藏着小把戏，用 an ingenuous expression 记天真坦率的神情。|illustration
antecedent|ante · ced · ent|ante- 是在前，ced 联系走，联想先一步发生的事|旧木轮立在现代带辐条的自行车轮旁，两只轮有相似的圆形构造。|从现代轮往前回想更早的轮形，从 ante-（在前）记 a historical antecedent。|illustration
arboreal|arbor · eal|arbor 联系树，-eal 表相关|几只长尾动物抓着不同高度的树枝移动，脚离地很高。|把觅食和走动都在枝上完成的生活方式叫 arboreal，借 arbor（树）记树栖的。|illustration
indemnify|in · demn · ify|demn 联系损害，-ify 表使达到某状态，联想补上损失形成的缺口|保险人员和住户交接资料，身后有人在维修严重破损的屋顶。|假想保险按合同弥补修屋损失，用 indemnify the homeowner 记向屋主赔偿。|illustration
rubric|rubric|用 grading rubric 和记，联想教师手边逐项打分的表|有人拿放大镜检查陶器，桌上同时放着秤和几块陶片。|想象从形状、成色和完整度分别打分，逐项依照的评分标准叫 rubric。|illustration
matrimony|matri · mony|matri 联系母亲，-mony 帮忙识别名词，整词用 holy matrimony 和记|婚礼上两人握着手，主持者站在中间，亲友围在两侧。|把这场仪式当作两人进入正式婚姻的起点，用 matrimony 记婚姻关系。|illustration
scrupulous|scrupul · ous|scrupul 联系细小顾虑，-ous 表特征，想成哪一点可疑都不放过|修表师一手拿细工具一手扶放大镜，桌面的小齿轮分开摆着。|假想他每颗齿轮都查一遍才交活，用 scrupulous attention to detail 记一丝不苟。|illustration
bough|bough|用 a bough of an oak 记粗壮大枝，ough 在这里读 /aʊ/|松鼠停在古树伸出的一条粗枝上，枝条一直盖到木椅上方。|从树干跟到足以撑住松鼠、还能分出小枝的那条大枝，记 bough。|illustration
sulphide|sulph · ide|sulph 联系 sulphur 硫，-ide 常见于化合物名称|采样者举起一小块矿石，面前的样品盒里分格放着几种深色石样。|假想化验确认手中样品含硫化物，用 a sulphide mineral 记这类矿物。|illustration
strew|strew|用 strew petals along the path 记沿路撒放|女孩边提篮边撒花瓣，近远两段石路上都已有粉色花瓣。|沿走过的路看花瓣从篮中散到各处，用 strew petals along the path 记撒落。|illustration
plumb|plumb|从铅坠沉到底的画面记探究义，配 plumb the depths|探洞者从入口往下放灯，光落进更深处，照出内壁的图样。|把灯索下探看深处有什么，用 plumb the depths 记探究深处。|illustration
pacific|pac · ific|pac 联系 peace 和平，-ific 表有形成之意，联想让纷争平下来|两人隔着站在中间的人握手，三人的表情已经放松。|假想有争端时选择谈妥后握手，用 a pacific approach 记和平的处理方式。|illustration
undulate|undul · ate|undul 联系小波浪，-ate 表动作|水中的长叶随流画成一连串弯曲，叶梢朝同一侧摆。|跟着叶片一处起一处落，用 seaweed can undulate with the current 记波浪一样起伏。|illustration
delectable|delect · able|delect 联系使人愉快，-able 表可以，优先用 delectable food 记|有人闭眼举起一小口点心，盘里还剩铺着果粒的糕点。|想象吃到酥皮和浆果时舍不得马上咽下，用 a delectable pastry 记味道极佳的点心。|illustration
repute|repute|把 reputation 拉来一起记，联想大家对同一人的评价|匠人站在木碗展台旁，许多来客面向他和他的作品。|假想来客因为听过他的手艺而找来，用 a craftsman of good repute 记有好名声的匠人。|illustration
modish|mod · ish|mod 联系 mode 风尚，-ish 表有这种样子|衣帽架旁，女人穿短外套和阔腿裤，在镜前调整衣领。|假想这一搭配正合时下流行，从追着时新样式记 a modish outfit。|illustration
bespectacled|be · spectacled|spectacles 是眼镜，be- 联想给人戴上某物|翻书的人戴一副圆框眼镜，旁边蜷着黑猫。|从 spectacles（眼镜）认出戴着它的这位读者，用 a bespectacled reader 记戴眼镜的。|illustration
tyrannical|tyrann · ic · al|tyrann 联系 tyrant 暴君，-ical 表相关性质|披华袍的人高坐，伸手使唤下方弯腰搬筐的人。|假想他仗权逼人劳动、稍不如意便惩罚，从 tyranny（暴政）记 a tyrannical ruler。|illustration
unaccommodating|un · accommodat · ing|un- 是否定，accommodate 可指通融、配合|站着的人伸手向空位，坐着的人仍抱着手臂，没有让出位置的动作。|设想对方请帮忙挪个座位也不肯配合，用 unaccommodating 记不肯通融。|illustration
herein|here · in|here 是此处，in 是里面，想成文件指向自己|一只手指向打开的盒子里面，盒中可见好几件东西。|把盒子当作文件，指到里面的内容，用 the terms stated herein 记本文所述条款。|illustration
disgustful|disgust · ful|disgust 是厌恶，-ful 说明容易引出这种感受|女人掀开食物盒盖，立刻皱眉捂住鼻口。|把闻到难闻气味就缩回去的厌恶记成 disgustful（令人厌恶的），常用同义词是 disgusting。|illustration
mackintosh|mackintosh|配 a waterproof mackintosh 记旧式英式雨衣词|人在暴雨里把黄色外衣的帽子罩头，水从衣上滑下。|用能遮住头和身子的长雨衣记英式词 mackintosh。|illustration
goad|goad|先想赶牲畜的尖棒，再记用言语刺激别人做事|两个跑者在起点准备出发，一人扭头说话，另一人看着他。|假想挑衅的话让对方按捺不住要争胜，用 goad him into racing 记刺激、驱使。|illustration
occident|occid · ent|occid 联系落下，联想日落的方位，常见写法 the Occident|地球仪表面朝着两地，画面左方有古老的尖顶建筑，右方是高楼。|以地球划分东西方，用 the Occident 记较旧的地理或文化称呼“西方”。|illustration
pursuant|pursu · ant|pursu 联系 pursue 跟随，常用 pursuant to 指按规则实行|工人正在机器旁操作，拿图纸的人对着设备结构核查。|假想开工是根据图纸里的批准条文，用 pursuant to the authorization 记依照授权。|illustration
distend|dis · tend|dis- 联想向外分开，tend 联系拉伸|打气者推着气泵，软管连接的橙球已经鼓大。|看物体内部受压后向外变大，用 air can distend the bag 记使膨胀。|illustration
manifold|mani · fold|mani 联系 many 多，fold 联系层折，联想展开一层还有一层|同一棵树的枝上既有一串串深色果，也有多种形状的橙果和红果。|从同一画面数出众多不同种类，用 manifold forms 记多种多样的形式。|illustration
catholic|cath · olic|这里用小写，借广泛涵盖的词义来记|桌上同时有琴、泥碗、靴子和画作，主人在它们中间托腮。|把从音乐、陶艺到徒步都愿涉猎的趣味称作 catholic tastes，记小写词的“广泛”义。|illustration
misconceive|mis · conceive|mis- 是错误地，conceive 在这里是理解或形成想法|男人朝挂衣的人伸手指示，对方把衣物继续往挂钩上放。|假想他说的是取下来，她却理解成挂上去，用 misconceive his intention 记误解用意。|illustration
slay|slay|用 a monster was slain 记故事里的杀死义，slain 是过去分词|持剑的人立在山石旁，一条巨龙伏在地面。|把这一幕当传说中勇士杀死恶龙后的场景，用 slay the dragon 记文学用语“杀死”。|illustration
cosset|cosset|用 cosset a child 记照料过于周到的感觉|有人俯身照料包在厚毯里的小狗，手里还捏着给它的小东西。|从盖毯到亲手喂，仔细照顾得像宠爱，用 cosset a pet 记娇宠。|illustration
libertarian|libert · arian|libert 联系 liberty 自由，-arian 表信奉某思想的人|人举臂面对上方垂线的大手，周围的人各自走向不同方向。|把牵线当成外界过多控制，用推开牵线记强调个人自由的 libertarian。|illustration
septic|sept · ic|sept 在此联系感染，-ic 表相关，配 septic wound 和记|医护人员在诊疗桌旁查看男子胳膊上的创处，正要做清洁处理。|若伤口受到感染，需要及时处置，用 a septic wound 记受感染的伤口。|illustration
recompense|re · compens · e|re- 是回，compens 联系补偿，联想补回付出或损失|商店柜台前，店员向拿着破损物品的人递过钱。|假想她因东西损坏获得赔偿，用 recompense for the loss 记对损失的补偿。|illustration
idiosyncrasy|idio · syn · crasy|idio- 表个人特有，其余可联想不同习惯混成个人风格|聚餐的人把许多餐具从盘子周围排成放射状，同桌几人停下来看。|假想每顿饭只有她按这种独特顺序摆刀叉，用 an idiosyncrasy 记个人特有的小习惯。|illustration
zealous|zeal · ous|zeal 是热忱，-ous 表具有这种特点|海岸有人弯腰往袋里捡垃圾，后面也有人积极跟着清理。|用不怕费力且投入清理的带头者记 a zealous volunteer（热心的志愿者）。|illustration
murmur|mur · mur|两个相近音节可模拟低声反复的含混声|母亲俯身贴近快睡着的孩子耳边，孩子盖在厚毯里。|想象说得只够枕边听见，用 murmur goodnight 记低声说晚安。|illustration
rectification|rect · ific · ation|rect 联系直，rectify 是纠正，-ation 表过程|修理者蹲着调校柜门的合页，另一只手扶住对不齐的门。|先找出门歪在哪里、再把它调正，从 rectify 记 rectification（纠正）。|illustration
therewith|there · with|there 指前面提到的事物，with 是和它一起|柜台上的方包系着绳，绳结旁还插了小卡片，店员把它们一起递出。|假想随包裹同交一份单据，用 the label delivered therewith 记随同交付。|illustration
shamble|shamble|用 shamble along 记步子拖沓、慢而不稳|人垂肩低头，穿松睡裤拖着步子走向厨房。|想象脚几乎没离地、步子又慢又乱，用 shamble into the kitchen 记拖着脚走。|illustration
yoke|yoke|用 a yoke for oxen 记横架在牲畜肩颈的器具|两头牛头部上方由一根横木相连，后面接着田间用具。|用这根把牛并成一对共同拉物的横木记 yoke（牛轭）。|illustration
repudiate|re · pudi · ate|re- 联想推回去，配 repudiate a claim 和记明确拒绝承认|会议桌边的人拒握伸来的手，抬起手掌推回对方提议。|假想她明确否认自己答应过这份协议，用 repudiate an agreement 记坚决否认或拒绝承认。|illustration
fortuity|fortu · ity|fortu 联系运气，-ity 把偶然性质写成名词|两名背包客在山路相遇，都朝另一位张开手，周围再无别人。|若并未约好、正巧在偏远山路碰到熟人，用 by fortuity 记这次纯属偶然的相遇。|illustration
strife|strife|用 political strife 或 family strife 记长期不和的感觉|庭院中几个人分成两边朝彼此比划，中间的人张开手试图隔开。|若双方积怨导致反复争吵，用 strife between the groups 记持续冲突。|illustration
skirmish|skirmish|用 a brief skirmish 记范围有限、持续短的冲突|石桥上两股人数不多的部队正短暂对峙，桥外看不见大队。|把这次局部的交火与大规模会战区分，用 skirmish 记小规模战斗。|illustration
scum|scum|用 scum on the water 和记水面浮着的脏层|锅里煮着菜，有人把浅勺伸向正在冒泡的汤表面。|想象把浮在汤上不想留下的杂泡撇走，用 skim off the scum 记去掉浮渣。|illustration
slithery|slither · y|slither 是滑行，-y 表这种质感或动作|鳗鱼状动物从网中滑出，身子在水面扭成波浪形。|想象徒手抓时它不断滑走，用 a slithery eel 记滑溜的鳗鱼。|illustration
dainty|dainty|用 a dainty cup 记体积小、做工细的东西|小点心放在有花纹的细瓷杯旁，盘下还垫着蕾丝。|把小巧的分量和细致的样子连起来，用 dainty pastries 记精巧的小点心。|illustration
contemptuous|contempt · uous|contempt 是轻蔑，-uous 组成形容词|宴会上有人昂下巴转开身，旁边另一人低头站着。|若转身是为了表示瞧不起对方，从 contempt（轻蔑）记 a contemptuous look。|illustration
photostatic|photo · stat · ic|photo 联系照相，stat 和记旧复印技术 Photostat，-ic 表性质|工作人员戴着手套把一张黑白纸放到原画册旁边比较。|从薄纸上复制的静态图像记 photostatic copy，指用旧式摄影复印方法做的副本。|illustration
irrevocable|ir · re · voc · able|ir- 是否定，re- 是回来，voc 联系叫，-able 是能够|井边的人探下手去，钥匙却已落到够不着的深处。|借手收回来也无法让钥匙回到刚才的位置，记 an irrevocable decision（不可撤销的决定）。|illustration
averagely|average · ly|average 是平均的，-ly 表表现的方式或程度|一名网球手跳起扣球，对面选手站在场地上按通常姿势等球。|借平常表现和显眼扣球的差别，用 play averagely 记发挥一般。|illustration
genus|genus|用 genus 和 species 对照，前者是属、后者是种|植物研究者把各种小花摆在同一块分类板上，正在细看其中一种。|把彼此很近的不同物种合到上一层类别，用 genus 记分类里的“属”。|illustration
short-weight|short- · weight|short 是不足，weight 是重量|摊主举起两盘不平的秤，向买家递出装好的粮食。|若写足一斤却悄悄少装一点，他就在 short-weight a customer（给顾客缺斤少两）。|illustration
axial|axi · al|axi 联系 axis 轴，-al 说明相关|地球仪两头固定在斜着穿过球的支架上，可以绕这条线转。|跟着穿过南北极的 axis（轴）记 axial rotation（绕轴转动）。|illustration
superintend|super · intend|super- 表在上，intend 在这里联系照管，想成从上方看着全程|施工者抬手指挥，上方起重机正在把高处的梁放到位。|负责人盯住每一步安装并协调人手，用 superintend the work 记在现场监督工程。|illustration
elemental|element · al|element 是元素或基本部分，-al 表相关|简朴的房檐下，有人端着简单的一碗饭，旁边只有水罐和遮挡处。|从一处能遮风、能吃饭喝水的地方，联想到 elemental needs（最基本的需要）。|illustration
facsimile|fac · simile|fac 联系做，simile 联系相像，想成做得和原件一样|两幅世界地图并排展开，陆地色彩和边缘花纹几乎一模一样。|假设其中一张按原版精确重制，所得的逼真副本就是 a facsimile。|illustration
radium|radi · um|radi 联系辐射，-um 是这类元素名常见末尾|实验者透过厚玻璃和操作孔查看隔离箱中的样品。|把样品想成需要严格隔离的放射性金属镭，用 radium 记这一元素。|illustration
throng|throng|用 a throng of visitors 和记拥挤的一大群人|两排市场棚布之间看过去全是人，顾客都挤在一条路上。|沿摊道一直看见人头，用 a throng of shoppers 记熙攘的一大群顾客。|illustration
ulcer|ulcer|用 stomach ulcer 记医学名词，想到组织表面破损形成的病灶|诊室里医生用小工具检查病人的口腔，手边有照明。|假想发现黏膜上有一处破损而疼的伤口，用 a mouth ulcer 记口腔溃疡。|illustration
tenacious|tenac · ious|tenac 联系握住，-ious 表性质，联想握紧目标不松手|登山者一手抓住上方峭岩，脚仍一步步寻找落点。|看她很难再爬也不松开岩石，用 tenacious determination 记不肯放弃的韧劲。|illustration
remission|re · miss · ion|re- 联想退回，miss 联系放开，记成症状退去一段时间|病房里的病人已经坐起来微笑，医生在床边检查。|设想长期病症现在明显减轻，用 the illness is in remission 记进入缓解期。|illustration
leninism|lenin · ism|Lenin 是列宁，-ism 表思想体系|教室前挂着列宁肖像，讲者在台上向听众介绍旁边的历史图。|从列宁的名字 Lenin 加理论词尾 -ism 记 Leninism（列宁主义）。|illustration
disposition|dis · posit · ion|posit 联系放置，联想一个人习惯呈现出来的心态|孩子们围在地毯上玩，中央有个笑着把玩具递给别人的孩子。|若她平日常这么随和友好，用 a cheerful disposition 记开朗的性情。|illustration
redound|re · dound|按 redound to 连记，想到行动的效果回到某一方身上|志愿者把一摞毯子带给有需要的人，周围几人看着这次交接。|想象这批物资最终改善大家的处境，用 redound to the community’s benefit 记有助于社区。|illustration
exoneration|ex · oner · ation|ex- 是出去，oner 联系负担，-ation 表过程，联想移开罪责负担|法院台阶旁有人抱住刚出来的一位家人，制服人员站在一侧。|假想法庭查明被指控者无罪，家人才放下心，从 exonerate 记 exoneration（洗清罪名）。|illustration
peruse|per · use|per- 联想从头到尾，按 peruse the document 连记|读者用放大镜贴近厚书，另一只手沿纸页往下划。|看她逐行认真查清，而不是匆匆翻过去，用 peruse the text 记细读正文。|illustration
pyrite|pyr · ite|pyr 联系火，-ite 常见于矿物名称，可用金色光泽的样本记|一只手托着有金黄立方小晶体的岩石，旁边另放灰色样石。|用很像金子却常见方形晶体的矿石记 pyrite（黄铁矿）。|illustration
malaise|mal · aise|mal- 表不好，aise 联系 ease 舒适|有人裹毯躺在沙发上，桌边放着热饮，身旁的猫都躺着。|假想说不清哪处特别疼，但全身都没有气力，用 a general malaise 记全身不适。|illustration
intersperse|inter · sperse|inter- 表在中间，sperse 联系散开|阳台边一排绿盆之间，园丁把开橙花的盆放进空位。|用 inter-（在中间）＋散布的动作记 intersperse green plants with flowers（在绿植间穿插花盆）。|illustration
paraphernalia|paraphernalia|配 camping paraphernalia 和记做某事带的一整堆配套东西|背包旁摆开帐篷卷、壶、手电和锅等许多露营器具。|把为同一趟露营带上的全套器具合称 camping paraphernalia。|illustration
alga|alga|alga 是单数，algae 是复数，用池塘观察记词|蓝色显微视野中，一大个绿色单细胞形体清楚可见。|认出这里主要放大的是一只藻类生物，单数用 an alga。|illustration
melodious|melodi · ous|melodi 联系 melody 旋律，-ous 表有这个特点|钢琴旁的歌手面对听众唱，坐着的人安静听她。|把好听的 melody（旋律）联到 a melodious voice（悦耳的嗓音）。|illustration
eddy|eddy|用 an eddy in the stream 和记小股水流打转|水流在岩石后面卷成小圈，叶片被带着绕在其中。|盯住那片只在局部打转的叶子，用 eddy 记小旋涡。|illustration
sullen|sullen|配 a sullen silence 和记不高兴却憋着不说|几个人在树旁聚着聊天，一名女孩抱臂独坐另一边，脸色阴沉。|想象她不快又不肯开口，用 a sullen silence 记闷闷不乐的沉默。|illustration
plunder|plunder|配 plunder a town 记史书里的大肆掠夺|窄湾边，一些人把受损大船上的箱子不断搬进小艇。|假如这批财物是在占船后强取的，用 plunder a ship 记掠夺船货。|illustration
tetrad|tetr · ad|tetr 联系四，-ad 表成组的单位|放大图的同一个圆框里，正好排着四个相似的小圆形。|按四个一组数，从 tetra-（四）记 tetrad。|illustration
abridge|a · bridge|借 bridge 的捷径联想把中间较长的部分压缩，用 abridged edition 连记|有人从一摞厚的书本样稿中抽出一些内容，旁边放着一本较薄的成品。|假想只保留主线、删去旁枝来制成短本，用 abridge a book 记删节。|illustration
capitulate|capitul · ate|capitul 联系条款一类的内容，想成一方终于同意对方条件|棋手盯着已无好走法的棋盘，手扶住头，对手仍在等。|假想他终于同意认输，用 capitulate 记抵抗到最后因无力再坚持而投降。|illustration
accede|ac · cede|ac- 是朝向，cede 联系走，想成向请求的方向走一步|维修员蹲在水槽下拿着工具，站边上的人抬手提出要求。|设想师傅听完请求后点头照办，用 accede to the request 记同意请求。|illustration
odyssey|odyssey|与《奥德赛》的多年返乡之旅连记|两辆载着大包的单车到了山谷高处，前方仍是一段荒漠和曲折山路。|想象这趟路要翻山、越荒地、想办法继续走，用 an odyssey 记漫长多波折的旅程。|illustration
thereof|there · of|there 指前文那件事，of 表从属，整词相当于 of that|一颗完整的橙子旁边放了切出的橙瓣，中间画出来源的箭头。|整橙是前文提及之物，橙瓣是 a slice thereof，thereof 在这里就是“其中的”。|illustration
macabre|macabre|配 a macabre tale 和记由死亡题材带来的阴森恐怖感|画廊墙上画着月夜的白骨人影，参观者站住，手抬在脸旁。|让月夜里竟有骨架起舞的阴森画面记 a macabre scene（涉及死亡而恐怖的场面）。|illustration
sclerosis|scler · osis|scler 联系硬，-osis 表状态或疾病名|组织剖面一侧柔软平滑，另一处变成密集而较硬的交织层。|想象原来较柔软的组织病理性地变硬，用 sclerosis 记医学里的硬化。|illustration
fetter|fetter|先想到脚镣，再联想它限制行动的作用|画家想伸手够到画架，身上却被绳缚在椅子上。|一个动作原本能做却因外力受限制，用 fetter her movement 记束缚行动。|illustration
upholster|upholster|用 upholster a chair 和记给硬架包上软垫和布|做家具的人跪在椅架前，把蓝色的布和软垫固定到座位上。|顺着木架到软垫再到布面，记 upholster a chair 是给椅子装软垫面料。|illustration
halibut|halibut|用 grilled halibut 和记一种体型大的比目鱼|海底沙地上伏着一条扁平的鱼，眼在朝上的一面。|从贴海底的扁身认出图里的大比目鱼，记 halibut。|illustration
pneumatic|pneumat · ic|pneumat 联系空气，-ic 表相关，词首 p 不读|施工人操纵破路工具，工具与一旁拖车上的设备用管相连。|把沿管输去的压缩空气想成工具动力，用 pneumatic drill 记气动钻。|illustration
delirium|delir · ium|delir 联系偏离常态，-ium 是名词末尾，记医学场景|病人躺在床上惊慌抬手，护士在旁扶着他。|假想高热使他忽然神志混乱、看错周围事物，用 delirium 记谵妄。|illustration
inveterate|in · veter · ate|veter 联系旧久，想成老习惯扎得很深|主人抱着一座钟回到家，两侧墙和桌面已经摆满老钟。|想象这习惯持续多年，进门又添一座，用 an inveterate collector 记积习很深的收藏者。|illustration
tenable|ten · able|ten 联系持住，-able 是可以，用 tenable argument 记|海浪拍打石柱，石台仍能托住坐在上面的人。|借石台在冲击下能站得住，迁移到 a tenable argument（经得住反驳的论点）。|illustration
clasp|clasp|用 clasp hands 记手紧扣住的触感|过溪时大人和孩子把手攥在一起，脚踩同一座窄桥。|为稳住身体，把对方的手合拢握紧，用 clasp hands 记紧握双手。|illustration
idyll|idyll|用 a rural idyll 和记安安静静、近乎理想的乡间日子|垂柳下几个人静坐在溪边草地上，远处是田野和温和山坡。|把安静的水、树荫和缓慢的一天合成 a rural idyll，记田园般宁静的生活场景。|illustration
plaintive|plaint · ive|plaint 联系哀诉，-ive 组成形容词|湖边一人拉小提琴，旁边的听者低头坐着，一把空椅在中间。|假想弦音像低声诉苦般悲切，用 a plaintive melody 记哀婉的旋律。|illustration
conceptive|concept · ive|concept 是概念或构想，-ive 表具有这样的能力|桌上有散放的积木，女人托腮，上方构想里已经出现一座拱桥。|把还未组合的木块先在心里构成形状，用 conceptive ability 记构思的能力。|illustration
apprise|ap · prise|prise 在此联系了解消息，用 apprise someone of 和记|有人拿着一张流程图走到同事桌前，指着其中一格向他说明。|想象她来把最新变化告知对方，用 apprise him of the update 记正式告知。|illustration
eminently|eminent · ly|eminent 是突出的，-ly 变成副词，联想特征明显到格外突出|木工把抽屉拉出来检查，抽屉与柜身贴合，导轨没有歪斜。|假想这种设计用起来顺滑耐用到很明显，用 eminently practical 记极其实用。|illustration
alchemy|al · chemy|al 联系经阿拉伯语传入的名称，chemy 联想化学，想起早期炼金实验|古式炉前有人加热金属状物，旁边摆着许多玻璃瓶和金色器皿。|把场景放在过去试图把普通金属变成金子的想法中，记旧时炼金术 alchemy。|illustration
reverence|rever · ence|rever 联系 revere 敬重，-ence 表感情|一个人向年长者深深鞠躬，身子前倾，双手收在胸前。|若这个动作来自对长者极深的敬意，用 bow in reverence 记怀着崇敬鞠躬。|illustration
mumps|mumps|整词和腮部肿胀的典型画面一起记|小孩坐在医生面前，医生触察他的耳朵下面和脸颊旁。|用耳下腮部肿起来的就诊记 mumps（流行性腮腺炎）。|illustration
urbane|urban · e|urban 联想城市社交，词尾 e 帮助区别拼法，整词重在待人举止|晚宴门口，正装主人微笑迎客，拿捏好伸手的距离和姿态。|假想他在正式社交中自然又有风度，用 an urbane host 记温文尔雅的主人。|illustration
ostensible|ostens · ible|ostens 联系展示，-ible 表可以，想成摆在桌面的说法|访客穿雨衣、手里拿着伞，在门边正向住户比划。|假想口头说来借伞，实际另有来意，用 the ostensible reason 记表面上声称的理由。|illustration
quagmire|quag · mire|quag 和 mire 都可联想烂泥，先想脚陷在沼泽里|穿正装的人陷在水汪汪的烂泥里，抬脚时泥黏在鞋上。|越想快走、泥越拖住脚，用 quagmire 记使人难以脱身的泥潭，也可用于困境。|illustration
plenary|plen · ary|plen 联系满，-ary 表性质，联想座位和代表名单都齐全|礼堂的楼上楼下都坐了听众，中间讲台面向整厅。|把各小组的成员一齐召到这一个大厅，用 a plenary meeting 记全体出席的会议。|illustration
maim|maim|用 be maimed in an accident 记严重损伤的结果|康复者装着义肢，在平行扶手之间练习行走。|把这一幕想成重伤造成永久性肢体损害后的康复，用 maim 记使重伤致残。|illustration
coefficient|co · efficient|co- 表一起，efficient 的形状作拼写线索，想成公式里紧跟着项参与计算的数|一大一小两个齿轮相互咬合，转柄分别装在轴上。|假设小轮转两圈才带动大轮一圈，把输出量用输入量乘以比例数表示，这个相乘的数叫 coefficient。|illustration
baroness|baron · ess|baron 是男爵，-ess 标明女性头衔|穿贵族服饰的女人站在门前台阶，面前的人弯腰行礼。|假设她持有男爵等级的贵族头衔，用 baroness 记女男爵。|illustration
reflexion|re · flex · ion|re- 是往回，flex 联系弯折，-ion 表过程或结果，与 reflection 对照|孩子伏在溪石上，水面另映出他的脸和身子。|把水中照出来的像记成 reflexion，现代更常拼作 reflection。|illustration
poliomyelitis|polio · myel · itis|polio- 联系灰色，myel 在这里指脊髓，-itis 指炎症|孩子戴着腿部支具，在康复室的扶手旁练习，治疗人员跪在旁边。|把这个场景看作脊髓灰质炎影响运动后的康复，用 poliomyelitis 记疾病全称。|illustration
venerate|vener · ate|vener 联系尊敬，-ate 表动作，配 venerate a teacher 和记|树下几个人面向一位年长者，有人低头，还有人摆了花。|假设村里人长期尊敬这位有智慧的长者，用 venerate an elder 记深深敬仰。|illustration
herculean|hercule · an|Hercule 联想到 Heracles 大力神，-an 表相似或相关|一个人双臂抵住巨石，脚蹬在陡坡上，要把石头推上去。|借传说中 Hercules 的大力想象这种超常费力的活，用 a herculean task 记艰巨的任务。|illustration
oscillation|oscill · ation|oscill 联系摆动，-ation 表过程|一个球吊在细线上，左右各有同一球的叠影和摆过的弧线。|从中间摆左，再经中间摆右，把不断往返的摆动记成 oscillation。|illustration
countenance|counten · ance|整词配 a calm countenance，借“脸上呈现出来的样子”来记|雷雨的窗前，孩子望向抱住他们的大人，大人的脸仍带着温和笑意。|孩子从她平静的面庞读到安慰，用 a calm countenance 记平静的面容或表情。|illustration
prerogative|pre · rog · ative|pre- 表在前，rog 联系询问，联想有些决定只轮得到特定身份来做|戴冠者站在锁好的宝箱前，两侧侍从后退让出位置。|假想只有持王权的人有资格打开箱子，用 a royal prerogative 记王室专有权利。|illustration
slag|slag|配 furnace slag 记熔炼留下的固体残渣|熔炉出口的固块和熔液分别落向下面的容器，工人在旁看。|把冶炼时与所需金属分离的废渣记成 slag（炉渣）。|illustration
sluice|sluice|用 sluice gate 记开关决定水从哪里流|石渠上有一道木闸，闸下涌出一股湍水。|从移动闸板可以控制下游水流的大小记住 sluice（水闸）。|illustration
neurosis|neur · osis|neur 联系神经，-osis 表病理状态，常见于较旧的医学语境|咨询室中一人缩在椅上，头顶画着一团打结的黑线，对面有人聆听。|用这团长期难解的心理困扰记传统概念 neurosis（神经症）。|illustration
hairdress|hair · dress|hair 是头发，dress 是装扮、整理|沙龙里一人执着梳具为坐在镜前的客人整理头发。|把 hair 按造型梳整的动作记成较少用的动词 hairdress。|illustration
inalienable|in · alien · able|in- 是否定，alien 可指转为他人所有，-able 表可以|一人把发光的心护在胸前，几只外来的手够不到它。|把胸前的心想成不能被取走或转给别人的基本权利，用 an inalienable right 记不可剥夺。|illustration
tare|tare|配 tare weight 和记称净重前先扣掉的数字|天平的一边是空罐，另一边是砝码，谷物仍另放在碗里。|先称空罐，再装粮称总重，扣除的空罐重量就是 tare（皮重）。|illustration
ingot|ingot|用 a gold ingot 记浇成固定形状的金属块|炉边的工人用工具夹起一块发红的规整金属，旁边有铸模。|把金属熔化后铸成便于存运的整块，记 an ingot（金属锭）。|illustration
promissory|promiss · ory|promiss 联系 promise 承诺，-ory 表相关|两人在办公桌上递出一张书面文件，纸要交到等待的一方。|若纸写的是到期一定付款的承诺，用 a promissory note 记书面付款承诺或本票。|illustration
mercenary|mercen · ary|mercen 联系报酬，用此处形容词义来记只认钱的态度|一人两手伸向递来的一把硬币，却把另一侧伸来的手挡开。|假想他只看哪边给钱、完全不管情分，用 a mercenary attitude 记唯利是图。|illustration
haughty|haught · y|haught 联系高，-y 表有这种样子，想到抬着下巴看人|拿酒杯的人抬高下巴，不看向正在端饮料等候的服务员。|仿佛别人比自己低一等，用 a haughty look 记傲慢的神态。|illustration
loll|loll|用 loll on the sofa 和记全身没使劲地倚着|有人懒散地斜躺在沙发上，一只手都已垂过椅沿。|靠到手脚自然往下坠、懒得挪动，用 loll on the sofa 记懒洋洋地躺。|illustration
diction|dict · ion|dict 联系说，-ion 表方式或结果，听一个人平常怎样选用词语|野餐的人围坐着，一名站着的人一边伸掌引导语气，一边开口对众人说话。|假想他刻意挑选说法并把每个词说清楚，用 clear diction 记清晰的措辞或吐字。|illustration
rapture|rapt · ure|rapt 联系被吸引得完全投入，-ure 形成名词|孩子双手捧脸仰望花地上成群的蝴蝶，笑得很开心。|想象成群蝴蝶带来的惊喜比普通喜欢强得多，用 in rapture 记欣喜若狂。|illustration
delusive|de · lus · ive|lus 联系戏弄，de- 联想带偏，-ive 表能产生这种作用|荒漠行人朝远处像有水和棕榈的亮光伸手，周围仍全是沙。|假想他把热浪中的幻影看成真水源，用 a delusive vision 记使人误以为真的景象。|illustration
flabby|flabb · y|flabb 联想 flap 松垂摆动的样子，-y 表有这种状态|运动者卷起一臂，另一只手捏上臂下方松下来的肉。|借捏起来软而不紧实的手感记 flabby（松弛的）。|illustration
odometer|odo · meter|odo 联系道路，meter 是测量仪|汽车前部剖面中，一排数字轮通过机构接到转动的车轮。|随车轮转动累加走过的总里程，从表示路程测量的词形记 odometer（里程表）。|illustration
exhort|ex · hort|hort 联系鼓励，ex- 联想把鼓励的话用力说出来|教练在跑道边探身张嘴，手向跑者前行的方向伸出。|想象他高声敦促选手坚持冲到线，用 exhort runners to keep going 记力劝。|illustration
lexicography|lexico · graph · y|lexico 联系词汇，graph 联系写，-y 组成活动名称|桌边整理者对照大书与一张张卡片，桌上还有给插图和释义作核对的材料。|设想在逐条查词、定写法、编用例后把整部词典编成，用 lexicography 记词典编纂。|illustration
illusive|il · lus · ive|lus 联系戏弄，-ive 表有这种作用，和 illusion 一起记|沙地上的行人伸手探向一片蓝水，蓝色区域紧贴干沙。|若伸手过去却发现只是蜃景，借看得见却不真实的印象记 illusive（虚幻的）。|illustration
subsequence|sub · sequence|sub- 是子集的，sequence 是有顺序的一列|大小颜色不同的小球排成一列，条纹球的前后有其他球。|例如只挑蓝球和条纹球、保持它们原来的先后，得到的是原球列的一个 subsequence。|illustration
toddle|toddle|从 toddler 幼儿倒记动作，想到一步一晃的走路法|刚会走路的孩子向蹲着伸手的大人迈步，两臂向外找平衡。|从摇摇晃晃的短步记 toddle（幼儿蹒跚学步）。|illustration
repent|repent|用 repent of one’s actions 和记后悔并愿意改正|孩子低头把一只手伸给坐着的同伴，对方抬头看他。|假想他为先前伤害朋友真心悔过，用 repent of his actions 记为行为忏悔。|illustration
glycerin|glycer · in|glycer 联系甜，-in 是物质名末尾，用护肤品配料表记|滴管把透明液体滴到调配碗里，一块成形的皂放在旁边。|把配方中常用于保湿的甘油和旁边的皂联系起来，记 glycerin。|illustration
drowse|drowse|与 drowsy 困倦的配对，想起眼皮慢慢垂下|老人坐进靠椅，头向后靠、眼睛渐闭，毯子盖在膝上。|还没去床上睡熟，只在椅里迷迷糊糊点头，用 drowse in an armchair 记打瞌睡。|illustration
lest|lest|用 lest you forget 连记，整词接想避免发生的事|大人开门时回头看摇篮，里面的孩子还睡着，她动作很轻。|用 she closed the door quietly lest the baby wake 记“以免把孩子吵醒”。|illustration
wring|wring|配 wring out a cloth 和记两手朝不同方向拧紧|两手从两端反方向扭动湿毛巾，水向下滴进桶里。|用扭转后把水挤出来的动作记 wring out a wet towel。|illustration
misappropriate|mis · appropri · ate|mis- 表不当，appropriate 当动词指占用或拨用，想成把公用款转作私用|办公桌前的人一边看别人是否注意，一边在桌下往包里塞东西。|假想手中的钱本属公司，却被私下收进自己包，从 appropriate 前加 mis- 记 misappropriate funds。|illustration
ungainly|un · gain · ly|un- 表否定，gain 在旧用法中可联系合适，整词专记动作不利落|小骆驼的细长腿往两边张开，迈步还站不太稳。|想象它走起来手脚不协调，用 an ungainly walk 记笨拙的步态。|illustration
metallurgy|metall · urgy|metall 联系金属，-urgy 联系工作或技艺|实验人把加热至发亮的金属液倒进模具，身旁摆着实验工具。|把提取、熔炼和让材料成为所需形状的一整门技术记成 metallurgy。|illustration
obliterate|ob · liter · ate|liter 联系字母，联想把上面写的一字不留地抹掉|白浪在沙滩上推过，退下后近处湿沙变得平平整整。|设想刚留的脚印被浪一扫完全没了，用 obliterate the footprints 记彻底抹去。|illustration
vindicate|vindic · ate|用 evidence vindicates someone 和记靠证据证明无过或正确|执勤者面前摆着一件新出示的物品，旁边的人转向他等解释。|假若这件证据证明被误会的人并未做错，用 vindicate her 记证明她是无辜的。|illustration
benzene|benz · ene|benz 帮助识别苯的名称，-ene 记拼写，和六边形环的示意图连记|通风柜里的研究者举着密封试样，旁边摆着一个环形分子模型。|用六角环提醒自己这是苯的结构，记苯的英文 benzene。|illustration
exalt|ex · alt|alt 联系高，ex- 联想把评价举到高处|讲者在台上向一位受表彰的人抬手示意，台下观众看着她。|假想他把她的贡献说得极高，用 exalt her achievements 记高度赞扬。|illustration
bosom|bosom|用 hold to one’s bosom 记胸前怀抱的位置|老人把孩子搂到胸前，孩子的头靠在她的上衣前面。|让目光停在孩子依偎的前胸，记 bosom（胸部、怀抱）。|illustration
gaily|gai · ly|gai 联系 gay 的旧义“愉快的”，-ly 表方式，y 变 i|几个孩子追着泡泡在花丛间奔跑，手臂扬得很高。|用一边追一边笑、心情轻快的样子记 the children ran gaily。|illustration
turbot|turbot|配 grilled turbot 和记大菱鲆，联想它宽扁的轮廓|浅海底有一条宽扁、带斑点的鱼，贴着沙地停住。|用扁圆近菱形的身子记图里的大菱鲆 turbot。|illustration
learned|learn · ed|learn 是学，learned 作博学义时常读两音节 /ˈlɜːnɪd/|白发长者指着图册上的一处细节，四周学生埋头听他讲。|假想他能熟练解释书里复杂的标本，从 learn 联想 a learned scholar（博学的人）。|illustration
annuity|annu · ity|annu 联系一年，-ity 形成名词，联想定期给付|老人坐在椅上，身旁大陶罐向下方小壶落着一枚枚硬币。|假想大罐代表本金，每隔固定时间只发下一笔，用 annuity 记定期给付的年金。|illustration
conveyance|convey · ance|convey 是运送或传递，-ance 表过程或方式|码头边有人把行李交到客船上，其他行李箱已摆进船舱。|从岸上到另一处需要由这条船运人运物，用 conveyance 记运送或运载工具。|illustration
woodside|wood · side|wood 在这里是树林，side 是边|野餐毯铺在开阔草地与密树林相接的窄片空地上。|顺着 wood 的 side 到森林最外一排树旁，用 woodside 记树林边。|illustration
mildew|mil · dew|dew 是露水，借潮湿感来记，重点辨认表面的霉斑|浴帘靠内侧有一串深色斑点，淋浴处的墙面还湿着。|把潮湿环境里长在帘布上的霉斑记成 mildew。|illustration
inexorable|in · exor · able|in- 表不能，exor 联系恳求，-able 表可能，想成怎么请求也无法挽回|巨大的冰川横过山谷，冰面从高峰一直压向近处树林。|想象冰川缓慢却一直向前、没人能阻挡，用 inexorable advance 记不可阻挡的推进。|illustration
constitutive|constitut · ive|constitut 联系 constitute 构成，-ive 表性质|一只手把拱顶中央的那块木楔放进缺口，下面两侧已经拼好。|少了这一块无法形成完整拱顶，用 a constitutive element 记构成整体不可少的要素。|illustration
furrow|furrow|用 a furrow in a field 和记土被犁开后留下的长沟|农人扶着犁随马往前走，身后已留下几道长沟。|沿犁尖切开的土看过整行，把这种犁出的长沟叫作 furrow。|illustration
harangue|harangue|用 a long harangue 记批评气势很足、内容又长的训斥|讲台上的人身体前倾、抬手指点，台下几个人显出不耐烦。|想象发言一直用高声指责、很久也不结束，用 a harangue 记长篇激烈的训话。|illustration
countermand|counter · mand|counter- 表反向，mand 联系命令，想成用新令撤旧令|同一排卷帘店门前，有人指挥关闭这扇，又有人朝另一扇方向喊停。|如果主管推翻原先关门的命令，正式让大家停手，用 countermand an order 记撤销命令。|illustration
perverse|per · verse|verse 联系转，想成偏要朝不合理的方向转|别人举起伞站在树下，一人偏偏张开双手走进大雨。|若他只因大家劝别淋雨就执意反着来，用 perverse behaviour 记故意作对。|illustration
alluvial|alluvi · al|alluvi 联系水流冲刷留下的沉积，-al 表相关|弯河在平地上分成几道浅流，水退后露出沙土洲。|想象河水把上游的泥沙带来慢慢沉积，从河道与沙洲记 alluvial deposits（冲积沉积物）。|illustration
superstructure|super · structure|super- 是在上，structure 是结构|干船坞中的大船露出深色船体，上方另立几层白色舱室。|沿船体向上跨过主甲板，甲板上方那几层就是 superstructure（上部结构）。|illustration
antonymous|ant · onym · ous|ant- 提示相反，onym 联系名称或词，-ous 表性质|一张卡画冒汽的杯子，另一张画冷的冰块，有人分别举在两手。|把 hot 和 cold 放进意义相反的两张卡，用 antonymous words 记反义的词。|illustration
coinage|coin · age|coin 作动词可指铸造、创造，-age 表过程或产物|狐狸周围的动物看向它，想象框把几种符号组合成一个新形象。|借把现成材料拼成新表达的过程记 coinage，指新造的词或造词。|illustration
flagstone|flag · stone|flag 在这里指扁平石板，stone 是石头|铺路的人把一片不规则的平石压进花丛间小径，旁边已经铺好数片。|从可踩的平坦表面和旁边整路看，认出一块铺路石板叫 flagstone。|illustration
hoe|hoe|名词 hoe 是锄头，动词同形，想到用它处理表层土|园丁双手拉着长柄工具，用下头的扁刃拨开行间的土。|顺着锄刃在菜垄旁松土、清草的动作，用 hoe the soil 记用锄头锄地。|illustration
pertinence|pertin · ence|pertin 联系 pertain 与……相关，-ence 表性质|女人要给湖景拼图补一片，桌上还散放着花、贝壳等不合空位的东西。|看哪片能对上湖面缺口才选它，从 pertinent（相关的）记 pertinence（切题性）。|illustration
seclude|se · clude|se- 表分开，clude 联系关闭，想象关上门与外界保持距离|一人独自在画室画画，屋内安静，开窗外能看见远景。|假想他暂时不见人，主动把自己和闹市隔开，用 seclude himself in the studio 记隐居或独处。|illustration
inapt|in · apt|in- 是否定，apt 是合适的，联想举的例子对不上题|桌上的盒盖开了圆孔，孩子却把一个有棱角的方块往上比。|方块不适合那个孔，联想到不合情境的做法，用 an inapt choice 记不恰当的选择。|illustration
peroxide|per · oxide|oxide 是氧化物，per- 作名称辨认线索，和 hydrogen peroxide 一起记|理发师戴手套，把药剂用刷子涂到一绺正在变浅的头发上。|从将发色漂浅的配方联想到 hydrogen peroxide（过氧化氢），用 peroxide 记。|illustration
partake|par · take|par 联系 part 一份，take 是拿，想成自己也来分一份|四个人已经围桌用餐，另一人把自己的椅子移近桌面。|把拉入椅子、加入并同吃一餐的动作记成 partake in the meal。|illustration
fortitude|fort · itude|fort 联系强，像 fort 堡垒，-itude 表品质|老人扶着两条横杠做康复练习，边上陪护者注视她一步一步走。|假想脚下困难但天天继续练，从直面痛苦的勇气记 fortitude。|illustration
impost|im · post|im- 联想加上，post 联系放置，和 impose 征收连记|靠泊的船旁摆着货箱，人把入港单据交给台后的官员。|把过关时官方按货物征收的税记作 impost。|illustration
teem|teem|用 teem with 连记，联想多得整个地方都活跃起来|池塘的水面下到处都是大小鱼和水草，随便看一处都有生物。|从多到一眼望去都在动的鱼群记 the pond teems with fish，原形 teem。|illustration
hereof|here · of|here 指这份文件，of 表属于，整词相当于 of this|桌前的人把文件摊开，拿其中一页给对面的来访者看。|想象条文指向正在看的这份文件，用 the terms hereof 记本文件的条款。|illustration
abrogate|ab · rog · ate|ab- 表离开，rog 联系提出议案，-ate 表动作，联想用正式决定取消它|穿长袍的人在众人面前解开入口处原有的锁链。|把撤掉锁链想成有权机关正式让旧规则失效，用 abrogate a law 记废除法律。|illustration
rescind|re · scind|re- 表回来，scind 联系切断，想到把已作出的决定从效力上切掉|会议桌中央的人当众把一份文书撕成两半，代表们看着他的手。|若原决定已生效，现在正式收回，用 rescind the decision 记正式撤销。|illustration
fastidious|fastidi · ous|fastidi 联系嫌不合要求，-ous 表这类性格|餐桌上的盘子已摆好，有人仍用布仔细擦亮勺面。|连一小处水痕也不肯留下，用 fastidious about cleanliness 记对清洁一丝不苟。|illustration
hinterland|hinter · land|hinter 在德语中是在后面，land 是土地|道路从近处田野和村屋的山坡弯向远处湾畔的城市。|视线从港城沿公路反向回到内侧的村庄和农地，用 hinterland 记港城背后的内陆腹地。|illustration
continuance|continu · ance|continu 联系 continue 继续，-ance 表过程或状态|夜里有人照料仍亮着的油灯，让它继续照着桌面。|用继续加以照看使灯不熄的动作，从 continue 记 continuance（持续）。|illustration
actuality|actual · ity|actual 是实际的，-ity 把性质名词化|赶路的人脑中想的是大城堡，抬眼面前却只有一栋矮石屋。|把想象框移开，眼前真的见到的小屋就是 what he found in actuality（实际情况）。|illustration
subliminal|sub · limin · al|sub- 是下方，limin 联系门槛，想成低于意识察觉的门槛|买水果的人伸手挑桃，上方颜色极淡的桃形仿佛背景的一部分。|想象淡图影响她想吃桃的冲动，自己却没意识到，用 a subliminal cue 记低于意识阈限的提示。|illustration
deliverance|deliver · ance|deliver 可指解救，-ance 指过程或结果|洪水淹到屋顶，救援艇刚靠到屋檐，救生员伸手接人。|从无法离开屋顶到终于获救，用 deliverance from danger 记脱离危险。|illustration
excrement|ex · cre · ment|ex- 表向外，-ment 形成名词，整词联想消化后排到体外的废物|鸟停在长椅上方的树枝，椅面上有落下来的白色小斑。|从鸟到椅面追踪排下来的物质，用 excrement 记粪便。|illustration
ruinous|ruin · ous|ruin 是毁掉，-ous 表能带来这种结果|小店地面泡在水里，箱子货物翻散，店主拿着湿掉的托盘。|假想进水毁掉存货、也毁掉接下来的经营，用 a ruinous flood 记带来严重毁损的洪水。|illustration
sneer|sneer|配 sneer at 连记，想到嘴角翘起、带着优越感笑人|呈上陶罐的人笑着抬头，旁边的人却抱着手臂撇嘴看她。|把嘴角带着不屑的弯曲想成无声的讥笑，用 sneer at the work 记嘲讽。|illustration
epoch-making|epoch- · making|epoch 是时代，making 是创造，合起来指开创一个时期|人们围着印刷机，操作者正把印好的纸张拿下来，旁边已摞了好几页。|若这项技术让知识传播进入一个新 epoch，用 an epoch-making invention 记划时代的发明。|illustration
pliable|pli · able|pli 联系折叠或弯，-able 表可以|陶艺师把柔软的一条泥料弯成环，泥没有沿弯处裂开。|能弯又不开裂，有需要就能改形，用 pliable clay 记柔韧可塑的泥。|illustration
pathos|pathos|path 联系感受或痛苦，联想作品让读者为别人感到悲悯|雨后操场积着水，孩子穿黄色雨衣独坐，身后秋千空摆。|孤零零的小身影和空操场让人忍不住生出同情，用 pathos 记画面唤起悲悯的感染力。|illustration
meteoric|meteor · ic|meteor 是流星，-ic 表像它，想成一下窜到视野的高处|一人随着发光圆台迅速升到众人头顶，下面的人抬头看他。|把直升的高度想成名气一下蹿上去，用 a meteoric rise 记迅速惊人的上升。|illustration
mariner|marin · er|marin 联系海，-er 指人|穿黄雨衣的人在浪中握紧舵轮，身旁能看到船的绳索。|用 marine（海上的）想到在海浪里掌船的 mariner（海员）。|illustration
fatuous|fatu · ous|fatu 联系愚昧，-ous 表特征，想成判断没根据却十分自信|一人自信地拿着柠檬和小壶凑向蔫掉的盆栽，旁边的人弯腰看。|假想方案毫无道理却说得像真能救活小苗，用 a fatuous suggestion 记愚蠢而自以为是的建议。|illustration
mien|mien|和 a dignified mien 一起记整体的神态举止|老人站在门前，双手交握，面部表情平和，姿态端正。|把脸上的神情和身体呈现的气度合起来看，用 a dignified mien 记端庄的仪态。|illustration
pharmaceutist|pharmaceut · ist|pharmaceut 联系药品，-ist 指专业人员，日常也常见 pharmacist|穿白衣的人一手拿滴管一手握小瓶，桌上摆着研钵、容器和药材。|借称量配制药剂的工作记 pharmaceutist（药剂师），日常更常用 pharmacist。|illustration
profess|pro · fess|pro- 是在前，fess 联系承认或声明，想成在别人面前公开说出来|一人站在人群中央，一手放在胸口，另一手伸开向大家讲话。|假想她当众郑重表明自己的信念，用 profess a belief 记公开宣称。|illustration
`;

export const MEMORY_LESSONS: Record<string, MemoryLesson> = {
  ...MEMORY_PREVIEWS,
};
for (const row of rows.trim().split("\n")) {
  const fields = row.trim().split("|");
  if (
    fields.length !== 5 &&
    (fields.length !== 6 || fields[5] !== "illustration")
  )
    throw new Error(`Invalid memory lesson: ${fields[0]}`);
  const [word, chunks, hooks, scene, chain, sceneSource] = fields;
  if (MEMORY_LESSONS[word]) throw new Error(`Duplicate memory lesson: ${word}`);
  MEMORY_LESSONS[word] = {
    memory: {
      chunks,
      hooks,
      scene,
      chain,
      ...(sceneSource === "illustration" && { sceneSource }),
    },
  };
}

export function withMemoryLesson(word: string, lesson: WordOrigin): WordOrigin {
  const memory = MEMORY_LESSONS[word.toLowerCase()];
  return memory ? { ...lesson, ...memory } : lesson;
}

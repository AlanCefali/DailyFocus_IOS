'use strict';
/* Ícones das atividades e dos projetos: id, nome, palavras que sugerem o ícone, desenho (24 × 24) e, quando houver,
   palavras obrigatórias para sugerir; os nomes e as palavras em inglês e chinês estão em OUTRAS. Tabler Icons 3.63 (licença MIT, © 2020-2026 Paweł Kuna) e Lucide 1.96 (licença ISC);
   Barra fixa, Meditar, Idiomas e Ouvir chinês foram desenhados para este app. */
const Icones = (() => {
  /* id: inglês, palavras em inglês, chinês, palavras em chinês */
  const OUTRAS = {
    correr: ['Run', 'run running jog jogging marathon', '跑步', '跑步 慢跑 马拉松'],
    caminhar: ['Walk', 'walk walking stroll steps', '散步', '散步 走路 步行 健走 步数'],
    nadar: ['Swim', 'swim swimming', '游泳', '游泳'],
    pedalar: ['Cycle', 'cycle cycling bike biking bicycle spinning', '骑车', '骑车 骑行 自行车 单车'],
    musculacao: ['Weights', 'gym workout exercise weights weightlifting strength training crossfit', '力量训练', '健身 力量训练 举重 锻炼 撸铁'],
    barra: ['Pull-ups', 'pull pullup pullups push pushup pushups calisthenics plank abs', '引体向上', '引体向上 俯卧撑 仰卧起坐 平板支撑'],
    alongar: ['Stretch', 'stretch stretching mobility', '拉伸', '拉伸 伸展'],
    ioga: ['Yoga', 'yoga pilates', '瑜伽', '瑜伽 普拉提'],
    luta: ['Martial arts', 'martial boxing fight fighting judo karate muay wrestling', '武术', '武术 拳击 柔道 空手道 散打 太极 功夫'],
    corda: ['Jump rope', 'rope skipping', '跳绳', '跳绳'],
    esteira: ['Treadmill', 'treadmill elliptical cardio aerobics', '跑步机', '跑步机 椭圆机 有氧'],
    trilha: ['Hike', 'hike hiking trail trekking climb climbing mountain', '徒步', '徒步 爬山 登山 攀岩'],
    futebol: ['Soccer', 'soccer football futsal', '足球', '足球 踢球'],
    volei: ['Volleyball', 'volleyball', '排球', '排球'],
    basquete: ['Basketball', 'basketball', '篮球', '篮球 打球'],
    tenis: ['Tennis', 'tennis padel squash badminton', '网球', '网球 羽毛球 乒乓球 壁球'],
    skate: ['Skate', 'skate skating skateboard surf surfing', '滑板', '滑板 滑冰 轮滑 冲浪'],
    danca: ['Dance', 'dance dancing ballet zumba gymnastics', '跳舞', '跳舞 舞蹈 芭蕾 体操'],
    ler: ['Read', 'read reading book books chapter pages', '阅读', '阅读 读书 看书'],
    estudar: ['Study', 'study studying learn learning exam exams school college course homework', '学习', '学习 复习 考试 课程 作业 功课'],
    escrever: ['Write', 'write writing journal journaling diary essay', '写作', '写作 日记 写字 书法'],
    artigo: ['Article', 'article articles paper papers report thesis dissertation document', '论文', '论文 文章 报告 文献'],
    idiomas: ['Languages', 'language languages study learn chinese mandarin hanzi pinyin japanese korean english spanish french german italian portuguese', '语言', '中文 汉语 普通话 汉字 拼音 单词 语言 外语 英语 日语 韩语 法语 德语 西班牙语 葡萄牙语'],
    ouvir: ['Chinese listening', 'listen listening audio podcast chinese mandarin', '中文听力', '听力 听写 中文 汉语'],
    matematica: ['Math', 'math maths mathematics calculus algebra equations', '数学', '数学 微积分 代数 方程'],
    programar: ['Code', 'code coding programming python software', '编程', '编程 代码 程序'],
    laboratorio: ['Lab', 'lab laboratory chemistry experiment research science', '实验室', '实验 化学 科研 科学'],
    microscopio: ['Microscope', 'microscope biology', '显微镜', '显微镜 生物'],
    planeta: ['Astronomy', 'astronomy planet planets orbit orbits space', '天文', '天文 行星 轨道 太空 宇宙'],
    telescopio: ['Telescope', 'telescope observe observing stars stargazing', '望远镜', '望远镜 观星 观测'],
    aula: ['Class', 'class classes lesson lessons teach teaching teacher lecture', '上课', '上课 教课 备课 讲课'],
    apresentar: ['Presentation', 'presentation slides talk seminar', '演讲', '演讲 演示 幻灯片'],
    reuniao: ['Meeting', 'meeting meetings team', '会议', '会议 开会'],
    email: ['Email', 'email emails mail inbox messages', '邮件', '邮件 邮箱'],
    tarefas: ['Tasks', 'task tasks list todo plan planning organize', '任务', '任务 待办 计划 清单 整理'],
    trabalho: ['Work', 'work job office project', '工作', '工作 上班 加班'],
    agua: ['Drink water', 'water drink hydrate', '喝水', '喝水 饮水'],
    dormir: ['Sleep', 'sleep bedtime nap', '睡觉', '睡觉 早睡 睡眠 午睡'],
    acordar: ['Wake up early', 'wake early', '早起', '早起 起床'],
    meditar: ['Meditate', 'meditate meditation breathe breathing relax mindfulness', '冥想', '冥想 打坐 呼吸 放松'],
    remedio: ['Medicine', 'medicine medication pill pills vitamin vitamins supplement creatine', '吃药', '吃药 药 维生素'],
    fruta: ['Fruit', 'fruit fruits apple', '水果', '水果'],
    salada: ['Eat well', 'salad vegetables veggies diet healthy eat eating', '健康饮食', '蔬菜 沙拉 饮食 减肥'],
    dentes: ['Teeth', 'teeth tooth brush floss', '刷牙', '刷牙 牙线'],
    banho: ['Shower', 'shower bath', '洗澡', '洗澡 淋浴'],
    sol: ['Sunlight', 'sun sunlight sunscreen', '晒太阳', '晒太阳 防晒'],
    peso: ['Weight', 'weight weigh scale', '体重', '体重 称重'],
    medico: ['Doctor', 'doctor appointment checkup therapy psychologist dentist physiotherapy', '看医生', '医生 看病 医院 体检 牙医 心理咨询'],
    limpar: ['Clean', 'clean cleaning sweep tidy vacuum house', '打扫', '打扫 清洁 扫地 拖地 家务 收拾'],
    roupa: ['Laundry', 'laundry clothes iron ironing wash', '洗衣服', '洗衣 衣服 熨衣'],
    louca: ['Dishes', 'dishes wash', '洗碗', '洗碗'],
    cozinhar: ['Cook', 'cook cooking meal recipe lunch dinner kitchen', '做饭', '做饭 烹饪 做菜 午饭 晚饭 厨房'],
    compras: ['Shopping', 'shopping groceries grocery market supermarket buy', '购物', '购物 买菜 买东西 超市'],
    plantas: ['Plants', 'plants plant water garden gardening', '植物', '浇花 浇水 植物 花园 种花'],
    cachorro: ['Dog', 'dog dogs puppy walk', '狗', '遛狗 狗'],
    gato: ['Cat', 'cat cats kitten litter', '猫', '猫'],
    lixo: ['Trash', 'trash garbage recycle recycling', '倒垃圾', '垃圾 回收'],
    cama: ['Bed', 'bed bedroom', '铺床', '铺床 叠被子'],
    contas: ['Bills', 'bills bill pay rent', '账单', '账单 缴费 付款 房租'],
    carro: ['Car', 'car drive driving garage', '汽车', '汽车 开车 洗车'],
    violao: ['Guitar', 'guitar ukulele', '吉他', '吉他 尤克里里'],
    piano: ['Piano', 'piano keyboard', '钢琴', '钢琴'],
    musica: ['Music', 'music listen podcast', '音乐', '音乐 听歌 播客'],
    cantar: ['Sing', 'sing singing choir karaoke', '唱歌', '唱歌 合唱'],
    desenhar: ['Draw', 'draw drawing paint painting art watercolor', '画画', '画画 绘画 素描 水彩'],
    foto: ['Photo', 'photo photos photography', '摄影', '摄影 拍照 照片'],
    filme: ['Movie', 'movie movies film films series cinema', '电影', '电影 电视剧 追剧'],
    jogar: ['Play games', 'game games gaming videogame videogames', '玩游戏', '游戏'],
    xadrez: ['Chess', 'chess', '下棋', '下棋 象棋 围棋'],
    puzzle: ['Puzzle', 'puzzle puzzles sudoku jigsaw', '拼图', '拼图 数独'],
    costura: ['Sewing', 'sew sewing knit knitting crochet embroidery', '缝纫', '缝纫 编织 刺绣 毛衣'],
    viajar: ['Travel', 'travel trip vacation holiday', '旅行', '旅行 旅游 度假'],
    familia: ['Family', 'family parents kids children', '家人', '家人 父母 孩子 家庭'],
    amigos: ['Friends', 'friends friend', '朋友', '朋友 聚会'],
    ligar: ['Call', 'call calls telephone', '打电话', '打电话 电话'],
    orar: ['Pray', 'pray prayer bible church worship', '祷告', '祷告 祈祷 圣经 教堂'],
    ajudar: ['Help', 'help volunteer volunteering donate gratitude', '帮助', '帮助 志愿 义工 捐款 感恩'],
    amor: ['Love', 'love girlfriend boyfriend wife husband', '爱', '恋爱 约会 女朋友 男朋友 妻子 丈夫 爱人'],
    cigarro: ['Cigarettes', 'cigarette cigarettes smoke smoking', '戒烟', '戒烟 抽烟'],
    alcool: ['Alcohol', 'alcohol beer wine', '戒酒', '戒酒 喝酒'],
    celular: ['Phone', 'phone screen instagram tiktok', '手机', '手机 刷视频 抖音 微信'],
    doce: ['Sweets', 'sweets candy sugar dessert', '甜食', '甜食 甜点 糖'],
    fritura: ['Fast food', 'fast junk fried pizza snack snacks delivery', '快餐', '快餐 外卖 油炸 零食'],
    cafe: ['Coffee', 'coffee caffeine', '咖啡', '咖啡'],
    estrela: ['Star', 'star', '星星', '星星'],
    alvo: ['Goal', 'goal goals focus target', '目标', '目标 专注'],
    raio: ['Energy', 'energy', '能量', '能量 精力'],
    relogio: ['Time', 'time punctual schedule', '时间', '时间 准时'],
    dinheiro: ['Save money', 'save saving savings money budget expenses finances', '存钱', '存钱 省钱 理财 记账'],
    coracao: ['Heart', 'heart selfcare', '爱心', '爱心 自我关怀'],
  };
  const GRUPOS = [
    ['Esporte', [
      ['correr', 'Correr', 'correr corrida cooper maratona', 'M11.007 5a2 2 0 1 0 4 0a2 2 0 1 0-4 0M4 17l5 1l.75-1.5M15 21v-4l-4-3l1-6M7 12v-3l5-1l3 3l3 1'],
      ['caminhar', 'Caminhar', 'caminhar caminhada andar passear passos passeio', 'M11 5a2 2 0 1 0 4 0a2 2 0 1 0-4 0M7 21l3-4M16 21l-2-4l-3-3l1-6M6 12l2-3l4-1l3 3l3 1'],
      ['nadar', 'Nadar', 'nadar natacao piscina hidroginastica', 'M14 8a2 2 0 1 0 4 0a2 2 0 1 0-4 0M6 11l4-2l3.5 3l-1.5 2M3 16.75a2.4 2.4 0 0 0 1 .25a2.4 2.4 0 0 0 2-1a2.4 2.4 0 0 1 2-1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2-1a2.4 2.4 0 0 1 2-1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 1-.25'],
      ['pedalar', 'Pedalar', 'pedalar bicicleta bike ciclismo pedal spinning', 'M2 18a3 3 0 1 0 6 0a3 3 0 0 0-6 0M16 18a3 3 0 1 0 6 0a3 3 0 0 0-6 0M12 19v-4l-3-3l5-4l2 3h3M13.007 5a2 2 0 1 0 4 0a2 2 0 1 0-4 0'],
      ['musculacao', 'Musculação', 'musculacao academia treino treinar malhar crossfit pesos', 'M2 12h1M6 8h-2a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2M6 7v10a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-10a1 1 0 0 0-1-1h-1a1 1 0 0 0-1 1M9 12h6M15 7v10a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-10a1 1 0 0 0-1-1h-1a1 1 0 0 0-1 1M18 8h2a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2M22 12h-1'],
      ['barra', 'Barra fixa', 'calistenia barra flexao flexoes paralelas abdominal', 'M2 21v-18h20v18M7 3v4.500l5 3.700l5-3.700v-4.500M10.500 6.700a1.500 1.500 0 1 0 3 0a1.500 1.500 0 1 0-3 0M12 11.200v4.300l-2 5M12 15.500l2 5'],
      ['alongar', 'Alongar', 'alongar alongamento mobilidade', 'M6.5 21l3.5-5M5 11l7-2M16 21l-4-7v-5l7-4M9.007 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0'],
      ['ioga', 'Ioga', 'ioga yoga pilates', 'M4 20h4l1.5-3M17 20l-1-5h-5l1-7M4 10l4-1l4-1l4 1.5l4 1.5M10.007 5a2 2 0 1 0 4 0a2 2 0 1 0-4 0'],
      ['luta', 'Luta', 'luta lutar boxe jiu judo karate muay capoeira', 'M3 9l4.5 1l3 2.5M13 21v-8l3-5.5M8 4.5l4 2l4 1l4 3.5l-2 3.5M15.007 5a2 2 0 1 0 4 0a2 2 0 1 0-4 0'],
      ['corda', 'Pular corda', 'corda pular', 'M6 14v-6a3 3 0 1 1 6 0v8a3 3 0 0 0 6 0v-6M16 5a2 2 0 0 1 2-2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2a2 2 0 0 1-2-2l0-3M4 16a2 2 0 0 1 2-2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2a2 2 0 0 1-2-2l0-3'],
      ['esteira', 'Esteira', 'esteira eliptico cardio aerobico', 'M9 4a2 2 0 1 0 4 0a2 2 0 1 0-4 0M3 14l4 1l.5-.5M12 18v-3l-3-2.923l.75-5.077M6 10v-2l4-1l2.5 2.5l2.5 .5M21 22a1 1 0 0 0-1-1h-16a1 1 0 0 0-1 1M18 21l1-11l2-1'],
      ['trilha', 'Trilha', 'trilha trekking montanha escalada', 'M10 5a2 2 0 1 0 4 0a2 2 0 1 0-4 0M7 21l2-4M13 21v-4l-3-3l1-6l3 4l3 2M10 14l-1.827-1.218a2 2 0 0 1-.831-2.15l.28-1.117a2 2 0 0 1 1.939-1.515h1.439l4 1l3-2M17 12v9M16 20h2'],
      ['futebol', 'Futebol', 'futebol futsal bola pelada', 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 7l4.76 3.45l-1.76 5.55h-6l-1.76-5.55l4.76-3.45M12 7v-4m3 13l2.5 3m-.74-8.55l3.74-1.45m-11.44 7.05l-2.56 2.95m.74-8.55l-3.74-1.45'],
      ['volei', 'Vôlei', 'volei', 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 12a8 8 0 0 0 8 4M7.5 13.5a12 12 0 0 0 8.5 6.5M12 12a8 8 0 0 0-7.464 4.928M12.951 7.353a12 12 0 0 0-9.88 4.111M12 12a8 8 0 0 0-.536-8.928M15.549 15.147a12 12 0 0 0 1.38-10.611'],
      ['basquete', 'Basquete', 'basquete', 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M5.65 5.65l12.7 12.7M5.65 18.35l12.7-12.7M12 3a9 9 0 0 0 9 9M3 12a9 9 0 0 1 9 9'],
      ['tenis', 'Tênis', 'tenis padel raquete squash', 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M6 5.3a9 9 0 0 1 0 13.4M18 5.3a9 9 0 0 0 0 13.4'],
      ['skate', 'Skate', 'skate patins surfe', 'M5.5 15h3.5l.75-1.5M14 19v-5l-2.5-3l2.5-4M8 8l3-1h4l1 3h3M17.5 21a.5 .5 0 1 0 0-1a.5 .5 0 0 0 0 1M3 18c0 .552 .895 1 2 1h14c1.105 0 2-.448 2-1M6.5 21a.5 .5 0 1 0 0-1a.5 .5 0 0 0 0 1M14.007 4a2 2 0 1 0 4 0a2 2 0 1 0-4 0'],
      ['danca', 'Dança', 'danca dancar ginastica bale zumba', 'M5 7a2 2 0 1 0 4 0a2 2 0 1 0-4 0M13 21l1-9l7-6M3 11h6l5 1M11.5 8.5l4.5-3.5']
    ]],
    ['Estudo e trabalho', [
      ['ler', 'Ler', 'ler leitura livro livros paginas capitulo', 'M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0M3 6l0 13M12 6l0 13M21 6l0 13'],
      ['estudar', 'Estudar', 'estudar estudo estudos faculdade prova concurso curso escola', 'M22 9l-10-4l-10 4l10 4l10-4v6M6 10.6v5.4a6 3 0 0 0 12 0v-5.4'],
      ['escrever', 'Escrever', 'escrever escrita redacao diario texto', 'M4 20h4l10.5-10.5a2.828 2.828 0 1 0-4-4l-10.5 10.5v4M13.5 6.5l4 4'],
      ['artigo', 'Artigo', 'artigo artigos relatorio documento tese dissertacao', 'M14 3v4a1 1 0 0 0 1 1h4M17 21h-10a2 2 0 0 1-2-2v-14a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2M9 9l1 0M9 13l6 0M9 17l6 0'],
      ['idiomas', 'Idiomas', 'idioma idiomas chines mandarim hanzi pinyin japones ingles espanhol frances alemao italiano estudar', 'M11 2.500l1.200 3.200M3 7h18M17 7c-1.400 6.200-6.200 11-13.500 14M7 7c1.400 6.200 6.200 11 13.500 14'],
      ['ouvir', 'Ouvir chinês', 'ouvir audio audios audicao escutar escuta listening podcast chines mandarim', 'M7.200 3.500l.8 2.300M2 7.500h12M11.300 7.500c-.9 5-4 9.500-9.300 12M4.700 7.500c.9 5 4 9.500 9.300 12M17.500 9.200a4.500 4.500 0 0 1 0 5.600M20.300 6.500a9 9 0 0 1 0 11', 'chines mandarim idioma idiomas listening chinese mandarin language languages 听力 听写'],
      ['matematica', 'Matemática', 'matematica calculo algebra exercicios equacoes', 'M3 19a2 2 0 0 0 2 2c2 0 2-4 3-9s1-9 3-9a2 2 0 0 1 2 2M5 12h6M15 12l6 6M15 18l6-6'],
      ['programar', 'Programar', 'programar programacao codigo python computacao', 'M7 8l-4 4l4 4M17 8l4 4l-4 4M14 4l-4 16'],
      ['laboratorio', 'Laboratório', 'laboratorio quimica experimento pesquisa ciencia', 'M9 3l6 0M10 9l4 0M10 3v6l-4 11a.7 .7 0 0 0 .5 1h11a.7 .7 0 0 0 .5-1l-4-11v-6'],
      ['microscopio', 'Microscópio', 'microscopio biologia', 'M5 21h14M6 18h2M7 18v3M9 11l3 3l6-6l-3-3l-6 6M10.5 12.5l-1.5 1.5M17 3l3 3M12 21a6 6 0 0 0 3.715-10.712'],
      ['planeta', 'Astronomia', 'astronomia planeta planetas orbita orbitas espaco', 'M18.816 13.58c2.292 2.138 3.546 4 3.092 4.9c-.745 1.46-5.783-.259-11.255-3.838c-5.47-3.579-9.304-7.664-8.56-9.123c.464-.91 2.926-.444 5.803 .805M5 12a7 7 0 1 0 14 0a7 7 0 1 0-14 0'],
      ['telescopio', 'Telescópio', 'telescopio observar estrelas', 'M6 21l6-5l6 5M12 13v8M3.294 13.678l.166 .281c.52 .88 1.624 1.265 2.605 .91l14.242-5.165a1.023 1.023 0 0 0 .565-1.456l-2.62-4.705a1.087 1.087 0 0 0-1.447-.42l-.056 .032l-12.694 7.618c-1.02 .613-1.357 1.897-.76 2.905l-.001 0M14 5l3 5.5'],
      ['aula', 'Aula', 'aula aulas lecionar professor ensinar', 'M8 19h-3a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v11a1 1 0 0 1-1 1M11 17a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1l0-1'],
      ['apresentar', 'Apresentar', 'apresentar apresentacao slides palestra seminario', 'M3 4l18 0M4 4v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-10M12 16l0 4M9 20l6 0M8 12l3-3l2 2l3-3'],
      ['reuniao', 'Reunião', 'reuniao reunioes orientacao equipe', 'M5 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M16 3.13a4 4 0 0 1 0 7.75M21 21v-2a4 4 0 0 0-3-3.85'],
      ['email', 'E-mail', 'email emails mail mensagens', 'M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-14a2 2 0 0 1-2-2v-10M3 7l9 6l9-6'],
      ['tarefas', 'Tarefas', 'tarefas tarefa lista pendencias planejar planejamento organizar agenda', 'M3.5 5.5l1.5 1.5l2.5-2.5M3.5 11.5l1.5 1.5l2.5-2.5M3.5 17.5l1.5 1.5l2.5-2.5M11 6l9 0M11 12l9 0M11 18l9 0'],
      ['trabalho', 'Trabalho', 'trabalho trabalhar emprego escritorio projeto', 'M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-14a2 2 0 0 1-2-2l0-9M8 7v-2a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M12 12l0 .01M3 13a20 20 0 0 0 18 0']
    ]],
    ['Saúde', [
      ['agua', 'Beber água', 'agua beber hidratar', 'M5.116 4.104A1 1 0 0 1 6.11 3h11.78a1 1 0 0 1 .994 1.105L17.19 20.21A2 2 0 0 1 15.2 22H8.8a2 2 0 0 1-2-1.79zM6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0'],
      ['dormir', 'Dormir', 'dormir sono deitar', 'M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1-8.313-12.454l0 .008'],
      ['acordar', 'Acordar cedo', 'acordar levantar cedo despertar', 'M5 13a7 7 0 1 0 14 0a7 7 0 1 0-14 0M12 10l0 3l2 0M7 4l-2.75 2M17 4l2.75 2'],
      ['meditar', 'Meditar', 'meditar meditacao respirar respiracao relaxar', 'M10 5a2 2 0 1 0 4 0a2 2 0 1 0-4 0M4 15l3.500-1.500l1.500-3.500h6l1.500 3.500l3.500 1.500M9 10v5l-4.500 2.500a1.300 1.300 0 0 0 .7 2.500h4.800l5-3M15 10v5l4.500 2.500a1.300 1.300 0 0 1-.7 2.500h-4.800'],
      ['remedio', 'Remédio', 'remedio remedios medicamento vitamina vitaminas suplemento creatina', 'M4.5 12.5l8-8a4.94 4.94 0 0 1 7 7l-8 8a4.94 4.94 0 0 1-7-7M8.5 8.5l7 7'],
      ['fruta', 'Fruta', 'fruta frutas', 'M4 11.319c0 3.102 .444 5.319 2.222 7.978c1.351 1.797 3.156 2.247 5.08 .988c.426-.268 .97-.268 1.397 0c1.923 1.26 3.728 .809 5.079-.988c1.778-2.66 2.222-4.876 2.222-7.977c0-2.661-1.99-5.32-4.444-5.32c-1.267 0-2.41 .693-3.22 1.44a.5 .5 0 0 1-.672 0c-.809-.746-1.953-1.44-3.22-1.44c-2.454 0-4.444 2.66-4.444 5.319M7 12c0-1.47 .454-2.34 1.5-3M12 7c0-1.2 .867-4 3-4'],
      ['salada', 'Comer bem', 'salada verduras legumes dieta alimentacao comer', 'M4 11h16a1 1 0 0 1 1 1v.5c0 1.5-2.517 5.573-4 6.5v1a1 1 0 0 1-1 1h-8a1 1 0 0 1-1-1v-1c-1.687-1.054-4-5-4-6.5v-.5a1 1 0 0 1 1-1M18.5 11c.351-1.017 .426-2.236 .5-3.714v-1.286h-2.256c-2.83 0-4.616 .804-5.64 2.076M5.255 11.008a12.204 12.204 0 0 1-.255-2.008v-1h1.755c.98 0 1.801 .124 2.479 .35M8 8l1-4l4 2.5M13 11v-.5a2.5 2.5 0 1 0-5 0v.5'],
      ['dentes', 'Dentes', 'dente dentes escovar fio', 'M12 5.5c-1.074-.586-2.583-1.5-4-1.5c-2.1 0-4 1.247-4 5c0 4.899 1.056 8.41 2.671 10.537c.573 .756 1.97 .521 2.567-.236c.398-.505 .819-1.439 1.262-2.801c.292-.771 .892-1.504 1.5-1.5c.602 0 1.21 .737 1.5 1.5c.443 1.362 .864 2.295 1.262 2.8c.597 .759 2 .993 2.567 .237c1.615-2.127 2.671-5.637 2.671-10.537c0-3.74-1.908-5-4-5c-1.423 0-2.92 .911-4 1.5M12 5.5l3 1.5'],
      ['banho', 'Banho', 'banho', 'M4 12h16a1 1 0 0 1 1 1v3a4 4 0 0 1-4 4h-10a4 4 0 0 1-4-4v-3a1 1 0 0 1 1-1M6 12v-7a2 2 0 0 1 2-2h3v2.25M4 21l1-1.5M20 21l-1-1.5'],
      ['sol', 'Tomar sol', 'sol protetor', 'M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0M3 12h1m8-9v1m8 8h1m-9 8v1m-6.4-15.4l.7 .7m12.1-.7l-.7 .7m0 11.4l.7 .7m-12.1-.7l-.7 .7'],
      ['peso', 'Peso', 'peso pesar balanca', 'M9 6a3 3 0 1 0 6 0a3 3 0 1 0-6 0M6.835 9h10.33a1 1 0 0 1 .984 .821l1.637 9a1 1 0 0 1-.984 1.179h-13.604a1 1 0 0 1-.984-1.179l1.637-9a1 1 0 0 1 .984-.821'],
      ['medico', 'Médico', 'medico consulta exame terapia psicologo dentista fisioterapia', 'M6 4h-1a2 2 0 0 0-2 2v3.5a5.5 5.5 0 0 0 11 0v-3.5a2 2 0 0 0-2-2h-1M8 15a6 6 0 1 0 12 0v-3M11 3v2M6 3v2M18 10a2 2 0 1 0 4 0a2 2 0 1 0-4 0']
    ]],
    ['Casa', [
      ['limpar', 'Limpar', 'limpar limpeza faxina varrer casa arrumar', 'M16 22l-1-4M19 14a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2h-3a1 1 0 0 1-1-1V4a2 2 0 0 0-4 0v5a1 1 0 0 1-1 1H6a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1M19 14H5l-1.973 6.767A1 1 0 0 0 4 22h16a1 1 0 0 0 .973-1.233zM8 22l1-4'],
      ['roupa', 'Roupa', 'roupa roupas lavar', 'M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-10a2 2 0 0 1-2-2l0-14M8 14a4 4 0 1 0 8 0a4 4 0 1 0-8 0M8 6h.01M11 6h.01M14 6h2M8 14c1.333-.667 2.667-.667 4 0c1.333 .667 2.667 .667 4 0'],
      ['louca', 'Louça', 'louca lavar cozinha', 'M10.5 2v4M14 2H7a2 2 0 0 0-2 2M19.29 14.76A6.67 6.67 0 0 1 17 11a6.6 6.6 0 0 1-2.29 3.76c-1.15.92-1.71 2.04-1.71 3.19 0 2.22 1.8 4.05 4 4.05s4-1.83 4-4.05c0-1.16-.57-2.26-1.71-3.19M9.607 21H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h7V7a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3'],
      ['cozinhar', 'Cozinhar', 'cozinhar cozinha marmita comida receita almoco jantar', 'M2 12h20M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8M4 8l16-4M8.86 6.78l-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8'],
      ['compras', 'Compras', 'compras mercado supermercado feira', 'M4 19a2 2 0 1 0 4 0a2 2 0 1 0-4 0M15 19a2 2 0 1 0 4 0a2 2 0 1 0-4 0M17 17h-11v-14h-2M6 5l14 1l-1 7h-13'],
      ['plantas', 'Plantas', 'plantas planta regar horta jardim', 'M7 15h10v4a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2v-4M12 9a6 6 0 0 0-6-6h-3v2a6 6 0 0 0 6 6h3M12 11a6 6 0 0 1 6-6h3v1a6 6 0 0 1-6 6h-3M12 15l0-6'],
      ['cachorro', 'Cachorro', 'cachorro cadela passear', 'M11 5h2M19 12c-.667 5.333-2.333 8-5 8h-4c-2.667 0-4.333-2.667-5-8M11 16c0 .667 .333 1 1 1s1-.333 1-1h-2M12 18v2M10 11v.01M14 11v.01M5 4l6 .97l-6.238 6.688a1.021 1.021 0 0 1-1.41 .111a.953 .953 0 0 1-.327-.954l1.975-6.815M19 4l-6 .97l6.238 6.688c.358 .408 .989 .458 1.41 .111a.953 .953 0 0 0 .327-.954l-1.975-6.815'],
      ['gato', 'Gato', 'gato gata', 'M20 3v10a8 8 0 1 1-16 0v-10l3.432 3.432a7.963 7.963 0 0 1 4.568-1.432c1.769 0 3.403 .574 4.728 1.546l3.272-3.546M2 16h5l-4 4M22 16h-5l4 4M11 16a1 1 0 1 0 2 0a1 1 0 1 0-2 0M9 11v.01M15 11v.01'],
      ['lixo', 'Lixo', 'lixo reciclar', 'M4 7l16 0M10 11l0 6M14 11l0 6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3'],
      ['cama', 'Cama', 'cama quarto arrumar', 'M5 9a2 2 0 1 0 4 0a2 2 0 1 0-4 0M22 17v-3h-20M2 8v9M12 14h10v-2a3 3 0 0 0-3-3h-7v5'],
      ['contas', 'Contas', 'contas conta boleto boletos pagar', 'M5 21v-16a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-3-2l-2 2l-2-2l-2 2l-2-2l-3 2m4-14h6m-6 4h6m-2 4h2'],
      ['carro', 'Carro', 'carro dirigir oficina', 'M5 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0M15 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0M5 17h-2v-6l2-5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6-6h15m-6 0v-5']
    ]],
    ['Lazer', [
      ['violao', 'Violão', 'violao guitarra cavaquinho ukulele', 'M11.9 12.1l4.514-4.514M20.1 2.3a1 1 0 0 0-1.4 0l-1.114 1.114A2 2 0 0 0 17 4.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 17.828 7h1.344a2 2 0 0 0 1.414-.586L21.7 5.3a1 1 0 0 0 0-1.4zM6 16l2 2M8.23 9.85A3 3 0 0 1 11 8a5 5 0 0 1 5 5 3 3 0 0 1-1.85 2.77l-.92.38A2 2 0 0 0 12 18a4 4 0 0 1-4 4 6 6 0 0 1-6-6 4 4 0 0 1 4-4 2 2 0 0 0 1.85-1.23z'],
      ['piano', 'Piano', 'piano teclado', 'M10 13v4M14 13v4M18 13v4M2 13h20M22 11.5A3.5 3.5 0 0 0 18.5 8a3.52 3.52 0 0 1-3.173-2A7 7 0 0 0 2 9v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2zM6 13v4'],
      ['musica', 'Música', 'musica ouvir podcast', 'M4 15a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2l0-3M15 15a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2l0-3M4 15v-3a8 8 0 0 1 16 0v3'],
      ['cantar', 'Cantar', 'cantar canto coral karaoke', 'M15 12.9a5 5 0 1 0-3.902-3.9M15 12.9l-3.902-3.899l-7.513 8.584a2 2 0 1 0 2.827 2.83l8.588-7.515'],
      ['desenhar', 'Desenhar', 'desenhar desenho pintar pintura aquarela arte', 'M12 21a9 9 0 0 1 0-18c4.97 0 9 3.582 9 8c0 1.06-.474 2.078-1.318 2.828c-.844 .75-1.989 1.172-3.182 1.172h-2.5a2 2 0 0 0-1 3.75a1.3 1.3 0 0 1-1 2.25M7.5 10.5a1 1 0 1 0 2 0a1 1 0 1 0-2 0M11.5 7.5a1 1 0 1 0 2 0a1 1 0 1 0-2 0M15.5 10.5a1 1 0 1 0 2 0a1 1 0 1 0-2 0'],
      ['foto', 'Foto', 'foto fotos fotografia fotografar', 'M5 7h1a2 2 0 0 0 2-2a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-14a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2M9 13a3 3 0 1 0 6 0a3 3 0 0 0-6 0'],
      ['filme', 'Filme', 'filme filmes serie series cinema', 'M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-12a2 2 0 0 1-2-2l0-12M8 4l0 16M16 4l0 16M4 8l4 0M4 16l4 0M4 12l16 0M16 8l4 0M16 16l4 0'],
      ['jogar', 'Jogar', 'jogar jogo jogos videogame', 'M12 5h3.5a5 5 0 0 1 0 10h-5.5l-4.015 4.227a2.3 2.3 0 0 1-3.923-2.035l1.634-8.173a5 5 0 0 1 4.904-4.019h3.4M14 15l4.07 4.284a2.3 2.3 0 0 0 3.925-2.023l-1.6-8.232M8 9v2M7 10h2M14 10h2'],
      ['xadrez', 'Xadrez', 'xadrez', 'M8 16l-1.447 .724a1 1 0 0 0-.553 .894v2.382h12v-2.382a1 1 0 0 0-.553-.894l-1.447-.724h-8M9 3l1 3l-3.491 2.148a1 1 0 0 0 .524 1.852h2.967l-2.073 6h7.961l.112-5c0-3-1.09-5.983-4-7c-1.94-.678-2.94-1.011-3-1'],
      ['puzzle', 'Quebra-cabeça', 'quebra puzzle sudoku', 'M4 7h3a1 1 0 0 0 1-1v-1a2 2 0 0 1 4 0v1a1 1 0 0 0 1 1h3a1 1 0 0 1 1 1v3a1 1 0 0 0 1 1h1a2 2 0 0 1 0 4h-1a1 1 0 0 0-1 1v3a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-1a2 2 0 0 0-4 0v1a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a2 2 0 0 0 0-4h-1a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1'],
      ['costura', 'Costura', 'costura costurar trico croche bordado', 'M3 21c-.667-.667 3.262-6.236 11.785-16.709a3.5 3.5 0 1 1 5.078 4.791c-10.575 8.612-16.196 12.585-16.863 11.918M17.5 6.5l-1 1M17 7c-2.333-2.667-3.5-4-5-4s-2 1-2 2c0 4 8.161 8.406 6 11c-1.056 1.268-3.363 1.285-5.75 .808M5.739 15.425c-1.393-.565-3.739-1.925-3.739-3.425M19.5 9.5l1.5 1.5'],
      ['viajar', 'Viajar', 'viajar viagem ferias', 'M16 10h4a2 2 0 0 1 0 4h-4l-4 7h-3l2-7h-4l-2 2h-3l2-4l-2-4h3l2 2h4l-2-7h3l4 7']
    ]],
    ['Pessoas', [
      ['familia', 'Família', 'familia pais filhos', 'M5 5a2 2 0 1 0 4 0a2 2 0 1 0-4 0M5 22v-5l-1-1v-4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4l-1 1v5M15 5a2 2 0 1 0 4 0a2 2 0 1 0-4 0M15 22v-4h-2l2-6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1l2 6h-2v4'],
      ['amigos', 'Amigos', 'amigos amigo turma', 'M10 13a2 2 0 1 0 4 0a2 2 0 0 0-4 0M8 21v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1M15 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0M17 10h2a2 2 0 0 1 2 2v1M5 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0M3 13v-1a2 2 0 0 1 2-2h2'],
      ['ligar', 'Ligar', 'ligar telefonar telefone chamada', 'M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5-2.5l5 2v4a2 2 0 0 1-2 2a16 16 0 0 1-15-15a2 2 0 0 1 2-2M15 7a2 2 0 0 1 2 2M15 3a6 6 0 0 1 6 6'],
      ['orar', 'Orar', 'orar rezar oracao biblia missa igreja culto', 'M10 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0M7 20h8l-4-4v-7l4 3l2-2'],
      ['ajudar', 'Ajudar', 'ajudar voluntario voluntariado doar gratidao', 'M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16M14.45 13.39l5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95M2 15l6 6M7 20l1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91'],
      ['amor', 'Amor', 'amor namoro namorada namorado esposa marido casal', 'M14.017 18l-2.017 2l-7.5-7.428a5 5 0 1 1 7.5-6.566a5 5 0 0 1 8.153 5.784M15.99 20l4.197-4.223a2.81 2.81 0 0 0 0-3.948a2.747 2.747 0 0 0-3.91-.007l-.28 .282l-.279-.283a2.747 2.747 0 0 0-3.91-.007a2.81 2.81 0 0 0-.007 3.948l4.182 4.238l.007 0']
    ]],
    ['Evitar', [
      ['cigarro', 'Cigarro', 'cigarro cigarros fumar', 'M8 13l0 4M16 5v.5a2 2 0 0 0 2 2a2 2 0 0 1 2 2v.5M3 3l18 18M17 13h3a1 1 0 0 1 1 1v2c0 .28-.115 .533-.3 .714m-3.7 .286h-13a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1h9'],
      ['alcool', 'Álcool', 'alcool cerveja vinho bebida', 'M7 7v1.111c0 1.242 .29 2.467 .845 3.578l.31 .622a8 8 0 0 1 .845 3.578v4.111h6v-4.111a8 8 0 0 1 .045-.85m.953-3.035l.157-.315a8 8 0 0 0 .845-3.578v-4.111h-9M7 8h1m4 0h5M3 3l18 18'],
      ['celular', 'Celular', 'celular telas instagram redes tiktok', 'M7.159 3.185c.256-.119 .54-.185 .841-.185h8a2 2 0 0 1 2 2v9m0 4v1a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2v-13M11 4h2M3 3l18 18M12 17v.01'],
      ['doce', 'Doces', 'doce doces acucar', 'M11.174 7.17l.119-.12a2 2 0 0 1 2.828 0l2.829 2.83a2 2 0 0 1 0 2.828l-.124 .124m-2 2l-2.123 2.123a2 2 0 0 1-2.828 0l-2.829-2.831a2 2 0 0 1 0-2.828l2.113-2.112M16.243 9.172l3.086-.772a1.5 1.5 0 0 0 .697-2.516l-2.216-2.217a1.5 1.5 0 0 0-2.44 .47l-1.248 2.913M9.172 16.243l-.772 3.086a1.5 1.5 0 0 1-2.516 .697l-2.217-2.216a1.5 1.5 0 0 1 .47-2.44l2.913-1.248M3 3l18 18'],
      ['fritura', 'Fast-food', 'fritura pizza lanche besteira delivery fast', 'M10.313 6.277l1.687-3.277l5.34 10.376m2.477 6.463a19.093 19.093 0 0 1-7.817 1.661c-3.04 0-5.952-.714-8.5-1.983l5.434-10.559M5.38 15.866a14.94 14.94 0 0 0 6.815 1.634c1.56 0 3.105-.24 4.582-.713M11 14v-.01M3 3l18 18'],
      ['cafe', 'Café', 'cafe cafeina', 'M3 14c.83 .642 2.077 1.017 3.5 1c1.423 .017 2.67-.358 3.5-1c.73-.565 1.783-.923 3-.99M8 3c-.194 .14-.364 .305-.506 .49M12 3a2.4 2.4 0 0 0-1 2a2.4 2.4 0 0 0 1 2M14 10h3v3m-.257 3.743a6 6 0 0 1-5.743 4.257h-2a6 6 0 0 1-6-6v-5h7M20.116 16.124a3 3 0 0 0-3.118-4.953M3 3l18 18']
    ]],
    ['Geral', [
      ['estrela', 'Estrela', 'estrela', 'M12 17.75l-6.172 3.245l1.179-6.873l-5-4.867l6.9-1l3.086-6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873l-6.158-3.245'],
      ['alvo', 'Meta', 'meta foco objetivo', 'M11 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0M7 12a5 5 0 1 0 10 0a5 5 0 1 0-10 0M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0'],
      ['raio', 'Energia', 'energia', 'M13 3l0 7l6 0l-8 11l0-7l-6 0l8-11'],
      ['relogio', 'Horário', 'horario tempo pontualidade', 'M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0M12 7v5l3 3'],
      ['dinheiro', 'Economizar', 'economizar poupar dinheiro guardar gastos financas', 'M15 11v.01M5.173 8.378a3 3 0 1 1 4.656-1.377M16 4v3.803a6.019 6.019 0 0 1 2.658 3.197h1.341a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-1.342c-.336 .95-.907 1.8-1.658 2.473v2.027a1.5 1.5 0 0 1-3 0v-.583a6.04 6.04 0 0 1-1 .083h-4a6.04 6.04 0 0 1-1-.083v.583a1.5 1.5 0 0 1-3 0v-2l0-.027a6 6 0 0 1 4-10.473h2.5l4.5-3'],
      ['coracao', 'Coração', 'coracao autocuidado', 'M19.5 12.572l-7.5 7.428l-7.5-7.428a5 5 0 1 1 7.5-6.566a5 5 0 1 1 7.5 6.572']
    ]]
  ].map(([nome, l]) => ({
    nome, icones: l.map(([id, pt, busca, d, exige]) => {
      const [en, buscaEn, zh, buscaZh] = OUTRAS[id];
      return { id, get nome() { return { pt, en, zh }[Lingua.atual]; }, busca: { pt: busca.split(' '), en: buscaEn.split(' '), zh: buscaZh.split(' ') }, d, exige: exige ? exige.split(' ') : null };
    }),
  }));
  /* desenhos dos botões do próprio app (Tabler) */
  const BOTOES = {
    ajustes: 'M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065 M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0',
    lapis: 'M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4 M13.5 6.5l4 4',
    paleta: 'M12 21a9 9 0 0 1 0 -18c4.97 0 9 3.582 9 8c0 1.06 -.474 2.078 -1.318 2.828c-.844 .75 -1.989 1.172 -3.182 1.172h-2.5a2 2 0 0 0 -1 3.75a1.3 1.3 0 0 1 -1 2.25 M7.5 10.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0 M11.5 7.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0 M15.5 10.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0',
    sino: 'M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6 M9 17v1a3 3 0 0 0 6 0v-1',
    lixeira: 'M4 7l16 0 M10 11l0 6 M14 11l0 6 M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12 M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3',
    arquivar: 'M3 6a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2 M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-10 M10 12l4 0',
    restaurar: 'M3.06 13a9 9 0 1 0 .49 -4.087 M3 4.001v5h5 M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0',
    subir: 'M6 15l6 -6l6 6',
    descer: 'M6 9l6 6l6 -6',
    voltar: 'M5 12l14 0 M5 12l6 6 M5 12l6 -6',
    baixar: 'M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2 M7 11l5 5l5 -5 M12 4l0 12',
    enviar: 'M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2 M7 9l5 -5l5 5 M12 4l0 12',
    fechar: 'M18 6l-12 12 M6 6l12 12',
    manha: 'M3 17h1m16 0h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7m-9.7 5.7a4 4 0 0 1 8 0 M3 21l18 0 M12 9v-6l3 3m-6 0l3 -3',
    noite: 'M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008 M17 4a2 2 0 0 0 2 2a2 2 0 0 0 -2 2a2 2 0 0 0 -2 -2a2 2 0 0 0 2 -2 M19 11h2m-1 -1v2',
    relogio: 'M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0 M12 7v5l3 3',
    visto: 'M5 12.5l4.5 4.5L19 7.5',
    mais: 'M12 5v14M5 12h14',
    chama: 'M13 2c.5 3-1 5-2.7 6.9C8.6 10.8 6.5 12.9 6.5 16a5.5 5.5 0 0 0 11 0c0-2.4-1.1-4.3-2.3-5.8-.3 1.4-1.1 2.5-2.3 3 .7-3.7-.1-7.7.1-11.2z',
    antes: 'M15 5l-7 7 7 7',
    depois: 'M9 5l7 7-7 7',
    hoje: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M8 12.300l2.800 2.800L16 9.600',
    calendario: 'M6.500 5h11a3 3 0 0 1 3 3v9.500a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3v-9.500a3 3 0 0 1 3-3M3.500 10h17M8 2.800v4M16 2.800v4',
    projetos: 'M3.500 18V6.500A1.500 1.500 0 0 1 5 5h4.500l2 2.500H19A1.500 1.500 0 0 1 20.500 9v9a1.500 1.500 0 0 1-1.500 1.500H5A1.500 1.500 0 0 1 3.500 18z',
  };
  const TODOS = GRUPOS.flatMap((g) => g.icones), porId = new Map(TODOS.map((x) => [x.id, x]));
  const limpa = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const COMUNS = new Set('para com por uma uns umas das dos nas nos que mais menos meu minha meus minhas sem ate sobre entre todo toda todos todas novo nova novos novas fazer dia dias hora horas min minutos vez vezes the and for with from your our his her every day days daily today week less more not new'.split(' '));
  /* sugestões pelo nome: { certo, lista }; digitando = a última palavra ainda pode estar pela metade.
     Valem as palavras das três línguas: na escolhida, também pelo começo; nas outras, só a palavra inteira. */
  function sugere(nome, digitando = false, lingua = Lingua.atual) {
    const palavras = limpa(nome).split(/[^a-z0-9]+/).filter((p) => p.length > 2 && !COMUNS.has(p)), meia = digitando && /[a-z0-9]$/i.test(nome) ? palavras[palavras.length - 1] : null;
    const pode = TODOS.filter((x) => !x.exige || x.exige.some((e) => nome.includes(e) || palavras.some((p) => p.startsWith(e) || (p.length > 3 && e.startsWith(p)))));
    const casa = (p, b, dela) => (b === p ? (dela ? 4 : 3) : !dela ? 0 : b.length > 3 && p.startsWith(b) ? 2 : p === meia && b.startsWith(p) ? 1 : 0);
    const nota = (x) => palavras.reduce((n, p, i) => n + (i ? 1 : 1.2) * Math.max(...['pt', 'en'].flatMap((l) => x.busca[l].map((b) => casa(p, b, l === lingua)))), 0)
      + x.busca.zh.reduce((n, b) => n + (nome.includes(b) ? 2 * b.length : 0), 0);
    const certos = pode.map((x) => [nota(x), x]).filter((v) => v[0]).sort((a, b) => b[0] - a[0]).map((v) => v[1]);
    const grupo = certos.length ? GRUPOS.find((g) => g.icones.includes(certos[0])).icones : [];
    return { certo: certos[0], lista: [...new Set([...certos, ...grupo, ...['correr', 'ler', 'agua', 'estudar', 'limpar'].map((i) => porId.get(i))])] };
  }
  const guardados = new Map();
  return {
    GRUPOS, BOTOES, sugere, por: (id) => porId.get(id) || porId.get('estrela'),
    /* o ícone de uma atividade ou projeto; sem escolha, sugere pelo nome */
    de(x) {
      if (porId.has(x.icone)) return porId.get(x.icone);
      if (!guardados.has(x.nome)) guardados.set(x.nome, sugere(x.nome, false, 'pt').certo || porId.get('estrela')); // o mesmo em qualquer língua
      return guardados.get(x.nome);
    },
  };
})();

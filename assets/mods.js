const MODS = [
  {
    id: 'just-natsuki',
    title: 'Just Natsuki',
    sub: 'A Natsuki After Story',
    color: '#e0218a',
    img: 'assets/img/natsuki.png',
    fit: 'top',
    year: 2022,
    author: 'Just Natsuki Team',
    original: 'https://justnatsuki.club/',
    files: [
      {os: {ru: 'Windows и Linux', en: 'Windows and Linux'}, google: 'https://drive.google.com/file/d/1epQdSK4iFybk52QBEu-3xOgKTAQ9z7Ox/view?usp=sharing', yandex: 'https://disk.yandex.ru/d/FvIpOzmL7RqV-Q'},
      {os: 'macOS', google: 'https://drive.google.com/file/d/1tn_UJyVLFtixo4gSTbcSwGz5Tjd-iExa/view?usp=sharing', yandex: 'https://disk.yandex.ru/d/mF9sQUadW8Y8sQ'},
      {os: 'Android', google: 'https://drive.google.com/file/d/1tUg6WImd6VNReRy0HhwFX2wLu2ReHGIF/view?usp=sharing', yandex: 'https://disk.yandex.ru/d/GSb0cHFyxVUcIw'}
    ],
    ru: {
      status: 'Переведена версия 4.3.1',
      text: ['Только Нацуки! Потому что она явно лучшая девушка.', 'После событий игры вы остаётесь с ней вдвоём. Можно менять её внешний вид, ходить на свидания и разговаривать часами напролёт.']
    },
    en: {
      status: 'Version 4.3.1 translated',
      text: ['Just Natsuki! Because she is clearly the best girl.', 'After the events of the game it is only the two of you. Change her look, go on dates and talk for hours.']
    }
  },
  {
    id: 'nice-day',
    title: 'Nice Day',
    sub: 'TWIX',
    color: '#c24bff',
    img: 'assets/img/nice.png',
    fit: 'logo',
    year: 2022,
    author: 'mousepotatodoesstuff',
    original: 'https://github.com/Dorijan-Cirkveni/TMIWNHANDANHHTHTYVM',
    files: [
      {os: {ru: 'Windows и Linux', en: 'Windows and Linux'}, google: 'https://drive.google.com/file/d/11Gy6054LTg4FAK04ZK5ELTHyn7F9I0xF/view?usp=sharing', yandex: 'https://disk.yandex.ru/d/ppNn6jehapcCgg'},
      {os: 'macOS', google: 'https://drive.google.com/file/d/17RKXsTF1rgEBNiMTq5jVfKPQAZMMGYm9/view?usp=sharing', yandex: 'https://disk.yandex.ru/d/iHRqHOegXl_Ubw'},
      {os: 'Android', google: 'https://drive.google.com/file/d/1NdkBBuDqq_F1l9qDRo5VaAEZBn8Q4ieh/view?usp=sharing', yandex: 'https://disk.yandex.ru/d/j3YgcGORvjlBDQ'}
    ],
    ru: {
      status: 'Переведён полностью',
      full: 'Мод, в котором у Нацуки хороший день и ничего ужасного с ней не происходит, спасибо большое',
      text: ['Это мод, в котором... ну, вы поняли.']
    },
    en: {
      status: 'Fully translated',
      full: 'The Mod In Which Natsuki Has A Nice Day And Nothing Horrible Happens To Her, Thank You Very Much',
      text: ['This is a mod in which... well, you get it.']
    }
  },
  {
    id: 'drift-club',
    title: 'Drift Club',
    color: '#ff5a1f',
    img: 'assets/img/drift.jpg',
    fit: 'cover',
    year: 2022,
    author: 'ZabelekPL',
    original: 'https://www.reddit.com/r/DDLCMods/comments/kvehx4/drift_club_mod_episode_1_is_ready_to_download/',
    sub: {ru: '3 эпизода', en: '3 episodes'},
    episodes: [
      {files: [
        {os: {ru: 'Windows и Linux', en: 'Windows and Linux'}, google: 'https://drive.google.com/file/d/1uL8veO5FA8TSCH7fzozsa50k6UO2dg3m/view?usp=sharing', yandex: 'https://yadi.sk/d/VQDJ1q0zsxsOUQ'},
        {os: 'macOS', google: 'https://drive.google.com/file/d/1D9-lOHPNlCPtQRLb201RgDVoaspvxsr_/view?usp=sharing', yandex: 'https://yadi.sk/d/AaugLF3xWxA3Fg'},
        {os: 'Android', google: 'https://drive.google.com/file/d/1Bnu4G0CXG5qlYAuMCz_cTG09ajK--dwL/view?usp=sharing', yandex: 'https://yadi.sk/d/VceO6IMHzNLCyQ'}
      ]},
      {later: true},
      {later: true}
    ],
    ru: {
      status: 'Переведён первый эпизод из трёх',
      text: ['Октябрь 2018 года. Летавилль, городок в горах, известен любительскими автогонками.', 'Ходят слухи о происшествии на военном объекте: ночью кто-то видел яркую вспышку. Начальство молчит.']
    },
    en: {
      status: 'Episode 1 of 3 translated',
      text: ['October 2018. Letaville, a small town in the mountains, is known for its amateur car races.', 'There are rumours about an incident at a military site: someone saw a bright flash at night. Nobody there is explaining anything.']
    }
  },
  {
    id: 'our-castle-walls',
    title: 'Our Castle Walls',
    sub: {ru: 'Стены нашего замка'},
    color: '#8a5cff',
    year: '2027?....',
    author: 'MrZeraTheMant',
    ru: {
      status: 'Первый квартал 2027?....',
      text: ['Моника здесь просто популярная ученица, а Сайори никогда не была подругой детства героя.', 'У главного героя синдром Аспергера. Сайори уговаривает его заглянуть в литературный клуб, и там он и Юри понимают, как они похожи.']
    },
    en: {
      status: 'First quarter of 2027?....',
      text: ['Here Monika is just a popular student, and Sayori was never a childhood friend.', 'The main character has Asperger syndrome. Sayori talks him into visiting the literature club, where he and Yuri find out how alike they are.']
    }
  }
];

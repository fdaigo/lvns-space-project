type EnglishNews = {
  title: string;
  description: string;
  tags: string[];
  paragraphs: string[];
  officialLabel?: string;
  officialUrl?: string;
};

export const newsEn: Record<string, EnglishNews> = {
  '2026-09-12-lvns-space-project-launch': {
    title: 'LVNS SPACE PROJECT launches and official website goes live',
    description: 'LVNS SPACE PROJECT has launched with the publication of its official website.',
    tags: ['Project', 'News'],
    paragraphs: [
      'LVNS SPACE PROJECT has launched, and its official website is now live.',
      'The project uses space as a field for research and development to discover phenomena that cannot be seen on Earth and new engineering beyond the existing trajectory.',
      'From creating research questions to accessing space experiments, building experimental platforms, and turning discoveries into value, LVNS SPACE PROJECT will develop the full research and development process. Activities and updates will be shared on this website.',
    ],
  },
  '2026-09-12-lvns-space-project-release': {
    title: 'Leave a Nest launches LVNS SPACE PROJECT to discover new engineering in space',
    description: 'LVNS SPACE PROJECT launches with SpaceNome Lab and IDDK as operating partners, and a joint smart textile development project with Hasetora Spinning.',
    tags: ['Release', 'Project'],
    paragraphs: [
      'Leave a Nest has formally launched LVNS SPACE PROJECT on Space Day, September 12, 2026. The project uses space as a research field to discover engineering that does not follow the existing trajectory on Earth.',
      'SpaceNome Lab and IDDK will build the foundation for space-use research as operating partners. Hasetora Spinning joins as the first development partner to develop smart textiles that work in the space environment.',
      'The project builds four functions: research theme creation, experiment access infrastructure, equipment development, and value standards creation. These functions connect research questions, space experiments, equipment, evaluation, and implementation in industry.',
      'The project will also advance a space bio-experiment using the Aoba satellite, including observation of microalgae Euglena under microgravity and analysis after sample return. The first-term partner recruitment runs from September 12, 2026 through March 31, 2027.',
    ],
    officialLabel: 'Read the official release',
    officialUrl: 'https://lne.st/2026/09/12/lvns-space/',
  },
  '2026-11-01-daigo-fujita-origin': {
    title: 'An Interview with Daigo Fujita: The Origins of LVNS SPACE PROJECT and Why We Use Space for Earth',
    description: 'From Leave a Nest’s Space Education Project in 2008 to a space laboratory open to all: Daigo Fujita reflects on the roots of LVNS SPACE PROJECT and its purpose on Earth.',
    tags: ['Interview', 'LVNS SPACE PROJECT'],
    paragraphs: [
      'In 2008, Leave a Nest launched the Space Education Project, giving children the chance to grow and study seeds that had spent time aboard the International Space Station (ISS). No one knew exactly how the plants would grow. That uncertainty made the project a genuine research experience for the children.',
      'The initiative was Japan’s first attempt by a private company to use paid space aboard the ISS Japanese Experiment Module, Kibo, for educational purposes. Daigo Fujita helped start the project, bringing Leave a Nest’s belief that the next generation should encounter real research into space.',
      'Children compared space-flown seeds with seeds kept on Earth, while researchers, companies, and other adults became excited participants in the same challenge. Because seeds grow and pass on to the next generation, the work could extend beyond a one-time event; space soybeans, for example, have continued to be cultivated locally and used in products.',
      'The experience created two lasting assets: practical knowledge of the process required to send materials to space, and relationships with companies and young people interested in space, built over more than a decade. As opportunities for private-sector space use have expanded, more people can take part, and new challenges have emerged that can become the basis for new industries.',
      'Fujita’s goal is to create a space laboratory that anyone can use, regardless of age or background. Rather than separating education, research, and industry, the project brings companies and the next generation into the same process of asking questions, conducting research, and applying what they learn.',
      'Space is also a way to better understand Earth. Looking at forests, oceans, and disasters from above can help us address challenges here at home. Fujita sees space as a place where people can discuss the future on equal terms across generations and nations, while also recognizing our responsibility to address issues such as orbital debris, light pollution, and biological contamination.',
      'For Fujita, the purpose of going to space is ultimately “for the sake of Earth.” By conducting research in space and viewing Earth from a new perspective, LVNS SPACE PROJECT aims to create knowledge and technology that support life and a more sustainable future on Earth.',
    ],
  },
  '2026-11-20-outsense-operating-partner': {
    title: 'OUTSENSE Joins LVNS SPACE PROJECT as an Operating Partner',
    description: 'OUTSENSE has joined LVNS SPACE PROJECT as an operating partner.',
    tags: ['Release', 'Partner', 'L-Ventures'],
    paragraphs: [
      'LVNS SPACE PROJECT welcomes OUTSENSE as a new operating partner.',
      'The project aims to build a research environment in space by connecting four approaches: research theme creation, experiment access infrastructure, equipment development, and value standards creation. Together with OUTSENSE, the project will continue advancing its mission to establish a research laboratory in space.',
    ],
    officialLabel: 'Learn about OUTSENSE',
    officialUrl: 'https://ventures.lne.st/ventures/outsense/',
  },
  '2026-11-30-errai-operating-partner': {
    title: 'ERRAI Corporation Joins LVNS SPACE PROJECT as an Operating Partner',
    description: 'ERRAI Corporation has joined LVNS SPACE PROJECT as an operating partner.',
    tags: ['Release', 'Partner'],
    paragraphs: [
      'LVNS SPACE PROJECT welcomes ERRAI Corporation as a new operating partner.',
      'Based in Kyoto, ERRAI develops and provides ETCC, a gamma-ray camera that visualizes gamma rays in a manner analogous to an optical camera. The company identifies space, lunar resource development, and nuclear fusion among its application fields.',
      'As an operating partner, ERRAI joins the planning and operation of the project, helping advance our mission to build a research laboratory in space.',
    ],
    officialLabel: 'Visit ERRAI’s official website',
    officialUrl: 'https://errai.co.jp/',
  },
};

export function getEnglishNews(post: { id: string; data: { title: string; description: string; tags: string[] } }): EnglishNews {
  return newsEn[post.id] ?? {
    title: 'News update',
    description: 'Details for this announcement are not yet available in English.',
    tags: ['News'],
    paragraphs: ['An English translation of this news article is being prepared. Please check back soon.'],
  };
}

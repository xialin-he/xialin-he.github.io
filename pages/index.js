import NextLink from 'next/link'
import {
  Container,
  Heading,
  Box,
  Button,
  List,
  ListItem,
  useColorModeValue,
  chakra,
  Link,
  Badge,
  Text,
  Flex,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel
} from '@chakra-ui/react'
import dynamic from 'next/dynamic'
import { ChevronRightIcon, ExternalLinkIcon } from '@chakra-ui/icons'
import Paragraph from '../components/paragraph'
import VoxelGeoLoader from '../components/voxel-geo-loader'

const LazyVoxelCat = dynamic(() => import('../components/voxel-geo'), {
  ssr: false,
  loading: () => <VoxelGeoLoader />
})
import { BioSection, BioYear } from '../components/bio'
import Layout from '../components/layouts/article'
import Section from '../components/section'
import { PublicationCard } from '../components/publication'
import VisitorTracker from '../components/visitor-tracker'
import {
  IoLogoTwitter,
  IoLogoGithub,
  IoMail,
  IoSchool
} from 'react-icons/io5'

const ProfileImage = chakra('img', {
  shouldForwardProp: prop => ['src', 'alt', 'width', 'height', 'style'].includes(prop)
})

const SocialButton = ({ icon, href, label, colorScheme = 'teal' }) => (
  <Button
    as="a"
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    variant="ghost"
    colorScheme={colorScheme}
    leftIcon={icon}
    size="sm"
  >
    {label}
  </Button>
)

// ===== PUBLICATION DATA =====
const leadAuthorPubs = [
  {
    title: 'Playing to Their Strengths: Matching Task Objectives to Humanoid Motion-Tracker Capabilities',
    authors: '<strong>Xialin He</strong>, Runpei Dong, Wentao Ni, Saurabh Gupta, Ruihan Yang, C. Karen Liu',
    venue: 'arXiv2026',
    thumbnail: '/images/thumbnails/matcha.gif',
    links: {
      arxiv: 'https://arxiv.org/abs/2612.22832',
      website: 'https://matcha-humanoid.github.io/'
    },
    description: 'MATCHA, a scheduler that takes the best of existing pretrained motion trackers: from objective weights stated by a user or an LLM agent, it learns which frozen tracker to run and where in the reference to start, rewinding it when the robot lags.'
  },
  {
    title: 'ULTRA: Unified Multimodal Control for Autonomous Humanoid Whole-Body Loco-Manipulation',
    authors: '<strong>Xialin He</strong>*, Sirui Xu*, Xinyao Li, Runpei Dong, Liuyu Bian, Yu-Xiong Wang, Liang-Yan Gui',
    venue: 'IROS2026 <span style="color:#ff63c3">(Oral)</span>',
    award: '🏆 IROS 2026 Best Paper Award on Mobile Manipulation · Finalist',
    thumbnail: '/images/thumbnails/ultra.gif',
    links: {
      arxiv: 'https://arxiv.org/abs/2603.03279',
      code: 'https://github.com/Sirui-Xu/ULTRA',
      website: 'https://ultrahumanoid.github.io/',
      certificate: '/images/awards/ultra-iros2026-best-paper-finalist.pdf'
    },
    description: 'A unified framework for autonomous humanoid whole-body loco-manipulation combining physics-driven motion retargeting with multimodal control.'
  },
  {
    title: 'ContactMimic: Humanoid Object Interaction via Contact Control',
    authors: 'Xinyao Li*, <strong>Xialin He</strong>*, Runpei Dong, Saurabh Gupta',
    venue: 'CoRL2026<br/><span style="color:#f0a020">🏅 Best Paper Award, Contact &amp; Learning Workshop, IROS 2026</span>',
    thumbnail: '/images/thumbnails/contactmimic.gif',
    links: {
      arxiv: 'https://arxiv.org/abs/2607.08742',
      website: 'https://lixinyao11.github.io/contactmimic-page/',
      certificate: '/images/awards/contactmimic-iros2026-contact-learning-best-paper.jpg'
    },
    description: 'A learning framework that tracks explicit part-level binary contact commands alongside keypoint trajectories, decoupling contact behavior from keypoint geometry for precise and controllable humanoid-object interaction.'
  },
  {
    title: 'Learning Getting-Up Policies for Real-World Humanoid Robots',
    authors: '<strong>Xialin He</strong>*, Runpei Dong*, Zixuan Chen, Saurabh Gupta',
    venue: 'RSS2025',
    thumbnail: '/images/thumbnails/getup.gif',
    links: {
      arxiv: 'https://arxiv.org/abs/2502.12152',
      website: 'https://humanoid-getup.github.io/',
      video: 'https://www.youtube.com/watch?v=NPMUlf9soL0&t=5s'
    },
    description: 'A learning framework for humanoid fall recovery with two-stage training: discovering getting-up trajectories, then refining them for smoothness and robustness.'
  },
  {
    title: 'Learning Smooth Humanoid Locomotion through Lipschitz-Constrained Policies',
    authors: 'Zixuan Chen*, <strong>Xialin He*</strong>, Yen-Jen Wang*, Qiayuan Liao, Yanjie Ze, Zhongyu Li, S. Shankar Sastry, Jiajun Wu, Koushil Sreenath, Saurabh Gupta, Xue Bin Peng',
    venue: 'IROS2025 <span style="color:#ff63c3">(Oral)</span>',
    thumbnail: '/images/thumbnails/lcp.gif',
    links: {
      arxiv: 'https://arxiv.org/abs/2410.11825',
      code: 'https://github.com/zixuan417/smooth-humanoid-locomotion',
      website: 'https://lipschitz-constrained-policy.github.io/',
      video: 'https://www.youtube.com/watch?v=4mJCFZ--0sc'
    },
    description: 'Lipschitz-Constrained Policies (LCP) for smooth locomotion in legged robots, eliminating non-differentiable smoothing techniques.'
  },
  {
    title: 'OmniH2O: Universal and Dexterous Human-to-Humanoid Whole-Body Teleoperation and Learning',
    authors: 'Tairan He*, Zhengyi Luo*, <strong>Xialin He</strong>*, Wenli Xiao, Chong Zhang, Weinan Zhang, Kris Kitani, Changliu Liu, Guanya Shi',
    venue: 'CoRL2024',
    thumbnail: '/images/thumbnails/Preview-OmniH2O-GIF2M.gif',
    links: {
      arxiv: 'https://arxiv.org/abs/2406.08858',
      website: 'https://omni.human2humanoid.com/',
      dataset: 'https://cmu.app.box.com/s/kmayzq5ax2rxvwn97s0hzz0aq5vws9io',
      video: 'https://www.youtube.com/watch?v=ofgxZHv0GMk'
    },
    description: 'A learning-based system for whole-body humanoid teleoperation and autonomy using kinematic pose as a universal control interface.'
  },
  {
    title: 'Visual Manipulation with Legs',
    authors: '<strong>Xialin He</strong>*, Chengjing Yuan*, Wenxuan Zhou, Ruihan Yang, David Held, Xiaolong Wang',
    venue: 'CoRL2024',
    thumbnail: '/images/thumbnails/legmani.gif',
    links: {
      arxiv: 'https://arxiv.org/abs/2410.11345',
      website: 'https://legged-manipulation.github.io/',
      video: 'https://www.youtube.com/watch?v=Sl7xuA4GEpA'
    },
    description: 'A system that enables quadruped robots to manipulate objects with legs using reinforcement learning and point cloud observations.'
  }
]

const otherPubs = [
  {
    title: 'HERO: Learning Humanoid End-Effector Control for Visual Whole-Body Open-Vocabulary Object Grasping',
    authors: 'Runpei Dong*, Ziyan Li*, Arjun Gupta, <strong>Xialin He</strong>, Saurabh Gupta',
    venue: 'CoRL2026',
    thumbnail: '/images/thumbnails/hero_poster.gif',
    links: {
      arxiv: 'https://arxiv.org/abs/2602.16705',
      website: 'https://hero-humanoid.github.io/'
    },
    description: 'HERO enables visual loco-manipulation of arbitrary objects with humanoid robots.'
  },
  {
    title: 'InterPrior: Scaling Generative Control for Physics-Based Human-Object Interactions',
    authors: 'Sirui Xu, Samuel Schulter, Morteza Ziyadi, <strong>Xialin He</strong>, Xiaohan Fei, Yu-Xiong Wang, Liang-Yan Gui',
    venue: 'CVPR2026 <span style="color:#ff63c3">(Highlight)</span><br/><span style="color:#f0a020">🏅 Best Poster Award, Interactive Physical AI Workshop</span>',
    thumbnail: '/images/thumbnails/interprior.gif',
    links: {
      arxiv: 'https://arxiv.org/abs/2602.06035',
      website: 'https://sirui-xu.github.io/InterPrior/'
    },
    description: 'A scalable generative controller for humanoid human-object interactions via large-scale imitation distillation.'
  },
  {
    title: 'SoFar: Language-Grounded Orientation Bridges Spatial Reasoning and Object Manipulation',
    authors: 'Zekun Qi*, Wenyao Zhang*, Yufei Ding*, Runpei Dong, Xinqiang Yu, Jingwen Li, Lingyun Xu, Baoyu Li, <strong>Xialin He</strong>, Guofan Fan, Jiazhao Zhang, Jiawei He, Jiayuan Gu, Xin Jin, Kaisheng Ma, Zhizheng Zhang, He Wang, Li Yi',
    venue: 'NeurIPS2025 <span style="color:#ff63c3">(Spotlight)</span>',
    thumbnail: '/images/thumbnails/sofar.gif',
    links: {
      arxiv: 'https://arxiv.org/abs/2502.13143',
      code: 'https://github.com/qizekun/SoFar',
      website: 'https://qizekun.github.io/sofar/',
      video: 'https://www.youtube.com/watch?v=RRKEABZzbwA&feature=youtu.be'
    },
    description: 'Semantic orientation using natural language to describe object orientations for improved robotic manipulation.'
  },
  {
    title: 'AlphaOne: Reasoning Models Thinking Slow and Fast at Test Time',
    authors: 'Junyu Zhang*, Runpei Dong*, Han Wang, Xuying Ning, Haoran Geng, Peihao Li, <strong>Xialin He</strong>, Yutong Bai, Jitendra Malik, Saurabh Gupta, Huan Zhang',
    venue: 'EMNLP2025',
    thumbnail: '/images/thumbnails/alphaone.png',
    links: {
      arxiv: 'https://arxiv.org/abs/2505.24863',
      code: 'https://github.com/ASTRAL-Group/AlphaOne',
      website: 'https://alphaone-project.github.io/'
    },
    description: 'A test-time framework that controls reasoning speed of large models using a universal alpha parameter.'
  },
  {
    title: 'Generalizable Humanoid Manipulation with 3D Diffusion Policies',
    authors: 'Yanjie Ze, Zixuan Chen, Wenhao Wang, Tianyi Chen, <strong>Xialin He</strong>, Ying Yuan, Xue Bin Peng, Jiajun Wu',
    venue: 'IROS2025 <span style="color:#ff63c3">(Oral)</span>',
    thumbnail: '/images/thumbnails/idp3.gif',
    links: {
      arxiv: 'https://arxiv.org/abs/2410.10803',
      code: 'https://github.com/YanjieZe/Improved-3D-Diffusion-Policy',
      website: 'https://humanoid-manipulation.github.io/',
      video: 'https://www.youtube.com/watch?v=6H2MkMetmFk'
    },
    description: 'Improved 3D Diffusion Policy (iDP3) enables humanoid robots to perform autonomous tasks using egocentric 3D visual representations.'
  },
  {
    title: 'Sim-to-Real Transfer for Quadrupedal Locomotion via Terrain Transformer',
    authors: 'Hang Lai, Weinan Zhang, <strong>Xialin He</strong>, Chen Yu, Zheng Tian, Yong Yu, Jun Wang',
    venue: 'ICRA2023',
    thumbnail: '/images/thumbnails/TERT.png',
    links: {
      arxiv: 'https://arxiv.org/abs/2212.07740',
      code: 'https://www.dropbox.com/s/hima06k5i4k0mty/TERT.zip?dl=0',
      website: 'https://terrain-transformer.github.io/'
    },
    description: 'Terrain Transformer (TERT) leverages Transformer for quadrupedal locomotion over multiple terrains.'
  }
]

// ===== NEWS DATA (newest first) =====
const news = [
  {
    date: 'Oct 2026',
    html:
      '🏅 <strong>ContactMimic</strong> won the <strong>Best Paper Award</strong> at the Contact &amp; Learning Workshop, IROS 2026.'
  },
  {
    date: 'Sep 2026',
    html:
      '🏆 <strong>ULTRA</strong> named a <strong>Finalist</strong> for the IROS 2026 Best Paper Award on Mobile Manipulation.'
  },
  {
    date: 'Sep 2026',
    html:
      '<strong>ContactMimic</strong> and <strong>HERO</strong> accepted to <strong>CoRL 2026</strong>.'
  },
  {
    date: 'Jun 2026',
    html:
      '🏅 <strong>InterPrior</strong> won the <strong>Best Poster Award</strong> at the Interactive Physical AI Workshop, CVPR 2026.'
  },
  {
    date: 'Jun 2026',
    html: '<strong>ULTRA</strong> accepted to <strong>IROS 2026</strong> as an Oral.'
  },
  {
    date: 'Apr 2026',
    html: '<strong>InterPrior</strong> selected as a <strong>CVPR 2026 Highlight</strong>.'
  },
  {
    date: 'Sep 2025',
    html: '<strong>SoFar</strong> accepted to <strong>NeurIPS 2025</strong> as a Spotlight.'
  },
  {
    date: 'Aug 2025',
    html: '<strong>AlphaOne</strong> accepted to <strong>EMNLP 2025</strong>.'
  },
  {
    date: 'Jun 2025',
    html:
      '<strong>LCP</strong> and <strong>iDP3</strong> accepted to <strong>IROS 2025</strong> as Orals.'
  },
  {
    date: 'Apr 2025',
    html:
      '<strong>Learning Getting-Up Policies</strong> accepted to <strong>RSS 2025</strong>.'
  },
  {
    date: 'Sep 2024',
    html:
      '<strong>OmniH2O</strong> and <strong>Visual Manipulation with Legs</strong> accepted to <strong>CoRL 2024</strong>.'
  },
  {
    date: 'Aug 2024',
    html: 'Started my Ph.D. in Computer Science at <strong>UIUC</strong>.'
  }
]

const Page = () => {
  const newsBorder = useColorModeValue('gray.200', 'whiteAlpha.200')
  const newsBg = useColorModeValue('whiteAlpha.500', 'whiteAlpha.100')
  const newsScrollThumb = useColorModeValue('#cbd5e0', '#4a5568')
  const newsDateColor = useColorModeValue('teal.600', 'teal.300')
  const newsTextColor = useColorModeValue('gray.700', 'gray.300')

  return (
    <Layout title="Home">
      <Container maxW="container.md">
        {/* ===== HERO SECTION ===== */}
        <Section delay={0.1}>
          <Box display={{ md: 'flex' }} mt={6}>
            <Box flexGrow={1}>
              <Heading as="h2" variant="page-title" fontSize={36} fontWeight={700}>
                Xialin He
              </Heading>
              <Text fontSize="lg" color={useColorModeValue('gray.600', 'gray.400')}>
                何夏麟
              </Text>
              <Text mt={1} fontSize="sm" color={useColorModeValue('gray.500', 'gray.500')}>
                Ph.D. Student in Computer Science @ UIUC
              </Text>
              <Flex wrap="wrap" gap={2} mt={3}>
                <SocialButton
                  icon={<IoMail />}
                  href="mailto:mulinjiu1129@gmail.com"
                  label="Email"
                />
                <SocialButton
                  icon={<IoLogoGithub />}
                  href="https://github.com/mulinjiu"
                  label="GitHub"
                />
                <SocialButton
                  icon={<IoSchool />}
                  href="https://scholar.google.com/citations?user=-oy5DaIAAAAJ&"
                  label="Scholar"
                />
                <SocialButton
                  icon={<IoLogoTwitter />}
                  href="https://x.com/Xialin_He"
                  label="Twitter"
                />
              </Flex>
            </Box>
            <Box
              flexShrink={0}
              mt={{ base: 4, md: 0 }}
              ml={{ md: 6 }}
              textAlign="center"
            >
              <Box
                borderColor={useColorModeValue('gray.300', 'whiteAlpha.400')}
                borderWidth={3}
                borderStyle="solid"
                w={{ base: '180px', md: '240px', lg: '264px' }}
                h={{ base: '180px', md: '240px', lg: '264px' }}
                display="inline-block"
                borderRadius="full"
                overflow="hidden"
                position="relative"
                role="group"
              >
                <ProfileImage
                  src="/images/profile-main.jpg"
                  alt="Profile photo"
                  width="900"
                  height="1200"
                  style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                />
                {/* Second photo fades in over the first on hover */}
                <ProfileImage
                  src="/images/profile-hover.jpg"
                  alt=""
                  width="1200"
                  height="1200"
                  position="absolute"
                  top={0}
                  left={0}
                  opacity={0}
                  transition="opacity 0.4s ease-in-out"
                  _groupHover={{ opacity: 1 }}
                  style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                />
              </Box>
            </Box>
          </Box>
        </Section>

        {/* ===== 3D CAT ===== */}
        <Box
          w={{ base: '300px', md: '380px', lg: '480px' }}
          h={{ base: '300px', md: '380px', lg: '480px' }}
          mt={{ base: -40, md: -60, lg: -72 }}
          mb={{ base: -16, md: -28, lg: -36 }}
          left={{ base: '50%', md: '35%' }}
          transform="translateX(-50%)"
          position="relative"
          zIndex={0}
          pointerEvents="none"
        >
          <LazyVoxelCat />
        </Box>

        {/* ===== BIO ===== */}
        <Section delay={0.2}>
          <Heading as="h3" variant="section-title" fontSize={20}>
            About
          </Heading>
          <Paragraph>
            I&apos;m a 3rd year Ph.D. student in Computer Science at{' '}
            <Link href="https://illinois.edu/" target="_blank">
              University of Illinois Urbana-Champaign
            </Link>{' '}
            supervised by Prof.{' '}
            <Link href="https://saurabhg.web.illinois.edu/" target="_blank">
              Saurabh Gupta
            </Link>
            .
          </Paragraph>
          <Paragraph>
            Before that, I earned my bachelor degree at{' '}
            <Link href="https://acm.sjtu.edu.cn/home" target="_blank">
              ACM Honors Class
            </Link>
            ,{' '}
            <Link href="https://en.sjtu.edu.cn/" target="_blank">
              Shanghai Jiao Tong University
            </Link>{' '}
            and I was privileged to delve into the application of Reinforcement
            Learning in Quadruped Robot&apos;s locomotion while collaborating with
            the{' '}
            <Link href="https://apex.sjtu.edu.cn/" target="_blank">
              SJTU APEX lab
            </Link>{' '}
            under the guidance of Prof.{' '}
            <Link href="http://wnzhang.net/" target="_blank">
              Weinan Zhang
            </Link>
            .
          </Paragraph>
          <Paragraph>
            During my senior year, I was fortunate to work with Prof.{' '}
            <Link href="https://xiaolonw.github.io/" target="_blank">
              Xiaolong Wang
            </Link>{' '}
            at UCSD Wang Lab as a research intern. During my time there, I also
            had the opportunity to collaborate closely with Prof.{' '}
            <Link href="https://davheld.github.io/" target="_blank">
              David Held
            </Link>
            .
          </Paragraph>
          <Paragraph>
            My research interests lie in{' '}
            <strong>Reinforcement Learning</strong>,{' '}
            <strong>Robot Learning</strong>,{' '}
            <strong>Computer Vision</strong> and{' '}
            <strong>Control Theory</strong>.
          </Paragraph>
          <Text mt={4} fontSize="sm" color={useColorModeValue('gray.600', 'gray.400')}>
            If you are interested in my work, feel free to contact me for
            further discussions or potential collaborations.
          </Text>
        </Section>

        {/* ===== NEWS ===== */}
        <Section delay={0.3}>
          <Heading as="h3" variant="section-title" fontSize={20}>
            News
          </Heading>
          <Box
            mt={2}
            maxH="220px"
            overflowY="auto"
            borderWidth="1px"
            borderColor={newsBorder}
            borderRadius="lg"
            bg={newsBg}
            px={4}
            py={3}
            sx={{
              '&::-webkit-scrollbar': { width: '6px' },
              '&::-webkit-scrollbar-track': { background: 'transparent' },
              '&::-webkit-scrollbar-thumb': {
                background: newsScrollThumb,
                borderRadius: '3px'
              }
            }}
          >
            {news.map((item, i) => (
              <Flex
                key={i}
                gap={3}
                align="baseline"
                mb={i === news.length - 1 ? 0 : 2.5}
              >
                <Text
                  as="span"
                  flexShrink={0}
                  minW="70px"
                  fontSize="xs"
                  fontWeight={600}
                  color={newsDateColor}
                >
                  {item.date}
                </Text>
                <Text
                  as="span"
                  fontSize="sm"
                  color={newsTextColor}
                  dangerouslySetInnerHTML={{ __html: item.html }}
                />
              </Flex>
            ))}
          </Box>
        </Section>

        {/* ===== PUBLICATIONS ===== */}
        <Section delay={0.4}>
          <Tabs variant="soft-rounded" colorScheme="green" mt={4}>
            <TabList mb={4}>
              <Tab fontSize="sm">Lead Author</Tab>
              <Tab fontSize="sm">Collaborations</Tab>
            </TabList>
            <TabPanels>
              <TabPanel p={0}>
                {leadAuthorPubs.map((pub, i) => (
                  <PublicationCard key={i} {...pub} />
                ))}
              </TabPanel>
              <TabPanel p={0}>
                {otherPubs.map((pub, i) => (
                  <PublicationCard key={i} {...pub} />
                ))}
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Section>

        {/* ===== EDUCATION ===== */}
        <Section delay={0.5}>
          <Heading as="h3" variant="section-title" fontSize={20}>
            Education
          </Heading>
          <BioSection>
            <BioYear>2024 -</BioYear>
            Ph.D. in Computer Science,{' '}
            <Link href="https://illinois.edu/" target="_blank">
              University of Illinois Urbana-Champaign
            </Link>
          </BioSection>
          <BioSection>
            <BioYear>2020 - 2024</BioYear>
            B.S. in Computer Science (ACM Honors Class),{' '}
            <Link href="https://en.sjtu.edu.cn/" target="_blank">
              Shanghai Jiao Tong University
            </Link>
          </BioSection>
        </Section>

        <VisitorTracker />
      </Container>
    </Layout>
  )
}

export default Page

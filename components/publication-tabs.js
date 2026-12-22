import { Tabs, TabList, TabPanels, Tab, TabPanel, useBreakpointValue } from '@chakra-ui/react'
import { PublicationCard } from './publication'
import { selectedPapers, papersByDate } from '../lib/publications'

const views = [
  { label: 'Show Selected', papers: selectedPapers },
  { label: 'Show by Date', papers: papersByDate, showDate: true }
]

export default function PublicationTabs({ page = false }) {
  const Heading = page ? 'h1' : 'h2'
  const orientation = useBreakpointValue({ base: 'horizontal', lg: 'vertical' })
  return (
    <Tabs className="publication-tabs" variant="unstyled" orientation={orientation} isLazy lazyBehavior="keepMounted">
      <div className="publication-index">
        <div className="section-heading"><Heading id="publications-title">Publications</Heading><span lang="zh">论著</span></div>
        <TabList className="paper-tab-list" aria-label="Publication views">
          {views.map(({ label, papers }) => (
            <Tab key={label}>{label} <small>{papers.length}</small></Tab>
          ))}
        </TabList>
        <a className="index-art" href="https://commons.wikimedia.org/wiki/File:Angler_on_a_Wintry_Lake,_by_Ma_Yuan,_1195.jpg" target="_blank" rel="noopener noreferrer"
          aria-label="View Angler on a Wintry Lake, attributed to Ma Yuan" title="寒江独钓图 · Angler on a Wintry Lake" />
      </div>
      <TabPanels>
        {views.map(({ label, papers, showDate }) => (
          <TabPanel key={label} p={0}>
            {papers.map(pub => (
              <PublicationCard
                key={pub.title}
                {...pub}
                showDate={showDate}
                authors={(page && pub.shortAuthors) || pub.authors}
                description={(page && pub.shortDescription) || pub.description}
              />
            ))}
          </TabPanel>
        ))}
      </TabPanels>
    </Tabs>
  )
}

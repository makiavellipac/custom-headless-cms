import data from './data/data.json'
import PageBuilder from './components/PageBuilder'

export default function App() {
  return (
    <main>
      <PageBuilder blocks={data} />
    </main>
  )
}

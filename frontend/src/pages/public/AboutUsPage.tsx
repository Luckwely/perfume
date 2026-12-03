import Header from '../../components/public/about/header/header'
import Value from '../../components/public/about/value/value'
import Story from '../../components/public/about/story/story'
import Statistique from '../../components/public/about/stat/statistique'
import Craft from '../../components/public/about/craft/craftsmanship'
import Testimonial from '../../components/public/testimonial/testimonial'

export default function AboutUsPage() {
  return (
    <main>
        <Header />
        <Value />
        <Story />
        <Statistique />
        <Craft />
        <Testimonial />
    </main>
  )
}

import page from './data/page.json';
import RenderContent from './components/renderContent';
import ContentAdvisor from "./components/ContentAdvisor";

export default function App() {

  return (

    <div>

      <h1>
        {page.metadata.title}
      </h1>

      {
        page.content.map(
          (item, index) => (

            <RenderContent
              key={index}
              item={item}
            />

          )
        )
      }
    <ContentAdvisor />
    </div>

  );
}
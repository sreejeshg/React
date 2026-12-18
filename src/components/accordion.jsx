export default function Accordion({
    items,
  }) {
  
    return (
      <div>
  
        {
          items.map(
            (item, index) => (
  
              <details
                key={index}
              >
                <summary>
                  {
                    item.title.text
                  }
                </summary>
  
                <div
                  dangerouslySetInnerHTML={{
                    __html:
                      item.content.html,
                  }}
                />
  
              </details>
  
            )
          )
        }
  
      </div>
    );
  }
import {
    useState,
  } from 'react';
  
  export default function Tabs({
    items,
  }) {
  
    const [
      active,
      setActive,
    ] =
      useState(0);
  
    return (
  
      <div>
  
        <div>
  
          {items.map(
            (
              item,
              index
            ) => (
  
              <button
                key={index}
                onClick={() =>
                  setActive(
                    index
                  )
                }
              >
  
                {
                  item.title.text
                }
  
              </button>
  
            )
          )}
  
        </div>
  
        <div
          dangerouslySetInnerHTML={{
            __html:
              items[
                active
              ].content.html,
          }}
        />
  
      </div>
  
    );
  }
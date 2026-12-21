import React from 'react';

export default function ContentRenderer({
  item,
}) {

  switch (item.type) {

    case 'heading':

      return React.createElement(
        item.tag.toLowerCase(),
        {},
        item.text
      );

    case 'richtext':

      return (
        <div
          dangerouslySetInnerHTML={{
            __html: item.html,
          }}
        />
      );


      return null;
  }
}
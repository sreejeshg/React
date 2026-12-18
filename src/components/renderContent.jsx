import React from 'react';
import Accordion from './Accordion';
import Carousel from './Carousel';
import Tabs from './tabs.jsx';
import LubricantTabs from './lubricantsTab.jsx';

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

    case 'accordion':

      return (
        <Accordion
          items={item.items}
        />
      );

    case 'carousel':

      return (
        <Carousel
          slides={item.slides}
        />
      );

    case 'tabs':

      return (
        <Tabs
          items={item.items}
        />
      );
      case 'lubricant':

      return (
        <LubricantTabs
          items={item.items}
        />
      );

    default:

      return null;
  }
}
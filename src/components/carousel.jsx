export default function Carousel({
    slides,
  }) {
  
    return (
  
      <div>
  
        {
          slides.map(
            (
              slide,
              index
            ) => (
  
              <div
                key={index}
              >
  
                <img
                  src={
                    slide.image
                  }
                  alt={
                    slide.alt
                  }
                />
  
                <h3>
                  {
                    slide.title
                  }
                </h3>
  
              </div>
  
            )
          )
        }
  
      </div>
    );
  }
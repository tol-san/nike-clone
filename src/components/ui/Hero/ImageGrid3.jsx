import image3 from "../../../assets/home/nike-just-do-it-3.avif";

import image4 from "../../../assets/home/nike-just-do-it-4.avif";
import image5 from "../../../assets/home/nike-just-do-it-5.avif";
import Container from "../../layout/Container";

import TextOnImage from "../TextOnImage";

const ImageGrid3 = () => {
  return (
    <Container>
      {" "}
      <div className="flex md:grid md:grid-cols-3 gap-3 overflow-x-auto md:overflow-visible snap-x snap-mandatory">
        <div className="relative flex-none w-9/12 md:w-auto snap-start">
          <img
            src={image3}
            alt="Image 1"
            className="block w-full h-full object-cover"
          />
          <TextOnImage btn="shop football" />
        </div>
        <div className="relative flex-none w-9/12 md:w-auto snap-start">
          <img
            src={image4}
            alt="Image 2"
            className="block w-full h-full object-cover"
          />
          <TextOnImage btn="shop soccer" />
        </div>

        <div className="relative flex-none w-9/12 md:w-auto snap-start">
          <img
            src={image5}
            alt="Image 3"
            className="block w-full h-full object-cover"
          />
          <TextOnImage btn="shop basketball" />
        </div>
      </div>
    </Container>
  );
};

export default ImageGrid3;

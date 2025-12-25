import image3 from '../../assets/home/nike-just-do-it-3.avif'
import image4 from '../../assets/home/nike-just-do-it-4.avif'
import image5 from '../../assets/home/nike-just-do-it-5.avif'

import TextOnImage from "../ui/TextOnImage";

const ImageGrid3 = () => {
  return (
    <div className="grid grid-cols-3 gap-3 mx-12">
      <div className=" relative ">
        <img src={image3} alt="Image 1" className=" block w-full h-full" />
        <TextOnImage
          btn="shop football"
        />
      </div>
      <div className=" relative ">
        <img src={image4} alt="Image 1" className=" block w-full h-full" />
        <TextOnImage
          btn="shop soccer"
        />
      </div>

      <div className=" relative ">
        <img src={image5} alt="Image 1" className=" block w-full h-full" />
        <TextOnImage
          btn="shop basketball"
        />
      </div>
    </div>
  );
}

export default ImageGrid3
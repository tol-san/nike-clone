import image1 from '../../../assets/home/nike-just-do-it-1.avif'
import image2 from '../../../assets/home/nike-just-do-it-2.avif'
import TextOnImage from '../TextOnImage'
const ImageGrid2 = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 mb-17">
      <div className=" relative ">
        <img src={image1} alt="Image 1" className=" block w-full h-full" />
        <TextOnImage
          title="Jutta's Picks"
          description="Jutta Leerdam in NikeSSiMS"
          btn="shop"
        />
      </div>
      <div className=" relative ">
        <img src={image2} alt="Image 1" className=" block w-full h-full" />
        <TextOnImage
          title="every jersey tells a story"
          description="NBA 2025-26 City Edition"
          btn="shop"
        />
      </div>
    </div>
  );
}

export default ImageGrid2
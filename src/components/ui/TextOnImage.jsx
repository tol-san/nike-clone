import Button from './Button'

const TextOnImage = ({ title, description, btn}) => {
  return (
    <div className=" absolute z-20 l bottom-14 space-y-1 left-14  ">
      <p className='text-white text-lg font-medium'>{description}</p>
      <h2 className=" capitalize text-white text-2xl font-medium">{title}</h2>
      {btn && <Button>{btn}</Button>}
    </div>
  );
};

export default TextOnImage
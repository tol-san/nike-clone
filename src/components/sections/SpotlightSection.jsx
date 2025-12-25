
const SpotlightSection = ({data}) => {
  return (
    <section>
      <h1 className=" uppercase">SPOTLIGHT</h1>
      <p>
        Classic silhouettes and cutting-edge innovation to build your game from
        the ground up.
      </p>
      <ul>
        {data.map(m => (
          
            <li key={m.id}>
              <a href="">
                <img src={m.imageUrl} alt={m.name} />
                <p>{m.name}</p>
              </a>
            </li>
          
        ))}
      </ul>
    </section>
  );
}

export default SpotlightSection
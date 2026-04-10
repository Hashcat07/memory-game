export default function Card({ data, handleClick }) {
  return (
    <div onClick={()=>handleClick(data.id)} className="card">
      <img src={data.image} alt={data.name} />
      <p>{data.name.toUpperCase()}</p>
    </div>
  );
}
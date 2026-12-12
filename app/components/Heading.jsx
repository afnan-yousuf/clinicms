export default function Heading({a,b,c}) {
  return (
    <>
      <h1 className="text-xl">{a}</h1>
      <p className={c}>{b}</p>
    </>
  );
}

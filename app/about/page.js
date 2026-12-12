import Heading from "../components/Heading";
import Product from "../components/Product";

export default function About() {
  let year = "2026";
  return (
    <>
      <div>
        <h1 className="text-4xl text-blue-300">About page</h1>
        <p>This page is for visitors from Computer</p>
        <div className="w-50 border h-50">
          <Heading a="Xloop" c="text-red-500" b="Software Company" />
        </div>

        <div className="flex justify-between">
          <Product
            pname="Bata r4"
            pdetail="This is Bata shoe"
            pimage="/shoe.jfif"
          />

          <Product
            pname="Bata r4"
            pdetail="This is Bata shoe"
            pimage="/shoe.jfif"
          />

          <Product
            pname="Raju"
            pdetail="This is Bata shoe"
            pimage="/globe.svg"
          />
        </div>
      </div>

      {/* main div ending */}
    </>
  );
}

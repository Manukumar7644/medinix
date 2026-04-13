import React from "react";
import { assets } from "../assets/assets";

const About = () => {
  return (
    <div>
      <div className="text-center text-2xl pt-10 text-gray-500">
        <p>
          ABOUT <span className="text-gray-700 font-medium">US</span>
        </p>
      </div>

      <div className="my-10 flex flex-col md:flex-row gap-12">
        <img
          className="w-full md:max-w-[360px]"
          src={assets.about_image}
          alt=""
        />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600">
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            Consequuntur a nisi voluptate dolorum tempore quam aut enim deleniti
            eius eaque! Lorem ipsum dolor sit amet consectetur, adipisicing
            elit. Doloribus voluptatibus doloremque animi delectus ipsa, illo
            officiis? Accusantium autem temporibus corporis perferendis aut,
            ullam magnam illo tenetur. Exercitationem ratione ea saepe?
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aspernatur
            quos beatae possimus. Harum dolorum laboriosam at quisquam ea,
            doloribus quibusdam. Lorem ipsum, dolor sit amet consectetur
            adipisicing elit. Provident quo optio explicabo maxime distinctio.
            Quasi qui inventore corrupti natus aspernatur, magnam, doloribus
            obcaecati voluptatem eos illo porro est quod voluptatum.
          </p>
          <b className="text-gray-800">Our Vision</b>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Numquam
            vel magni praesentium dicta voluptates cumque earum ipsa error
            commodi cum. Lorem ipsum dolor sit, amet consectetur adipisicing
            elit. Dolore, quo molestiae nesciunt ipsum maiores sunt vel aliquam
            eum labore iusto, earum optio voluptates! Accusamus ad eius commodi
            aliquam asperiores modi!
          </p>
        </div>
      </div>

      <div className="text-xl my-4">
        <p>
          WHY <span className="text-gray-700 font-semibold">CHOOSE US</span>
        </p>
      </div>

      <div className="flex flex-col md:flex-row mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer">
          <b>Efficiency:</b>
          <p>
            Streamlined appointment scheduling that fits into your busy
            lifestyle.
          </p>
        </div>

        <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer">
          <b>Convenience:</b>
          <p>
            Access to a ntework of trusted healthcare profissionals in your
            area.
          </p>
        </div>

        <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer">
          <b>Personlization:</b>
          <p>
            Tailored recommendations and reminders to help you stay on top of
            your health.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;

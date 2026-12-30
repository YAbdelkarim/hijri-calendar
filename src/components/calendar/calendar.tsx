// SPDX-License-Identifier: LicenseRef-MITNC-1.1
// Rights-Reserved: TDM reserved under EU 2019/790 Art. 4(3), subject to LICENSE
import Day from "./_components/day";

export default function Calendar() {
  return (
    <section
      className="border-y-gray-300 border-x-transparent border rounded-3xl  h-110 w-[104%] 
      translate-x-[-2%] bg-linear-to-b from-gray-100 to-white
      grid grid-cols-7 grid-rows-6 py-6 px-3"
    >
      <Day value="S" day="Sunday" />
      <Day value="M" day="Monday" />
      <Day value="T" day="Tuesday" />
      <Day value="W" day="Wednesday" />
      <Day value="T" day="Thursday" />
      <Day value="F" day="Friday" />
      <Day value="S" day="Saturday" />
      {Array.from({ length: 35 }, (_, i) => (
        <Day key={i} value={i.toString()} />
      ))}
    </section>
  );
}

// SPDX-License-Identifier: LicenseRef-MITNC-1.1
// Rights-Reserved: TDM reserved under EU 2019/790 Art. 4(3), subject to LICENSE
export default function Day({ value, day }: { value: string; day?: string }) {
  if (day) {
    return (
      <div
        className="rounded-xl h-10 w-11 flex justify-center align-middle text-center content-center
        border py-1 select-none bg-[#879] text-white font-bold border-transparent"
      >
        {value}
      </div>
    );
  }
  return (
    <div
      className="rounded-xl h-14 w-11 flex flex-col
      border hover:cursor-pointer hover:from-gray-100 hover:to-gray-300 hover:bg-linear-to-br hover:text-black
      select-none"
    >
      <div className="flex flex-row justify-between px-1">
        <span className="font-semibold">{value}</span>
        <span className="text-[0.8rem] text-right align-">{value}</span>
      </div>
      <div id="day-title" className="flex flex-row"></div>
    </div>
  );
}

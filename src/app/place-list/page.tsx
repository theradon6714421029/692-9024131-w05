// app/place-list/page.tsx
import React from "react";
import PlaceCard, { Place } from "../Components/PlaceCard";

const places: Place[] = [
  {
    id: 1,
    name: "วัดพระแก้ว (วัดพระศรีรัตนศาสดาราม), กรุงเทพฯ",
    description:
      "หนึ่งในวัดที่สำคัญที่สุดของประเทศไทย อยู่ในพระบรมมหาราชวัง โดดเด่นด้วยสถาปัตยกรรมอันวิจิตรและพระแก้วมรกตอันศักดิ์สิทธิ์",
    imageUrl:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "ดอยอินทนนท์, เชียงใหม่",
    description:
      "ยอดเขาที่สูงที่สุดในประเทศไทย อากาศเย็นตลอดปี มีจุดชมทะเลหมอก เส้นทางเดินป่า และพระมหาธาตุนภเมทนีดล-นภพลภูมิสิริ",
    imageUrl:
      "https://images.unsplash.com/photo-1548712414-0ca918d127e1?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "อ่าวมาหยา, กระบี่",
    description:
      "อ่าวชื่อดังบนเกาะพีพีเล น้ำทะเลสีฟ้าใสและหาดทรายขาวละเอียด ล้อมรอบด้วยภูเขาหินปูน เหมาะแก่การดำน้ำและพักผ่อนริมชายหาด",
    imageUrl:
      "https://images.unsplash.com/photo-1519121785383-3229633bb75b?auto=format&fit=crop&w=900&q=80",
  },
];


export default function HomePage() {
  return (
    <main
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "24px",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "24px" }}>
        สถานที่ท่องเที่ยวแนะนำในประเทศไทย
      </h1>


      {places.map((place) => (
        <PlaceCard key={place.id} place={place} />
      ))}
    </main>
  );
}

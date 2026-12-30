// Mẫu mô phỏng cho Bàn Toán: đường thẳng y = ax + b.
// Đặt trong src/simulations/. Khung vẽ rộng 400, cao 248.
import { experiment, slider } from "./model.ts";
import { Dot, Line } from "./Marks.tsx";
import { clay, soft, teal } from "./plot.ts";

const X = (x: number) => 200 + 60 * x;
const Y = (y: number) => 124 - 20 * y;

export const line = experiment({
  question: ["Đổi a và b thì đường thẳng đổi thế nào?", "How do a and b change the line?"],
  goal: ["Cho đường thẳng đi qua A(0; 1) và B(2; 5).", "Make the line pass through A(0, 1) and B(2, 5)."],
  hint: ["b là tung độ tại x = 0. a là độ tăng của y khi x tăng 1.", "b is y at x = 0. a is the rise when x grows by 1."],
  controls: {
    a: slider("Hệ số góc a", "Slope a", 1, -2, 2),
    b: slider("Tung độ gốc b", "Intercept b", 0, -1, 1),
  },
  sweep: "a",
  examples: [
    { label: ["Đường nằm ngang", "Flat line"], values: { a: 0, b: 1 } },
    { label: ["Đi xuống", "Falling"], values: { a: -2, b: 0 } },
  ],
  frame: ({ get, t }) => {
    const a = get("a"), b = get("b");
    const equation = `y = ${a}x + (${b})`;
    return {
      art: <>
        <Line from={[60, Y(0)]} to={[340, Y(0)]} width={1} color={soft} />
        <Line from={[X(0), 14]} to={[X(0), 234]} width={1} color={soft} />
        <Line from={[X(-2), Y(-2 * a + b)]} to={[X(2), Y(2 * a + b)]} color={teal} />
        <Dot at={[X(0), Y(1)]} color={clay} />
        <Dot at={[X(2), Y(5)]} color={clay} />
      </>,
      handles: [{ at: [X(0), Y(b)], move: (_x: number, y: number) => ({ b: (124 - y) / 20 }) }],
      description: t(`Đường thẳng có hệ số góc ${a}, cắt trục tung tại ${b}.`, `A line with slope ${a} and y-intercept ${b}.`),
      equation,
      metrics: [["y(0)", String(b)], ["y(2)", String(2 * a + b)]],
      insight: t(`Mỗi khi x tăng 1, y thay đổi ${a}.`, `Each time x grows by 1, y changes by ${a}.`),
      reached: a === 2 && b === 1,
    };
  },
});
